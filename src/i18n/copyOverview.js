// Copy for the platform overview page at /platform and /es/plataforma
// (pages/Overview.jsx), where the header's Platform › Overview leads.
//
// The page reuses what the home page already says wherever it can: module
// names and descriptions, the three results, the agents' rows, the ERP names,
// the FAQ and the closing call to action all come from copyPlatform.js, and
// the customer quote from copyCaseStudies.js. Only what is this page's own is
// here. `pains.items` is keyed by module id: the problem each module answers.
//
// Everything in `assist.chat` and `multi` is invented sample data, about the
// same fictional customer the home page's "How it works" section shows.
export const OVERVIEW_COPY = {
  en: {
    overview: {
      meta: {
        title: 'Platform overview | Anytrail',
        description:
          'How Anytrail works across a distribution business: one record on top of your ERP, modules for CRM, sourcing, inventory and accounts receivable, and AI agents doing the routine work.',
        ogLocale: 'en_US',
      },
      hero: {
        label: 'Platform overview',
        title: 'The AI platform built for distributors',
        body: 'Anytrail connects the systems you already run, from the ERP to WhatsApp and email, into one record. AI agents then work from that record across sales, operations and finance.',
        cta: 'Book a call',
        secondary: 'Explore the platform',
        videoCaption: 'Watch the demo',
      },
      pains: {
        // `titleMark` is the part of the heading set in the accent colour.
        titleLead: 'Start with the work',
        titleMark: 'slowing your team down',
        items: {
          crm: 'Inquiries wait, and reps guess who to call.',
          sourcing: 'A customer asks for an item you do not carry.',
          inventory: 'You learn the shelf is empty when the order comes in.',
          ar: 'Shipped invoices sit stuck in a customer portal.',
        },
        custom: {
          lead: 'Is your problem not on this list?',
          body: 'Tell us about it on a call, and we will say plainly whether Anytrail can take it on.',
          cta: 'Talk it through',
        },
      },
      results: {
        title: 'Results distributors see with one platform',
      },
      assist: {
        titleLead: 'Ask Anytrail for help now and',
        titleMark: 'give agents the work that repeats',
        ask: {
          title: 'With you, while you work',
          chat: {
            question: 'What changed at Harlow Industrial since my last call?',
            answer:
              'They asked for six valves on Tuesday. Sourcing found three vendor options, the best at 5 days. Invoice INV-8774 is 12 days late, $6,300.',
            status: 'Quote draft ready',
            action: 'Open the draft',
          },
        },
        agents: {
          title: 'On the job without being asked',
          link: 'Explore agents',
        },
      },
      integrations: {
        titleLead: 'Keep your ERP and',
        titleMark: 'stop making people connect the dots',
        erpLabel: 'Your ERP',
        connected: 'Connected',
        toolsLabel: 'Everyday tools',
        more: '+ more',
      },
      multi: {
        title: 'More than one ERP, branch or company? Keep them and work across all of them',
        body: 'Each branch or company can keep the ERP it runs. Anytrail brings their data together, so your team sees one customer however many systems that customer lives in.',
        card: 'Orders from 3 ERPs',
      },
      voices: {
        titleLead: 'Hear it from',
        titleMark: 'distributors',
        link: 'Read the case studies',
      },
    },
  },

  es: {
    overview: {
      meta: {
        title: 'La plataforma | Anytrail',
        description:
          'Cómo trabaja Anytrail en una distribuidora: un solo registro sobre tu ERP, módulos de CRM, abastecimiento, inventario y cuentas por cobrar, y agentes de IA que hacen el trabajo rutinario.',
        ogLocale: 'es_MX',
      },
      hero: {
        label: 'La plataforma',
        title: 'La plataforma de IA hecha para distribuidores',
        body: 'Anytrail conecta los sistemas que ya usas, del ERP a WhatsApp y el correo, en un solo registro. Sobre ese registro trabajan agentes de IA en ventas, operaciones y finanzas.',
        cta: 'Agenda una llamada',
        secondary: 'Explora la plataforma',
        videoCaption: 'Mira la demo',
      },
      pains: {
        titleLead: 'Empieza por el trabajo que',
        titleMark: 'frena a tu equipo',
        items: {
          crm: 'Las solicitudes esperan y el vendedor adivina a quién llamar.',
          sourcing: 'Un cliente pide algo que no manejas.',
          inventory: 'Te enteras de que el anaquel está vacío cuando llega el pedido.',
          ar: 'Las facturas ya embarcadas se atoran en el portal del cliente.',
        },
        custom: {
          lead: '¿Tu problema no está en la lista?',
          body: 'Cuéntanoslo en una llamada y te decimos con claridad si Anytrail puede resolverlo.',
          cta: 'Platícanos tu caso',
        },
      },
      results: {
        title: 'Lo que ven los distribuidores con una sola plataforma',
      },
      assist: {
        titleLead: 'Pídele ayuda a Anytrail ahora y',
        titleMark: 'deja a los agentes el trabajo que se repite',
        ask: {
          title: 'Contigo, mientras trabajas',
          chat: {
            question: '¿Qué cambió en Grupo Alba desde mi última llamada?',
            answer:
              'El martes pidieron seis válvulas. Abastecimiento encontró tres opciones de proveedor, la mejor a 5 días. La factura INV-8774 lleva 12 días vencida, $126,000.',
            status: 'Borrador de cotización listo',
            action: 'Abrir el borrador',
          },
        },
        agents: {
          title: 'Trabajando sin que se lo pidas',
          link: 'Conoce los agentes',
        },
      },
      integrations: {
        titleLead: 'Conserva tu ERP y',
        titleMark: 'deja de pedirle a tu gente que una los puntos',
        erpLabel: 'Tu ERP',
        connected: 'Conectado',
        toolsLabel: 'Herramientas de todos los días',
        more: '+ más',
      },
      multi: {
        title: '¿Más de un ERP, sucursal o empresa? Consérvalos y trabaja con todos',
        body: 'Cada sucursal o empresa puede quedarse con el ERP que usa. Anytrail junta sus datos, así tu equipo ve a un solo cliente sin importar en cuántos sistemas esté.',
        card: 'Pedidos de 3 ERP',
      },
      voices: {
        titleLead: 'Lo dicen los',
        titleMark: 'distribuidores',
        link: 'Lee los casos de éxito',
      },
    },
  },
}
