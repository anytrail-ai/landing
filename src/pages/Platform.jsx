import PlatformHero from '../components/platform/PlatformHero'
import TrustedBy from '../components/platform/TrustedBy'
import { Modules } from '../components/platform/PlatformSections'
import Layers from '../components/platform/Layers'
import Rollout from '../components/platform/Rollout'
import Results from '../components/platform/Results'
import Faq from '../components/platform/Faq'
import FinalCta from '../components/platform/FinalCta'
import { useReveal } from '../hooks/useReveal'

// The site root: the hero with the app, who already uses it, the platform's
// modules, how the platform is put together, the results, the FAQ, and a
// last call to action. The CRM (/crm) and AP + AR (/ar) sites sit
// behind it.
function Platform() {
  useReveal()

  return (
    <>
      <PlatformHero />
      <TrustedBy />
      <Modules />
      <Layers />
      <Rollout />
      <Results />
      <Faq />
      <FinalCta />
    </>
  )
}

export default Platform
