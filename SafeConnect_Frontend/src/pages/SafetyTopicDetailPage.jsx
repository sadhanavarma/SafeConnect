import { Navigate, useParams } from 'react-router-dom'
import TopicPageLayout from '../components/resources/TopicPageLayout.jsx'
import { LEGACY_SLUG_REDIRECTS } from '../data/safetyTopicsData'

function SafetyTopicDetailPage() {
  const { slug } = useParams()
  const canonicalRoute = LEGACY_SLUG_REDIRECTS[slug]

  if (canonicalRoute && canonicalRoute !== `/safety-resources/topics/${slug}`) {
    return <Navigate to={canonicalRoute} replace />
  }

  return <TopicPageLayout slug={slug} />
}

export default SafetyTopicDetailPage
