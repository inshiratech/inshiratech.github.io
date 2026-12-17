import SeoGeoMetadata from '../components/SeoGeoMetadata';
import type { PageId } from '../types';
import { MotionConfig } from 'motion/react';
import { useRouter } from './lib/router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Projects from './pages/Projects';
import HomePage from './pages/Home';
import PlatformPage from './pages/Platform';
import AdvancedManufacturingPage from './pages/AdvancedManufacturing';
import SolutionsPage from './pages/Solutions';
import RolePage, { RoleSlug } from './pages/Role';
import IndustriesPage from './pages/Industries';
import CaseStudiesPage from './pages/CaseStudies';
import KnowledgeHubPage from './pages/KnowledgeHub';
import AboutPage from './pages/About';
import ContactPage from '../pages/Contact';
import LegalPage from './pages/Legal';


export default function App() {
  const { path, navigate } = useRouter();

  const resourceMatch = path.match(/^\/resources\/([^/]+)\/$/);
  const articleSlug = resourceMatch ? resourceMatch[1] : null;

  const pageId = (articleSlug ? 'resources' : path.replace(/^\/|\/$/g, '') || 'home') as PageId;

  const renderPage = () => {
    if (path === '/projects/') return <Projects />;
    if (path === '/platform/') return <PlatformPage onNavigate={navigate} />;
    if (path === '/advanced-manufacturing/') return <AdvancedManufacturingPage />;
    if (path === '/solutions/') return <SolutionsPage onNavigate={navigate} />;
    if (
      path === '/solutions/plant-managers/' ||
      path === '/solutions/ci-engineers/' ||
      path === '/solutions/operations-directors/'
    ) {
      const role = path.slice(1, -1) as RoleSlug;
      return <RolePage role={role} onNavigate={navigate} />;
    }
    if (path === '/industries/') return <IndustriesPage onNavigate={navigate} />;
    if (path === '/case-studies/') return <CaseStudiesPage onNavigate={navigate} />;
    if (path === '/resources/' || articleSlug) {
      return <KnowledgeHubPage activeSlug={articleSlug} onNavigate={navigate} />;
    }
    if (path === '/about/') return <AboutPage onNavigate={navigate} />;
    if (path === '/contact/') return <ContactPage />;
    if (path === '/privacy/' || path === '/privacy.html/') return <LegalPage type="privacy" />;
    if (path === '/terms/' || path === '/terms.html/') return <LegalPage type="terms" />;
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <SeoGeoMetadata pageId={pageId} subTopic={articleSlug ?? undefined} />
      <div className="flex min-h-screen flex-col bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#22C55E] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#041019]"
        >
          Skip to main content
        </a>
        <Navbar currentPath={path} onNavigate={navigate} />
        <main id="main-content" className="flex-1">
          {path === '/contact/' ? <div className="min-h-screen bg-navy-900 text-white">{renderPage()}</div> : renderPage()}
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
