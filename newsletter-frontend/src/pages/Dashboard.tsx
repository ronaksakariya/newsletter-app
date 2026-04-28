import { useSubscribers } from "../hooks/useSubscribers";
import { useLists } from "../hooks/useLists";
import { useCampaigns } from "../hooks/useCampaigns";
import { useQueueHealth } from "../hooks/useQueues";
import { useWebSockets } from "../hooks/useWebSockets";
import { useCampaignStats } from "../hooks/useClickStats";
import type { Campaign } from "../api/campaigns";

function CampaignRow({ campaign }: { campaign: Campaign }) {
  const { data: stats } = useCampaignStats(campaign.id);
  
  return (
    <div className="flex items-center justify-between p-4 -mx-4 rounded-xl hover:bg-surface-container-high transition-colors group">
      <div className="flex flex-col gap-1">
        <div className="font-semibold text-on-surface text-base">
          {campaign.subject}
        </div>
        <div className="flex items-center gap-3 text-xs text-on-surface-variant">
          <span className="bg-surface-container-low px-2 py-0.5 rounded-md text-on-surface font-medium">
            {campaign.status}
          </span>
          <span>Created {new Date(campaign.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex gap-4 text-center">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-on-surface">{stats?.opens || 0}</span>
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Opens</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-primary">{stats?.clicks || 0}</span>
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Clicks</span>
          </div>
        </div>
        <button className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary text-sm font-medium px-4 py-2 rounded-md shadow-[0_2px_8px_rgba(70,72,212,0.15)] opacity-0 group-hover:opacity-100 transition-opacity">
          Full Report
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  useWebSockets(); // Activate real-time listener
  const { data: subscribersData } = useSubscribers(1, 1);
  const { data: lists } = useLists();
  const { data: campaigns } = useCampaigns();
  const { data: queueHealth } = useQueueHealth();

  const totalSubscribers = subscribersData?.total || 0;
  const totalLists = lists?.length || 0;
  const totalCampaigns = campaigns?.length || 0;
  
  const emailsQueued = queueHealth 
    ? queueHealth.email.waiting + queueHealth.email.active 
    : 0;

  const recentCampaigns = campaigns ? campaigns.slice(0, 3) : [];

  return (
    <>
      <div className="mb-12">
        <h1 className="text-[2.75rem] font-bold tracking-[-0.02em] text-on-surface leading-tight mb-2 font-headline">
          Morning Overview
        </h1>
        <p className="text-on-surface-variant text-base font-body">
          Here is the state of your publishing ecosystem today.
        </p>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 font-body">
        {/* Card 1 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
          <div className="flex justify-between items-start mb-4">
            <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">
              Total Subscribers
            </div>
            <span className="material-symbols-outlined text-primary bg-primary-fixed/30 p-2 rounded-lg">
              group
            </span>
          </div>
          <div className="text-4xl font-bold tracking-tight text-on-surface">
            {totalSubscribers.toLocaleString()}
          </div>
          <div className="mt-2 text-xs text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-primary">
              trending_up
            </span>
            <span className="text-primary font-medium">Live</span> metrics
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
          <div className="flex justify-between items-start mb-4">
            <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">
              Total Lists
            </div>
            <span className="material-symbols-outlined text-on-surface-variant bg-surface-container-low p-2 rounded-lg">
              format_list_bulleted
            </span>
          </div>
          <div className="text-4xl font-bold tracking-tight text-on-surface">
            {totalLists}
          </div>
          <div className="mt-2 text-xs text-on-surface-variant">
            Active segments
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
          <div className="flex justify-between items-start mb-4">
            <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">
              Total Campaigns
            </div>
            <span className="material-symbols-outlined text-on-surface-variant bg-surface-container-low p-2 rounded-lg">
              mail
            </span>
          </div>
          <div className="text-4xl font-bold tracking-tight text-on-surface">
            {totalCampaigns}
          </div>
          <div className="mt-2 text-xs text-on-surface-variant">
            Lifetime published
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
          <div className="flex justify-between items-start mb-4">
            <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">
              Emails Queued
            </div>
            <span className="material-symbols-outlined text-tertiary-container bg-tertiary-fixed p-2 rounded-lg">
              pending_actions
            </span>
          </div>
          <div className="text-4xl font-bold tracking-tight text-on-surface">
            {emailsQueued.toLocaleString()}
          </div>
          <div className="mt-2 text-xs text-on-surface-variant">
            Processing currently
          </div>
        </div>
      </div>

      {/* Lower Section: Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 font-body">
        {/* Left: Recent Campaigns (Larger) */}
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-[1.375rem] font-semibold text-on-surface tracking-tight font-headline">
              Recent Campaigns
            </h2>
            <button className="text-sm font-medium text-primary hover:text-primary-container transition-colors">
              View all
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {recentCampaigns.length === 0 ? (
              <div className="text-sm text-on-surface-variant italic p-4">No campaigns created yet.</div>
            ) : (
              recentCampaigns.map((campaign: Campaign) => (
                <CampaignRow key={campaign.id} campaign={campaign} />
              ))
            )}
          </div>
        </div>

        {/* Right: Queue Health (Smaller) */}
        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
          <h2 className="text-[1.375rem] font-semibold text-on-surface tracking-tight mb-8 font-headline">
            System Health
          </h2>
          <div className="flex flex-col gap-6">
            <div>
              <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest mb-3">
                Processed Events
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="bg-secondary-container text-on-secondary-container text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full bg-primary`} />
                  email-events
                  <span className="opacity-60 ml-1">{queueHealth?.email?.completed || 0}</span>
                </div>
                <div className="bg-secondary-container text-on-secondary-container text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full bg-primary`} />
                  click-events
                  <span className="opacity-60 ml-1">{queueHealth?.click?.completed || 0}</span>
                </div>
                <div className="bg-secondary-container text-on-secondary-container text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full bg-primary`} />
                  automation-events
                  <span className="opacity-60 ml-1">{queueHealth?.automation?.completed || 0}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 relative">
              <div className="absolute top-0 left-0 right-0 h-px bg-surface-container-highest" />
              <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest mb-3">
                Attention Required
              </div>
              <div className="flex flex-wrap gap-2">
                <div className={`text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2 ${queueHealth?.dlq?.waiting ? "bg-error-container text-on-error-container" : "bg-surface-container-low text-on-surface-variant"}`}>
                  <span className="material-symbols-outlined text-[14px]">
                    {queueHealth?.dlq?.waiting ? "warning" : "check_circle"}
                  </span>
                  dead-letter-events
                  <span className="font-bold ml-1">{queueHealth?.dlq?.waiting || 0}</span>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">
                {queueHealth?.dlq?.waiting 
                  ? "Dead letter queue has items requiring manual review. Check SMTP delivery logs."
                  : "All systems operational. No failed jobs requiring attention."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
