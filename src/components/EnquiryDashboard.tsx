import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Inbox,
  RotateCcw,
  Search,
  Trash2,
  Wrench,
} from 'lucide-react';
import { EnquiryStatus, SampleEnquiry } from '../data/carZoneData';

interface EnquiryDashboardProps {
  enquiries: SampleEnquiry[];
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onDeleteUserSample: (id: string) => void;
  onResetSamples: () => void;
}

const ALL_STATUSES: EnquiryStatus[] = ['New Enquiry', 'Confirmed', 'In Bay', 'Completed'];

const StatusIndicator: React.FC<{ status: EnquiryStatus }> = ({ status }) => {
  switch (status) {
    case 'New Enquiry':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15]">
          <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
          <span>New Enquiry</span>
        </span>
      );
    case 'Confirmed':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Confirmed</span>
        </span>
      );
    case 'In Bay':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
          <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
          <span>In Bay</span>
        </span>
      );
    case 'Completed':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Completed</span>
        </span>
      );
  }
};

export const EnquiryDashboard: React.FC<EnquiryDashboardProps> = ({
  enquiries,
  onUpdateStatus,
  onDeleteUserSample,
  onResetSamples,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string>(
    enquiries[0]?.id ?? ''
  );

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.customerName.toLowerCase().includes(q) ||
        item.vehicleModel.toLowerCase().includes(q) ||
        item.vehicleType.toLowerCase().includes(q) ||
        item.services.some((s) => s.toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [enquiries, statusFilter, searchQuery]);

  const activeDetail = useMemo(() => {
    return (
      enquiries.find((e) => e.id === selectedEnquiryId) ??
      filteredEnquiries[0] ??
      null
    );
  }, [enquiries, filteredEnquiries, selectedEnquiryId]);

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === 'New Enquiry').length,
      activeCount: enquiries.filter((e) => e.status === 'Confirmed' || e.status === 'In Bay')
        .length,
      completedCount: enquiries.filter((e) => e.status === 'Completed').length,
    };
  }, [enquiries]);

  return (
    <section id="dashboard" className="py-20 lg:py-24 bg-[#09090B] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#FACC15]">
              Sample Concept Dashboard · Local Browser State
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-tight text-white [text-wrap:balance]">
              Customer Enquiry Management Preview
            </h2>
            <p className="text-[#CBD5E1] text-base leading-relaxed">
              Demonstrates how incoming booking enquiries can be organized, filtered, and updated
              by station staff. Pre-populated with clearly marked sample records plus any demo
              enquiries you submit above.
            </p>
          </div>

          <button
            type="button"
            onClick={onResetSamples}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#CBD5E1] hover:text-white bg-[#121215] hover:bg-white/10 metallic-hairline rounded-md transition-colors self-start lg:self-auto cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 text-[#FACC15]" />
            <span>Reset Sample Data</span>
          </button>
        </div>

        {/* Summary Metrics Strip (Tabular Numerals) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#121215] metallic-hairline rounded-lg p-5">
            <p className="text-xs text-[#94A3B8]">Sample Records</p>
            <p className="mt-2 font-mono text-3xl font-semibold text-white tabular-nums">
              {counts.total}
            </p>
          </div>
          <div className="bg-[#121215] metallic-hairline rounded-lg p-5">
            <p className="text-xs text-[#94A3B8]">New Enquiries</p>
            <p className="mt-2 font-mono text-3xl font-semibold text-[#FACC15] tabular-nums">
              {counts.newCount}
            </p>
          </div>
          <div className="bg-[#121215] metallic-hairline rounded-lg p-5">
            <p className="text-xs text-[#94A3B8]">Confirmed / In Bay</p>
            <p className="mt-2 font-mono text-3xl font-semibold text-[#CBD5E1] tabular-nums">
              {counts.activeCount}
            </p>
          </div>
          <div className="bg-[#121215] metallic-hairline rounded-lg p-5">
            <p className="text-xs text-[#94A3B8]">Completed (Demo)</p>
            <p className="mt-2 font-mono text-3xl font-semibold text-emerald-300 tabular-nums">
              {counts.completedCount}
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-[#121215] metallic-hairline rounded-t-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10">
          <div
            role="tablist"
            aria-label="Filter sample enquiries by status"
            className="flex flex-wrap items-center gap-1"
          >
            {(['All', ...ALL_STATUSES] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#FACC15] text-[#09090B] font-semibold'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, vehicle, or ID..."
              aria-label="Search sample enquiries"
              className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-[#09090B] text-white placeholder:text-[#64748B] metallic-hairline rounded-md focus:outline-none focus:border-[#FACC15]"
            />
          </div>
        </div>

        {/* Master-Detail Dashboard Body */}
        <div className="bg-[#121215] metallic-hairline border-t-0 rounded-b-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Enquiry List / Table */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-b lg:border-b-0 lg:border-r border-white/10">
            {filteredEnquiries.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <p className="text-sm font-medium text-white">
                  No sample enquiries match your filter
                </p>
                <p className="text-xs text-[#94A3B8]">
                  Try clearing the search query or switching status tabs.
                </p>
              </div>
            ) : (
              filteredEnquiries.map((item) => {
                const isActive = activeDetail?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedEnquiryId(item.id)}
                    className={`w-full text-left p-4 sm:px-5 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                        <span className="font-mono text-[#FACC15] tabular-nums">{item.id}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.preferredDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.vehicleType}</span>
                      </div>
                      <p className="text-sm font-semibold text-white truncate">
                        {item.customerName} —{' '}
                        <span className="font-normal text-[#CBD5E1]">{item.vehicleModel}</span>
                      </p>
                      <p className="text-xs text-[#94A3B8] truncate">
                        {item.services.join(', ')}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <StatusIndicator status={item.status} />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right: Selected Sample Enquiry Inspector */}
          <div className="lg:col-span-5 p-6 bg-[#09090B]/60">
            {activeDetail ? (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-mono text-[#FACC15] tabular-nums">
                      {activeDetail.id} · Sample Record
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      {activeDetail.customerName}
                    </h3>
                    <p className="text-xs text-[#94A3B8] font-mono tabular-nums mt-0.5">
                      {activeDetail.phone}
                    </p>
                  </div>
                  <StatusIndicator status={activeDetail.status} />
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="block text-[#94A3B8]">Vehicle</span>
                    <span className="mt-0.5 block text-sm font-medium text-white">
                      {activeDetail.vehicleModel}
                    </span>
                    <span className="text-[#94A3B8]">{activeDetail.vehicleType}</span>
                  </div>
                  <div>
                    <span className="block text-[#94A3B8]">Preferred Window</span>
                    <span className="mt-0.5 block text-sm font-mono font-medium text-white tabular-nums">
                      {activeDetail.preferredDate}
                    </span>
                    <span className="text-[#94A3B8]">{activeDetail.timePreference}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs text-[#94A3B8]">Requested Services</span>
                  <ul className="space-y-1">
                    {activeDetail.services.map((srv) => (
                      <li key={srv} className="text-sm text-[#CBD5E1] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15] shrink-0" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1">
                  <span className="block text-xs text-[#94A3B8]">Enquiry Notes</span>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed bg-[#121215] p-3 rounded-md metallic-hairline">
                    {activeDetail.notes}
                  </p>
                </div>

                {/* Interactive Workflow Status Switcher */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <span className="block text-xs font-medium text-[#CBD5E1]">
                    Simulate Staff Status Update
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {ALL_STATUSES.map((st) => {
                      const current = activeDetail.status === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => onUpdateStatus(activeDetail.id, st)}
                          className={`px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                            current
                              ? 'bg-[#FACC15] text-[#09090B] font-semibold'
                              : 'bg-[#121215] text-[#CBD5E1] hover:text-white metallic-hairline'
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeDetail.isUserCreated && (
                  <button
                    type="button"
                    onClick={() => onDeleteUserSample(activeDetail.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-red-300 hover:text-red-200 cursor-pointer pt-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove this demo enquiry</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-[#94A3B8]">
                Select a sample enquiry row to inspect details.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
