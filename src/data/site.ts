export const SITE = {
  title: "Gagan's Science Stack",
  tagline:
    'Free, open-source Python pipelines and browser tools for immunovirology, comparative transcriptomics, and scientific writing.',
  author: 'Gagandeep Singh (Deep)',
  role: 'Immunovirologist · Vaccine & Antiviral Immunology / Viral Immunopathogenesis',
  siteUrl: 'https://gdsdhol-stack.github.io',
  githubUrl: 'https://github.com/gdsdhol-stack',
  scholarUrl: 'https://scholar.google.com/citations?user=apRLKpAAAAAJ&hl=en',
  linkedinUrl: 'https://www.linkedin.com/in/gagandeep-singh-540573108/',
  repoHint: 'gdsdhol-stack/gdsdhol-stack.github.io',
};

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}

export type RuntimeKind = 'browser' | 'streamlit' | 'gradio' | 'colab' | 'local';

export const RUNTIME_META: Record<
  RuntimeKind,
  { label: string; shortLabel: string; icon: string; badgeClass: string; host: string; sleep: string }
> = {
  browser: {
    label: 'Runs in Browser',
    shortLabel: 'In-Browser',
    icon: '⚡',
    badgeClass: 'badge-browser',
    host: 'GitHub Pages',
    sleep: 'Never sleeps',
  },
  streamlit: {
    label: 'Streamlit App',
    shortLabel: 'Streamlit',
    icon: '🐍',
    badgeClass: 'badge-streamlit',
    host: 'Streamlit Cloud',
    sleep: 'Sleeps after 12h',
  },
  gradio: {
    label: 'Gradio Space',
    shortLabel: 'Gradio',
    icon: '🤗',
    badgeClass: 'badge-gradio',
    host: 'Hugging Face Spaces',
    sleep: 'Sleeps after 48h',
  },
  colab: {
    label: 'Colab Notebook',
    shortLabel: 'Colab',
    icon: '📓',
    badgeClass: 'badge-colab',
    host: 'Google Colab',
    sleep: 'On-demand T4 GPU',
  },
  local: {
    label: 'Local CLI / Ollama',
    shortLabel: 'Local',
    icon: '💻',
    badgeClass: 'badge-local',
    host: 'Your computer',
    sleep: '100% offline',
  },
};
