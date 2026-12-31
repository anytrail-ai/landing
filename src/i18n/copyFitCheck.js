// Copy for the fit check (/diagnostic, /es/diagnostico), the page ads lead to,
// and for the page people see when a call would not help them (/not-a-fit).
// Question and option keys match src/fit.js. Anything missing from `fitCheck`
// (logos, quote, booking card) comes from BOOK_DEMO_COPY.
export const FIT_CHECK_COPY = {
  en: {
    fitCheck: {
      meta: {
        title: 'Is Anytrail a fit? | Anytrail',
        description:
          'Four quick questions to see whether Anytrail can help your accounts receivable team, then pick a time for a 30-minute demo.',
        ogLocale: 'en_US',
      },
      eyebrow: 'Four quick questions',
      title: ['Find out if Anytrail fits ', 'your receivables', ''],
      bullets: [
        'Customer portals, deductions and delivery receipts in your AR workflow',
        'Works on top of the ERP you already have',
        'Enersafety cut its days to get paid (DSO) from 39 to 31',
        'If it fits, pick a time for a 30-minute demo right here',
      ],
      // The Hidrorey quote is about sales, so it stays off this page.
      quote: null,
      progress: 'Question {n} of {total}',
      previous: 'Previous question',
      questions: {
        pain: {
          title: 'What slows your collections down the most?',
          options: {
            portals: 'Submitting invoices to customer portals',
            deductions: 'Deductions and short payments',
            delivery: 'Getting signed delivery receipts',
            late: 'Chasing late invoices',
            contracts: 'Enforcing contracts',
            none: 'None of these',
          },
        },
        volume: {
          title: 'How many invoices do you send each month?',
          options: {
            under_100: 'Fewer than 100',
            '100_500': '100 to 500',
            '500_2000': '500 to 2,000',
            over_2000: 'More than 2,000',
          },
        },
        role: {
          title: 'What is your role?',
          options: {
            owner: 'Owner, CEO or CFO',
            finance_lead: 'Controller or finance manager',
            ar_team: 'Accounts receivable or collections',
            outside: 'I don’t work at a company that invoices other businesses',
          },
        },
        timing: {
          title: 'When would you like this solved?',
          options: {
            now: 'As soon as possible',
            quarter: 'In the next three months',
            later: 'Later than that',
            exploring: 'I’m just looking for now',
          },
        },
      },
      card: {
        title: 'Looks like a fit. Where should we reach you?',
        intro: 'Next you pick a time for the demo.',
        edit: 'Edit your details',
      },
      noteLabels: { pain: 'Slowed down by', volume: 'Invoices a month', role: 'Role', timing: 'Timing' },
    },
    notFit: {
      meta: {
        title: 'Not a fit right now | Anytrail',
        description: 'A demo would not help you yet. Here is what you can read in the meantime.',
        ogLocale: 'en_US',
      },
      title: 'We don’t think a demo would help you right now',
      body: 'Anytrail is built for companies that send at least 100 invoices a month to other businesses and lose time getting them paid. From your answers, that isn’t your situation today, so we’d rather not take half an hour of your day.',
      readLead: 'If that changes, this is what we do:',
      retry: 'Change my answers',
    },
  },
  es: {
    fitCheck: {
      meta: {
        title: '¿Anytrail es para ti? | Anytrail',
        description:
          'Cuatro preguntas rápidas para saber si Anytrail le sirve a tu equipo de cuentas por cobrar. Después eliges horario para una demo de 30 minutos.',
        ogLocale: 'es_MX',
      },
      eyebrow: 'Cuatro preguntas rápidas',
      title: ['Descubre si Anytrail le sirve ', 'a tu cobranza', ''],
      bullets: [
        'Portales, deducciones y comprobantes de entrega en tu flujo de cobranza',
        'Funciona sobre el ERP que ya tienes',
        'Enersafety bajó sus días de cobro (DSO) de 39 a 31',
        'Si te sirve, eliges aquí mismo el horario para una demo de 30 minutos',
      ],
      quote: null,
      progress: 'Pregunta {n} de {total}',
      previous: 'Pregunta anterior',
      questions: {
        pain: {
          title: '¿Qué es lo que más frena tu cobranza?',
          options: {
            portals: 'Subir facturas a los portales de clientes',
            deductions: 'Deducciones y pagos incompletos',
            delivery: 'Conseguir comprobantes de entrega firmados',
            late: 'Perseguir facturas vencidas',
            contracts: 'Hacer cumplir los contratos',
            none: 'Nada de lo anterior',
          },
        },
        volume: {
          title: '¿Cuántas facturas emites al mes?',
          options: {
            under_100: 'Menos de 100',
            '100_500': 'De 100 a 500',
            '500_2000': 'De 500 a 2,000',
            over_2000: 'Más de 2,000',
          },
        },
        role: {
          title: '¿Cuál es tu puesto?',
          options: {
            owner: 'Dueño, director general o director de finanzas',
            finance_lead: 'Contralor o gerente de finanzas',
            ar_team: 'Cuentas por cobrar o cobranza',
            outside: 'No trabajo en una empresa que le facture a otras empresas',
          },
        },
        timing: {
          title: '¿Para cuándo quieres resolverlo?',
          options: {
            now: 'Lo antes posible',
            quarter: 'En los próximos tres meses',
            later: 'Más adelante',
            exploring: 'Por ahora solo estoy viendo opciones',
          },
        },
      },
      card: {
        title: 'Parece que sí te sirve. ¿Dónde te contactamos?',
        intro: 'Después eliges el horario de la demo.',
        edit: 'Editar tus datos',
      },
      noteLabels: { pain: 'Lo que más frena', volume: 'Facturas al mes', role: 'Puesto', timing: 'Para cuándo' },
    },
    notFit: {
      meta: {
        title: 'Por ahora no | Anytrail',
        description: 'Una demo todavía no te ayudaría. Esto es lo que puedes leer mientras tanto.',
        ogLocale: 'es_MX',
      },
      title: 'Creemos que una demo no te ayudaría por ahora',
      body: 'Anytrail está hecho para empresas que emiten al menos 100 facturas al mes a otras empresas y pierden tiempo en cobrarlas. Por tus respuestas, hoy no es tu caso, y preferimos no quitarte media hora.',
      readLead: 'Si eso cambia, esto es lo que hacemos:',
      retry: 'Cambiar mis respuestas',
    },
  },
}
