import { useState } from "react";
import { useCampaigns } from "../hooks/useCampaigns";
import { useCampaignStats, useCampaignLinks } from "../hooks/useClickStats";
import { useWebSockets } from "../hooks/useWebSockets";

export default function Analytics() {
  useWebSockets(); // Keep real-time updates active on the Analytics page

  const { data: campaigns, isLoading: isLoadingCampaigns } = useCampaigns();
  const [userSelectedCampaignId, setUserSelectedCampaignId] = useState<string>("");

  // Default to the first campaign if none selected explicitly
  const selectedCampaignId = userSelectedCampaignId || (campaigns && campaigns.length > 0 ? campaigns[0].id : "");

  const { data: stats, isLoading: isLoadingStats } = useCampaignStats(selectedCampaignId);
  const { data: links, isLoading: isLoadingLinks } = useCampaignLinks(selectedCampaignId);

  const selectedCampaign = campaigns?.find((c) => c.id === selectedCampaignId);
  const totalClicks = parseInt(stats?.clicks || "0", 10);
  const totalOpens = parseInt(stats?.opens || "0", 10);
  const uniqueSubscribers = parseInt(stats?.uniqueSubscribers || "0", 10);

  return (
    <div className="pt-8 px-4 md:px-12 pb-12 overflow-x-hidden font-body">
      {/* Page Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-2 block">
            Campaign Performance
          </span>
          <div className="flex items-center gap-4">
            <h1 className="text-[2.75rem] leading-[1.1] font-extrabold tracking-[-0.02em] text-on-surface font-headline truncate max-w-2xl">
              {selectedCampaign ? selectedCampaign.subject : "Select a Campaign"}
            </h1>
          </div>
          {selectedCampaign && (
            <p className="text-on-surface-variant mt-2 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">schedule</span>
              Sent on {new Date(selectedCampaign.createdAt).toLocaleString()}
            </p>
          )}
        </div>
        <div className="flex gap-3 items-center">
          <select
            value={selectedCampaignId}
            onChange={(e) => setUserSelectedCampaignId(e.target.value)}
            className="bg-surface border border-outline-variant/30 text-on-surface text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary transition-colors cursor-pointer appearance-none min-w-[200px]"
          >
            <option value="" disabled>Select campaign...</option>
            {campaigns?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.subject}
              </option>
            ))}
          </select>
          <button className="bg-surface-container-lowest text-on-surface hover:bg-surface-container-high px-4 py-2.5 rounded-xl text-sm font-medium transition-colors border border-outline-variant/15 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">download</span>
            Export
          </button>
        </div>
      </div>

      {isLoadingCampaigns || isLoadingStats ? (
        <div className="py-20 text-center text-on-surface-variant">Loading analytics data...</div>
      ) : !selectedCampaign ? (
        <div className="py-20 text-center text-on-surface-variant italic">No campaigns available to analyze.</div>
      ) : (
        <>
          {/* Top Level Metrics (Bento Style) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Total Clicks Card */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_24px_rgba(11,28,48,0.04)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-primary">touch_app</span>
              </div>
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-on-surface-variant mb-1">Total Clicks</h3>
                <p className="text-4xl font-bold text-on-surface tracking-tight">
                  {totalClicks.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Total Opens Card */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_24px_rgba(11,28,48,0.04)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-primary">visibility</span>
              </div>
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-on-surface-variant mb-1">Total Opens</h3>
                <p className="text-4xl font-bold text-on-surface tracking-tight">
                  {totalOpens.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Unique Subscribers Card */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_24px_rgba(11,28,48,0.04)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-primary">person</span>
              </div>
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-on-surface-variant mb-1">Unique Subscribers</h3>
                <p className="text-4xl font-bold text-on-surface tracking-tight">
                  {uniqueSubscribers.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Analysis Section */}
          <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-[0_12px_32px_rgba(11,28,48,0.06)] mb-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[1.375rem] font-semibold text-on-surface">Click Distribution</h2>
            </div>

            <div className="w-full overflow-x-auto">
              <div className="min-w-[800px] flex flex-col">
                <div className="flex items-center py-3 px-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                  <div className="w-8"></div>
                  <div className="flex-1">Link URL</div>
                  <div className="w-32 text-right">Click Count</div>
                  <div className="w-48 ml-8">Engagement Share</div>
                </div>

                <div className="flex flex-col space-y-1">
                  {isLoadingLinks ? (
                    <div className="py-8 text-center text-on-surface-variant text-sm">Loading links...</div>
                  ) : !links || links.length === 0 ? (
                    <div className="py-8 text-center text-on-surface-variant text-sm italic">No clicks recorded for this campaign yet.</div>
                  ) : (
                    links.map((link, index) => {
                      const sharePercent = totalClicks > 0 ? Math.round((link.clicks / totalClicks) * 100) : 0;
                      return (
                        <div key={link.link} className="group flex items-center py-4 px-4 bg-surface hover:bg-surface-container-high rounded-xl transition-colors cursor-default">
                          <div className="w-8 flex items-center justify-center">
                            <span className={index === 0 ? "text-primary font-bold text-sm" : "text-on-surface-variant font-medium text-sm"}>
                              {index + 1}
                            </span>
                          </div>
                          <div className="flex-1 pr-4 min-w-0">
                            <a href={link.url} target="_blank" rel="noreferrer" className="text-sm font-medium text-on-surface truncate hover:text-primary transition-colors block">
                              {link.url}
                            </a>
                          </div>
                          <div className="w-32 text-right">
                            <span className="text-sm font-bold text-on-surface">{link.clicks.toLocaleString()}</span>
                          </div>
                          <div className="w-48 ml-8 flex items-center gap-3">
                            <div className="h-2 flex-1 bg-surface-container-highest rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${sharePercent}%`, opacity: Math.max(0.4, 1 - index * 0.15) }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium text-on-surface-variant w-10 text-right">
                              {sharePercent}%
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Footer Note */}
      <div className="mt-12 pt-6 flex items-center justify-center opacity-70">
        <p className="text-[0.75rem] text-on-surface-variant flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[14px]">info</span>
          Open rate is derived from tracked email pixels.
        </p>
      </div>
    </div>
  );
}
