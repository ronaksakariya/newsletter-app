export default function Organizations() {
  return (
    <div className="flex-1 overflow-y-auto pt-8 px-8 pb-12 font-body">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-[2.75rem] font-bold text-on-surface tracking-[-0.02em] leading-tight font-headline">
            Organizations
          </h1>
          <p className="text-on-surface-variant mt-2 text-[0.875rem]">
            Manage your editorial networks and publishing groups.
          </p>
        </div>
        <button className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary py-2.5 px-6 rounded-xl shadow-[0_4px_12px_rgba(70,72,212,0.2)] font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined text-sm">add</span>
          Create Organization
        </button>
      </div>

      {/* Bento Grid Content Area */}
      <div className="grid grid-cols-1 gap-6">
        {/* Main Table Card */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_30px_rgba(11,28,48,0.04)]">
          <h2 className="text-[1.375rem] font-semibold text-on-surface mb-6 font-headline">
            Directory
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="pb-4 pt-2 px-4 text-[0.75rem] font-medium text-on-surface-variant uppercase tracking-wider">
                    Name
                  </th>
                  <th className="pb-4 pt-2 px-4 text-[0.75rem] font-medium text-on-surface-variant uppercase tracking-wider hidden sm:table-cell">
                    ID
                  </th>
                  <th className="pb-4 pt-2 px-4 text-[0.75rem] font-medium text-on-surface-variant uppercase tracking-wider hidden sm:table-cell">
                    Created At
                  </th>
                  <th className="pb-4 pt-2 px-4 text-[0.75rem] font-medium text-on-surface-variant uppercase tracking-wider text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="text-[0.875rem]">
                {/* Row 1 */}
                <tr className="hover:bg-surface-container-high transition-colors group cursor-pointer rounded-xl">
                  <td className="py-4 px-4 font-semibold text-on-surface rounded-l-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold text-xs shrink-0">
                        AP
                      </div>
                      <span className="truncate">Acme Publishing</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant font-mono text-xs hidden sm:table-cell">
                    org_92xjf82
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant hidden sm:table-cell">
                    Oct 12, 2023
                  </td>
                  <td className="py-4 px-4 text-right rounded-r-xl">
                    <button className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-sm">
                        more_vert
                      </span>
                    </button>
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="hover:bg-surface-container-high transition-colors group cursor-pointer rounded-xl">
                  <td className="py-4 px-4 font-semibold text-on-surface rounded-l-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-on-surface font-bold text-xs shrink-0">
                        GM
                      </div>
                      <span className="truncate">Global Media Syndicate</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant font-mono text-xs hidden sm:table-cell">
                    org_84jd93n
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant hidden sm:table-cell">
                    Nov 04, 2023
                  </td>
                  <td className="py-4 px-4 text-right rounded-r-xl">
                    <button className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-sm">
                        more_vert
                      </span>
                    </button>
                  </td>
                </tr>

                {/* Row 3 */}
                <tr className="hover:bg-surface-container-high transition-colors group cursor-pointer rounded-xl">
                  <td className="py-4 px-4 font-semibold text-on-surface rounded-l-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed font-bold text-xs shrink-0">
                        TC
                      </div>
                      <span className="truncate">The Daily Chronicle</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant font-mono text-xs hidden sm:table-cell">
                    org_11kfd8z
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant hidden sm:table-cell">
                    Jan 15, 2024
                  </td>
                  <td className="py-4 px-4 text-right rounded-r-xl">
                    <button className="text-on-surface-variant hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-sm">
                        more_vert
                      </span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
