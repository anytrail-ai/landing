import { ArrowRight } from 'lucide-react'
import Benefits from '../components/Benefits'
import Problem from '../components/Problem'
import HowItWorks from '../components/HowItWorks'
import CtaLink from '../components/CtaLink'
import ArWorkflowDemo from '../components/platform/ArWorkflowDemo'
import ArCustomerStory from '../components/platform/ArCustomerStory'
import ArPortals from '../components/platform/ArPortals'
import Rollout from '../components/platform/Rollout'
import FinalCta from '../components/platform/FinalCta'
import { useLanguage } from '../i18n/useLanguage'
import { useReveal } from '../hooks/useReveal'
import '../components/Hero.css'
import '../components/platform/platform.css'
import './ArLanding.css'

export default function ArLanding() {
  useReveal()
  const { copy } = useLanguage()
  const rollout = {
    ...copy.platform.rollout,
    ...copy.arDemo.implementation,
    permissions: { ...copy.platform.rollout.permissions, rows: copy.arDemo.implementation.permissions },
  }

  return (
    <>
      <section className="hero phero phero--cream arhero">
        <div className="hero__inner">
          <div className="phero__top">
            <h1 className="hero__title">{copy.hero.title}</h1>
            <p className="hero__subtitle">{copy.hero.subtitle}</p>
            <div className="hero__actions">
              <CtaLink className="hero__cta" location="ar_hero">{copy.platform.hero.cta}<ArrowRight size={18} aria-hidden="true" /></CtaLink>
            </div>
          </div>
          <ArWorkflowDemo />
          <ArPortals />
        </div>
      </section>
      <div className="ar-landing-sections">
        <ArCustomerStory />
        <Benefits />
        <Problem />
        <HowItWorks compact />
        <Rollout copy={rollout} />
      </div>
      <FinalCta />
    </>
  )
}
