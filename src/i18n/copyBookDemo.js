// Copy for the book-a-demo page (/demo, /es/demo): a single
// screen with the pitch on the left and the booking card on the right.
//
// The day/time picker and its error messages are not repeated here: the page
// reads them from copy.schedule, the same strings the /schedule page uses.
//
// `title` is three parts so the middle one can carry the highlight.
// `interests` and `sizes` are sent to the backend inside the booking note, so
// their English and Spanish labels are what lands in the confirmation.
export const BOOK_DEMO_COPY = {
  en: {
    meta: {
      title: 'Book a demo | Anytrail',
      description:
        'Book a 30-minute Anytrail demo. See AI agents draft orders and quotes, find sales opportunities and chase invoices on top of your ERP.',
      ogLocale: 'en_US',
    },
    back: 'Back to anytrail.ai',
    eyebrow: 'Book a call',
    title: ['See Anytrail work ', 'on your own business', ''],
    bullets: [
      'Orders and quotes drafted for you, waiting for approval',
      'Sales opportunities found in the accounts you already have',
      'Demand forecast and invoices chased without adding headcount',
      'Plugs into your ERP and the tools around it',
    ],
    trustedLabel: 'Trusted by distributors like',
    // The photo is his LinkedIn profile picture (100px square source).
    quote: {
      text: 'Anytrail has given us the best return of any technology we’ve invested in. We’ve grown 18% year over year since we started using it.',
      name: 'Miguel Ibarra',
      role: 'CEO @ Hidrorey',
      photo: '/testimonials/miguel-ibarra.jpg',
    },
    card: {
      title: 'Where should we reach you?',
      intro: 'We want to learn how you currently run your processes.',
      name: 'Your name',
      email: 'Work email',
      website: 'Company website',
      websitePlaceholder: 'yourcompany.com',
      phone: 'Mobile phone (optional)',
      phonePlaceholder: '(305) 555-0123',
      phoneInvalid: 'Check the phone number. Outside the US, start with + and your country code.',
      // {terms} and {privacy} are replaced with links. Carriers require every part of the SMS line, and a box of its own.
      smsConsent:
        'Text me reminders and messages about my demo by SMS from Anytrail. Optional, not needed to book. Message frequency may vary. Standard message and data rates may apply. Reply STOP to opt out, HELP for help. See our {terms} and {privacy}.',
      whatsappConsent: 'Send me reminders and messages about my demo on WhatsApp from Anytrail. Optional. Reply STOP to stop them.',
      termsLink: 'terms and conditions',
      size: 'Team size',
      sizePlaceholder: 'Select one (optional)',
      sizes: ['1-50', '51-200', '201-500', '500+'],
      interestLabel: 'What would you like to see?',
      interests: ['CRM', 'Sourcing', 'Inventory', 'Accounts receivable'],
      next: 'Pick a time',
      timeTitle: 'Pick a time that works',
      timeIntro: 'Thirty minutes, by video.',
      edit: 'Edit your details',
      submit: 'Book the demo',
      booking: 'Booking...',
      noteInterest: 'Wants to see',
      noteSize: 'Team size',
      // {link} is replaced with a link to the privacy policy.
      reassurance: 'Your details stay with us. See our {link}.',
      privacyLink: 'privacy policy',
    },
  },
  es: {
    meta: {
      title: 'Agenda una demo | Anytrail',
      description:
        'Agenda una demo de Anytrail de 30 minutos. Agentes de IA que preparan pedidos y cotizaciones, encuentran oportunidades de venta y dan seguimiento a la cobranza sobre tu ERP.',
      ogLocale: 'es_MX',
    },
    back: 'Volver a anytrail.ai',
    eyebrow: 'Agenda una llamada',
    title: ['Mira Anytrail trabajar ', 'en tu propio negocio', ''],
    bullets: [
      'Pedidos y cotizaciones listos para que los apruebes',
      'Oportunidades de venta en las cuentas que ya tienes',
      'Pronóstico de demanda y cobranza sin contratar más gente',
      'Se conecta a tu ERP y a las herramientas que ya usas',
    ],
    trustedLabel: 'Confían en nosotros distribuidores como',
    quote: {
      text: 'Anytrail nos ha dado el mejor retorno de todas nuestras inversiones en tecnología. Hemos crecido 18% año contra año desde que empezamos a usarlo.',
      name: 'Miguel Ibarra',
      role: 'CEO @ Hidrorey',
      photo: '/testimonials/miguel-ibarra.jpg',
    },
    card: {
      title: '¿Dónde te contactamos?',
      intro: 'Queremos conocer cómo llevas tus procesos hoy.',
      name: 'Tu nombre',
      email: 'Correo de trabajo',
      website: 'Sitio web de la empresa',
      websitePlaceholder: 'tuempresa.com',
      phone: 'Celular (opcional)',
      phonePlaceholder: '81 1234 5678',
      phoneInvalid: 'Revisa el teléfono. Si no es de México, empieza con + y el código de tu país.',
      smsConsent:
        'Envíenme por SMS recordatorios y mensajes de Anytrail sobre mi demo. Es opcional; no hace falta para agendar. La frecuencia puede variar. Pueden aplicar tarifas estándar de mensajes y datos. Responde STOP o BAJA para dejar de recibirlos, HELP para ayuda. Consulta nuestros {terms} y el {privacy}.',
      whatsappConsent: 'Envíenme por WhatsApp recordatorios y mensajes de Anytrail sobre mi demo. Es opcional. Responde BAJA o STOP para dejar de recibirlos.',
      termsLink: 'términos y condiciones',
      size: 'Tamaño del equipo',
      sizePlaceholder: 'Elige uno (opcional)',
      sizes: ['1-50', '51-200', '201-500', '500+'],
      interestLabel: '¿Qué te gustaría ver?',
      interests: ['CRM', 'Abastecimiento', 'Inventario', 'Cuentas por cobrar'],
      next: 'Elegir horario',
      timeTitle: 'Elige el horario que te acomode',
      timeIntro: 'Treinta minutos, por video.',
      edit: 'Editar tus datos',
      submit: 'Agendar la demo',
      booking: 'Agendando...',
      noteInterest: 'Quiere ver',
      noteSize: 'Tamaño del equipo',
      reassurance: 'Tus datos se quedan con nosotros. Consulta nuestro {link}.',
      privacyLink: 'aviso de privacidad',
    },
  },
}
