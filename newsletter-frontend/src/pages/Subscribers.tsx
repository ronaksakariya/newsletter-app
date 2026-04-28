import { useState, useMemo } from "react";
import ReactPaginateModule from "react-paginate";
import { useSubscribers, useCreateSubscriber } from "../hooks/useSubscribers";

const ReactPaginate = (ReactPaginateModule as any).default || ReactPaginateModule;

export default function Subscribers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter states
  const [filterOrg, setFilterOrg] = useState("");
  const [filterDate, setFilterDate] = useState("all");
  
  // Pagination
  const [page, setPage] = useState(1);
  const limit = 10;
  const { data: paginatedData, isLoading } = useSubscribers(page, limit);
  const subscribers = paginatedData?.data;
  const totalSubscribers = paginatedData?.total || 0;
  const totalPages = Math.ceil(totalSubscribers / limit);

  const createSubscriberMutation = useCreateSubscriber();

  const uniqueOrgs = useMemo(() => {
    return Array.from(new Set(
      (subscribers || [])
        .map(sub => sub.customFields?.organization)
        .filter(Boolean)
    )).sort() as string[];
  }, [subscribers]);

  const filteredSubscribers = subscribers?.filter((sub) => {
    // 1. Search Logic
    let matchesSearch = true;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const emailMatch = sub.email.toLowerCase().includes(query);
      const orgMatch = sub.customFields?.organization?.toLowerCase().includes(query) || false;
      const firstName = sub.customFields?.firstName || "";
      const lastName = sub.customFields?.lastName || "";
      const nameMatch = `${firstName} ${lastName}`.toLowerCase().includes(query);
      matchesSearch = emailMatch || orgMatch || nameMatch;
    }

    // 2. Organization Filter
    let matchesOrg = true;
    if (filterOrg) {
      matchesOrg = sub.customFields?.organization === filterOrg;
    }

    // 3. Date Filter
    let matchesDate = true;
    if (filterDate !== "all") {
      const joinDate = new Date(sub.createdAt);
      const daysAgo = (new Date().getTime() - joinDate.getTime()) / (1000 * 3600 * 24);
      matchesDate = daysAgo <= parseInt(filterDate, 10);
    }

    return matchesSearch && matchesOrg && matchesDate;
  });

  // Form state
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [organization, setOrganization] = useState("");

  const handleAddSubscriber = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSubscriberMutation.mutateAsync({
        email,
        customFields: {
          firstName,
          lastName,
          organization,
        },
      });
      setIsModalOpen(false);
      // Reset form
      setEmail("");
      setFirstName("");
      setLastName("");
      setOrganization("");
    } catch (error) {
      console.error("Failed to add subscriber", error);
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-[2.75rem] font-bold tracking-tight text-on-background leading-none mb-2 font-headline">
            Subscribers
          </h2>
          <p className="text-sm text-on-surface-variant font-medium">
            Manage your audience and reader segments.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary py-2.5 px-5 rounded-xl font-medium text-sm shadow-[0_4px_12px_rgba(70,72,212,0.25)] hover:shadow-[0_6px_16px_rgba(70,72,212,0.35)] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[20px]">
            person_add
          </span>
          Add Subscriber
        </button>
      </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex gap-2 w-full sm:w-auto">
              {/* Search Bar */}
              <div className="relative flex-1 sm:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant/60">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subscribers..."
                  className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-on-surface-variant/50"
                />
              </div>
              
              <div className="relative">
                <button 
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-on-surface transition-colors border shrink-0 ${isFilterOpen || filterOrg || filterDate !== "all" ? 'bg-surface-container border-primary/40' : 'bg-surface-container-low border-outline-variant/20 hover:bg-surface-container'}`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    filter_list
                  </span>
                  Filter
                  {(filterOrg || filterDate !== "all") && (
                    <span className="flex items-center justify-center w-5 h-5 bg-primary text-on-primary rounded-full text-[10px] font-bold ml-1">
                      {(filterOrg ? 1 : 0) + (filterDate !== "all" ? 1 : 0)}
                    </span>
                  )}
                </button>

                {isFilterOpen && (
                  <div className="absolute right-0 sm:left-0 sm:right-auto top-full mt-2 w-64 bg-surface-container-lowest border border-outline-variant/20 rounded-xl shadow-[0_8px_32px_rgba(11,28,48,0.12)] p-4 z-10 animate-in fade-in zoom-in-95 duration-200">
                    <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">Filter By</h4>
                    
                    {/* Organization Filter */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-on-surface mb-2">Organization</label>
                      <select 
                        value={filterOrg}
                        onChange={(e) => setFilterOrg(e.target.value)}
                        className="w-full bg-surface-container border border-outline-variant/20 rounded-lg px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none cursor-pointer"
                      >
                        <option value="">All Organizations</option>
                        {uniqueOrgs.map(org => (
                          <option key={org} value={org}>{org}</option>
                        ))}
                      </select>
                    </div>

                    {/* Date Range Filter */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-on-surface mb-2">Joined Date</label>
                      <select 
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        className="w-full bg-surface-container border border-outline-variant/20 rounded-lg px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none cursor-pointer"
                      >
                        <option value="all">Any time</option>
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 90 days</option>
                      </select>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-outline-variant/10">
                      <button 
                        onClick={() => { setFilterOrg(""); setFilterDate("all"); }}
                        className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
                      >
                        Clear All
                      </button>
                      <button 
                        onClick={() => setIsFilterOpen(false)}
                        className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary px-4 py-1.5 rounded-lg text-xs font-semibold hover:shadow-[0_4px_12px_rgba(70,72,212,0.25)] transition-all"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="text-sm text-on-surface-variant bg-surface-container-lowest px-3 py-1.5 rounded-md border border-outline-variant/10 shadow-sm shrink-0">
              {filteredSubscribers?.length === 1 ? "1 result" : `${filteredSubscribers?.length || 0} results`}
            </div>
          </div>

      {/* Main Data Table Container */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_24px_rgba(11,28,48,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px] px-6 pb-6 pt-2">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 py-3 px-4 text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
              <div className="col-span-4">Subscriber</div>
              <div className="col-span-3">Organization</div>
              <div className="col-span-2 hidden md:block">Custom Fields</div>
              <div className="col-span-2">Created At</div>
              <div className="col-span-1 text-right">Actions</div>
            </div>

            {/* Rows */}
            <div className="flex flex-col gap-1">
              {isLoading ? (
                <div className="py-8 text-center text-on-surface-variant">Loading subscribers...</div>
              ) : filteredSubscribers?.length === 0 ? (
                <div className="py-8 text-center text-on-surface-variant">
                  {searchQuery ? "No matching subscribers found." : "No subscribers found."}
                </div>
              ) : (
                filteredSubscribers?.map((subscriber) => (
                  <div key={subscriber.id} className="grid grid-cols-12 gap-4 items-center py-4 px-4 rounded-xl hover:bg-surface-container-high transition-colors group">
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold text-xs shrink-0 uppercase shadow-sm">
                        {subscriber.email.substring(0, 2)}
                      </div>
                      <div className="overflow-hidden">
                        <div className="text-on-surface font-semibold text-sm truncate group-hover:text-primary transition-colors">
                          {subscriber.email}
                        </div>
                        <div className="flex gap-2 mt-0.5">
                          <span className="text-[10px] font-bold text-primary bg-primary-container/30 px-2 py-0.5 rounded-full uppercase tracking-widest inline-block">
                            Active
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-span-3">
                      {subscriber.customFields?.organization ? (
                        <div className="inline-flex items-center gap-1.5 bg-surface text-on-surface py-1 px-2.5 rounded-lg border border-outline-variant/10 shadow-sm">
                          <span className="material-symbols-outlined text-[14px] text-primary/70">
                            apartment
                          </span>
                          <span className="font-medium capitalize text-xs tracking-wide truncate max-w-[120px]">
                            {subscriber.customFields.organization}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-on-surface-variant/50 italic">N/A</span>
                      )}
                    </div>
                    
                    <div className="col-span-2 hidden md:block">
                      <div className="flex flex-wrap gap-1.5">
                        {subscriber.customFields?.firstName ? (
                          <span className="inline-flex items-center bg-surface-variant text-on-surface-variant text-xs px-2 py-0.5 rounded-md font-medium shadow-sm">
                            {subscriber.customFields.firstName} {subscriber.customFields.lastName}
                          </span>
                        ) : (
                          <span className="text-xs text-on-surface-variant/50 italic">None</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-sm text-on-surface-variant">
                      {new Date(subscriber.createdAt).toLocaleDateString()}
                    </div>
                    
                    <div className="col-span-1 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="text-on-surface-variant hover:text-primary p-2 rounded-full hover:bg-surface transition-colors"
                        title="Edit"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          edit
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-outline-variant/10 flex items-center justify-center bg-surface-container-lowest">
            <ReactPaginate
              breakLabel="..."
              nextLabel={
                <span className="flex items-center gap-1">
                  Next
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </span>
              }
              onPageChange={(e) => setPage(e.selected + 1)}
              pageRangeDisplayed={3}
              marginPagesDisplayed={1}
              pageCount={totalPages}
              previousLabel={
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                  Previous
                </span>
              }
              renderOnZeroPageCount={null}
              containerClassName="flex items-center justify-center gap-1 sm:gap-2"
              pageClassName="flex"
              pageLinkClassName="text-sm font-medium text-on-surface-variant hover:text-primary px-3 py-1.5 rounded-lg hover:bg-surface-container-high transition-colors flex items-center justify-center min-w-[32px] cursor-pointer"
              previousClassName="flex"
              previousLinkClassName="text-sm font-medium text-on-surface-variant hover:text-primary px-3 py-1.5 rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-1 cursor-pointer"
              nextClassName="flex"
              nextLinkClassName="text-sm font-medium text-on-surface-variant hover:text-primary px-3 py-1.5 rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-1 cursor-pointer"
              activeClassName="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] rounded-lg shadow-[0_2px_8px_rgba(70,72,212,0.25)]"
              activeLinkClassName="!text-on-primary hover:!bg-transparent"
              disabledClassName="opacity-50 cursor-not-allowed"
              disabledLinkClassName="cursor-not-allowed hover:bg-transparent hover:text-on-surface-variant"
              breakClassName="flex"
              breakLinkClassName="text-sm font-medium text-on-surface-variant px-3 py-1.5 flex items-center justify-center"
              forcePage={page - 1}
            />
          </div>
        )}
      </div>

      {/* Add Subscriber Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-surface-container-low/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Content */}
          <form onSubmit={handleAddSubscriber} className="relative bg-surface-container-lowest rounded-xl shadow-[0_8px_32px_rgba(11,28,48,0.08)] w-full max-w-lg p-6 m-4 flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-on-background font-headline">
                Add New Subscriber
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-lg hover:bg-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4 font-body">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/15 rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="name@company.com"
                  type="email"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1 uppercase tracking-wider">
                    First Name
                  </label>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/15 rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="Jane"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1 uppercase tracking-wider">
                    Last Name
                  </label>
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/15 rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="Doe"
                    type="text"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1 uppercase tracking-wider">
                  Organization (Optional)
                </label>
                <input
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/15 rounded-lg px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="Company Name"
                  type="text"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-outline-variant/10">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-medium text-sm text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                Cancel
              </button>
              <button disabled={createSubscriberMutation.isPending} type="submit" className="bg-[linear-gradient(135deg,#4648d4_0%,#6063ee_100%)] text-on-primary px-5 py-2.5 rounded-xl font-medium text-sm shadow-[0_4px_12px_rgba(70,72,212,0.25)] hover:shadow-[0_6px_16px_rgba(70,72,212,0.35)] transition-all disabled:opacity-70">
                {createSubscriberMutation.isPending ? "Adding..." : "Add Subscriber"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
