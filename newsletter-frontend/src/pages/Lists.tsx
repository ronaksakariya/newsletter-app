import { useState, useRef } from "react";
import { useLists, useCreateList, useImportCsv } from "../hooks/useLists";

export default function Lists() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Data Fetching
  const { data: lists, isLoading } = useLists();
  const createListMutation = useCreateList();
  const importCsvMutation = useImportCsv();

  // CSV Upload State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeUploadListId, setActiveUploadListId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [organizationId, setOrganizationId] = useState("");
  const DEFAULT_ORG_ID = "00000000-0000-0000-0000-000000000000";

  // Filtered Lists
  const filteredLists = lists?.filter((list) => {
    if (!searchQuery) return true;
    return list.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleCreateList = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createListMutation.mutateAsync({
        name,
        // Fallback to default ID if user leaves it blank
        organizationId: organizationId || DEFAULT_ORG_ID,
      });
      setIsModalOpen(false);
      setName("");
      setOrganizationId("");
    } catch (error) {
      console.error("Failed to create list", error);
    }
  };

  const handleImportCsvClick = (listId: string) => {
    setActiveUploadListId(listId);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeUploadListId) return;

    try {
      await importCsvMutation.mutateAsync({
        listId: activeUploadListId,
        file,
      });
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = "";
      setActiveUploadListId(null);
    } catch (error) {
      console.error("Failed to upload CSV:", error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 font-body">
      {/* Hidden File Input for CSV Uploads */}
      <input
        type="file"
        accept=".csv"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      {/* Page Header Area */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-headline text-[2.75rem] leading-none font-bold text-on-surface tracking-[-0.02em]">
            Email Lists
          </h1>
          <p className="text-on-surface-variant text-sm mt-2 max-w-xl">
            Manage your subscriber segments and custom data architectures.
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* Filter Input (Ghost Border) */}
          <div className="relative group hidden sm:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[1.1rem]">
              filter_alt
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-surface-container-lowest outline-none border-none ring-1 ring-outline-variant/15 text-sm rounded-lg pl-9 pr-4 py-2.5 w-48 focus:ring-primary focus:ring-2 transition-all placeholder:text-on-surface-variant/50 text-on-surface shadow-[0_2px_8px_rgba(11,28,48,0.02)]"
              placeholder="Search lists..."
              type="text"
            />
          </div>
          {/* Primary CTA */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary px-5 py-2.5 rounded-lg text-sm font-medium shadow-[0_4px_12px_rgba(70,72,212,0.15)] hover:shadow-[0_6px_16px_rgba(70,72,212,0.25)] transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[1.1rem]">add</span>
            Create List
          </button>
        </div>
      </div>

      {/* Content Area (Floating Card) */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-[0_8px_30px_rgba(11,28,48,0.03)] p-2">
        <div className="overflow-x-auto">
          <div className="min-w-[800px] px-6 pb-6 pt-2">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 py-3 px-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
              <div className="col-span-4">List Name</div>
              <div className="col-span-3 hidden sm:block">Organization</div>
              <div className="col-span-2 hidden md:block">Custom Fields</div>
              <div className="col-span-2 hidden lg:block">Created At</div>
              <div className="col-span-1 text-right sm:col-span-3 md:col-span-3 lg:col-span-1">Actions</div>
            </div>

            {/* Rows */}
            <div className="flex flex-col gap-1">
              {isLoading ? (
                <div className="py-8 text-center text-on-surface-variant">Loading lists...</div>
              ) : filteredLists?.length === 0 ? (
                <div className="py-8 text-center text-on-surface-variant">
                  {searchQuery ? "No matching lists found." : "No lists found. Create one to get started!"}
                </div>
              ) : (
                filteredLists?.map((list) => (
                  <div key={list.id} className="grid grid-cols-12 gap-4 items-center py-4 px-4 rounded-xl hover:bg-surface-container-high transition-colors group">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[18px]">
                          format_list_bulleted
                        </span>
                      </div>
                      <span className="font-bold text-on-surface text-sm truncate">
                        {list.name}
                      </span>
                    </div>
                    <div className="col-span-3 hidden sm:block">
                      {list.organization ? (
                        <div className="inline-flex items-center gap-1.5 bg-surface text-on-surface py-1 px-2.5 rounded-lg border border-outline-variant/10 shadow-sm">
                          <span className="material-symbols-outlined text-[14px] text-primary/70">
                            apartment
                          </span>
                          <span className="font-medium capitalize text-xs tracking-wide truncate max-w-[120px]">
                            {list.organization.name || "Default Org"}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-on-surface-variant/50 italic">None</span>
                      )}
                    </div>
                    <div className="col-span-2 text-sm font-medium text-on-surface-variant hidden md:block">
                      {Object.keys(list.customFields || {}).length} Fields
                    </div>
                    <div className="col-span-2 text-sm text-on-surface-variant hidden lg:block">
                      {new Date(list.createdAt).toLocaleDateString()}
                    </div>
                    <div className="col-span-1 sm:col-span-3 md:col-span-3 lg:col-span-1 flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleImportCsvClick(list.id)}
                        disabled={importCsvMutation.isPending && activeUploadListId === list.id}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                          importCsvMutation.isPending && activeUploadListId === list.id
                            ? "bg-primary-container text-on-primary-container animate-pulse"
                            : "hover:bg-surface-container text-on-surface-variant hover:text-primary"
                        }`}
                        title="Import CSV"
                      >
                        <span className="material-symbols-outlined text-[1.2rem]">
                          {importCsvMutation.isPending && activeUploadListId === list.id ? "sync" : "upload_file"}
                        </span>
                      </button>
                      <button
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors"
                        title="Segment"
                      >
                        <span className="material-symbols-outlined text-[1.2rem]">
                          pie_chart
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Create List Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-surface-container-low/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Content */}
          <form onSubmit={handleCreateList} className="relative bg-surface-container-lowest rounded-xl shadow-[0_8px_32px_rgba(11,28,48,0.08)] w-full max-w-md p-6 m-4 flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-on-background font-headline">
                Create New List
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-lg hover:bg-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-5 font-body">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1.5 uppercase tracking-wider">
                  List Name <span className="text-error">*</span>
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="e.g. Beta Testers"
                  type="text"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1.5 uppercase tracking-wider">
                  Organization ID (Optional)
                </label>
                <input
                  value={organizationId}
                  onChange={(e) => setOrganizationId(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="Leave blank to use default"
                  type="text"
                />
                <p className="text-[11px] text-on-surface-variant/70 mt-1.5">
                  If left blank, it will automatically link to your default workspace organization. This is required for CSV imports.
                </p>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-2 pt-5 border-t border-outline-variant/10">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-medium text-sm text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                Cancel
              </button>
              <button disabled={createListMutation.isPending} type="submit" className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary px-5 py-2.5 rounded-xl font-medium text-sm shadow-[0_4px_12px_rgba(70,72,212,0.25)] hover:shadow-[0_6px_16px_rgba(70,72,212,0.35)] transition-all disabled:opacity-70">
                {createListMutation.isPending ? "Creating..." : "Create List"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
