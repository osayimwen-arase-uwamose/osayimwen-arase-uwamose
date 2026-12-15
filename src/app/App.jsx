import { Route, Routes } from 'react-router-dom';
import SiteLayout from '@/shared/layout/SiteLayout.jsx';
import { PurchaseProvider } from '@/features/purchase/context/PurchaseProvider.jsx';
import LandingPage from '@/features/landing/pages/LandingPage.jsx';
import ServicesPage from '@/features/services/pages/ServicesPage.jsx';
import ServiceDetailsPage from '@/features/services/pages/ServiceDetailsPage.jsx';
import ProjectsPage from '@/features/projects/pages/ProjectsPage.jsx';
import ProjectDetailsPage from '@/features/projects/pages/ProjectDetailsPage.jsx';
import ProblemsPage from '@/features/problems/pages/ProblemsPage.jsx';
import CheckoutPage from '@/features/purchase/pages/CheckoutPage.jsx';
import NotFoundPage from './NotFoundPage.jsx';

export default function App() {
  return (
    <PurchaseProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailsPage />} />
          <Route path="services/:slug/projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="problems" element={<ProblemsPage />} />
          <Route path="checkout/:slug" element={<CheckoutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </PurchaseProvider>
  );
}
