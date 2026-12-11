import { createBrowserRouter } from 'react-router-dom';
import { Suspense, lazy } from 'react';

// Layout Imports
import { AppLayout } from '../components/layouts/AppLayout';
import { AuthLayout } from '../components/layouts/AuthLayout';
import { PublicLayout } from '../components/layouts/PublicLayout';

// Security Guard Import
import { PrivateRoute } from '../components/PrivateRoute';
import { PageLoading as Loading } from '../components/common/PageLoading';

// --- Lazy Loading Pages ---

// Public & Auth
const Home = lazy(() => import('../pages/Home/index'));
const Catalog = lazy(() => import('../pages/Catalog/index'));
const Contact = lazy(() => import('../pages/Contact/index'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy/index'));
const Login = lazy(() => import('../pages/Login/index'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword/index'));
const ResetPassword = lazy(() => import('../pages/ResetPassword/index'));
const ChangePassword = lazy(() => import('../pages/ChangePassword/index'));
const NotFound = lazy(() => import('../pages/NotFound/index'));

// Admin / System Pages
const Dashboard = lazy(() => import('../pages/Dashboard/GeneralDashboard'));
const LocalDashboard = lazy(() => import('../pages/Dashboard/LocalDashboard'));
const Users = lazy(() => import('../pages/Users/index')); 
const Stores = lazy(() => import('../pages/Stores/index'));
const ClientPage = lazy(() => import('../pages/Clients/index')); 
const Rentals = lazy(() => import('../pages/Rentals/index'));

// === CATEGORIES ===
const Categories = lazy(() => import('../pages/Categories/index'));
const CategoryForm = lazy(() => import('../pages/CategoryForm/index'));

// === PRODUCTS ===
const Products = lazy(() => import('../pages/Products/index'));
const ProductForm = lazy(() => import('../pages/ProductForm/index'));

// === CLIENTS ===
const Customers = lazy(() => import('../pages/Customers/index'));

// === SHOWROOM  ===
const Showroom = lazy(() => import('../pages/Showroom/index')); 

export const router = createBrowserRouter([
  // 1. PUBLIC ROUTES (LANDING, CATALOG AND CONTACT)
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        )
      },
      {
        path: "/home",
        element: (
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        )
      },
      {
        path: "/colecao",
        element: (
          <Suspense fallback={<Loading />}>
            <Catalog />
          </Suspense>
        )
      },
      {
        path: "/contato",
        element: (
          <Suspense fallback={<Loading />}>
            <Contact />
          </Suspense>
        )
      },
      {
        path: "/privacy-policy",
        element: (
          <Suspense fallback={<Loading />}>
            <PrivacyPolicy />
          </Suspense>
        )
      },
      {
        path: "/politica-de-privacidade",
        element: (
          <Suspense fallback={<Loading />}>
            <PrivacyPolicy />
          </Suspense>
        )
      }
    ]
  },

  // 2. AUTHENTICATION ROUTES
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: (<Suspense fallback={<Loading />}><Login /></Suspense>)
      },
      {
        path: "forgot-password",
        element: (<Suspense fallback={<Loading />}><ForgotPassword /></Suspense>)
      },
      {
        path: "reset-password/:token",
        element: (<Suspense fallback={<Loading />}><ResetPassword /></Suspense>)
      },
      {
        path: "change-password",
        element: (<Suspense fallback={<Loading />}><ChangePassword /></Suspense>)
      }
    ]
  },

  // 3. PRIVATE SYSTEM ROUTES
  {
    element: <PrivateRoute />, 
    children: [
      {
        element: <AppLayout />, 
        children: [
          
          // --- MANAGEMENT AREA (Admin and Owner) ---
          {
            element: <PrivateRoute allowedRoles={['admin', 'owner']} />,
            children: [
              {
                path: "/dashboard", 
                element: (<Suspense fallback={<Loading />}><Dashboard /></Suspense>)
              }
            ]
          },

          // --- STORE DASHBOARD (Admin and Local Manager) ---
          {
            element: <PrivateRoute allowedRoles={['admin', 'local_manager']} />,
            children: [
              {
                path: "/dashboard/local",
                element: (<Suspense fallback={<Loading />}><LocalDashboard /></Suspense>)
              }
            ]
          },

          // --- ADMINISTRATIVE AREA (Admin Only) ---
          {
            element: <PrivateRoute allowedRoles={['admin', 'owner']} />,
            children: [
              {
                path: "/users", 
                element: (<Suspense fallback={<Loading />}><Users /></Suspense>)
              },
              {
                path: "/stores", 
                element: (<Suspense fallback={<Loading />}><Stores /></Suspense>)
              }
            ]
          },

          // --- OPERATIONAL AREA (Admin, Owner, Local Manager, Attendant) ---
          
          {
            element: <PrivateRoute allowedRoles={['admin', 'owner', 'local_manager', 'attendant']} />,
            children: [
              {
                path: "/rentals", 
                element: (<Suspense fallback={<Loading />}><Rentals /></Suspense>)
              },

              // === CLIENTES ===
              {
                path: "/customers",
                element: (
                  <Suspense fallback={<Loading />}>
                    <Customers />
                  </Suspense>
                )
              },
              // ========================================
              
              // === SHOWROOM ===
              {
                path: "/showroom",
                element: (
                  <Suspense fallback={<Loading />}>
                    <Showroom />
                  </Suspense>
                )
              },

              // === CATEGORIES ROUTES ===
              {
                path: "/categories",
                element: (<Suspense fallback={<Loading />}><Categories /></Suspense>)
              },
              {
                path: "/categories/new",
                element: (<Suspense fallback={<Loading />}><CategoryForm /></Suspense>)
              },
              {
                path: "/categories/edit/:id",
                element: (<Suspense fallback={<Loading />}><CategoryForm /></Suspense>)
              },
              // === PRODUCTS ROUTES ===
              {
                path: "/products",
                element: (<Suspense fallback={<Loading />}><Products /></Suspense>)
              },
              {
                path: "/products/new",
                element: (<Suspense fallback={<Loading />}><ProductForm /></Suspense>)
              },
              {
                path: "/products/edit/:id",
                element: (<Suspense fallback={<Loading />}><ProductForm /></Suspense>)
              }
            ]
          },

          // --- CUSTOMER AREA ---
          {
            element: <PrivateRoute allowedRoles={['customer']} />,
            children: [
              {
                path: "/client-area", 
                element: (<Suspense fallback={<Loading />}><ClientPage /></Suspense>)
              }
            ]
          }                 
        ]
      }
    ]
  },

  // 4. 404 CATCH-ALL
  {
    path: "*",
    element: (
      <Suspense fallback={<Loading />}>
        <NotFound />
      </Suspense>
    )
  }
]);

export default router;