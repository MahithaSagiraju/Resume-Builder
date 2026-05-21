import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Layout from './components/layout/Layout';
import LoadingSpinner from './components/ui/LoadingSpinner';
import { useThemeEffect } from './hooks/useThemeEffect';
import { useTemplatePersistence } from './hooks/useTemplatePersistence';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const ResumeBuilderPage = lazy(() => import('./pages/ResumeBuilderPage'));
const TemplateGalleryPage = lazy(() => import('./pages/TemplateGalleryPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

const AppProviders = ({ children }) => {
  useThemeEffect();
  useTemplatePersistence();
  return children;
};

function App() {
  return (
    <Provider store={store}>
      <AppProviders>
        <BrowserRouter>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<LandingPage />} />
                <Route path="builder" element={<ResumeBuilderPage />} />
                <Route path="templates" element={<TemplateGalleryPage />} />
                <Route path="about" element={<AboutPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AppProviders>
    </Provider>
  );
}

export default App;
