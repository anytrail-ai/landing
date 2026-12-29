// Fictional product-demo records, separate from customer outcomes.
export const AR_DEMO_COPY = {
  en: {
    title: 'Accounts receivable', tabsLabel: 'Explore the AR workflows', stepsLabel: 'Workflow steps', pause: 'Pause animation', play: 'Play animation',
    workflows: [
      { id: 'portals', label: 'Customer portals', sceneId: 'ar' },
      {
        id: 'deductions', label: 'Deductions', sceneId: 'arTask',
        scene: {
          ariaLabel: 'Animated product demo: a short payment is matched to its invoice, delivery evidence is gathered and the deduction is prepared for review.',
          steps: ['Short payment', 'Evidence gathered', 'Ready for review'],
          t: {
            listTitle: 'Deduction review', listSub: 'Summit Hydraulics', invoice: 'INV-8812', initialStatus: 'Needs evidence', finalStatus: 'Ready for review',
            fields: [{ label: 'Invoice', value: '$9,720' }, { label: 'Payment received', value: '$9,210' }, { label: 'Deduction', value: '$510' }],
            taskTitle: 'Freight deduction', taskSub: 'Owner: Accounts receivable',
            trail: [{ title: 'Short payment identified', body: '$510 linked to INV-8812' }, { title: 'Supporting documents matched', body: 'Order, shipment and signed delivery receipt' }, { title: 'Case prepared for your team', body: 'Customer reason and evidence in one record' }],
            document: 'Signed delivery receipt.pdf', documentSub: 'Matched to shipment SH-4184', action: 'Prepare case', completed: 'Evidence package ready', note: 'Your team receives the case with its evidence attached.',
          },
        },
      },
      {
        id: 'receipts', label: 'Delivery receipts', sceneId: 'arTask',
        scene: {
          ariaLabel: 'Animated product demo: a missing delivery receipt is requested from a carrier, matched to the shipment and prepared for the customer portal.',
          steps: ['Receipt missing', 'Carrier contacted', 'Package ready'],
          t: {
            listTitle: 'Delivery documents', listSub: 'Cedar Process', invoice: 'INV-8790', initialStatus: 'Receipt missing', finalStatus: 'Ready to submit',
            fields: [{ label: 'Invoice', value: 'INV-8790' }, { label: 'Shipment', value: 'SH-4184' }, { label: 'Document', value: 'Signed proof of delivery' }],
            taskTitle: 'Receipt request', taskSub: 'Logistics provider',
            trail: [{ title: 'Missing receipt identified', body: 'Required by the customer portal' }, { title: 'Carrier request followed up', body: 'Shipment and order references included' }, { title: 'Document matched to the invoice', body: 'Invoice package ready for submission' }],
            document: 'Proof of delivery SH-4184.pdf', documentSub: 'Shipment and customer references matched', action: 'Prepare package', completed: 'Document package ready', note: 'The delivery evidence travels with the invoice.',
          },
        },
      },
    ],
    implementation: {
      paragraphs: ['Your ERP keeps the invoice and customer records. Anytrail connects the portal work, deduction evidence and logistics documents around them, so your team works from the same information.'],
      permissions: [{ name: 'Request receipts', alone: true }, { name: 'Submit documents', alone: true }, { name: 'Approve credits', alone: false }],
      cards: [{ title: 'Connected to your ERP', body: 'Work from the invoices and customer records you already have.' }, { title: 'A clear next action', body: 'Portal submissions, evidence requests and deduction reviews each have an owner.' }, { title: 'Start with one workflow', body: 'Bring one customer portal, deduction process or logistics provider into the workflow, then expand across accounts.' }],
    },
  },
  es: {
    title: 'Cuentas por cobrar', tabsLabel: 'Explora los flujos de cobranza', stepsLabel: 'Pasos del flujo', pause: 'Pausar animación', play: 'Reproducir animación',
    workflows: [
      { id: 'portals', label: 'Portales de clientes', sceneId: 'ar' },
      {
        id: 'deductions', label: 'Deducciones', sceneId: 'arTask',
        scene: {
          ariaLabel: 'Demo animada: se relaciona un pago incompleto con su factura, se reúne la evidencia de entrega y se prepara la deducción para revisión.',
          steps: ['Pago incompleto', 'Evidencia reunida', 'Lista para revisión'],
          t: {
            listTitle: 'Revisión de deducción', listSub: 'Hidráulica del Norte', invoice: 'INV-8812', initialStatus: 'Falta evidencia', finalStatus: 'Lista para revisión',
            fields: [{ label: 'Factura', value: '$194,400' }, { label: 'Pago recibido', value: '$184,200' }, { label: 'Deducción', value: '$10,200' }],
            taskTitle: 'Deducción por flete', taskSub: 'Responsable: Cuentas por cobrar',
            trail: [{ title: 'Pago incompleto identificado', body: '$10,200 relacionados con INV-8812' }, { title: 'Documentos de soporte relacionados', body: 'Pedido, embarque y comprobante firmado' }, { title: 'Expediente listo para tu equipo', body: 'Motivo del cliente y evidencia en un registro' }],
            document: 'Comprobante de entrega firmado.pdf', documentSub: 'Relacionado con el embarque SH-4184', action: 'Preparar expediente', completed: 'Evidencia lista', note: 'Tu equipo recibe el expediente con su evidencia.',
          },
        },
      },
      {
        id: 'receipts', label: 'Comprobantes de entrega', sceneId: 'arTask',
        scene: {
          ariaLabel: 'Demo animada: se solicita un comprobante al transportista, se relaciona con el embarque y se prepara para el portal del cliente.',
          steps: ['Falta comprobante', 'Contacto con logística', 'Expediente listo'],
          t: {
            listTitle: 'Documentos de entrega', listSub: 'Procesos del Valle', invoice: 'INV-8790', initialStatus: 'Falta comprobante', finalStatus: 'Lista para cargar',
            fields: [{ label: 'Factura', value: 'INV-8790' }, { label: 'Embarque', value: 'SH-4184' }, { label: 'Documento', value: 'Comprobante firmado' }],
            taskTitle: 'Solicitud de comprobante', taskSub: 'Proveedor logístico',
            trail: [{ title: 'Comprobante faltante identificado', body: 'Requerido por el portal del cliente' }, { title: 'Seguimiento con el transportista', body: 'Referencias de embarque y pedido incluidas' }, { title: 'Documento relacionado con la factura', body: 'Expediente listo para cargar al portal' }],
            document: 'Comprobante SH-4184.pdf', documentSub: 'Embarque y referencias del cliente relacionados', action: 'Preparar expediente', completed: 'Documentos listos', note: 'La evidencia de entrega acompaña a la factura.',
          },
        },
      },
    ],
    implementation: {
      paragraphs: ['Tu ERP conserva las facturas y los clientes. Anytrail conecta el trabajo en portales, la evidencia de deducciones y los documentos de logística para que el equipo trabaje con la misma información.'],
      permissions: [{ name: 'Solicitar comprobantes', alone: true }, { name: 'Cargar documentos', alone: true }, { name: 'Aprobar notas de crédito', alone: false }],
      cards: [{ title: 'Conectado a tu ERP', body: 'Trabaja con las facturas y los clientes que ya tienes.' }, { title: 'Una siguiente acción clara', body: 'Cada carga, solicitud de evidencia y revisión de deducción tiene un responsable.' }, { title: 'Empieza con un flujo', body: 'Conecta un portal, un proceso de deducciones o un proveedor logístico y después extiéndelo a más cuentas.' }],
    },
  },
}
