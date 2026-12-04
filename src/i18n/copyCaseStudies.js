// Copy for the customer case studies (/case-studies/<customer>,
// /es/casos-de-exito/<customer>), rendered by pages/CaseStudy.jsx. The
// "Case study" link under a customer's logo (CustomerLogos.jsx) leads here.
//
// Every page has the same shape: `logo` (a file in public/customers), `h1`,
// `lede`, `facts` (the ruled strip under the head), `sections` (each with
// `paras` and optionally `points`), an optional `quote`, and `closing`.
// A section or quote left out is simply not rendered, so a page only says
// what we can stand behind. Results in particular: add a figure only once
// the customer has given it.
//
// `caseStudyUi` is the text shared by all three pages.
export const CASE_STUDY_COPY = {
  en: {
    caseStudyUi: {
      eyebrow: 'Case study',
      factsLabel: 'At a glance',
      moreLabel: 'More case studies',
    },
    caseHidrorey: {
      meta: {
        title: 'Hidrorey case study: 18% growth year over year | Anytrail',
        description:
          'How Hidrorey, an industrial pressure washer supplier in Monterrey, runs its sales conversations, quotes and dealer network on Anytrail.',
        ogLocale: 'en_US',
      },
      name: 'Hidrorey',
      logo: 'hidrorey-industrial',
      h1: 'Hidrorey grew 18% year over year running sales on Anytrail',
      lede: [
        'Hidrorey supplies industrial pressure washers and high-pressure cleaning equipment to plants and industrial operations across Mexico. Its sales team works every conversation, quote and follow-up in Anytrail.',
      ],
      facts: [
        { label: 'Industry', value: 'Industrial cleaning equipment' },
        { label: 'Based in', value: 'Monterrey, Mexico' },
        { label: 'Uses', value: 'CRM, quoting, sales agent' },
      ],
      sections: [
        {
          label: 'The company',
          title: 'A technical sale, at volume',
          paras: [
            'Hidrorey does not sell a pressure washer off a shelf. It matches a machine to the job: the surface, the pressure, the hours of use, the site. That takes questions before it takes a quote, and those questions arrive all day over WhatsApp, email and phone.',
            'The company sells through its own team and through a network of dealers across the country, so the same enquiry can land in several places at once.',
          ],
        },
        {
          label: 'How they use Anytrail',
          title: 'One place for the conversation, the quote and the follow-up',
          paras: [],
          points: [
            {
              title: 'Enquiries answered as they arrive',
              body: 'An Anytrail agent picks up inbound messages, asks the qualifying questions and hands the sales rep a lead that is ready to quote.',
            },
            {
              title: 'Quotes from the same screen',
              body: 'Reps build and send quotes inside Anytrail, alongside the quotes that come from the company’s ERP, so nothing is retyped.',
            },
            {
              title: 'Follow-up that does not depend on memory',
              body: 'Every open quote carries its next step, and the routine reminders go out on their own.',
            },
            {
              title: 'The dealer network on the same platform',
              body: 'Hidrorey’s dealers each work in their own Anytrail workspace, so a lead passed to a dealer is not a lead lost from view.',
            },
          ],
        },
      ],
      quote: {
        text: 'Anytrail has given us the best return of any technology we’ve invested in. We’ve grown 18% year over year since we started using it.',
        name: 'Miguel Ibarra',
        role: 'CEO @ Hidrorey',
        photo: '/testimonials/miguel-ibarra.jpg',
      },
      closing: {
        title: 'See what Anytrail would do with your enquiries',
        body: 'Thirty minutes, on your own products and your own process.',
        cta: 'Book a demo',
      },
    },
    caseGrubpak: {
      meta: {
        title: 'Grubpak case study: a sales agent for an online packaging store | Anytrail',
        description:
          'How Grubpak, a Mexican brand of eco-friendly takeaway packaging, uses an Anytrail agent to qualify buyers and send them to checkout with the right bundle.',
        ogLocale: 'en_US',
      },
      name: 'Grubpak',
      logo: 'grubpak',
      h1: 'Grubpak puts a sales agent in front of every packaging buyer',
      lede: [
        'Grubpak is a Mexican brand of eco-friendly takeaway packaging, made from bagasse, kraft paper and cornstarch, and sold to restaurants and food businesses through its online store. An Anytrail agent does the selling a store page cannot.',
      ],
      facts: [
        { label: 'Industry', value: 'Food packaging' },
        { label: 'Sells through', value: 'Online store (Shopify)' },
        { label: 'Uses', value: 'Sales agent, CRM' },
      ],
      sections: [
        {
          label: 'The company',
          title: 'Buyers who know their menu, not their packaging',
          paras: [
            'A restaurant owner knows what they serve and how many orders go out a day. They rarely know which container holds a broth, which one survives a delivery, or how many pieces a month they need. A catalogue leaves that work to the buyer.',
          ],
        },
        {
          label: 'How they use Anytrail',
          title: 'From "what do you serve?" to a filled cart',
          paras: [],
          points: [
            {
              title: 'Asks what a good salesperson would',
              body: 'The agent finds out the kind of business, the daily takeaway orders, what is on the menu and what packaging is in use today.',
            },
            {
              title: 'Recommends the bundle',
              body: 'It matches products to dishes, explains the choice in two or three lines and applies the store’s bundle discount.',
            },
            {
              title: 'Sends the buyer to checkout',
              body: 'The buyer gets a link to the online store with the cart already built, ready to pay.',
            },
            {
              title: 'Hands large accounts to a person',
              body: 'High-volume buyers, wholesale pricing and custom packaging go to an account executive, with the conversation attached.',
            },
          ],
        },
      ],
      closing: {
        title: 'See an agent sell your own catalogue',
        body: 'Thirty minutes, on your own products and your own process.',
        cta: 'Book a demo',
      },
    },
    caseIppsa: {
      meta: {
        title: 'IPPSA case study: qualifying technical weighing enquiries | Anytrail',
        description:
          'How IPPSA, an industrial weighing supplier, uses an Anytrail agent to qualify load cell enquiries and prepare quotes for its sales team.',
        ogLocale: 'en_US',
      },
      name: 'IPPSA',
      logo: 'ippsa',
      h1: 'IPPSA qualifies technical weighing enquiries before a rep picks them up',
      lede: [
        'IPPSA (Instrumentación y Proyectos de Pesaje) supplies industrial weighing equipment and instrumentation in Mexico. An Anytrail agent asks the engineering questions first, so the sales team quotes instead of interviewing.',
      ],
      facts: [
        { label: 'Industry', value: 'Industrial weighing' },
        { label: 'Based in', value: 'Mexico' },
        { label: 'Uses', value: 'Sales agent, quoting, CRM' },
      ],
      sections: [
        {
          label: 'The company',
          title: 'A part number is the end of the conversation, not the start',
          paras: [
            'A buyer asks for "a load cell for my scale". Quoting the right one depends on the application, the capacity, the number of cells, the environment, the indicator it connects to and whether the scale is used for trade. Buyers seldom send all of that in the first message.',
          ],
        },
        {
          label: 'How they use Anytrail',
          title: 'The agent asks; the rep quotes',
          paras: [],
          points: [
            {
              title: 'Asks the technical questions in order',
              body: 'Application, the cell being replaced, sizing, environment, electrical details and mounting, a few at a time, skipping what the buyer already said.',
            },
            {
              title: 'Decides whether the part fits',
              body: 'It follows IPPSA’s own decision rules and says so when the application calls for a different kind of cell.',
            },
            {
              title: 'Prepares the quote',
              body: 'When the part fits, the agent drafts the quote with the right part numbers for the rep to review and send.',
            },
            {
              title: 'Flags what needs an engineer',
              body: 'Anything unconfirmed is marked for a person to check before it reaches the customer.',
            },
          ],
        },
      ],
      closing: {
        title: 'See an agent qualify your own enquiries',
        body: 'Thirty minutes, on your own products and your own process.',
        cta: 'Book a demo',
      },
    },
  },
  es: {
    caseStudyUi: {
      eyebrow: 'Caso de éxito',
      factsLabel: 'En resumen',
      moreLabel: 'Más casos de éxito',
    },
    caseHidrorey: {
      meta: {
        title: 'Caso de éxito Hidrorey: 18% de crecimiento anual | Anytrail',
        description:
          'Cómo Hidrorey, proveedor de hidrolavadoras industriales en Monterrey, lleva sus conversaciones de venta, cotizaciones y red de distribuidores en Anytrail.',
        ogLocale: 'es_MX',
      },
      name: 'Hidrorey',
      logo: 'hidrorey-industrial',
      h1: 'Hidrorey creció 18% año contra año llevando sus ventas en Anytrail',
      lede: [
        'Hidrorey provee hidrolavadoras industriales y equipos de limpieza de alta presión a plantas y operaciones industriales en todo México. Su equipo de ventas lleva cada conversación, cotización y seguimiento en Anytrail.',
      ],
      facts: [
        { label: 'Industria', value: 'Equipos de limpieza industrial' },
        { label: 'Sede', value: 'Monterrey, México' },
        { label: 'Usa', value: 'CRM, cotizaciones, agente de ventas' },
      ],
      sections: [
        {
          label: 'La empresa',
          title: 'Una venta técnica, en volumen',
          paras: [
            'Hidrorey no vende una hidrolavadora de mostrador. Elige el equipo para el trabajo: la superficie, la presión, las horas de uso, el sitio. Eso requiere preguntas antes de una cotización, y esas preguntas llegan todo el día por WhatsApp, correo y teléfono.',
            'La empresa vende con su propio equipo y con una red de distribuidores en todo el país, así que la misma solicitud puede llegar a varios lugares a la vez.',
          ],
        },
        {
          label: 'Cómo usan Anytrail',
          title: 'Un solo lugar para la conversación, la cotización y el seguimiento',
          paras: [],
          points: [
            {
              title: 'Solicitudes atendidas en cuanto llegan',
              body: 'Un agente de Anytrail responde los mensajes entrantes, hace las preguntas de calificación y le entrega al vendedor un prospecto listo para cotizar.',
            },
            {
              title: 'Cotizaciones desde la misma pantalla',
              body: 'Los vendedores arman y envían cotizaciones dentro de Anytrail, junto a las que vienen del ERP de la empresa, sin capturar nada dos veces.',
            },
            {
              title: 'Seguimiento que no depende de la memoria',
              body: 'Cada cotización abierta tiene su siguiente paso, y los recordatorios de rutina salen solos.',
            },
            {
              title: 'La red de distribuidores en la misma plataforma',
              body: 'Cada distribuidor de Hidrorey trabaja en su propio espacio de Anytrail, así que un prospecto que se pasa a un distribuidor no se pierde de vista.',
            },
          ],
        },
      ],
      quote: {
        text: 'Anytrail nos ha dado el mejor retorno de todas nuestras inversiones en tecnología. Hemos crecido 18% año contra año desde que empezamos a usarlo.',
        name: 'Miguel Ibarra',
        role: 'CEO @ Hidrorey',
        photo: '/testimonials/miguel-ibarra.jpg',
      },
      closing: {
        title: 'Mira lo que Anytrail haría con tus solicitudes',
        body: 'Treinta minutos, con tus propios productos y tu propio proceso.',
        cta: 'Agenda una demo',
      },
    },
    caseGrubpak: {
      meta: {
        title: 'Caso de éxito Grubpak: un agente de ventas para una tienda de empaques | Anytrail',
        description:
          'Cómo Grubpak, marca mexicana de empaques ecológicos para llevar, usa un agente de Anytrail para calificar compradores y mandarlos a pagar con el paquete correcto.',
        ogLocale: 'es_MX',
      },
      name: 'Grubpak',
      logo: 'grubpak',
      h1: 'Grubpak pone un agente de ventas frente a cada comprador de empaques',
      lede: [
        'Grubpak es una marca mexicana de empaques ecológicos para comida para llevar, hechos de bagazo, papel kraft y fécula de maíz, que vende a restaurantes y negocios de comida en su tienda en línea. Un agente de Anytrail hace la venta que una página de tienda no puede.',
      ],
      facts: [
        { label: 'Industria', value: 'Empaques para alimentos' },
        { label: 'Vende por', value: 'Tienda en línea (Shopify)' },
        { label: 'Usa', value: 'Agente de ventas, CRM' },
      ],
      sections: [
        {
          label: 'La empresa',
          title: 'Compradores que conocen su menú, no sus empaques',
          paras: [
            'El dueño de un restaurante sabe qué sirve y cuántos pedidos salen al día. Rara vez sabe qué contenedor aguanta un caldo, cuál sobrevive un envío o cuántas piezas necesita al mes. Un catálogo le deja ese trabajo al comprador.',
          ],
        },
        {
          label: 'Cómo usan Anytrail',
          title: 'De "¿qué sirves?" a un carrito armado',
          paras: [],
          points: [
            {
              title: 'Pregunta lo que preguntaría un buen vendedor',
              body: 'El agente averigua el tipo de negocio, los pedidos para llevar por día, qué hay en el menú y qué empaque se usa hoy.',
            },
            {
              title: 'Recomienda el paquete',
              body: 'Relaciona productos con platillos, explica la elección en dos o tres líneas y aplica el descuento por paquete de la tienda.',
            },
            {
              title: 'Manda al comprador a pagar',
              body: 'El comprador recibe un link a la tienda en línea con el carrito ya armado, listo para pagar.',
            },
            {
              title: 'Pasa las cuentas grandes a una persona',
              body: 'Los compradores de alto volumen, el precio de mayoreo y el empaque personalizado pasan a un ejecutivo, con la conversación incluida.',
            },
          ],
        },
      ],
      closing: {
        title: 'Mira a un agente vender tu propio catálogo',
        body: 'Treinta minutos, con tus propios productos y tu propio proceso.',
        cta: 'Agenda una demo',
      },
    },
    caseIppsa: {
      meta: {
        title: 'Caso de éxito IPPSA: calificar solicitudes técnicas de pesaje | Anytrail',
        description:
          'Cómo IPPSA, proveedor de pesaje industrial, usa un agente de Anytrail para calificar solicitudes de celdas de carga y preparar cotizaciones para su equipo de ventas.',
        ogLocale: 'es_MX',
      },
      name: 'IPPSA',
      logo: 'ippsa',
      h1: 'IPPSA califica las solicitudes técnicas de pesaje antes de que un vendedor las tome',
      lede: [
        'IPPSA (Instrumentación y Proyectos de Pesaje) provee equipos de pesaje e instrumentación industrial en México. Un agente de Anytrail hace primero las preguntas de ingeniería, para que el equipo de ventas cotice en lugar de entrevistar.',
      ],
      facts: [
        { label: 'Industria', value: 'Pesaje industrial' },
        { label: 'Sede', value: 'México' },
        { label: 'Usa', value: 'Agente de ventas, cotizaciones, CRM' },
      ],
      sections: [
        {
          label: 'La empresa',
          title: 'El número de parte es el final de la conversación, no el principio',
          paras: [
            'Un comprador pide "una celda de carga para mi báscula". Cotizar la correcta depende de la aplicación, la capacidad, el número de celdas, el ambiente, el indicador al que se conecta y si la báscula se usa para vender por peso. Casi nunca llega todo eso en el primer mensaje.',
          ],
        },
        {
          label: 'Cómo usan Anytrail',
          title: 'El agente pregunta; el vendedor cotiza',
          paras: [],
          points: [
            {
              title: 'Hace las preguntas técnicas en orden',
              body: 'Aplicación, la celda que se reemplaza, dimensionamiento, ambiente, datos eléctricos y montaje, unas pocas a la vez y sin repetir lo que el comprador ya dijo.',
            },
            {
              title: 'Decide si la pieza aplica',
              body: 'Sigue las reglas de decisión de IPPSA y avisa cuando la aplicación necesita otro tipo de celda.',
            },
            {
              title: 'Prepara la cotización',
              body: 'Cuando la pieza aplica, el agente arma la cotización con los números de parte correctos para que el vendedor la revise y la envíe.',
            },
            {
              title: 'Marca lo que necesita a un ingeniero',
              body: 'Todo lo que no está confirmado queda señalado para que una persona lo revise antes de que llegue al cliente.',
            },
          ],
        },
      ],
      closing: {
        title: 'Mira a un agente calificar tus propias solicitudes',
        body: 'Treinta minutos, con tus propios productos y tu propio proceso.',
        cta: 'Agenda una demo',
      },
    },
  },
}

// The case study pages, in the order they are listed under "More case
// studies". Also the keys of ROUTES and of the copy above.
export const CASE_STUDY_PAGES = ['caseHidrorey', 'caseGrubpak', 'caseIppsa']
