import { AR_COPY, AR_WORKFLOW_PAGES } from './copyAr.js'

const CONTENT = {
  en: {
    portalAutomation: {
      navLabel: 'Customer portal automation',
      title: 'Invoice Submission Software for Customer AP Portals | Anytrail',
      h1: 'Automate invoice submissions to your customers’ AP portals.',
      summary: 'Automate invoice uploads to customer AP portals. Check invoices and supporting documents against each customer’s requirements and track acceptance or rejection.',
      lede: ['Your invoice is ready in the ERP, but the customer still needs it uploaded to their portal with the right purchase order and supporting documents. Anytrail automates those submissions for distributors and wholesalers.', 'Check each invoice package against the customer’s requirements, upload the documents and follow the response. Your AR team can see which invoices have been accepted and which need a correction.'],
      sections: [
        { title: 'Check the invoice package before upload', paras: ['Start with the invoice, purchase order and supporting documents the customer requires. Check that the files and references match the invoice and meet that customer’s submission requirements.', 'Keep those requirements with the account so each submission follows the customer’s process. Missing documents have a clear next action before the invoice goes to the portal.'] },
        { title: 'Submit invoices to your customers’ portals', paras: ['Automate uploading the invoice and supporting documents to the portal the customer uses. Keep the work around your existing ERP, where your team already manages invoices and receivables.', 'At Enersafety, the team previously uploaded invoices and documents manually for each customer. High invoice volumes meant some invoices and purchase orders were missed. Anytrail now checks the packages and automates the uploads.'] },
        { title: 'Follow acceptance and resolve rejections', paras: ['Uploaded, accepted, rejected and approved describe different steps. Keep the portal response and rejection reason with the invoice so the team knows whether a document, reference or customer response needs attention.', 'Give each correction an owner and a next action. When a customer requires a delivery receipt, connect that request to the invoice it supports. See how the portal work fits into the wider accounts receivable workflow.'] },
      ],
      scope: ['Which portals and customer accounts to connect first.', 'The source of invoice data and the documents each portal requires.', 'Which actions need a person’s approval and who handles exceptions.'],
      closing: 'See how Anytrail handles your invoice submissions.',
    },
    deductionsManagement: {
      navLabel: 'Deductions management',
      title: 'Deductions Management for Distributors | Anytrail',
      h1: 'Give every deduction a reason, an owner and a next action.',
      summary: 'Connect short payments to the invoice, supporting documents and investigation needed to resolve the balance.',
      lede: ['When a customer pays less than the invoice amount, the remaining balance needs an explanation. Following up on the full invoice without the deduction context sends your team back through the same emails and documents.', 'Anytrail’s AR focus includes handling deductions alongside customer portal work and supporting evidence. The goal is a clear workflow for the balance that remains open.'],
      sections: [
        { title: 'Separate the short payment from the original invoice', paras: ['Keep the invoice, payment reference, deducted amount and customer’s stated reason together. If the reason is not known, identifying the right customer contact is the next task.', 'A deduction should be distinguishable from an unpaid invoice. It may need evidence or an internal decision before another payment reminder makes sense.'] },
        { title: 'Gather the evidence needed to respond', paras: ['The investigation may depend on an order reference, shipment details or a delivery receipt held by a logistics provider. Connect each document request to the deduction it supports.', 'Keep the response and outstanding requests with the case so billing, sales and logistics can work from the same context. Assign the next step to the person who can actually resolve it.'] },
        { title: 'Keep the financial decision with your team', paras: ['Accepting a deduction, disputing it or issuing a credit involves your company’s rules and the facts of the case. Your team retains those decisions and the required approvals.', 'Bring one recurring deduction to the walkthrough. We will trace the investigation, the source documents, the customer response and the records that need to stay aligned in your ERP.'] },
      ],
      scope: ['Where deduction reasons and payment references arrive today.', 'Which documents and teams are needed for an investigation.', 'Who may approve a dispute response, credit or write-off.'],
      closing: 'Walk through one deduction that is still unresolved.',
    },
    deliveryReceipts: {
      navLabel: 'Delivery receipts and logistics',
      title: 'Proof of Delivery for Accounts Receivable | Anytrail',
      h1: 'Get delivery receipts from logistics into the invoice workflow.',
      summary: 'Coordinate delivery evidence with carriers and other third parties, then prepare it for the customer’s invoice requirements.',
      lede: ['The shipment has arrived, but the invoice package is still missing its delivery receipt. The evidence may sit in a carrier portal, an email thread or a conversation with a logistics contact.', 'Anytrail’s accounts receivable workflow includes getting those receipts ready with third parties and connecting them to the invoice that needs them.'],
      sections: [
        { title: 'Know which invoice needs which receipt', paras: ['Start with the customer’s document requirement, then identify the shipment, order and invoice references that connect it to the right delivery.', 'The task needs a named owner and the logistics provider responsible for supplying the evidence. A shared folder alone does not explain which invoice is still waiting.'] },
        { title: 'Follow the request across third-party channels', paras: ['Different providers use different channels. During scoping, review the carrier portals, email or other communication paths your team uses to request the receipt.', 'Keep the request and its status attached to the invoice task. When the document arrives, confirm that it matches the shipment and includes the evidence the customer requires.'] },
        { title: 'Prepare the package for the customer', paras: ['A receipt is useful when the AR team can find it, match it and submit it with the rest of the required documents. Keep the handoff from logistics to billing visible.', 'Bring an anonymized example of a missing receipt. We will review the provider, document references, customer requirements and the workflow needed to move that invoice forward.'] },
      ],
      scope: ['Which logistics providers hold the documents and how they share them.', 'The references and document checks needed to match a delivery to an invoice.', 'The customer portal or team receiving the completed invoice package.'],
      closing: 'Bring an invoice waiting on a delivery receipt.',
    },
  },
  es: {
    portalAutomation: {
      navLabel: 'Automatización de portales de clientes', title: 'Carga de Facturas en Portales de Clientes | Anytrail',
      h1: 'Automatiza la carga de facturas en los portales de tus clientes.',
      summary: 'Automatiza la carga de tus facturas en portales de clientes. Revisa documentos y requisitos antes de subirlos y da seguimiento a la aceptación o al rechazo.',
      lede: ['Tu factura está lista en el ERP, pero el cliente necesita que la subas a su portal con la orden de compra y los documentos que pide. Anytrail automatiza esas cargas para distribuidores y mayoristas.', 'Revisa cada factura y sus documentos contra los requisitos del cliente, carga el expediente y sigue la respuesta. Tu equipo de cuentas por cobrar puede identificar cuáles fueron aceptadas y cuáles necesitan una corrección.'],
      sections: [
        { title: 'Revisa el expediente antes de cargarlo', paras: ['Parte de la factura, la orden de compra y los documentos de soporte que pide el cliente. Verifica que los archivos y las referencias correspondan a la factura y cumplan los requisitos de carga de esa cuenta.', 'Conserva los requisitos junto al cliente para que cada carga siga su proceso. Si falta un documento, identifica el siguiente paso antes de enviar la factura al portal.'] },
        { title: 'Carga tus facturas en los portales de tus clientes', paras: ['Automatiza la carga de la factura y sus documentos en el portal que utiliza el cliente. El flujo se conecta con tu ERP, donde tu equipo ya administra las facturas y las cuentas por cobrar.', 'En Enersafety, el equipo antes cargaba las facturas y los documentos manualmente para cada cliente. El volumen hacía que algunas facturas y órdenes de compra quedaran sin subir. Anytrail ahora revisa los expedientes y automatiza las cargas.'] },
        { title: 'Sigue la aceptación y resuelve los rechazos', paras: ['Cargada, aceptada, rechazada y aprobada son estados distintos. Conserva la respuesta del portal y el motivo de rechazo junto a la factura para identificar qué documento, referencia o respuesta del cliente necesita atención.', 'Asigna un responsable y un siguiente paso a cada corrección. Si el cliente pide un comprobante de entrega, relaciona la solicitud con la factura que lo necesita. Conecta el trabajo del portal con el resto de cuentas por cobrar.'] },
      ],
      scope: ['Qué portales y cuentas conectar primero.', 'De dónde salen las facturas y qué documentos requiere cada portal.', 'Qué acciones necesitan aprobación y quién atiende las excepciones.'], closing: 'Conoce cómo Anytrail carga tus facturas en los portales de tus clientes.',
    },
    deductionsManagement: {
      navLabel: 'Gestión de deducciones', title: 'Gestión de Deducciones en Cuentas por Cobrar | Anytrail',
      h1: 'Cada deducción con un motivo, un responsable y un siguiente paso.',
      summary: 'Relaciona los pagos incompletos con la factura, la evidencia y la investigación necesarias para resolver el saldo.',
      lede: ['Cuando el cliente paga menos del importe facturado, el saldo restante necesita una explicación. Dar seguimiento a la factura sin el contexto de la deducción hace que tu equipo vuelva a revisar los mismos correos y documentos.', 'El enfoque de cuentas por cobrar de Anytrail incluye las deducciones junto al trabajo en portales y la evidencia de soporte. El objetivo es tener claro qué hacer con el saldo que sigue abierto.'],
      sections: [
        { title: 'Distingue el pago incompleto de la factura original', paras: ['Conserva juntos la factura, la referencia del pago, el importe descontado y el motivo que indicó el cliente. Si el motivo no está claro, el siguiente paso es contactar a quien puede explicarlo.', 'Una deducción necesita distinguirse de una factura sin pagar. Puede requerir evidencia o una decisión interna antes de enviar otro recordatorio de pago.'] },
        { title: 'Reúne la evidencia para responder', paras: ['La investigación puede depender de una orden de compra, datos del embarque o un comprobante que tiene el transportista. Relaciona cada solicitud de documentos con la deducción que necesita resolver.', 'Mantén la respuesta y los pendientes junto al caso para que facturación, ventas y logística tengan el mismo contexto. Asigna el siguiente paso a quien puede resolverlo.'] },
        { title: 'Tu equipo conserva la decisión financiera', paras: ['Aceptar una deducción, disputarla o emitir una nota de crédito depende de las reglas de tu empresa y de los hechos del caso. Tu equipo conserva esas decisiones y aprobaciones.', 'Trae una deducción recurrente al recorrido. Revisamos la investigación, los documentos, la respuesta del cliente y los registros que deben mantenerse alineados en tu ERP.'] },
      ],
      scope: ['Dónde llegan hoy los motivos de deducción y las referencias de pago.', 'Qué documentos y equipos participan en la investigación.', 'Quién aprueba respuestas, notas de crédito o cancelaciones de saldo.'], closing: 'Revisemos una deducción que sigue sin resolverse.',
    },
    deliveryReceipts: {
      navLabel: 'Comprobantes de entrega y logística', title: 'Comprobantes de Entrega para Cobranza | Anytrail',
      h1: 'Lleva los comprobantes de logística al expediente de la factura.',
      summary: 'Coordina la evidencia de entrega con transportistas y otros terceros y prepárala para los requisitos de facturación del cliente.',
      lede: ['La mercancía llegó, pero al expediente de la factura le falta el comprobante. La evidencia puede estar en el portal del transportista, en un correo o en la conversación con un contacto de logística.', 'El flujo de cuentas por cobrar de Anytrail incluye preparar esos comprobantes con terceros y relacionarlos con la factura que los necesita.'],
      sections: [
        { title: 'Identifica qué comprobante necesita cada factura', paras: ['Parte del requisito del cliente e identifica las referencias de embarque, pedido y factura que corresponden a esa entrega.', 'El pendiente necesita un responsable y un proveedor logístico que entregue la evidencia. Una carpeta compartida por sí sola no explica qué factura sigue esperando.'] },
        { title: 'Da seguimiento por los canales de cada tercero', paras: ['Cada proveedor usa canales distintos. Al definir el alcance, revisamos los portales, el correo u otros medios que tu equipo utiliza para pedir los comprobantes.', 'Mantén la solicitud y su estado junto a la factura. Cuando llegue el documento, verifica que corresponda al embarque y contenga la evidencia que pide el cliente.'] },
        { title: 'Prepara el expediente para el cliente', paras: ['Un comprobante sirve cuando cobranza puede encontrarlo, relacionarlo y cargarlo con el resto de los documentos requeridos. El paso de logística a facturación debe quedar claro.', 'Trae un ejemplo anonimizado de un comprobante faltante. Revisamos el proveedor, las referencias, los requisitos del cliente y el flujo que necesita esa factura para avanzar.'] },
      ],
      scope: ['Qué proveedores logísticos tienen los documentos y cómo los comparten.', 'Qué referencias y verificaciones relacionan la entrega con la factura.', 'Qué portal o equipo recibe el expediente completo.'], closing: 'Trae una factura que espera un comprobante de entrega.',
    },
  },
}

export function arWorkflowCopy(lang) {
  const es = lang === 'es'
  return Object.fromEntries(AR_WORKFLOW_PAGES.map((page) => {
    const c = CONTENT[lang][page]
    return [page, {
      ...c,
      heroCta: page === 'portalAutomation' ? AR_COPY[lang].navbar.cta : undefined,
      showCustomerStory: page === 'portalAutomation',
      meta: { title: c.title, description: c.summary, ogLocale: es ? 'es_MX' : 'en_US' },
      sections: c.sections.map((s) => ({ ...s, label: '' })),
      limits: { title: es ? 'Define el alcance de tu flujo' : 'Scope your workflow', items: c.scope },
      relatedLabel: page === 'portalAutomation'
        ? (es ? 'Resultados y flujos relacionados' : 'Customer results and related workflows')
        : (es ? 'Flujos relacionados' : 'Related AR workflows'),
      related: [
        ...(page === 'portalAutomation' ? [{ page: 'arHome', label: es ? 'Cuentas por cobrar para distribuidores y mayoristas' : 'Accounts receivable automation for distributors' }, { page: 'caseEnersafety', label: es ? 'Enersafety: DSO de 39 a 31 días' : 'Enersafety: DSO from 39 to 31 days' }] : []),
        ...AR_WORKFLOW_PAGES.filter((p) => p !== page).map((p) => ({ page: p, label: CONTENT[lang][p].navLabel })),
      ],
      closing: { title: c.closing, body: AR_COPY[lang].closing.body, cta: AR_COPY[lang].closing.cta },
    }]
  }))
}
