// Copy for the ERP connections page at /erp and /es/erp (pages/Erp.jsx),
// where the header's Platform › ERP connections leads.
//
// The page reuses what other pages already say where it can: the three
// points about control (copyIntegrations.js, `control.items`) and the case
// studies. Only what is this page's own is here.
//
// The page's claim is that Anytrail connects to any ERP. `ERP_SYSTEMS` are
// the ones it names, each with its logo file in public/erp; they are examples of
// "any", not a list of ready-made connectors, so the copy never says one
// exists for them. `wordmark` marks a logo that already spells the name, so
// the chip does not say it twice. `security.items` says only what the product and the
// privacy policy already stand behind. No certifications, refresh intervals
// or timelines that have not been agreed.
//
// Everything in `hero.screen` and `hero.card` is invented sample data, about
// the same fictional customer the overview page shows.
export const ERP_SYSTEMS = [
  { name: 'Epicor P21', logo: 'epicor.png' },
  { name: 'Epicor Eclipse', logo: 'epicor.png' },
  { name: 'Epicor Kinetic', logo: 'epicor.png' },
  { name: 'Infor SX.e', logo: 'infor.png' },
  { name: 'NetSuite', logo: 'netsuite.png' },
  { name: 'SAP', logo: 'sap.png' },
  { name: 'Sage', logo: 'sage.svg', wordmark: true },
  { name: 'DDI System', logo: 'ddi.png' },
  { name: 'Tecsys', logo: 'tecsys.png', wordmark: true },
]

export const ERP_COPY = {
  en: {
    erp: {
      meta: {
        title: 'ERP connections: Anytrail works with any ERP | Anytrail',
        description:
          'Anytrail connects to any ERP a distributor runs, from Epicor P21 and Infor SX.e to NetSuite and SAP, one or several. The ERP stays the system of record, our own team builds the connection, and you decide what gets written back.',
        ogLocale: 'en_US',
      },
      hero: {
        label: 'ERP connections',
        title: 'Put your ERP data to work across the business',
        body: 'Anytrail connects to Epicor P21, Eclipse, Infor SX.e, NetSuite and any other ERP, one or several at once. Your ERP stays the system of record, and our own team builds and looks after the connection.',
        cta: 'Talk about integrations',
        secondary: 'How your data is protected',
        screen: {
          caption: 'In your ERP',
          title: 'CUSTOMER ORDER INQUIRY',
          customer: 'CUST 00318  HARLOW INDUSTRIAL',
          columns: ['DATE', 'ITEM', 'QTY', 'EXT'],
          rows: [
            ['07/22', 'VLV-0750-BR', '24', '1,512.00'],
            ['08/21', 'VLV-0750-BR', '24', '1,512.00'],
            ['09/24', 'VLV-0750-BR', '36', '2,268.00'],
          ],
          quote: 'QTE Q-2291   OPEN   9,150.00',
          keys: 'F3=Exit  F5=Refresh  F7=Prev  F8=Next',
        },
        card: {
          caption: 'Same customer, in Anytrail',
          list: 'Today’s follow-ups · 2 of 7',
          customer: 'Harlow Industrial',
          items: [
            {
              title: 'Late to reorder',
              body: 'Buys valves about every 30 days. The last order was 74 days ago.',
            },
            {
              title: 'Open quote',
              body: '$9,150, sent 9 days ago, with no follow-up.',
            },
          ],
          next: 'Call Harlow about valves and the open quote',
        },
      },
      systems: {
        titleLead: 'We connect to any ERP,',
        titleMark: 'including the one you run',
        body: 'Whichever ERP your business runs on, Anytrail can connect to it. Our own team builds the connection around your setup, not around a list of supported systems.',
        legacy: {
          lead: 'Older or customised?',
          body: 'That is fine too. Where an ERP has no way in from outside, we work from its exports: the files it already produces, read on a schedule.',
        },
        any: '+ any ERP',
        person: {
          name: 'Ivan Farfan',
          role: 'CTO',
          photo: '/team/ivan-farfan.jpg',
          line: 'Leads the team that builds your ERP connection.',
        },
      },
      how: {
        titleLead: 'How Anytrail',
        titleMark: 'works with your ERP',
        body: 'We connect to the ERP, bring it together with the tools around it, and put agents to work on what is there. The ERP stays where transactions are recorded.',
        steps: [
          {
            title: 'Connect your ERP',
            body: 'Our own engineers connect to it directly or, where that is not possible, through its exports. From you we need access and someone who knows how your data is organised.',
          },
          {
            title: 'Build one record',
            body: 'Customers, products, prices, stock, quotes, orders and invoices from the ERP, joined to the WhatsApp and email conversations around them.',
          },
          {
            title: 'Put agents to work',
            body: 'Agents draft quotes, prepare the day’s follow-ups and chase late invoices. Your team reviews what you want reviewed, and Anytrail writes to the ERP only along the paths you approve.',
          },
        ],
      },
      security: {
        label: 'Control',
        title: 'Know how your data is kept and who can act on it',
        body: 'Connecting the ERP is one decision. What Anytrail may do with the connection is a separate one, and it stays yours.',
        items: [
          {
            title: 'Your ERP stays the record',
            body: 'Nothing is migrated. Anytrail reads from the ERP you run and writes back to it.',
          },
          {
            title: 'Kept in your company’s account',
            body: 'Your data is stored in your company’s Anytrail account on Amazon Web Services, in the US East region.',
          },
          {
            title: 'Never sold',
            body: 'We do not sell your data, and we do not share it with third parties for their own marketing.',
          },
        ],
        link: 'Read the privacy policy',
      },
      faq: {
        title: 'Frequently asked questions',
        body: 'Don’t see yours? We can go through it on a call.',
        cta: 'Book a call',
        items: [
          {
            q: 'Which ERPs does Anytrail work with?',
            a: 'Any ERP, or several at once. That includes Epicor P21, Epicor Eclipse, Epicor Kinetic, Infor SX.e, NetSuite, SAP, Sage, DDI System and Tecsys, as well as older and homegrown systems. Tell us which one you run and how you reach it, and we will walk you through the connection.',
          },
          {
            q: 'Does Anytrail replace our ERP?',
            a: 'No. Anytrail connects to the ERP you already run, and it stays your system of record. Nothing is migrated out of it.',
          },
          {
            q: 'Can Anytrail send information back to our ERP?',
            a: 'Yes, where you allow it. Quotes and orders can be created in the ERP from Anytrail. Nothing is written along a path you have not approved.',
          },
          {
            q: 'How often will our data update?',
            a: 'It depends on how we reach your ERP: a direct connection can refresh more often than a file export. We agree the schedule with you during setup, by what each team needs to be current.',
          },
          {
            q: 'Can Anytrail connect more than one ERP or company?',
            a: 'Yes. Each one is connected separately and your team works across them from one place.',
          },
          {
            q: 'Who does the integration, and what do you need from us?',
            a: 'We do it. From you we need access to the ERP, or to an export of it, and someone who knows how your data is organised for a couple of conversations.',
          },
          {
            q: 'Does our data need to be clean before we start?',
            a: 'No. We work with it as it is and show you what we find: duplicate customers, products without a category, prices that disagree.',
          },
          {
            q: 'How long does it take to get up and running?',
            a: 'Weeks. Our own team does the connections, the data load and the rollout, and stays with yours until it is part of the working day. We agree the plan with you on the first calls.',
          },
        ],
      },
      stories: {
        titleLead: 'A closer look at',
        titleMark: 'Anytrail at work',
        all: 'All case studies',
        link: 'Read the case study',
      },
      finalCta: {
        title: 'Bring us your ERP. We will work through the connection.',
        body: 'Tell us which ERP you run and how your team uses it. We go through the data, the schedule and what gets written back with whoever looks after it on your side.',
        cta: 'Book a call',
      },
    },
  },

  es: {
    erp: {
      meta: {
        title: 'Conexión con tu ERP: Anytrail funciona con cualquier ERP | Anytrail',
        description:
          'Anytrail se conecta a cualquier ERP que use tu distribuidora, de Epicor P21 e Infor SX.e a NetSuite y SAP, sea uno o varios. El ERP sigue siendo el sistema de registro, nuestro equipo hace la conexión y tú decides qué se escribe de vuelta.',
        ogLocale: 'es_MX',
      },
      hero: {
        label: 'Conexión con tu ERP',
        title: 'Pon a trabajar los datos de tu ERP en todo el negocio',
        body: 'Anytrail se conecta a Epicor P21, Eclipse, Infor SX.e, NetSuite y cualquier otro ERP, sea uno o varios a la vez. Tu ERP sigue siendo el sistema de registro, y nuestro equipo hace la conexión y la mantiene.',
        cta: 'Platiquemos de integraciones',
        secondary: 'Cómo se protegen tus datos',
        screen: {
          caption: 'En tu ERP',
          title: 'CONSULTA DE PEDIDOS POR CLIENTE',
          customer: 'CLIENTE 00318  GRUPO ALBA',
          columns: ['FECHA', 'ARTÍCULO', 'CANT', 'IMPORTE'],
          rows: [
            ['22/07', 'VLV-0750-BR', '24', '30,240.00'],
            ['21/08', 'VLV-0750-BR', '24', '30,240.00'],
            ['24/09', 'VLV-0750-BR', '36', '45,360.00'],
          ],
          quote: 'COT Q-2291   ABIERTA   183,000.00',
          keys: 'F3=Salir  F5=Actualizar  F7=Ant  F8=Sig',
        },
        card: {
          caption: 'El mismo cliente, en Anytrail',
          list: 'Seguimientos de hoy · 2 de 7',
          customer: 'Grupo Alba',
          items: [
            {
              title: 'Atrasado para resurtir',
              body: 'Compra válvulas cada 30 días, más o menos. Su último pedido fue hace 74 días.',
            },
            {
              title: 'Cotización abierta',
              body: '$183,000, enviada hace 9 días, sin seguimiento.',
            },
          ],
          next: 'Llama a Grupo Alba por las válvulas y la cotización abierta',
        },
      },
      systems: {
        titleLead: 'Nos conectamos a cualquier ERP,',
        titleMark: 'incluido el que usas',
        body: 'Sea cual sea el ERP con el que opera tu negocio, Anytrail se puede conectar a él. Nuestro equipo hace la conexión a la medida de tu operación, no a partir de una lista de sistemas compatibles.',
        legacy: {
          lead: '¿Antiguo o personalizado?',
          body: 'También. Cuando un ERP no tiene forma de entrar desde fuera, trabajamos con sus exportaciones: los archivos que ya genera, leídos de forma programada.',
        },
        any: '+ cualquier ERP',
        person: {
          name: 'Ivan Farfan',
          role: 'CTO',
          photo: '/team/ivan-farfan.jpg',
          line: 'Dirige al equipo que hace la conexión con tu ERP.',
        },
      },
      how: {
        titleLead: 'Cómo trabaja Anytrail',
        titleMark: 'con tu ERP',
        body: 'Nos conectamos al ERP, lo juntamos con las herramientas que lo rodean y ponemos agentes a trabajar con lo que hay. El ERP sigue siendo donde se registran las operaciones.',
        steps: [
          {
            title: 'Conecta tu ERP',
            body: 'Nuestros ingenieros se conectan a él directamente o, cuando no se puede, por medio de sus exportaciones. De tu lado necesitamos acceso y alguien que conozca cómo están organizados tus datos.',
          },
          {
            title: 'Arma un solo registro',
            body: 'Clientes, productos, precios, existencias, cotizaciones, pedidos y facturas del ERP, unidos a las conversaciones de WhatsApp y correo que los rodean.',
          },
          {
            title: 'Pon a trabajar a los agentes',
            body: 'Los agentes redactan cotizaciones, preparan los seguimientos del día y dan seguimiento a las facturas vencidas. Tu equipo revisa lo que quieras que revise, y Anytrail escribe en el ERP solo por las vías que apruebas.',
          },
        ],
      },
      security: {
        label: 'Control',
        title: 'Sabe cómo se guardan tus datos y quién puede actuar sobre ellos',
        body: 'Conectar el ERP es una decisión. Lo que Anytrail puede hacer con la conexión es otra, y sigue siendo tuya.',
        items: [
          {
            title: 'Tu ERP sigue siendo el registro',
            body: 'No se migra nada. Anytrail lee del ERP que usas y escribe de vuelta en él.',
          },
          {
            title: 'En la cuenta de tu empresa',
            body: 'Tus datos se guardan en la cuenta de Anytrail de tu empresa en Amazon Web Services, en la región US East.',
          },
          {
            title: 'Nunca se venden',
            body: 'No vendemos tus datos ni los compartimos con terceros para su propia publicidad.',
          },
        ],
        link: 'Leer la política de privacidad',
      },
      faq: {
        title: 'Preguntas frecuentes',
        body: '¿No ves la tuya? La vemos en una llamada.',
        cta: 'Agenda una llamada',
        items: [
          {
            q: '¿Con qué ERP funciona Anytrail?',
            a: 'Con cualquier ERP, o con varios a la vez. Eso incluye Epicor P21, Epicor Eclipse, Epicor Kinetic, Infor SX.e, NetSuite, SAP, Sage, DDI System y Tecsys, además de sistemas antiguos y hechos en casa. Dinos cuál usas y cómo accedes a él, y te explicamos cómo sería la conexión.',
          },
          {
            q: '¿Anytrail reemplaza nuestro ERP?',
            a: 'No. Anytrail se conecta al ERP que ya usas, y ese sigue siendo tu sistema de registro. No se migra nada fuera de él.',
          },
          {
            q: '¿Anytrail puede enviar información de vuelta a nuestro ERP?',
            a: 'Sí, donde lo permitas. Las cotizaciones y los pedidos se pueden crear en el ERP desde Anytrail. No se escribe nada por una vía que no hayas aprobado.',
          },
          {
            q: '¿Cada cuánto se actualizan nuestros datos?',
            a: 'Depende de cómo accedamos a tu ERP: una conexión directa puede actualizarse más seguido que una exportación de archivos. La frecuencia la acordamos contigo durante la implementación, según lo que cada equipo necesita tener al día.',
          },
          {
            q: '¿Anytrail puede conectar más de un ERP o empresa?',
            a: 'Sí. Cada uno se conecta por separado y tu equipo trabaja con todos desde un solo lugar.',
          },
          {
            q: '¿Quién hace la integración y qué necesitan de nosotros?',
            a: 'La hacemos nosotros. De tu lado necesitamos acceso al ERP, o a una exportación, y alguien que conozca cómo están organizados tus datos para un par de conversaciones.',
          },
          {
            q: '¿Nuestros datos tienen que estar limpios antes de empezar?',
            a: 'No. Trabajamos con ellos como están y te mostramos lo que encontramos: clientes duplicados, productos sin categoría, precios que no coinciden.',
          },
          {
            q: '¿Cuánto tardamos en estar operando?',
            a: 'Semanas. Nuestro equipo hace las conexiones, la carga de datos y la implementación, y se queda con el tuyo hasta que sea parte del día a día. El plan lo acordamos contigo en las primeras llamadas.',
          },
        ],
      },
      stories: {
        titleLead: 'Una mirada de cerca a',
        titleMark: 'Anytrail en operación',
        all: 'Todos los casos de éxito',
        link: 'Leer el caso de éxito',
      },
      finalCta: {
        title: 'Tráenos tu ERP. La conexión la resolvemos contigo.',
        body: 'Cuéntanos qué ERP usas y cómo lo trabaja tu equipo. Revisamos los datos, la frecuencia y lo que se escribe de vuelta con quien lo administre de tu lado.',
        cta: 'Agenda una llamada',
      },
    },
  },
}
