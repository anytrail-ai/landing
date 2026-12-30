// Copy for the short platform pages that share one layout (pages/InfoPage.jsx):
// agents, partners and the case study index. (About us has its own page.)
//
// Every page has the same shape: `meta`, `hero` (label, title, body, cta),
// `list` (label, title, `cards`) and optionally `points` (the dark band:
// label, title, body, `items`). A card or point may carry `page`, a key of ROUTES,
// and `link`, the label of the link to it. `list.caseStudies: true` fills
// the cards from the case studies instead, so a new one appears by itself.
//
// Keep these to what is true of the product and the company today. No
// figures, terms or history that have not been agreed.
export const INFO_COPY = {
  en: {
    agents: {
      meta: {
        title: 'AI agents for distributors | Anytrail',
        description:
          'Anytrail agents answer inquiries, draft quotes, watch stock and chase invoices, each with one job and its own permissions. An assistant on the same record helps your team when they ask.',
        ogLocale: 'en_US',
      },
      hero: {
        label: 'Agents',
        title: 'Agents that take the repeat work, inside your rules',
        body: 'Each agent has a single job and its own permissions. They work from the same record as your team, so what they answer, suggest and do is based on your customers, your products and your prices.',
        cta: 'Book a call',
      },
      list: {
        label: 'What they do',
        title: 'Work that runs without being asked',
        cards: [
          {
            name: 'Inbound agent',
            body: 'Answers and qualifies every inquiry as it lands, on WhatsApp and email, so reps open the day to a ranked list.',
          },
          {
            name: 'Quoting agent',
            body: 'Drafts the quote from the conversation, with the products and prices taken from your ERP, and chases the ones that have gone quiet.',
          },
          {
            name: 'Reorder agent',
            body: 'Checks stock every morning and proposes what to reorder before the shelf is empty.',
          },
          {
            name: 'Collections agent',
            body: 'Reminds customers about invoices past their terms, and tells you which ones are stuck.',
          },
          {
            name: 'You set the limits',
            body: 'For each agent you choose what goes out on its own and what waits for a person to approve, and you can change it whenever you like.',
            page: 'integrations',
            link: 'See what they connect to',
          },
        ],
      },
      points: {
        label: 'Ask Anytrail',
        title: 'Ask Anytrail when you need a hand',
        body: 'Agents take the repeat work. For everything else there is an assistant on the same record, at your desk or on your phone.',
        items: [
          {
            title: 'Before a call',
            body: 'Ask what changed on an account: what the customer asked for, what was quoted, what shipped and what is still unpaid.',
          },
          {
            title: 'While you quote',
            body: 'Have a quote drafted from a conversation. You read it and send it.',
          },
          {
            title: 'When you reply',
            body: 'Get a reply written for WhatsApp or email, in the time it takes to ask.',
          },
        ],
      },
    },

    partners: {
      meta: {
        title: 'Become a partner | Anytrail',
        description:
          'Work with Anytrail if you implement ERPs, advise distributors or build tools they depend on. Tell us about your clients and we will work out how to serve them together.',
        ogLocale: 'en_US',
      },
      hero: {
        label: 'Partners',
        title: 'Become an Anytrail partner',
        body: 'If you implement ERPs, advise distributors or build tools they depend on, your clients are the companies we build for. Tell us about them and we will work out how to serve them together.',
        cta: 'Talk to us about partnering',
      },
      list: {
        label: 'Who we work with',
        title: 'Three kinds of partner',
        cards: [
          {
            name: 'ERP implementers',
            body: 'You install and support the ERP. Anytrail sits on top of it and leaves it as the system of record, so your work stays in place.',
            page: 'integrations',
            link: 'See what we connect to',
          },
          {
            name: 'Advisors and consultants',
            body: 'You know where a distributor’s sales, stock or collections lose time. Bring us in where software can take the routine work.',
          },
          {
            name: 'Technology partners',
            body: 'You build something distributors already use. We connect to it, so your customers see it in the same record as everything else.',
          },
        ],
      },
      points: {
        label: 'How it works',
        title: 'What to expect from us',
        body: 'We settle the terms with each partner on a call, depending on what you do for the client.',
        items: [
          {
            title: 'We do the implementation',
            body: 'Our own team handles the connections, the data load and the rollout, alongside you.',
          },
          {
            title: 'Your client keeps their ERP',
            body: 'Nothing is migrated and nothing is written back along a path they have not approved.',
          },
          {
            title: 'One team to talk to',
            body: 'You and your client deal with the same people from the first call onward.',
          },
        ],
      },
    },

    caseStudies: {
      meta: {
        title: 'Case studies | Anytrail',
        description:
          'How customers use Anytrail for accounts receivable, sales, quoting and customer conversations, with stories from Enersafety, Hidrorey, Grubpak and IPPSA.',
        ogLocale: 'en_US',
      },
      hero: {
        label: 'Customers',
        title: 'How distributors run on Anytrail',
        body: 'Each of these companies started with one problem and one module. Here is what they set up and how they use it.',
        cta: 'Book a call',
      },
      list: {
        label: 'Case studies',
        title: 'Read their stories',
        caseStudies: true,
        link: 'Read the case study',
      },
    },
  },

  es: {
    agents: {
      meta: {
        title: 'Agentes de IA para distribuidores | Anytrail',
        description:
          'Los agentes de Anytrail responden solicitudes, redactan cotizaciones, vigilan el inventario y dan seguimiento a facturas, cada uno con una tarea y sus propios permisos. Un asistente sobre el mismo registro ayuda a tu equipo cuando lo pide.',
        ogLocale: 'es_ES',
      },
      hero: {
        label: 'Agentes',
        title: 'Agentes que hacen el trabajo repetitivo, dentro de tus reglas',
        body: 'Cada agente tiene una sola tarea y sus propios permisos. Trabajan con el mismo registro que tu equipo, así que lo que responden, sugieren y hacen parte de tus clientes, tus productos y tus precios.',
        cta: 'Agenda una llamada',
      },
      list: {
        label: 'Qué hacen',
        title: 'Trabajo que corre sin que lo pidas',
        cards: [
          {
            name: 'Agente de entrada',
            body: 'Responde y califica cada solicitud en cuanto llega, por WhatsApp y correo, para que el vendedor empiece el día con una lista ordenada.',
          },
          {
            name: 'Agente de cotización',
            body: 'Redacta la cotización a partir de la conversación, con los productos y precios de tu ERP, y da seguimiento a las que se quedaron sin respuesta.',
          },
          {
            name: 'Agente de resurtido',
            body: 'Revisa el inventario cada mañana y propone qué resurtir antes de que el anaquel se vacíe.',
          },
          {
            name: 'Agente de cobranza',
            body: 'Recuerda a los clientes las facturas vencidas y te dice cuáles están atoradas.',
          },
          {
            name: 'Tú pones los límites',
            body: 'Para cada agente eliges qué sale por su cuenta y qué espera la aprobación de una persona, y puedes cambiarlo cuando quieras.',
            page: 'integrations',
            link: 'Mira con qué se conectan',
          },
        ],
      },
      points: {
        label: 'Pregúntale a Anytrail',
        title: 'Pregúntale a Anytrail cuando necesites una mano',
        body: 'Los agentes hacen el trabajo repetitivo. Para todo lo demás hay un asistente sobre el mismo registro, en tu escritorio o en tu teléfono.',
        items: [
          {
            title: 'Antes de una llamada',
            body: 'Pregunta qué cambió en una cuenta: qué pidió el cliente, qué se cotizó, qué se envió y qué sigue sin pagarse.',
          },
          {
            title: 'Mientras cotizas',
            body: 'Pide una cotización a partir de una conversación. Tú la revisas y la envías.',
          },
          {
            title: 'Cuando respondes',
            body: 'Pide una respuesta redactada para WhatsApp o correo, en lo que tardas en pedirla.',
          },
        ],
      },
    },

    partners: {
      meta: {
        title: 'Conviértete en socio | Anytrail',
        description:
          'Trabaja con Anytrail si implementas ERP, asesoras a distribuidores o desarrollas herramientas de las que dependen. Cuéntanos de tus clientes y vemos cómo atenderlos juntos.',
        ogLocale: 'es_ES',
      },
      hero: {
        label: 'Socios',
        title: 'Conviértete en socio de Anytrail',
        body: 'Si implementas ERP, asesoras a distribuidores o desarrollas herramientas de las que dependen, tus clientes son las empresas para las que trabajamos. Cuéntanos de ellos y vemos cómo atenderlos juntos.',
        cta: 'Hablemos de ser socios',
      },
      list: {
        label: 'Con quién trabajamos',
        title: 'Tres tipos de socio',
        cards: [
          {
            name: 'Implementadores de ERP',
            body: 'Tú instalas y das soporte al ERP. Anytrail va encima y lo deja como sistema de registro, así que tu trabajo se queda en su lugar.',
            page: 'integrations',
            link: 'Mira con qué nos conectamos',
          },
          {
            name: 'Asesores y consultores',
            body: 'Sabes dónde pierde tiempo un distribuidor en ventas, inventario o cobranza. Súmanos donde el software puede hacer el trabajo rutinario.',
          },
          {
            name: 'Socios de tecnología',
            body: 'Desarrollas algo que los distribuidores ya usan. Nos conectamos a ello, y tus clientes lo ven en el mismo registro que todo lo demás.',
          },
        ],
      },
      points: {
        label: 'Cómo funciona',
        title: 'Qué puedes esperar de nosotros',
        body: 'Los términos los acordamos con cada socio en una llamada, según lo que haces para el cliente.',
        items: [
          {
            title: 'Nosotros implementamos',
            body: 'Nuestro equipo se encarga de las conexiones, la carga de datos y la puesta en marcha, junto contigo.',
          },
          {
            title: 'Tu cliente conserva su ERP',
            body: 'No se migra nada y no se escribe nada por una ruta que no haya aprobado.',
          },
          {
            title: 'Un solo equipo',
            body: 'Tú y tu cliente tratan con las mismas personas desde la primera llamada.',
          },
        ],
      },
    },

    caseStudies: {
      meta: {
        title: 'Casos de éxito | Anytrail',
        description:
          'Cómo los clientes usan Anytrail para cuentas por cobrar, ventas y cotizaciones, con historias de Enersafety, Hidrorey, Grubpak e IPPSA.',
        ogLocale: 'es_ES',
      },
      hero: {
        label: 'Clientes',
        title: 'Cómo trabajan los distribuidores con Anytrail',
        body: 'Cada una de estas empresas empezó con un problema y un módulo. Esto es lo que pusieron en marcha y cómo lo usan.',
        cta: 'Agenda una llamada',
      },
      list: {
        label: 'Casos de éxito',
        title: 'Lee sus historias',
        caseStudies: true,
        link: 'Lee el caso de éxito',
      },
    },
  },
}

export const INFO_PAGES = ['agents', 'partners', 'caseStudies']
