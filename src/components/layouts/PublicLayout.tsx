import { Outlet } from 'react-router-dom';
import { Header } from '@/components/home/Header';
import { ContactFooter } from '@/components/home/ContactFooter';

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      <Outlet />

      <ContactFooter />
    </div>
  );
}
