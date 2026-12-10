import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/home/Header';
import { ContactFooter } from '@/components/home/ContactFooter';
import { PrivacyPolicyModal } from '@/components/home/PrivacyPolicyModal';

export function PublicLayout() {
  const [isPrivacyPolicyOpen, setIsPrivacyPolicyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <Outlet />

      <ContactFooter onPrivacyPolicyClick={() => setIsPrivacyPolicyOpen(true)} />

      <PrivacyPolicyModal
        isOpen={isPrivacyPolicyOpen}
        onClose={() => setIsPrivacyPolicyOpen(false)}
      />
    </div>
  );
}
