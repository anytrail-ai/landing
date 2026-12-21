// Copy for the about page (pages/About.jsx).
//
// The page's own sections are the hero, the platform band's heading (its
// modules come from the platform page), the founder's story with its
// timeline, the people and the backers. The modules, the
// customer logos, the customer quote and the closing call to action are
// borrowed from the platform page and the Hidrorey case study, and keep
// their copy there.
//
// Keep these to what is true of the product and the company today. No
// figures, terms or history that have not been agreed.
export const ABOUT_COPY = {
  en: {
    about: {
      meta: {
        title: 'About us | Anytrail',
        description:
          'Anytrail builds AI software for wholesale distributors and industrial suppliers: one platform on top of the ERP, with agents doing the routine work in sales, operations and finance.',
        ogLocale: 'en_US',
      },
      hero: {
        label: 'About us',
        title: 'We are Anytrail',
        body: 'We’re building the AI platform for wholesalers. It connects all your systems and puts AI to work, so you can grow your business.',
        cta: 'Book a call',
        secondary: 'See what we’re building',
        // `video.src` is the demo's file (mp4 or webm) and `video.poster` its
        // still. With no `src` the frame stands empty and is flagged.
        video: { src: '/about/platform-demo.mp4', poster: '/about/platform-demo-poster.jpg', label: 'Watch the demo', missing: 'Demo video goes here' },
      },
      platform: {
        label: 'Our platform',
        title: 'The Anytrail platform',
        intro: 'We connect into your ERP and bring all your business data together.',
        layer: 'One shared data layer',
        tabsLabel: 'Modules',
      },
      story: {
        label: 'Our story',
        title: 'Why I started Anytrail',
        photo: '/about/hidrorey.webp',
        photoAlt: 'A Hidrorey industrial pressure washer',
        paragraphs: [
          'My family is in the wholesale business too. For the past 25 years they have sold pressure washers across the US and Latin America.',
          'Being that close to it, I saw most of the pain points first hand: leads that were lost, products without descriptions, the time that went into sourcing.',
          'We wanted to build a tool for them, and my family became our first customer. That tool became Anytrail.',
        ],
        name: 'Miguel Merlin',
        role: 'CEO',
        timeline: [
          { when: '25 years ago', title: 'A family wholesale business', body: 'My family starts the business they still run today.' },
          { when: 'The first customer', title: 'A tool built for them', body: 'We set out to fix lost leads, missing product descriptions and sourcing for my family’s company.' },
          { when: 'Today', title: 'One platform for wholesalers', body: 'CRM, sourcing, inventory and accounts receivable on one record, on top of the ERP.' },
        ],
      },
      team: {
        label: 'Leadership',
        title: 'The people behind the platform',
        people: [
          { name: 'Miguel Merlin', role: 'CEO', photo: '/team/miguel-merlin.jpg' },
          { name: 'Ivan Farfan', role: 'CTO', photo: '/team/ivan-farfan.jpg' },
        ],
      },
      customers: {
        label: 'Customers',
        title: 'What our customers say about us',
        link: 'Read the case studies',
      },
      investors: {
        label: 'Our backers',
        items: [{ name: 'Telora', logo: '/about/telora.svg', href: 'https://www.telora.com' }],
      },
    },
  },

  es: {
    about: {
      meta: {
        title: 'Nosotros | Anytrail',
        description:
          'Anytrail desarrolla software de IA para distribuidores mayoristas y proveedores industriales: una sola plataforma sobre el ERP, con agentes que hacen el trabajo rutinario de ventas, operaciones y finanzas.',
        ogLocale: 'es_ES',
      },
      hero: {
        label: 'Nosotros',
        title: 'Somos Anytrail',
        body: 'Estamos construyendo la plataforma de IA para mayoristas. Conecta todos tus sistemas y pone la IA a trabajar, para que puedas hacer crecer tu negocio.',
        cta: 'Agenda una llamada',
        secondary: 'Conoce lo que estamos construyendo',
        video: { src: '/about/demo.es.mp4', poster: '/about/demo-poster.es.jpg', label: 'Mira la demo', missing: 'Aquí va el video de la demo' },
      },
      platform: {
        label: 'Nuestra plataforma',
        title: 'La plataforma Anytrail',
        intro: 'Nos conectamos a tu ERP y reunimos todos los datos de tu negocio.',
        layer: 'Una sola capa de datos compartida',
        tabsLabel: 'Módulos',
      },
      story: {
        label: 'Nuestra historia',
        title: 'Por qué fundé Anytrail',
        photo: '/about/hidrorey.webp',
        photoAlt: 'Una hidrolavadora industrial Hidrorey',
        paragraphs: [
          'Mi familia también está en el negocio mayorista. Desde hace 25 años venden hidrolavadoras en Estados Unidos y América Latina.',
          'Al verlo tan de cerca, conocí de primera mano la mayoría de los problemas: prospectos que se perdían, productos sin descripción, el tiempo que se iba en el abastecimiento.',
          'Quisimos construir una herramienta para ellos, y mi familia se convirtió en nuestro primer cliente. Esa herramienta se convirtió en Anytrail.',
        ],
        name: 'Miguel Merlin',
        role: 'CEO',
        timeline: [
          { when: 'Hace 25 años', title: 'Un negocio mayorista familiar', body: 'Mi familia inicia el negocio que sigue operando hoy.' },
          { when: 'El primer cliente', title: 'Una herramienta hecha para ellos', body: 'Nos propusimos resolver los prospectos perdidos, las descripciones de producto faltantes y el abastecimiento en la empresa de mi familia.' },
          { when: 'Hoy', title: 'Una sola plataforma para mayoristas', body: 'CRM, abastecimiento, inventario y cuentas por cobrar sobre un solo registro, encima del ERP.' },
        ],
      },
      team: {
        label: 'Liderazgo',
        title: 'Las personas detrás de la plataforma',
        people: [
          { name: 'Miguel Merlin', role: 'CEO', photo: '/team/miguel-merlin.jpg' },
          { name: 'Ivan Farfan', role: 'CTO', photo: '/team/ivan-farfan.jpg' },
        ],
      },
      customers: {
        label: 'Clientes',
        title: 'Lo que dicen nuestros clientes',
        link: 'Lee los casos de éxito',
      },
      investors: {
        label: 'Quién nos respalda',
        items: [{ name: 'Telora', logo: '/about/telora.svg', href: 'https://www.telora.com' }],
      },
    },
  },
}
