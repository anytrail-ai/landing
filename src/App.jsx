import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ArLanding from './pages/ArLanding'
import Platform from './pages/Platform'
import Overview from './pages/Overview'
import Integrations from './pages/Integrations'
import Erp from './pages/Erp'
import Thanks from './pages/Thanks'
import Demo from './pages/Demo'
import BookDemo from './pages/BookDemo'
import NotFit from './pages/NotFit'
import InboundDemo from './pages/InboundDemo'
import Schedule from './pages/Schedule'
import Privacy from './pages/Privacy'
import QuoteDemo from './pages/QuoteDemo'
import SupplierPrice from './pages/SupplierPrice'
import SiniestrosDemo from './pages/SiniestrosDemo'
import CeldasDemo from './pages/CeldasDemo'
import GrubpakDemo from './pages/GrubpakDemo'
import WhatsappGuide from './pages/WhatsappGuide'
import ClusterPage from './components/ClusterPage'
import CaseStudy from './pages/CaseStudy'
import InfoPage from './pages/InfoPage'
import About from './pages/About'
import { LanguageProvider } from './i18n/LanguageContext'
import './App.css'

// Cluster pages are all the same component reading a different copy block, so
// they are registered as thunks rather than as separate page modules.
const PAGES = {
  home: Platform,
  overview: Overview,
  integrations: Integrations,
  erp: Erp,
  arHome: ArLanding,
  crmHome: Home,
  crmSchedule: Schedule,
  crmThanks: Thanks,
  thanks: Thanks,
  demo: Demo,
  bookDemo: BookDemo,
  fitCheck: BookDemo,
  notFit: NotFit,
  inboundDemo: InboundDemo,
  schedule: Schedule,
  privacy: () => <Privacy copyKey="privacy" />,
  terms: () => <Privacy copyKey="terms" />,
  privacyCopilot: () => <Privacy copyKey="privacyCopilot" />,
  quoteDemo: QuoteDemo,
  supplierPrice: SupplierPrice,
  siniestrosDemo: SiniestrosDemo,
  celdasDemo: CeldasDemo,
  grubpakDemo: GrubpakDemo,
  whatsappGuide: WhatsappGuide,
  metaGuide: () => (
    <WhatsappGuide copyKey="metaGuide" assets="/guias/anuncios-meta" />
  ),
  speedToLead: () => <ClusterPage copyKey="speedToLead" />,
  manufacturingCrm: () => <ClusterPage copyKey="manufacturingCrm" />,
  rfqAutomation: () => <ClusterPage copyKey="rfqAutomation" />,
  portalAutomation: () => <ClusterPage copyKey="portalAutomation" />,
  deductionsManagement: () => <ClusterPage copyKey="deductionsManagement" />,
  deliveryReceipts: () => <ClusterPage copyKey="deliveryReceipts" />,
  caseEnersafety: () => <CaseStudy copyKey="caseEnersafety" />,
  caseHidrorey: () => <CaseStudy copyKey="caseHidrorey" />,
  caseGrubpak: () => <CaseStudy copyKey="caseGrubpak" />,
  caseIppsa: () => <CaseStudy copyKey="caseIppsa" />,
  about: About,
  agents: () => <InfoPage copyKey="agents" />,
  partners: () => <InfoPage copyKey="partners" />,
  caseStudies: () => <InfoPage copyKey="caseStudies" />,
}

// Pages that fill the window and bring their own header: the app-like demos,
// and the book-a-demo page, which has a slim bar of its own.
const FULLSCREEN_PAGES = ['siniestrosDemo', 'celdasDemo', 'grubpakDemo', 'bookDemo', 'fitCheck']

function App({ lang = 'en', page = 'home' }) {
  const Page = PAGES[page] ?? Platform

  if (FULLSCREEN_PAGES.includes(page)) {
    return (
      <LanguageProvider lang={lang} page={page}>
        <Page />
      </LanguageProvider>
    )
  }

  return (
    <LanguageProvider lang={lang} page={page}>
      <Navbar />
      <main>
        <Page />
      </main>
      <Footer />
    </LanguageProvider>
  )
}

export default App
