import { LANG_PATH, ROUTES } from '../i18n/copy'
import { MODULE_ICONS } from './platform/moduleIcons'

// The site's menus, shown as dropdowns in the header (Navbar.jsx) and as
// columns in the footer (Footer.jsx). Each menu is a list of link groups; a group
// with no links is dropped, and so is a menu left with no groups, so an item
// only shows once it has somewhere to go. Sections of the home page are
// linked with the home path in front, so they work from every page.
export function buildMenus(lang, copy) {
  const m = copy.platform.menu
  const routes = ROUTES[lang]
  const section = (id) => `${LANG_PATH[lang]}#${id}`
  const link = (href, label, Icon) => ({ href, label, Icon })

  return [
    {
      id: 'about',
      label: m.about,
      // Its groups go one under the other.
      stack: true,
      groups: [
        { label: m.company, links: [link(routes.about, m.aboutUs)] },
        {
          label: m.legalGroup,
          links: [link(routes.privacy, m.privacy), link(routes.terms, m.terms)],
        },
      ],
    },
    {
      id: 'platform',
      label: m.platform,
      blurb: m.platformBlurb,
      groups: [
        {
          label: m.platformGroup,
          links: [
            link(routes.overview, m.overview),
            link(routes.agents, m.agents),
            link(routes.integrations, m.integrations),
            link(routes.erp, m.erp),
          ],
        },
        {
          label: m.modulesGroup,
          // A module without a page of its own goes to the home page's
          // module section.
          links: copy.platform.modules.items.map((item) =>
            link(
              item.page ? routes[item.page] : section('modules'),
              item.name,
              MODULE_ICONS[item.id],
            ),
          ),
        },
      ],
    },
    {
      id: 'customers',
      label: m.customers,
      groups: [
        {
          label: m.customerStories,
          links: [link(routes.caseStudies, m.caseStudies)],
        },
      ],
    },
    {
      id: 'partners',
      label: m.partners,
      groups: [
        { label: m.partnersGroup, links: [link(routes.partners, m.becomePartner)] },
      ],
    },
  ]
    .map((menu) => ({
      ...menu,
      groups: menu.groups
        .map((g) => ({ ...g, links: g.links.filter((l) => l.href) }))
        .filter((g) => g.links.length > 0),
    }))
    .filter((menu) => menu.groups.length > 0)
}
