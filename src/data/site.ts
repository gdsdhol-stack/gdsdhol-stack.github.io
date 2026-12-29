export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  title: 'Gagandeep Singh, Ph.D.',
  shortName: 'Gagandeep (Gagan) Singh',
  roleHeadline: 'Molecular Virologist & Infectious-Disease Immunologist',
  eyebrow: 'Molecular Virology · Mucosal Immunology · Rational Vaccines',
  description:
    'Academic portfolio of Gagandeep Singh, Ph.D. — molecular virologist and infectious-disease immunologist studying viral pathogenesis, mucosal immunity, rational vaccines, and computational immunology across HPAI H5N1, SARS-CoV-2, and mpox.',
  email: 'gdsdhol@gmail.com',
  orcid: '0000-0003-3260-2631',
  orcidUrl: 'https://orcid.org/0000-0003-3260-2631',
  siteUrl: 'https://gdsdhol-stack.github.io',
  githubUrl: 'https://github.com/gdsdhol-stack',
  scholarUrl: 'https://scholar.google.com/citations?user=apRLKpAAAAAJ&hl=en',
  linkedinUrl: 'https://www.linkedin.com/in/gagandeep-singh-540573108/',
  phylodeconvRepoUrl: 'https://github.com/gdsdhol-stack/phylodeconv',
  phylodeconvAppUrl: 'https://phylodeconv.streamlit.app/',
  immunochronosRepoUrl: 'https://github.com/gdsdhol-stack/immunochronos',
  immunochronosAppUrl: 'https://immunochronos.streamlit.app/',
  immunochronosAppRepoUrl: 'https://github.com/gdsdhol-stack/immunochronos-app',
  immunochronosManualUrl:
    'https://github.com/gdsdhol-stack/immunochronos/blob/main/docs/USER_MANUAL.md',
  scsexcalRepoUrl: 'https://github.com/gdsdhol-stack/scsexcal',
  scsexcalAppUrl: 'https://scscal.streamlit.app/',
  scsexcalAppRepoUrl: 'https://github.com/gdsdhol-stack/scsexcal-app',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Software', href: '/software/' },
  { label: 'Teaching', href: '/teaching/' },
  { label: 'CV', href: '/cv/' },
];

export const KEY_METRICS = [
  {
    value: '42',
    label: 'Peer-reviewed articles',
    detail: '12 first or co-first author · +3 bioRxiv preprints',
  },
  {
    value: '14+ yrs',
    label: 'High-containment virology',
    detail: 'BSL-2, BSL-3 & BSL-3Ag across rodent and large-animal models',
  },
  {
    value: '3',
    label: 'Open-source Python tools',
    detail: 'phylodeconv v0.9.0 · ImmunoChronos v1.5.0 / ic-audit v1.4.7 · scsexcal v0.1.0',
  },
  {
    value: '1',
    label: 'Patent application',
    detail: 'H5N1 neuraminidase-targeting monoclonal antibodies',
  },
];

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}
