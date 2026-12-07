import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import HowItWorksPage from './pages/HowItWorksPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import SafetyResourcesPage from './pages/SafetyResourcesPage.jsx'
import TopicsDirectoryPage from './pages/resources/TopicsDirectoryPage.jsx'
import LearningModulesPage from './pages/resources/LearningModulesPage.jsx'
import SafetyGuidesPage from './pages/resources/SafetyGuidesPage.jsx'
import HelplinesPage from './pages/resources/HelplinesPage.jsx'
import AwarenessArticlesPage from './pages/resources/AwarenessArticlesPage.jsx'
import DownloadsPage from './pages/resources/DownloadsPage.jsx'
import SafetyTopicDetailPage from './pages/SafetyTopicDetailPage.jsx'
import SafetyModuleDetailPage from './pages/SafetyModuleDetailPage.jsx'
import SafetyGuideDetailPage from './pages/SafetyGuideDetailPage.jsx'
import SafetyArticleDetailPage from './pages/SafetyArticleDetailPage.jsx'
import PersonalSafetyPage from './pages/topics/PersonalSafetyPage.jsx'
import GoodTouchBadTouchPage from './pages/topics/GoodTouchBadTouchPage.jsx'
import OnlineHarassmentPage from './pages/topics/OnlineHarassmentPage.jsx'
import LegalRightsPage from './pages/topics/LegalRightsPage.jsx'
import SelfDefensePage from './pages/topics/SelfDefensePage.jsx'
import MentalHealthPage from './pages/topics/MentalHealthPage.jsx'
import StudentSafetyPage from './pages/topics/StudentSafetyPage.jsx'
import WorkplaceSafetyPage from './pages/topics/WorkplaceSafetyPage.jsx'
import TravelSafetyPage from './pages/topics/TravelSafetyPage.jsx'
import HomeSafetyPage from './pages/topics/HomeSafetyPage.jsx'
import SakhiCirclePage from './pages/SakhiCirclePage.jsx'
import SupportDirectoryPage from './pages/SupportDirectoryPage.jsx'
import GetHelpPage from './pages/GetHelpPage.jsx'
import ComplaintDraftPage from './pages/gethelp/ComplaintDraftPage.jsx'
import OfficialPortalsPage from './pages/gethelp/OfficialPortalsPage.jsx'
import EmergencyAssistancePage from './pages/gethelp/EmergencyAssistancePage.jsx'
import EvidenceGuidePage from './pages/gethelp/EvidenceGuidePage.jsx'
import ProblemsDirectoryPage from './pages/gethelp/ProblemsDirectoryPage.jsx'
import ProblemDetailPage from './pages/gethelp/ProblemDetailPage.jsx'
import AdminDashboardPage from './pages/admin/AdminDashboardPage.jsx'
import RoutePlaceholder from './components/RoutePlaceholder.jsx'
import { Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { ShieldAlert } from 'lucide-react'
import { useAppContext } from './context/AppContext.jsx'

function ProtectedSakhiCircleRoute({ initialSection = 'feed' }) {
  const { authSession } = useAppContext()

  if (!authSession?.token) {
    return <Navigate to="/login" replace />
  }

  return <SakhiCirclePage initialSection={initialSection} />
}

function ProtectedAdminRoute() {
  const { authSession } = useAppContext()

  if (!authSession?.token) {
    return <Navigate to="/login" replace />
  }

  if (authSession.role !== 'ADMIN') {
    return (
      <div className="min-h-screen flex flex-col bg-lavender-50 text-navy-900">
        <Navbar />
        <main className="flex-1 max-w-xl mx-auto px-4 py-16 flex items-center justify-center">
          <div className="w-full rounded-3xl bg-white border border-lavender-200 shadow-soft p-8 text-center space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-red-50 border border-red-200 text-red-600 mx-auto flex items-center justify-center">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-purple-900">Admin Access Required</h1>
            <p className="text-sm text-navy-600">
              This route is restricted to authenticated SafeConnect Administrators only. Standard user accounts cannot access the Admin Console.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold"
              >
                Return to Home
              </Link>
              <Link
                to="/sakhicircle"
                className="px-5 py-2.5 rounded-xl border border-lavender-300 text-purple-800 hover:bg-lavender-50 text-xs sm:text-sm font-bold"
              >
                Open SakhiCircle
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return <AdminDashboardPage />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />

      {/* Safety Resources Main Hub & Dedicated Section Pages */}
      <Route path="/safety-resources" element={<SafetyResourcesPage />} />
      <Route path="/safety-resources/topics" element={<TopicsDirectoryPage />} />
      <Route path="/safety-resources/learning" element={<LearningModulesPage />} />
      <Route path="/safety-resources/guides" element={<SafetyGuidesPage />} />
      <Route path="/safety-resources/helplines" element={<HelplinesPage />} />
      <Route path="/safety-resources/articles" element={<AwarenessArticlesPage />} />
      <Route path="/safety-resources/downloads" element={<DownloadsPage />} />

      {/* Dedicated 10 Topic Detail Pages */}
      <Route path="/safety-resources/personal-safety" element={<PersonalSafetyPage />} />
      <Route path="/safety-resources/good-touch-bad-touch" element={<GoodTouchBadTouchPage />} />
      <Route path="/safety-resources/online-harassment" element={<OnlineHarassmentPage />} />
      <Route path="/safety-resources/legal-rights" element={<LegalRightsPage />} />
      <Route path="/safety-resources/self-defense" element={<SelfDefensePage />} />
      <Route path="/safety-resources/mental-health" element={<MentalHealthPage />} />
      <Route path="/safety-resources/student-safety" element={<StudentSafetyPage />} />
      <Route path="/safety-resources/workplace-safety" element={<WorkplaceSafetyPage />} />
      <Route path="/safety-resources/travel-safety" element={<TravelSafetyPage />} />
      <Route path="/safety-resources/home-safety" element={<HomeSafetyPage />} />

      {/* Individual Module, Guide, Article & Legacy Redirect Routes */}
      <Route path="/safety-resources/topics/:slug" element={<SafetyTopicDetailPage />} />
      <Route path="/safety-resources/modules/:slug" element={<SafetyModuleDetailPage />} />
      <Route path="/safety-resources/guides/:slug" element={<SafetyGuideDetailPage />} />
      <Route path="/safety-resources/articles/:slug" element={<SafetyArticleDetailPage />} />
      <Route path="/learning" element={<Navigate to="/safety-resources" replace />} />

      {/* Get Help Hub & Prioritized Sub-Pages */}
      <Route path="/get-help" element={<GetHelpPage />} />
      <Route path="/get-help/complaint-draft" element={<ComplaintDraftPage />} />
      <Route path="/complaint-draft" element={<ComplaintDraftPage />} />
      <Route path="/get-help/official-portals" element={<OfficialPortalsPage />} />
      <Route path="/get-help/emergency" element={<EmergencyAssistancePage />} />
      <Route path="/get-help/evidence-guide" element={<EvidenceGuidePage />} />
      <Route path="/get-help/problems" element={<ProblemsDirectoryPage />} />
      <Route path="/get-help/problems/:slug" element={<ProblemDetailPage />} />
      <Route path="/support" element={<SupportDirectoryPage />} />
      <Route path="/sakhicircle" element={<ProtectedSakhiCircleRoute initialSection="feed" />} />
      <Route path="/sakhicircle/feed" element={<Navigate to="/sakhicircle" replace />} />
      <Route path="/sakhicircle/ask/*" element={<Navigate to="/sakhicircle" replace />} />
      <Route path="/sakhicircle/stories" element={<Navigate to="/sakhicircle" replace />} />
      <Route path="/sakhicircle/profile" element={<ProtectedSakhiCircleRoute initialSection="profile" />} />
      <Route path="/sakhicircle/saved" element={<ProtectedSakhiCircleRoute initialSection="saved" />} />
      <Route path="/sakhicircle/notifications" element={<ProtectedSakhiCircleRoute initialSection="notifications" />} />
      <Route path="/sakhicircle/guidelines" element={<ProtectedSakhiCircleRoute initialSection="guidelines" />} />
      <Route path="/admin" element={<ProtectedAdminRoute />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
