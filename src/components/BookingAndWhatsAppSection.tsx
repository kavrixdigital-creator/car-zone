import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Car,
  Check,
  CheckCheck,
  Clock,
  Copy,
  MessageSquare,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  SampleEnquiry,
  TIME_PREFERENCES,
  VEHICLE_TYPES,
} from '../data/carZoneData';

interface BookingAndWhatsAppSectionProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onCreateSampleEnquiry: (enquiry: SampleEnquiry) => void;
}

const getDefaultDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

const getTodayDate = () => new Date().toISOString().split('T')[0];

const VehicleSilhouette: React.FC<{ id: string; active: boolean }> = ({ id, active }) => {
  const stroke = active ? '#09090B' : '#CBD5E1';
  switch (id) {
    case 'hatchback':
      return (
        <svg viewBox="0 0 64 28" className="w-12 h-6" fill="none" aria-hidden="true">
          <path
            d="M6 19H12M20 19H44M52 19H58V14L50 11L40 6H20L12 12L6 14V19Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="20" r="3.5" stroke={stroke} strokeWidth="2" />
          <circle cx="48" cy="20" r="3.5" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'suv':
      return (
        <svg viewBox="0 0 64 28" className="w-12 h-6" fill="none" aria-hidden="true">
          <path
            d="M5 19H11M20 19H44M53 19H59V12L54 11L49 5H15L10 11L5 12V19Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="20" r="4" stroke={stroke} strokeWidth="2" />
          <circle cx="48.5" cy="20" r="4" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'crossover':
      return (
        <svg viewBox="0 0 64 28" className="w-12 h-6" fill="none" aria-hidden="true">
          <path
            d="M5 19H11M20 19H44M52 19H58V13L50 10L42 6H19L11 11L5 13V19Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="20" r="3.8" stroke={stroke} strokeWidth="2" />
          <circle cx="48" cy="20" r="3.8" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'coupe':
      return (
        <svg viewBox="0 0 64 28" className="w-12 h-6" fill="none" aria-hidden="true">
          <path
            d="M4 19H11M20 19H44M53 19H60V14L50 11L36 7H22L10 13L4 15V19Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="20" r="3.5" stroke={stroke} strokeWidth="2" />
          <circle cx="48.5" cy="20" r="3.5" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 28" className="w-12 h-6" fill="none" aria-hidden="true">
          <path
            d="M4 19H11M20 19H44M53 19H60V14L52 12L42 7H22L12 12L4 14V19Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="20" r="3.5" stroke={stroke} strokeWidth="2" />
          <circle cx="48.5" cy="20" r="3.5" stroke={stroke} strokeWidth="2" />
        </svg>
      );
  }
};

export const BookingAndWhatsAppSection: React.FC<BookingAndWhatsAppSectionProps> = ({
  selectedServiceIds,
  onToggleService,
  onCreateSampleEnquiry,
}) => {
  const [vehicleTypeId, setVehicleTypeId] = useState<string>('sedan');
  const [vehicleModel, setVehicleModel] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>(getDefaultDate);
  const [timePreferenceId, setTimePreferenceId] = useState<string>('morning');
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEnquiryId, setSubmittedEnquiryId] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);

  const selectedVehicle = useMemo(
    () => VEHICLE_TYPES.find((v) => v.id === vehicleTypeId) ?? VEHICLE_TYPES[1],
    [vehicleTypeId]
  );

  const selectedTime = useMemo(
    () => TIME_PREFERENCES.find((t) => t.id === timePreferenceId) ?? TIME_PREFERENCES[0],
    [timePreferenceId]
  );

  const selectedServicesList = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const formattedMessage = useMemo(() => {
    const serviceNames =
      selectedServicesList.length > 0
        ? selectedServicesList.map((s) => `- ${s.title}`).join('\n')
        : '- (No service selected yet)';

    const nameLine = customerName.trim() || '[Customer Name]';
    const phoneLine = phone.trim() || '[Contact Number]';
    const modelLine = vehicleModel.trim() ? ` (${vehicleModel.trim()})` : '';
    const notesLine = notes.trim() ? `\nNotes: ${notes.trim()}` : '';

    return [
      `Hello CAR ZONE SERVICE STATION,`,
      `I would like to enquire about a booking:`,
      ``,
      `Name: ${nameLine}`,
      `Phone: ${phoneLine}`,
      `Vehicle: ${selectedVehicle.label}${modelLine}`,
      `Preferred Date: ${preferredDate}`,
      `Preferred Slot: ${selectedTime.label}`,
      ``,
      `Requested Services:`,
      serviceNames + notesLine,
      ``,
      `Location: ${BUSINESS_INFO.address}`,
    ].join('\n');
  }, [
    customerName,
    phone,
    selectedVehicle.label,
    vehicleModel,
    preferredDate,
    selectedTime.label,
    selectedServicesList,
    notes,
  ]);

  const handleCopyPreview = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleResetForm = () => {
    setCustomerName('');
    setPhone('');
    setVehicleModel('');
    setNotes('');
    setFormError(null);
    setSubmittedEnquiryId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedEnquiryId(null);

    if (customerName.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters) to preview the enquiry.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setFormError('Please enter a valid 10 to 13 digit contact number (e.g. 0342-2933183).');
      return;
    }

    if (selectedServicesList.length === 0) {
      setFormError('Please select at least one car wash or detailing service.');
      return;
    }

    if (!preferredDate) {
      setFormError('Please select a preferred appointment date.');
      return;
    }

    const newId = `CZ-DEMO-${Math.floor(200 + Math.random() * 799)}`;
    const newRecord: SampleEnquiry = {
      id: newId,
      customerName: `${customerName.trim()} (Demo)`,
      phone: phone.trim(),
      vehicleType: selectedVehicle.label,
      vehicleModel: vehicleModel.trim() || `${selectedVehicle.label} (Unspecified Model)`,
      services: selectedServicesList.map((s) => s.title),
      preferredDate,
      timePreference: selectedTime.label,
      status: 'New Enquiry',
      notes: notes.trim() || 'Created from interactive booking enquiry preview.',
      isUserCreated: true,
    };

    onCreateSampleEnquiry(newRecord);
    setSubmittedEnquiryId(newId);
  };

  return (
    <section id="booking" className="py-20 lg:py-24 bg-[#121215] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#FACC15]">
            Interactive Enquiry &amp; WhatsApp Concept Preview
          </p>
          <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-tight text-white [text-wrap:balance]">
            Configure Your Vehicle &amp; Booking Enquiry
          </h2>
          <p className="text-[#CBD5E1] text-base leading-relaxed">
            Choose your vehicle type, services, and preferred date to preview a structured
            WhatsApp-style enquiry message and test logging a sample record into the management
            dashboard. No actual messages are sent and no real bookings are created.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Booking Enquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#09090B] metallic-hairline rounded-xl p-6 sm:p-8 space-y-8"
          >
            {/* Step 1: Vehicle Type Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-white flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#FACC15]" />
                  <span>01. Select Vehicle Type</span>
                </label>
                <span className="text-xs text-[#94A3B8]">{selectedVehicle.examples}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {VEHICLE_TYPES.map((vt) => {
                  const active = vt.id === vehicleTypeId;
                  return (
                    <button
                      key={vt.id}
                      type="button"
                      onClick={() => setVehicleTypeId(vt.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg transition-colors cursor-pointer text-center ${
                        active
                          ? 'bg-[#FACC15] text-[#09090B] font-semibold'
                          : 'bg-[#121215] text-[#CBD5E1] hover:text-white metallic-hairline'
                      }`}
                    >
                      <VehicleSilhouette id={vt.id} active={active} />
                      <span className="text-xs whitespace-nowrap">{vt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Service Multi-Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  02. Select Services ({selectedServicesList.length} chosen)
                </span>
                <span className="text-xs text-[#94A3B8]">Click to toggle</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES.map((srv) => {
                  const checked = selectedServiceIds.includes(srv.id);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => onToggleService(srv.id)}
                      aria-pressed={checked}
                      className={`flex items-start justify-between gap-3 p-3.5 rounded-lg text-left transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#FACC15]/10 border border-[#FACC15]/70 text-white'
                          : 'bg-[#121215] metallic-hairline text-[#CBD5E1] hover:border-white/25'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <span className="block text-xs font-mono text-[#FACC15]">
                          {srv.index} {srv.category}
                        </span>
                        <span className="block text-sm font-medium text-white leading-snug">
                          {srv.title}
                        </span>
                      </div>
                      <span
                        className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[#FACC15] text-[#09090B]'
                            : 'bg-[#09090B] border border-white/20 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Appointment Date & Time Preference */}
            <div className="space-y-4">
              <span className="block text-sm font-semibold text-white">
                03. Preferred Date &amp; Time Window
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#FACC15] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayDate()}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#121215] text-white metallic-hairline rounded-md focus:outline-none focus:border-[#FACC15] font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="vehicle-model"
                    className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Vehicle Make &amp; Model (Optional)
                  </label>
                  <input
                    id="vehicle-model"
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="e.g. Honda Civic, Toyota Corolla"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#121215] text-white placeholder:text-[#64748B] metallic-hairline rounded-md focus:outline-none focus:border-[#FACC15]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-[#CBD5E1] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
                    <span>Time Window Preference</span>
                  </span>
                  <span className="text-[11px] text-[#94A3B8]">
                    Preference only · Station hours confirmed by phone
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIME_PREFERENCES.map((tp) => {
                    const active = tp.id === timePreferenceId;
                    return (
                      <button
                        key={tp.id}
                        type="button"
                        onClick={() => setTimePreferenceId(tp.id)}
                        aria-pressed={active}
                        className={`px-3 py-2.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FACC15] text-[#09090B] font-semibold'
                            : 'bg-[#121215] text-[#CBD5E1] hover:text-white metallic-hairline'
                        }`}
                      >
                        {tp.label.replace(' Preference', '')}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Customer Details */}
            <div className="space-y-4">
              <span className="block text-sm font-semibold text-white">
                04. Contact Details (Local Demo Preview)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#121215] text-white placeholder:text-[#64748B] metallic-hairline rounded-md focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#121215] text-white placeholder:text-[#64748B] metallic-hairline rounded-md focus:outline-none focus:border-[#FACC15] font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention specific interior stains, swirl marks, or vehicle condition..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#121215] text-white placeholder:text-[#64748B] metallic-hairline rounded-md focus:outline-none focus:border-[#FACC15] resize-none"
                />
              </div>
            </div>

            {/* Validation / Confirmation Banner */}
            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-500/10 border border-red-500/30 text-sm text-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            {submittedEnquiryId && (
              <div
                role="status"
                className="p-4 rounded-md bg-emerald-500/10 border border-emerald-500/30 space-y-2"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <Check className="w-4 h-4" />
                  <span>
                    Sample Enquiry Logged ({submittedEnquiryId}) — Concept Demo Only
                  </span>
                </div>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  Your sample enquiry has been added to the Enquiry Management Dashboard below for
                  demonstration. No real message was transmitted.{' '}
                  <a href="#dashboard" className="text-[#FACC15] underline hover:text-[#FDE047]">
                    Inspect it in the Dashboard
                  </a>
                  .
                </p>
              </div>
            )}

            {/* Submit & Reset Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#09090B] bg-[#FACC15] hover:bg-[#FDE047] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                <span>Log Sample Enquiry</span>
              </button>

              <button
                type="button"
                onClick={handleResetForm}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#CBD5E1] hover:text-white bg-white/5 hover:bg-white/10 metallic-hairline rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Clear Form</span>
              </button>
            </div>
          </form>

          {/* Right Column: Live WhatsApp-Style Booking Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-[#0B141A] border border-white/15 rounded-xl overflow-hidden shadow-2xl">
              {/* WhatsApp-style Mock Top Header */}
              <div className="bg-[#202C33] px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/10">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#FACC15] text-[#09090B] font-display font-bold text-sm flex items-center justify-center shrink-0">
                    CZ
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {BUSINESS_INFO.name}
                    </p>
                    <p className="text-xs text-[#94A3B8] font-mono tabular-nums truncate">
                      {BUSINESS_INFO.whatsappNumberDisplay} · Concept Chat Preview
                    </p>
                  </div>
                </div>
                <MessageSquare className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
              </div>

              {/* Chat Canvas */}
              <div className="p-4 sm:p-5 space-y-4 studio-grid-bg min-h-[340px] flex flex-col justify-between">
                {/* Incoming Greeting Bubble */}
                <div className="max-w-[88%] bg-[#202C33] text-[#E9EDEF] rounded-lg rounded-tl-none p-3.5 text-xs sm:text-sm leading-relaxed space-y-1">
                  <p className="font-semibold text-[#FACC15]">
                    CAR ZONE SERVICE STATION (Concept Preview)
                  </p>
                  <p>
                    Configure your vehicle, services, and preferred date on the left to preview
                    your booking enquiry message live.
                  </p>
                </div>

                {/* Outgoing Live Customer Enquiry Bubble */}
                <div className="ml-auto max-w-[94%] w-full bg-[#005C4B] text-[#E9EDEF] rounded-lg rounded-tr-none p-4 space-y-2">
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[#E9EDEF]">
                    {formattedMessage}
                  </pre>
                  <div className="flex items-center justify-end gap-1.5 text-[11px] text-[#99BEB7] font-mono tabular-nums">
                    <span>Preview Draft</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Bottom Preview Action Bar */}
              <div className="bg-[#202C33] p-4 border-t border-white/10 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyPreview}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#09090B] bg-[#FACC15] hover:bg-[#FDE047] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied Enquiry Text</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Enquiry Text</span>
                      </>
                    )}
                  </button>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors whitespace-nowrap"
                  >
                    Call {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                  Concept Disclaimer: This WhatsApp-style card is an interactive UI preview only.
                  Submitting or copying does not send an automated WhatsApp message.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
