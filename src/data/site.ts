export const SITE = {
  title: 'Gagandeep Singh, Ph.D.',
  description:
    'I am Gagandeep (Gagan) Singh, an immunovirologist at Kansas State University. I study viral immunopathogenesis and vaccines, from cattle and swine to laboratory models.',
  siteUrl: 'https://gdsdhol-stack.github.io',
  githubUrl: 'https://github.com/gdsdhol-stack',
  scholarUrl: 'https://scholar.google.com/citations?user=apRLKpAAAAAJ&hl=en',
  linkedinUrl: 'https://www.linkedin.com/in/gagandeep-singh-540573108/',
  phylodeconvAppUrl: 'https://phylodeconv.streamlit.app/',
};

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}
