import { useState } from 'react'
import { FileText, Receipt, Truck } from 'lucide-react'
import ModuleScene from './ModuleScene'
import { useLanguage } from '../../i18n/useLanguage'
import { track } from '../../analytics'

const ICONS = { portals: FileText, deductions: Receipt, receipts: Truck }

export default function ArWorkflowDemo() {
  const { copy, lang } = useLanguage()
  const c = copy.arDemo
  const [active, setActive] = useState(0)
  const current = c.workflows[active]
  const portalScene = copy.platform.modules.items.find((m) => m.id === 'ar').scene
  const scene = { ...(current.scene ?? portalScene), pause: c.pause, play: c.play }

  function choose(index) {
    setActive(index)
    track('ar_demo_workflow', { workflow: c.workflows[index].id, lang })
  }

  function navigate(event, index) {
    const last = c.workflows.length - 1
    const next = event.key === 'ArrowRight' ? (index + 1) % (last + 1)
      : event.key === 'ArrowLeft' ? (index + last) % (last + 1)
        : event.key === 'Home' ? 0 : event.key === 'End' ? last : null
    if (next === null) return
    event.preventDefault()
    choose(next)
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next].focus()
  }

  return (
    <div className="ar-demo" id="ar-product">
      <div className="ar-demo__header">
        <span className="ar-demo__brand"><img src="/anytrail-mark.png" alt="" width="20" height="22" />{c.title}</span>
      </div>
      <div className="ar-demo__tabs" role="tablist" aria-label={c.tabsLabel}>
        {c.workflows.map((workflow, index) => {
          const Icon = ICONS[workflow.id]
          return <button key={workflow.id} type="button" role="tab" id={`ar-demo-tab-${workflow.id}`} aria-controls="ar-demo-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => choose(index)} onKeyDown={(event) => navigate(event, index)}>
            <Icon size={16} aria-hidden="true" /><span>{workflow.label}</span>
          </button>
        })}
      </div>
      <div id="ar-demo-panel" role="tabpanel" aria-labelledby={`ar-demo-tab-${current.id}`}>
        <ModuleScene key={current.id} id={current.sceneId} scene={scene} stepsLabel={c.stepsLabel} playbackControls />
      </div>
    </div>
  )
}
