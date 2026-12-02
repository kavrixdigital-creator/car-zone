import { useState } from 'react';
import {
  EnquiryStatus,
  INITIAL_SAMPLE_ENQUIRIES,
  SampleEnquiry,
} from './data/carZoneData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterComparison } from './components/BeforeAfterComparison';
import { GallerySection } from './components/GallerySection';
import { BookingAndWhatsAppSection } from './components/BookingAndWhatsAppSection';
import { EnquiryDashboard } from './components/EnquiryDashboard';
import { LocationContactFooter } from './components/LocationContactFooter';
import { FloatingContactButton } from './components/FloatingContactButton';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'snow-foam-wash',
  ]);
  const [sampleEnquiries, setSampleEnquiries] = useState<SampleEnquiry[]>(
    INITIAL_SAMPLE_ENQUIRIES
  );

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleCreateSampleEnquiry = (enquiry: SampleEnquiry) => {
    setSampleEnquiries((prev) => [enquiry, ...prev]);
  };

  const handleUpdateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setSampleEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleDeleteUserSample = (id: string) => {
    setSampleEnquiries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetSamples = () => {
    setSampleEnquiries(INITIAL_SAMPLE_ENQUIRIES);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
        />
        <BeforeAfterComparison />
        <GallerySection />
        <BookingAndWhatsAppSection
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onCreateSampleEnquiry={handleCreateSampleEnquiry}
        />
        <EnquiryDashboard
          enquiries={sampleEnquiries}
          onUpdateStatus={handleUpdateEnquiryStatus}
          onDeleteUserSample={handleDeleteUserSample}
          onResetSamples={handleResetSamples}
        />
      </main>

      <LocationContactFooter />
      <FloatingContactButton />
    </div>
  );
}
