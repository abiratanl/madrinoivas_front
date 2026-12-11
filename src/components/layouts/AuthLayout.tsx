import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/common/Footer';

export const AuthLayout = () => {
  return (
    <div className="auth-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};