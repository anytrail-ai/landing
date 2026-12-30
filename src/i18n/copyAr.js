import { PLATFORM_COPY } from './copyPlatform.js'

// The AR acquisition funnel. Product descriptions come from the founder's
// current scope; customer outcomes belong in case studies only when sourced.
export const AR_WORKFLOW_PAGES = ['portalAutomation', 'deductionsManagement', 'deliveryReceipts']

export const AR_COPY = {
  en: {
    meta: {
      title: 'Customer AP Portal Automation for Distributors | Anytrail',
      description: 'Manage invoice submissions, portal rejections, deductions and delivery documents across customer AP portals. See the Anytrail accounts receivable workflow.',
      ogLocale: 'en_US',
    },
    navbar: { cta: 'Book demo' },
    customerStory: {
      label: 'Customer results',
      title: 'Enersafety cut DSO from 39 to 31 days.',
      body: 'Anytrail checks invoices and supporting documents against each customer’s requirements, then automates the uploads to their portals.',
      metrics: [
        { label: 'Days sales outstanding (DSO)', value: '39 → 31' },
        { label: 'Invoice rejection rate', value: '12% → 2%' },
      ],
      period: 'DSO: October–December 2026 compared with Enersafety’s historical DSO before Anytrail.',
      link: 'Read Enersafety’s story',
    },
    hero: {
      title: 'Get invoices through your customers’ payment process.',
      subtitle: 'Anytrail brings customer portal work, deductions and delivery documents into your accounts receivable workflow. Give each invoice blocker an owner, the supporting evidence and a next step.',
      cta: 'See the AR workflow',
      ctaNote: 'A 30-minute walkthrough for AR, credit and finance teams. Bring one invoice blocked by a portal, a deduction or a missing delivery receipt.',
    },
    benefits: {
      label: 'Accounts receivable', title: 'Work through the reasons an invoice is not ready to pay.',
      items: [
        { title: 'Customer portal automation', body: 'Keep submission requirements, acceptance status and rejection reasons with the invoice, so the team knows what needs attention.' },
        { title: 'Deductions management', body: 'Bring a short payment, its reason and the supporting documents together. Give the investigation and next action a clear owner.' },
        { title: 'Delivery receipts from third parties', body: 'Coordinate with logistics providers to get the delivery evidence the customer requires, and attach it to the right invoice.' },
      ],
    },
    problem: {
      label: 'Before the payment', title: 'A reminder cannot supply a missing document.',
      intro: 'The balance in the ERP does not explain every hold on an invoice. The next action may sit with billing, a customer, a warehouse or a carrier.',
      stats: [], groups: [
        { label: 'Getting the invoice accepted', leaks: [
          { title: 'A portal has rejected the submission', body: 'Identify the missing field or attachment, correct the package and keep the acceptance status with the invoice.' },
          { title: 'The carrier has the delivery evidence', body: 'Track who needs to supply the receipt and whether the returned document matches the shipment and invoice.' },
        ] },
        { label: 'Resolving what remains unpaid', leaks: [
          { title: 'The customer has deducted part of the payment', body: 'Keep the deduction reason, disputed amount, evidence and response together instead of reconstructing them from email.' },
          { title: 'The next action has no clear owner', body: 'Separate a document request, a dispute and a payment follow-up, so the right person can act.' },
        ] },
      ],
    },
    how: {
      stepLabel: 'Step', label: 'How it works', title: 'From your ERP to a complete invoice package.',
      intro: 'Bring invoices, customer requirements and supporting documents into one workflow. See what is ready, what is missing and what happens next.',
      entriesLabel: 'Who this is for',
      entries: [
        { title: 'AR, credit and billing teams', body: 'You manage customer portals, short payments and the documents required before an invoice can be accepted.' },
        { title: 'Finance leaders at distributors and wholesalers', body: 'You want a clear view of the work behind the receivables balance and the people responsible for resolving it.' },
      ],
      sharedLabel: 'The connected workflow',
      steps: [
        { title: 'Connect the invoice', body: 'Start with the invoice and customer record from your ERP, together with the customer’s payment requirements.' },
        { title: 'Gather the evidence', body: 'Bring portal responses, deduction details and delivery receipts from logistics into the same record.' },
        { title: 'Move the invoice forward', body: 'Prepare the submission, resolve the exception or put the complete case in front of the person who can act.' },
      ],
    },
    different: {
      label: 'How it fits', title: 'Connect the work around your receivables ledger.', usLabel: 'Anytrail',
      intro: 'Bring customer portal work, deduction handling and third-party documents into an AR workflow with a clear owner and next action.',
      comparisons: [
        { label: 'Your ERP', body: 'Keep the invoice, customer and receivables records in the system your team already runs.' },
        { label: 'Customer AP portals', body: 'Meet each customer’s submission requirements and follow what happens after an invoice is sent.' },
        { label: 'Logistics and other third parties', body: 'Get the receipts and supporting evidence needed to complete a customer’s invoice package.' },
      ],
    },
    closing: PLATFORM_COPY.en.finalCta,
    whatsapp: { cta: 'Or ask us on WhatsApp', prefill: 'Hi, I’d like to discuss accounts receivable: customer portals, deductions or delivery receipts.' },
    footer: { tagline: 'Accounts receivable automation for distributors and wholesalers.', linksLabel: 'AR workflows' },
    schedule: {
      meta: { title: 'Book an Accounts Receivable Walkthrough | Anytrail', description: 'Review customer portal automation, deductions and delivery receipts in a 30-minute Anytrail accounts receivable walkthrough.', ogLocale: 'en_US' },
      title: 'Bring one invoice blocker to the walkthrough',
      intro: 'Thirty minutes, by video, for AR, credit and finance teams. Use an anonymized invoice to review the portal, deduction or document work that needs attention.',
      bullets: ['Trace a portal rejection, short payment or missing delivery receipt.', 'See the workflow, evidence and approvals involved.', 'Discuss the portals, ERP and third parties to connect first.'],
      formNote: 'Which portal, deduction or delivery-document task is holding you up? (optional)',
    },
    thanks: { meta: { title: 'Walkthrough confirmed | Anytrail', description: 'Your Anytrail walkthrough is booked.', ogLocale: 'en_US' }, title: 'Your walkthrough is booked.', body: 'Bring one workflow you want to improve: a portal issue, a deduction, a missing receipt or a sales and operations task. We will walk through it together.', demoLead: 'While you wait, explore the platform:', demoCta: 'Explore the platform', back: 'Back to Anytrail' },
  },
  es: {
    meta: { title: 'Automatización de Portales de Cobro | Anytrail', description: 'Gestiona la entrega de facturas, rechazos, deducciones y comprobantes de entrega en portales de clientes con el flujo de cuentas por cobrar de Anytrail.', ogLocale: 'es_MX' },
    navbar: { cta: 'Ver demo' },
    customerStory: {
      label: 'Resultados de clientes',
      title: 'Enersafety redujo su DSO de 39 a 31 días.',
      body: 'Anytrail revisa las facturas y sus documentos contra los requisitos de cada cliente y automatiza la carga en sus portales.',
      metrics: [
        { label: 'Días de cuentas por cobrar (DSO)', value: '39 → 31' },
        { label: 'Tasa de rechazo de facturas', value: '12% → 2%' },
      ],
      period: 'DSO: octubre–diciembre de 2026 frente al DSO histórico de Enersafety antes de Anytrail.',
      link: 'Lee la historia de Enersafety',
    },
    hero: {
      title: 'Lleva cada factura por el proceso de pago de tu cliente.',
      subtitle: 'Anytrail reúne el trabajo en portales de clientes, las deducciones y los comprobantes de entrega en tu flujo de cuentas por cobrar. Cada bloqueo tiene un responsable, su evidencia y una siguiente acción.',
      cta: 'Ver el flujo de cobranza',
      ctaNote: 'Videollamada de 30 minutos para cuentas por cobrar, crédito y finanzas. Trae una factura detenida por un portal, una deducción o un comprobante faltante.',
    },
    benefits: {
      label: 'Cuentas por cobrar', title: 'Resuelve lo que impide que una factura esté lista para pago.',
      items: [
        { title: 'Automatización de portales de clientes', body: 'Reúne los requisitos de carga, el estado de aceptación y los motivos de rechazo junto a la factura para saber qué necesita atención.' },
        { title: 'Gestión de deducciones', body: 'Conecta el pago incompleto, su motivo y los documentos de soporte. Asigna un responsable a la investigación y al siguiente paso.' },
        { title: 'Comprobantes de entrega con terceros', body: 'Coordina con transportistas y proveedores logísticos los comprobantes que pide el cliente y relaciónalos con la factura correcta.' },
      ],
    },
    problem: {
      label: 'Antes del pago', title: 'Un recordatorio no consigue el documento que falta.',
      intro: 'El saldo en el ERP no explica todos los bloqueos. El siguiente paso puede depender de facturación, del cliente, del almacén o del transportista.', stats: [],
      groups: [
        { label: 'Lograr que acepten la factura', leaks: [{ title: 'El portal rechazó la carga', body: 'Identifica el dato o anexo faltante, corrige el expediente y conserva el estado de aceptación junto a la factura.' }, { title: 'El transportista tiene la evidencia', body: 'Da seguimiento a quién debe entregar el comprobante y verifica que corresponda al embarque y a la factura.' }] },
        { label: 'Resolver lo que sigue sin pagarse', leaks: [{ title: 'El cliente descontó parte del pago', body: 'Reúne el motivo de la deducción, el importe, la evidencia y la respuesta sin reconstruirlos desde el correo.' }, { title: 'Nadie tiene claro el siguiente paso', body: 'Distingue una solicitud de documentos, una disputa y un seguimiento de pago para que actúe la persona correcta.' }] },
      ],
    },
    how: {
      stepLabel: 'Paso', label: 'Cómo funciona', title: 'De tu ERP a un expediente completo.',
      intro: 'Reúne facturas, requisitos del cliente y documentos de soporte en un solo flujo. Identifica qué está listo, qué falta y cuál es el siguiente paso.', entriesLabel: 'Para quién es',
      entries: [{ title: 'Cuentas por cobrar, crédito y facturación', body: 'Gestionas portales de clientes, pagos incompletos y los documentos necesarios para que acepten una factura.' }, { title: 'Finanzas de distribuidores y mayoristas', body: 'Necesitas entender el trabajo detrás del saldo por cobrar y quién debe resolver cada bloqueo.' }],
      sharedLabel: 'Un flujo conectado',
      steps: [{ title: 'Conecta la factura', body: 'Parte de la factura y del cliente en tu ERP, junto con los requisitos de su proceso de pago.' }, { title: 'Reúne la evidencia', body: 'Integra respuestas del portal, detalles de la deducción y comprobantes de logística en el mismo registro.' }, { title: 'Haz avanzar la factura', body: 'Prepara la carga, resuelve la excepción o entrega el expediente completo a la persona que puede actuar.' }],
    },
    different: {
      label: 'Cómo encaja', title: 'Conecta el trabajo alrededor de tu cartera.', usLabel: 'Anytrail',
      intro: 'Reúne los portales, las deducciones y los documentos de terceros en un flujo de cuentas por cobrar con un responsable y una siguiente acción.',
      comparisons: [{ label: 'Tu ERP', body: 'Conserva las facturas, los clientes y la cartera en el sistema que ya usa tu equipo.' }, { label: 'Los portales de tus clientes', body: 'Cumple los requisitos de cada cliente y sigue lo que ocurre después de enviar una factura.' }, { label: 'Logística y otros terceros', body: 'Consigue los comprobantes y la evidencia necesarios para completar el expediente de la factura.' }],
    },
    closing: PLATFORM_COPY.es.finalCta,
    whatsapp: { cta: 'O pregúntanos por WhatsApp', prefill: 'Hola, me interesa automatizar cuentas por cobrar: portales de clientes, deducciones o comprobantes de entrega.' },
    footer: { tagline: 'Automatización de cuentas por cobrar para distribuidores y mayoristas.', linksLabel: 'Flujos de cuentas por cobrar' },
    schedule: { meta: { title: 'Agenda un Recorrido de Cuentas por Cobrar | Anytrail', description: 'Revisa portales de clientes, deducciones y comprobantes de entrega en una videollamada de 30 minutos con Anytrail.', ogLocale: 'es_MX' }, title: 'Trae una factura detenida al recorrido', intro: 'Treinta minutos por video para cuentas por cobrar, crédito y finanzas. Usa una factura anonimizada para revisar el trabajo en portales, deducciones o documentos.', bullets: ['Revisa un rechazo, un pago incompleto o un comprobante faltante.', 'Conoce el flujo, la evidencia y las aprobaciones necesarias.', 'Define qué portales, ERP y terceros conectar primero.'], formNote: '¿Qué portal, deducción o documento detiene tu cobro? (opcional)' },
    thanks: { meta: { title: 'Demo confirmada | Anytrail', description: 'Tu demo de Anytrail está agendada.', ogLocale: 'es_MX' }, title: 'Tu demo está agendada.', body: 'Trae un proceso que quieras mejorar: un portal, una deducción, un comprobante faltante o una tarea de ventas y operaciones. Lo revisaremos juntos.', demoLead: 'Mientras tanto, conoce la plataforma:', demoCta: 'Explorar la plataforma', back: 'Volver a Anytrail' },
  },
}

// Keep the platform booking design and all modules, with AR workflows first.
export function platformBookingCopy(lang, original) {
  const es = lang === 'es'
  return {
    ...original,
    bullets: [
      es ? 'Portales, deducciones y comprobantes de entrega en tu flujo de cobranza' : 'Customer portals, deductions and delivery receipts in your AR workflow',
      ...original.bullets.filter((_, i) => i !== 2),
    ],
    card: {
      ...original.card,
      interests: [...AR_COPY[lang].benefits.items.map((i) => i.title), ...original.card.interests.filter((i) => i !== 'Accounts receivable' && i !== 'Cuentas por cobrar')],
    },
  }
}
