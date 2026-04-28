import { useState } from "react";
import { useCampaigns, useCreateCampaign, useSendCampaign } from "../hooks/useCampaigns";
import { useLists } from "../hooks/useLists";
import { useCampaignStats } from "../hooks/useClickStats";
import { useWebSockets } from "../hooks/useWebSockets";
import type { Campaign } from "../api/campaigns";

function CampaignRow({ campaign, onSend, isSending }: { campaign: Campaign, onSend: (id: string) => void, isSending: boolean }) {
  const { data: stats } = useCampaignStats(campaign.id);
  
  return (
    <div className="grid grid-cols-12 gap-4 items-center py-4 px-4 rounded-xl hover:bg-surface-container-high transition-colors group">
      <div className="col-span-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center shrink-0 text-outline">
          <span className="material-symbols-outlined">draft</span>
        </div>
        <div className="overflow-hidden">
          <p className="text-sm font-bold text-on-surface mb-0.5 truncate">
            {campaign.subject}
          </p>
          <div className="flex gap-2">
            <span className="text-[10px] font-bold text-on-surface-variant bg-surface-container-highest px-2 py-0.5 rounded-full uppercase tracking-widest inline-block">
              {stats?.opens || 0} Opens
            </span>
            <span className="text-[10px] font-bold text-primary bg-primary-container/30 px-2 py-0.5 rounded-full uppercase tracking-widest inline-block">
              {stats?.clicks || 0} Clicks
            </span>
          </div>
        </div>
      </div>
      <div className="col-span-2 overflow-hidden">
        <p className="text-sm text-on-surface font-medium truncate">
          {campaign.list?.name || "Unknown List"}
        </p>
      </div>
      <div className="col-span-2">
        <span className="text-sm text-on-surface font-medium truncate inline-block w-full">
          {campaign.organization?.name || "Global"}
        </span>
      </div>
      <div className="col-span-2 text-sm text-on-surface-variant">
        {new Date(campaign.createdAt).toLocaleDateString()}
      </div>
      <div className="col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => onSend(campaign.id)}
          disabled={isSending}
          className="bg-primary/10 text-primary hover:bg-primary hover:text-white font-medium px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-1 disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[16px]">
            send
          </span>
          {isSending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default function Campaigns() {
  useWebSockets(); // Activate real-time listener for campaigns
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: campaigns, isLoading: isLoadingCampaigns } = useCampaigns();
  const { data: lists } = useLists();
  
  const createCampaignMutation = useCreateCampaign();
  const sendCampaignMutation = useSendCampaign();

  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [listId, setListId] = useState("");
  const [organizationId, setOrganizationId] = useState("");
  
  const DEFAULT_ORG_ID = "00000000-0000-0000-0000-000000000000";

  const filteredCampaigns = campaigns?.filter((c) => {
    if (!searchQuery) return true;
    return c.subject.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listId) return alert("Please select a list");
    
    try {
      await createCampaignMutation.mutateAsync({
        subject,
        content,
        targetUrl,
        listId,
        organizationId: organizationId || DEFAULT_ORG_ID,
      });
      setIsModalOpen(false);
      setSubject("");
      setContent("");
      setTargetUrl("");
      setListId("");
      setOrganizationId("");
    } catch (error) {
      console.error("Failed to create campaign:", error);
    }
  };

  const handleSend = async (id: string) => {
    if (!window.confirm("Are you sure you want to send this campaign?")) return;
    try {
      await sendCampaignMutation.mutateAsync({ id });
      alert("Campaign queued for sending!");
    } catch (error) {
      console.error("Failed to send campaign:", error);
      alert("Failed to send campaign.");
    }
  };
  return (
    <div className="pt-8 px-6 md:px-12 pb-12 flex-1 flex flex-col max-w-[1400px] w-full mx-auto font-body">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">
            Campaigns
          </h1>
          <p className="text-on-surface-variant text-sm font-medium">
            Manage and send your premium editorial pieces.
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary font-medium py-2.5 px-6 rounded-xl shadow-[0_4px_12px_rgba(70,72,212,0.15)] flex items-center justify-center gap-2 transition-all hover:shadow-[0_6px_16px_rgba(70,72,212,0.2)] hover:-translate-y-0.5"
        >
          <span className="material-symbols-outlined text-[20px]">
            edit_document
          </span>
          Create Campaign
        </button>
      </div>

      {/* Content Area (Bento / Cards instead of just a raw table) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {/* Status Summary Cards */}
        <div className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden group hover:bg-surface-container-high/30 transition-colors cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary-fixed text-primary rounded-lg">
              <span className="material-symbols-outlined">send</span>
            </div>
            <span className="text-xs font-semibold text-secondary-fixed-dim bg-inverse-surface px-2 py-1 rounded-full">
              +12%
            </span>
          </div>
          <p className="text-on-surface-variant text-sm font-medium mb-1">Sent</p>
          <h3 className="text-3xl font-bold text-on-surface tracking-tight">
            1,204
          </h3>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-primary/20 to-transparent" />
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden group hover:bg-surface-container-high/30 transition-colors cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-surface-container text-on-surface-variant rounded-lg">
              <span className="material-symbols-outlined">draft</span>
            </div>
          </div>
          <p className="text-on-surface-variant text-sm font-medium mb-1">
            Drafts
          </p>
          <h3 className="text-3xl font-bold text-on-surface tracking-tight">8</h3>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-outline-variant/50 to-transparent" />
        </div>

        <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl p-6 relative flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-base font-bold text-on-surface mb-1">
                Recent Performance
              </h4>
              <p className="text-xs text-on-surface-variant">
                Avg. open rate last 30 days
              </p>
            </div>
            <span className="text-xs font-bold text-primary bg-primary-fixed px-3 py-1.5 rounded-full tracking-wide">
              EXCELLENT
            </span>
          </div>
          {/* Faux Graph */}
          <div className="mt-6 flex items-end gap-2 h-16 w-full opacity-80">
            <div className="w-1/6 bg-surface-container-low hover:bg-primary-fixed transition-colors rounded-t-sm h-1/3 relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                42%
              </span>
            </div>
            <div className="w-1/6 bg-surface-container-low hover:bg-primary-fixed transition-colors rounded-t-sm h-1/2 relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                45%
              </span>
            </div>
            <div className="w-1/6 bg-surface-container-low hover:bg-primary-fixed transition-colors rounded-t-sm h-2/5 relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                41%
              </span>
            </div>
            <div className="w-1/6 bg-primary/40 hover:bg-primary/60 transition-colors rounded-t-sm h-3/4 relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                58%
              </span>
            </div>
            <div className="w-1/6 bg-surface-container-low hover:bg-primary-fixed transition-colors rounded-t-sm h-1/2 relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                46%
              </span>
            </div>
            <div className="w-1/6 bg-primary/80 hover:bg-primary transition-colors rounded-t-sm h-full relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                62%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* The Main List Container (No internal borders) */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_8px_30px_rgba(11,28,48,0.03)] overflow-hidden flex-1 flex flex-col">
        <div className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-surface-container-lowest">
          <h2 className="text-xl font-bold text-on-surface">All Campaigns</h2>
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="flex-1 sm:w-64 bg-surface border border-outline-variant/20 rounded-lg px-3 py-2 flex items-center focus-within:border-primary/40 transition-colors">
              <span className="material-symbols-outlined text-outline text-[18px] mr-2">
                search
              </span>
              <input
                className="bg-transparent border-none outline-none text-sm w-full text-on-surface placeholder:text-outline focus:ring-0 p-0"
                placeholder="Search subject..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="bg-surface border border-outline-variant/20 hover:bg-surface-container text-on-surface-variant px-3 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <span className="material-symbols-outlined text-[18px]">
                filter_list
              </span>
              <span className="text-sm font-medium hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>

        {/* Custom Table Layout (No borders, tonal hover) */}
        <div className="w-full overflow-x-auto px-6 pb-6">
          <div className="min-w-[900px]">
            {/* Table Header (Tonal differentiation, no border) */}
            <div className="grid grid-cols-12 gap-4 py-3 px-4 bg-surface-container-low rounded-lg text-xs font-semibold text-on-surface-variant tracking-wider uppercase mb-2">
              <div className="col-span-4">Subject</div>
              <div className="col-span-2">List</div>
              <div className="col-span-2">Organization</div>
              <div className="col-span-2">Created At</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>

            {/* Table Rows (Hover effects, no dividers) */}
            <div className="flex flex-col gap-1">
              {isLoadingCampaigns ? (
                <div className="p-8 text-center text-on-surface-variant">Loading campaigns...</div>
              ) : filteredCampaigns?.length === 0 ? (
                <div className="p-8 text-center text-on-surface-variant">No campaigns found.</div>
              ) : (
                filteredCampaigns?.map((campaign) => (
                  <CampaignRow 
                    key={campaign.id} 
                    campaign={campaign} 
                    onSend={handleSend}
                    isSending={sendCampaignMutation.isPending}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low/50">
              <h3 className="text-lg font-bold text-on-surface">Create New Campaign</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface p-1 rounded-full hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleCreateCampaign} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="E.g., Monthly Product Updates"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Target List</label>
                  <select
                    required
                    value={listId}
                    onChange={(e) => setListId(e.target.value)}
                    className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                  >
                    <option value="" disabled>Select a list...</option>
                    {lists?.map((list) => (
                      <option key={list.id} value={list.id}>{list.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Target URL (Optional)</label>
                  <input
                    type="url"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="https://yourwebsite.com/post"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Email Content (HTML)</label>
                  <textarea
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full h-32 bg-surface border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="<p>Hello! Check out our new update: <a href='https://link.com'>Click Here</a></p>"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-1">Organization ID (Optional)</label>
                  <input
                    type="text"
                    value={organizationId}
                    onChange={(e) => setOrganizationId(e.target.value)}
                    className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder={`Defaults to ${DEFAULT_ORG_ID}`}
                  />
                </div>
              </div>
              
              <div className="mt-8 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl font-medium text-sm text-on-surface-variant hover:bg-surface-container-high transition-colors"
                >
                  Cancel
                </button>
                <button 
                  disabled={createCampaignMutation.isPending} 
                  type="submit" 
                  className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary px-5 py-2.5 rounded-xl font-medium text-sm shadow-[0_4px_12px_rgba(70,72,212,0.25)] hover:shadow-[0_6px_16px_rgba(70,72,212,0.35)] transition-all disabled:opacity-70"
                >
                  {createCampaignMutation.isPending ? "Creating..." : "Create Campaign"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
