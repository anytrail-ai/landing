# The demo funnel for ads

    ad -> /diagnostic -> four questions -> fit:     details, time, /thanks
                                       -> not fit: /not-a-fit

Spanish: `/es/diagnostico` and `/es/por-ahora-no`. The page first shipped as
`/fit-check`, which redirects here (`vercel.json`).

## Who qualifies

`src/fit.js` holds the questions and which answers rule a call out. Today: no
collections problem we solve, fewer than 100 invoices a month, or not at a
company that invoices other businesses. Timing is asked but never turns anyone
away. The 100-invoice line is a starting guess; `/not-a-fit` states it too
(`src/i18n/copyFitCheck.js`), so change both.

## What Meta hears

| Event | When |
|-------|------|
| `PageView` | every page |
| `Lead` | every booking, from any page |
| `Schedule` | a booking that passed the fit check |

Setting up a campaign:

1. Send ads to `https://www.anytrail.ai/diagnostic` (or `/es/diagnostico`).
2. Paste this into the ad's **URL parameters**, so each booking names its ad:

       utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{ad.id}}

   Names over 100 characters, or containing `@`, `<` or `>`, are dropped.
3. Optimise the ad set for `Schedule`. Meta only learns from an event it sees
   often enough; while bookings are few, optimise for `Lead` or landing page
   views and switch later.
4. Retargeting audience: visited `/diagnostic`, excluding visitors of `/thanks`
   and `/not-a-fit`.

## Reading it

- Each booking's team email and Slack ping carry the answers and a `Source:` line
  ending in the ad's name and id. The booking row stores both (`fitAnswers`,
  `attribution`).
- GA4 receives `fit_answer` (`step`, `value`) and `fit_result`.
- `infra/telemetry/report.sh` on page `fitCheck-en` or `fitCheck-es` prints how
  many sessions answered each question. The collector must be redeployed once
  (`infra/telemetry/deploy.sh`) before it accepts these events.

## After someone books

The CRM (lead-crm, Contacts > Demo messages) reads each booking within a minute and sends
the reminders (1 day, 2 hours, 30 minutes), the nurture emails and the texts. Their words
and times are edited there. While they are on, this repo's own reminder emails (1 day and
1 hour) stay quiet; if the CRM is off or does not answer, they go out as before
(`demo-backend/src/reminders/crm.ts`).

Texts go only to people who gave a mobile number and ticked the box. The box's wording in
`src/i18n/copyBookDemo.js` is what carriers review when a number is registered for SMS.

## Which times are offered

Weekdays 9 to 5 New York, except US holidays (`demo-backend/src/schedule/holidays.ts`),
existing bookings, and anything in our Google Calendar. To turn the calendar on:

1. In Google Cloud, create a service account, enable the Calendar API, and create a JSON key.
2. In Google Calendar, share the calendar with the service account's email, "See only free/busy".
3. Put this in the secret `anytrail/demo/google-calendar`:
   `{"client_email":"…","private_key":"…","calendars":["miguel@anytrail.ai"]}`

Until then no calendar is checked. If Google fails, times are still offered and the log says
`calendar_unavailable`.
