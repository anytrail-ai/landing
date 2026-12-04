import PlatformHero from '../components/platform/PlatformHero'
import TrustedBy from '../components/platform/TrustedBy'
import { Modules } from '../components/platform/PlatformSections'
import Layers from '../components/platform/Layers'
import Rollout from '../components/platform/Rollout'
import Results from '../components/platform/Results'
import { useReveal } from '../hooks/useReveal'

// The site root: the hero with the app, who already uses it, the platform's
// modules, how the platform is put together, and the results to close. The
// CRM (/crm) and AP + AR (/ar) sites sit behind it.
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
    </>
  )
}

export default Platform
