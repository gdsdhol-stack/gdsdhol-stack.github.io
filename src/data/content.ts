export const RESEARCH_VISION = {
  unifyingQuestion:
    'How does host immunological history — shaped by prior exposures, mucosal context, and genetic diversity — govern emerging viral disease and protective immunity?',
  intro:
    'Emerging and re-emerging viruses rarely encounter immunologically naïve hosts. My research vision connects high-containment virology, mucosal immunology, rational vaccine design, and computational systems biology to understand host–pathogen interactions across species and inform broadly protective countermeasures.',
  themes: [
    {
      badge: 'Vision Theme 1 · Pathogenesis & Host Context',
      title: 'Immunological History & Host Diversity in Emerging Viral Disease',
      summary:
        'Investigating how prior microbial exposures, innate immune imprinting, and host genetic background shape susceptibility, viral tissue tropism, and immunopathology across high-consequence zoonotic and respiratory pathogens.',
      figure: {
        src: '/images/research-influenza-bmsc.png',
        alt: 't-SNE embeddings, cell-population shifts, and enriched biological pathways comparing control and bovine H5N1-exposed bovine milk somatic cells',
        width: 1110,
        height: 1500,
        narrow: true,
        captionPrefix:
          'Single-cell population shifts and enriched biological pathways in control versus bovine H5N1-exposed bovine milk somatic cells (bMSCs). From Singh G et al., ',
        journal: 'Viruses',
        captionSuffix: ', 2025',
        linkLabel: 'doi:10.3390/v17060811',
        linkUrl: 'https://doi.org/10.3390/v17060811',
        license: 'CC BY 4.0',
      },
    },
    {
      badge: 'Vision Theme 2 · Mucosal Immunity & Countermeasures',
      title: 'Rational Vaccines, Adjuvants & Durable Mucosal Protection',
      summary:
        'Advancing modular vaccine delivery, adjuvant design, and antibody-mediated immunity to establish durable protection at mucosal portals of viral entry—bridging systemic immunogenicity with transmission-blocking defense.',
      figure: {
        src: '/images/research-vaccines-neutralization.png',
        alt: 'Box plots of SARS-CoV-2 neutralization ID50 titers in vaccinated versus unvaccinated hamsters and antigenic cartography maps across WA1/2020, Alpha, Beta, Delta, and Mu variants',
        width: 1500,
        height: 1355,
        narrow: true,
        captionPrefix:
          'Neutralizing antibody titers (ID50) against WA1/2020 and variants of concern alongside antigenic cartography maps after breakthrough infection in vaccinated hamsters. From Diego JG, Singh G et al., ',
        journal: 'PLOS Pathogens',
        captionSuffix: ', 2024',
        linkLabel: 'doi:10.1371/journal.ppat.1011805',
        linkUrl: 'https://doi.org/10.1371/journal.ppat.1011805',
        license: 'CC BY 4.0',
      },
    },
    {
      badge: 'Vision Theme 3 · Systems & Computational Immunology',
      title: 'Cross-Species Single-Cell & Quantitative Immune Profiling',
      summary:
        'Combining high-dimensional cellular profiling with open-source computational methods to decode conserved and species-specific immune trajectories across preclinical models, agricultural hosts, and human cohorts.',
      figure: {
        src: '/images/research-comparative-phylodeconv.png',
        alt: 'Healthy-baseline granulocyte calibration across eight human, dog, swine, and horse cohorts, developmental shift between adults and infants, and operational diagnostics comparing reference panels',
        width: 1800,
        height: 573,
        narrow: false,
        captionPrefix:
          'Cross-species healthy-baseline granulocyte calibration across eight human, dog, swine, and horse cohorts, developmental shift analysis, and operational reference-panel diagnostics. From ',
        journal: 'phylodeconv v0.8.0 benchmark assets',
        captionSuffix: '',
        linkLabel: 'github.com/gdsdhol-stack/phylodeconv',
        linkUrl: 'https://github.com/gdsdhol-stack/phylodeconv',
        license: 'MIT License',
      },
    },
  ],
  contributions: [
    {
      title: 'High-Containment Zoonotic Pathogenesis & Bovine H5N1 Immunology',
      venues: 'Emerging Microbes & Infections 2026 · Nature 2025 · Viruses 2025 · Virus Genes 2024',
      text: 'Characterized clade 2.3.4.4b HPAI H5N1 replication dynamics, dairy farm environmental surveillance, milk somatic cell single-cell responses, and compartmentalized mammary versus systemic cytokine networks in cattle and swine under BSL-3/BSL-3Ag containment.',
    },
    {
      title: 'Host Genetic Diversity, Hybrid Immunity & Mycobiome Remodeling',
      venues: 'Nature Communications 2024 · PLOS Pathogens 2024 · Nature Immunology 2023 · Nature 2021',
      text: 'Demonstrated how host genetic background governs SARS-CoV-2 reinfection severity, how variant breakthroughs broaden hybrid immunity in mRNA-vaccinated hamsters, and how fungal microbiota drives sustained neutrophil activation in severe COVID-19.',
    },
    {
      title: 'Mucosal Vaccine Platforms, LNP Adjuvants & Conserved-Antigen Delivery',
      venues: 'Vaccine 2025 · Frontiers in Immunology 2025 · Small 2024 · npj Vaccines 2023 · Vaccine 2019',
      text: 'Evaluated intranasal NDV-vectored vaccines, LNP-encapsulated poly(I:C) and lipid-tuned adjuvants, amphiphilic invertible polymer M2e–HA2–HA1 influenza peptide delivery in pigs, and minimally replicative PEDV vaccination.',
    },
    {
      title: 'Broadly Protective Monoclonal Antibodies & Translational Antivirals',
      venues: 'Cell 2025 · Mol. Ther. Nucleic Acids 2024 · Hum. Vaccin. Immunother. 2025 · J. Immunol. 2024',
      text: 'Contributed to anti-A35 protective mpox monoclonal antibodies, H5N1 neuraminidase antibody discovery, peptide-conjugated morpholino oligomers, plitidepsin immunomodulation, and FcRn antagonism studies across academic and biopharma consortia.',
    },
  ],
  modelsAndOpenScience: [
    {
      label: 'Containment & Regulatory Readiness',
      value:
        'Extensive operational leadership in BSL-2, BSL-3, and BSL-3Ag facilities (KSU Biosecurity Research Institute & Mount Sinai), approved cross-PI sample-inactivation SOP authoring, and active Select Agent Security Risk Assessment (SRA) clearance.',
    },
    {
      label: 'In Vivo & Multi-Modal Platforms',
      value:
        'Mouse strains (K18-hACE2, CAST/EiJ, 129S1), Golden Syrian hamsters, swine/mini-pigs, poultry, and dairy cattle; spectral flow cytometry (FlowSOM/UMAP, ICS, AIM), 5′ scRNA-seq with V(D)J profiling, Luminex multiplex cytokines, antigenic cartography, and Oxford Nanopore viral sequencing.',
    },
    {
      label: 'Public Sequencing & Data Depositions',
      value:
        'NCBI GEO (GSE248984, GSE246866, GSE196990), GenBank (PP732373–PP732380), and GISAID (EPI_ISL_19091159), alongside open cross-PI BSL-3 inactivation SOPs and NIH CEIRR consortium resources.',
    },
  ],
};

export const SOFTWARE_PROJECTS = [
  {
    name: 'phylodeconv',
    version: 'v0.9.0',
    license: 'MIT License · Offline Python Package + Streamlit Web App',
    tagline:
      'Phylogenetically reconciled, cell-size-calibrated circulating immune-cell deconvolution from bulk RNA-seq across 11 vertebrate species.',
    problem:
      'In veterinary, agricultural, and non-model preclinical species (cattle, swine, dogs, horses, hamsters, guinea pigs, goats, sheep, chickens), validated species-specific flow cytometry panels are scarce and routine scRNA-seq across large cohorts is costly and loses fragile granulocytes.',
    highlights: [
      'Converts mRNA shares into physiological cell-count fractions via empirically validated cell-size factors (matched-CBC human whole-blood validation r = 0.985, Lin’s CCC = 0.984).',
      'Built on 39 audited healthy/SPF donors (230,986 immune cells across 7 vertebrate single-cell atlases) plus strict 1:1 ortholog transfer to 4 zero-shot mammals and opt-in 3-tier PANTHER fallback.',
      'Four solvers (DWLS, primal NuSVR, MuSiC, NNLS), automatic whole-blood vs. PBMC gating, optional TME purity mode, and Stage 2 10-module functional immune cell-state overlay with 3% abundance-floor safety gating.',
    ],
    install: 'pip install git+https://github.com/gdsdhol-stack/phylodeconv.git',
    scopeNote:
      'Validation scope: ground-truth and healthy-baseline validation covers human, dog, swine, and horse; cattle, chicken, mouse, hamster, guinea pig, goat, and sheep bulk targets are supported and documented transparently.',
    links: [
      { label: 'Launch Streamlit App', href: 'https://phylodeconv.streamlit.app/', primary: true },
      { label: 'GitHub Repository', href: 'https://github.com/gdsdhol-stack/phylodeconv', primary: false },
      { label: 'Web App Source', href: 'https://github.com/gdsdhol-stack/phylodeconv-app', primary: false },
    ],
  },
  {
    name: 'ImmunoChronos & ic-audit',
    version: 'v1.5.0 / v1.4.7',
    license: 'MIT License · Python Packages, CLI + Streamlit Web App',
    tagline:
      'Time-resolved single-cell cell–cell communication (CCC), multi-hop intracellular signaling cascade reconstruction, and calibration-aware spatial CCC auditing.',
    problem:
      'Conventional cluster-averaged cell–cell communication tools obscure rare responder subsets, ignore temporal ordering across signaling relays, and inflate false positives when spatial autocorrelation is left unaudited.',
    highlights: [
      'immunochronos (v1.5.0): single-cell signaling state scoring, physical time calibration (Modes 1–3), grid-aware temporal interaction inference, directional temporal-order permutation tests, multi-hop DAG cascades, and exploratory pathway blockade sensitivity.',
      'Bundled curated signaling ontologies (PBMC-24, Pan-109, Core-180, and 5,005 consensus entries) with bidirectional transcription-factor verification and optional CZ CELLxGENE Census streaming.',
      'ic-audit (v1.4.7): standalone, tool-agnostic spatial CCC statistical auditor implementing SAR_Error, MEM, GP_Residual, Ridge, Mixed-Effects, matched decoys, spatial block bootstrap, and empirical-quantile minimum detectable effects.',
    ],
    install: 'pip install ./ic_audit ./immunochronos',
    scopeNote:
      'Scope note: immunochronos and ic-audit are hypothesis-generation and statistical-auditing toolkits, not causal or biochemically verified signaling estimators.',
    links: [
      { label: 'Launch Streamlit App', href: 'https://immunochronos.streamlit.app/', primary: true },
      { label: 'GitHub Repository', href: 'https://github.com/gdsdhol-stack/immunochronos', primary: false },
      { label: 'Web App Source', href: 'https://github.com/gdsdhol-stack/immunochronos-app', primary: false },
      {
        label: 'User Manual',
        href: 'https://github.com/gdsdhol-stack/immunochronos/blob/main/docs/USER_MANUAL.md',
        primary: false,
      },
    ],
  },
  {
    name: 'scsexcal',
    version: 'v0.1.0',
    license: 'MIT License · Python Package + Streamlit Web App',
    tagline:
      'Depth- and cell-type-calibrated sex ratio estimation and demultiplexing for pooled scRNA-seq.',
    problem:
      'In shallow or 10x 5′ droplet scRNA-seq, nuclear XIST suffers ~90–95% dropout in female cells while ChrY panels including RPS4Y1 detect ~45–55% of males. Naive Male/(Male+Female) calling discards undetermined cells—mathematically turning a true 50:50 pool into ~85–90% Male with strong depth and lineage bias.',
    highlights: [
      'Cell-type- and UMI-depth-stratified two-component mixture EM (Poisson & Negative Binomial bounds) reporting marker sensitivities and unbiased cohort sex ratios.',
      'Per-cell Bayesian posterior calling combining an expanded 17-gene non-PAR ChrY panel, XIST/TSIX, and 13 ChrX X-inactivation escape genes.',
      'Builds 1:1 sex-balanced, cell-type- and UMI-matched subsets for downstream DE/signaling, plus pseudobulk donor-cluster sex assignment for Souporcell/Vireo outputs.',
    ],
    install: 'pip install git+https://github.com/gdsdhol-stack/scsexcal.git',
    scopeNote:
      'Pure NumPy, SciPy, and Pandas core (optional AnnData support) designed for fast, zero-bloat integration into single-cell preprocessing pipelines.',
    links: [
      { label: 'Launch Streamlit App', href: 'https://scscal.streamlit.app/', primary: true },
      { label: 'GitHub Repository', href: 'https://github.com/gdsdhol-stack/scsexcal', primary: false },
      { label: 'Web App Source', href: 'https://github.com/gdsdhol-stack/scsexcal-app', primary: false },
    ],
  },
];

export const TEACHING_DATA = {
  intro:
    'I approach university teaching and laboratory mentorship as a direct extension of scientific inquiry—guiding trainees beyond rote memorization toward mechanistic reasoning, critical analysis of primary evidence, and quantitative fluency in modern virology and immunology.',
  pillars: [
    {
      title: 'Active, Research-Driven Learning',
      text: 'Students engage with primary literature, real outbreak case studies (bovine H5N1 spillover, mpox clade emergence, SARS-CoV-2 variant evolution), and authentic datasets to formulate and test mechanistic hypotheses.',
    },
    {
      title: 'Inclusive & Scaffolded Mentorship',
      text: 'Courses and lab rotations begin with clear expectations and accessible conceptual anchors before scaffolding to independent troubleshooting, supporting learners across diverse academic, linguistic, and cultural backgrounds.',
    },
    {
      title: 'Quantitative & Computational Literacy',
      text: 'Flow cytometry plots, neutralization curves, multiplex cytokine profiles, and introductory single-cell workflows are embedded directly into core virology and immunology instruction rather than siloed.',
    },
  ],
  instruction: [
    {
      period: 'Sep 2018 – May 2019',
      role: 'Graduate Teaching Assistant — Undergraduate Microbiology',
      institution: 'North Dakota State University, Fargo, ND, USA (Supervisor: Dr. John McEvoy)',
      detail:
        'Independently instructed undergraduate Microbiology laboratory courses and classroom concept-reinforcement sessions, transitioning students from foundational wet-lab techniques to structured hypothesis-driven mini-projects and quantitative data interpretation.',
    },
  ],
  mentees: [
    {
      name: 'Dr. Juan García-Bernalt Diego',
      role: 'Visiting Ph.D. Student (University of Salamanca, Spain) · Mount Sinai, Jun–Aug 2022',
      outcome:
        'Day-to-day experimental mentor on SARS-CoV-2 reinfection and breakthrough models; resulted in two co-first-authored articles in Nature Communications (2024) and PLOS Pathogens (2024), plus Journal of Virology (2026).',
    },
    {
      name: 'Ms. Prajakta Warang',
      role: 'Research Associate · Mount Sinai, Nov 2021 – May 2023',
      outcome:
        'Mentored in preclinical virology, serology, and vaccine immunology; co-authored 10+ peer-reviewed articles and subsequently entered the Ph.D. program at Scripps Research.',
    },
    {
      name: 'Dr. Sujan Kafle, DVM',
      role: 'M.S. Student · Kansas State University, May 2024 – Aug 2026',
      outcome:
        'Mentored in high-containment H5N1 virology, multiparameter flow cytometry, and scRNA-seq analysis; co-authored Viruses (2025), Life (2025), Emerging Microbes & Infections (2025), and Nature (2025).',
    },
    {
      name: 'Ms. Ateeqa Ghuias',
      role: 'Visiting M.Sc. Student (University of Erlangen–Nuremberg, Germany) · Mount Sinai, Sep–Dec 2023',
      outcome:
        'Supervised hands-on training in experimental respiratory virology and functional immunological assays.',
    },
    {
      name: 'Dr. Shristi Ghimire, DVM',
      role: 'Research Assistant · Kansas State University, May – Dec 2024',
      outcome:
        'Mentored in bovine H5N1 cytokine and immunological profiling; co-author on Emerging Microbes & Infections (2026).',
    },
  ],
  coursesReady: [
    {
      level: 'Undergraduate',
      title: 'Molecular Virology & Viral Pathogenesis',
      scope: 'Viral genome architecture, entry, replication, innate sensing, spillover dynamics, and outbreak case analyses.',
    },
    {
      level: 'Undergraduate',
      title: 'Foundations of Cellular & Mucosal Immunology',
      scope: 'Innate/adaptive immunity, mucosal barrier defense, antibody effector functions, immunopathology, and clinical assay readouts.',
    },
    {
      level: 'Graduate / M.Sc.',
      title: 'Host–Pathogen Systems Virology & Single-Cell Analysis',
      scope: 'Primary literature critiques paired with practical interpretation of scRNA-seq, bulk deconvolution, and multiplex immune datasets.',
    },
    {
      level: 'Graduate / M.Sc.',
      title: 'Next-Generation Vaccines, Adjuvants & Antiviral Countermeasures',
      scope: 'mRNA/LNP formulation, mucosal adjuvants, viral vectors, monoclonal antibodies, and translational preclinical study design.',
    },
  ],
};

export const CV_DATA = {
  appointments: [
    {
      period: 'Feb 2024 – Aug 2026',
      role: 'Senior Fellow',
      institution: 'College of Veterinary Medicine, Kansas State University, Manhattan, KS, USA',
      advisor: 'Supervisor: Dr. Jürgen A. Richt (BRI / CEEZAD / CEIRR)',
      summary:
        'Led BSL-3/BSL-3Ag immunology and scRNA-seq workflows for HPAI H5N1 and mpox in cattle, swine, and small-animal models; characterized bovine compartmentalized cytokine networks and anti-H5N1 neuraminidase monoclonal antibodies; authored cross-PI BSL-3 sample-inactivation SOPs and mentored DVM/M.S. trainees.',
    },
    {
      period: 'Jan 2021 – Jan 2024',
      role: 'Postdoctoral Fellow',
      institution: 'Icahn School of Medicine at Mount Sinai, New York, NY, USA',
      advisor: 'Mentor: Dr. Michael Schotsaert',
      summary:
        'Led preclinical SARS-CoV-2, influenza A, and mpox studies in mice and hamsters under NIH SAVE and CRIPT/CEIRR (recognized with a letter from Dr. Anthony Fauci); investigated reinfection genetics, fungal mycobiome, NDV-vectored vaccines, and intranasal/LNP mucosal adjuvants with academic and biopharma partners.',
    },
    {
      period: 'Aug 2020 – Dec 2020',
      role: 'Postdoctoral Researcher',
      institution: 'Albert Einstein College of Medicine, Bronx, NY, USA',
      advisor: 'Mentor: Dr. Felipe Diaz-Griffero',
      summary:
        'Established and characterized the preclinical K18-hACE2 transgenic mouse model for SARS-CoV-2 infection studies.',
    },
    {
      period: 'Jun 2019 – Jul 2020',
      role: 'Research Specialist',
      institution: 'North Dakota State University, Fargo, ND, USA',
      advisor: 'Supervisor: Dr. Sheela Ramamoorthy',
      summary:
        'Evaluated pulmonary surfactant-based influenza vaccine delivery and oral bilosome delivery in swine, PCV2 immunodominance engineering, and dry heat/UV coronavirus decontamination.',
    },
    {
      period: 'Sep 2015 – May 2019',
      role: 'Doctoral Research Assistant & Graduate Teaching Assistant',
      institution: 'North Dakota State University, Fargo, ND, USA',
      advisor: 'Advisor: Dr. Sheela Ramamoorthy · GTA Supervisor: Dr. John McEvoy',
      summary:
        'Developed amphiphilic invertible-polymer delivery for an M2e–HA2–HA1 influenza peptide vaccine in pigs, a minimally replicative PEDV vaccine, and swine torque teno virus cross-species transmission studies; independently taught undergraduate Microbiology lab sections.',
    },
    {
      period: 'Jan 2012 – Jul 2015',
      role: 'Research Fellow',
      institution: 'Guru Angad Dev Veterinary and Animal Sciences University (GADVASU), Ludhiana, India',
      advisor: 'Supervisors: Dr. R. Verma & Dr. D. Deka',
      summary:
        'Conducted state-wide seroprevalence studies of porcine respiratory and reproductive viruses in India and contributed to DIVA vaccine development against bovine viral diarrhea virus (BVDV).',
    },
  ],
  education: [
    {
      period: '2015 – 2019',
      degree: 'Ph.D. in Molecular Pathogenesis (Veterinary Virology & Vaccinology)',
      institution: 'North Dakota State University, Fargo, ND, USA',
      detail: 'Dissertation: RNA Viral Prophylaxis: Problems and Potential Solutions (Advisor: Dr. Sheela Ramamoorthy).',
    },
    {
      period: '2010 – 2012',
      degree: 'M.S. in Animal Biotechnology (Minor: Veterinary Microbiology)',
      institution: 'Guru Angad Dev Veterinary and Animal Sciences University (GADVASU), Ludhiana, India',
      detail: 'Thesis: Molecular detection of avian oncogenic viruses from apparently healthy chickens (Advisor: Dr. Dipak Deka).',
    },
    {
      period: '2007 – 2010',
      degree: 'B.Sc. in Biotechnology',
      institution: 'Punjab Technical University, Jalandhar, India',
      detail: 'Undergraduate training in molecular biology, microbiology, and biotechnology.',
    },
  ],
  grantsAndProposals: [
    {
      year: '2024 – 2026',
      program: 'NIH/NIAID CEIRR (75N93021C00016), NBAF Transition Fund & KSU Endowed Funds',
      role: 'Senior Fellow / Assay & Immunology Lead (Funded; PI: Dr. J. A. Richt)',
      scope: 'HPAI H5N1 pathogenesis, compartmentalized immunity, farm surveillance, and mAb discovery in cattle and swine.',
    },
    {
      year: '2021 – 2024',
      program: 'NIH/NIAID CRIPT/CEIRR (75N93021C00014), NIH SAVE, R01AI160706 & R01DK130425',
      role: 'Postdoctoral Fellow (Funded; PI: Dr. M. Schotsaert)',
      scope: 'SARS-CoV-2 variant characterization, reinfection genetics, mycobiome immunology, and mucosal vaccine evaluation.',
    },
    {
      year: '2025 – 2026',
      program: 'European Research Council (ERC) Starting Grant — PROTECT',
      role: 'Principal Investigator (Independent Proposal Submitted)',
      scope: 'Protecting Newborns through Maternal Immunity and Next-Generation Vaccines.',
    },
    {
      year: '2023 – 2024',
      program: 'NIH R21 (PI, ×2) & NIH P01 Program Project Grant (Co-I)',
      role: 'Independent PI / Co-Investigator Proposals Submitted',
      scope: 'Mpox as a sexually transmitted pathogen (R21, PI); solute carriers in COVID-19 outcomes (R21, PI); H5N1 in dairy cattle (P01 Co-I with Drs. J. Richt & Y. Kawaoka).',
    },
  ],
  honors: [
    'Letter of Recognition from Dr. Anthony Fauci (NIAID Director) for contributions to the NIH SAVE SARS-CoV-2 research consortium (Mount Sinai)',
    'Member, Gamma Sigma Delta Honor Society of Agriculture (2018–present, NDSU Chapter)',
    'Frank Bain Scholarship & General Scholarship, North Dakota State University (2018)',
    'Denison Award, North Dakota Academy of Science (2017)',
    'HRD Program Master’s Scholarship, Department of Biotechnology, Government of India (2010–2012)',
  ],
  service: [
    'Co-Editor, Frontiers in Immunology; peer reviewer for 15+ international journals across virology, immunology, vaccines, and veterinary medicine',
    'Graduate Student Member, Faculty Search Committee, North Dakota State University (2018–2020)',
    'President, International Students Association (2018) & Treasurer, Veterinary and Microbiological Sciences Graduate Student Association, NDSU',
    'Cross-PI flow cytometry panel design, scRNA-seq standardization, and approved BSL-3 agent-inactivation SOP development at KSU BRI (2024–2026)',
  ],
  collaborations: [
    'Europe: University of Ghent (Prof. B. G. De Geest & Prof. B. N. Lambrecht — LNP mucosal adjuvants), argenx (FcRn antagonism), Charité – Universitätsmedizin Berlin (COVID-19 senescence), University of Salamanca, University of Erlangen–Nuremberg, PharmaMar.',
    'North America & Consortia: NIH SAVE and CEIRR/CRIPT networks; Weill Cornell, Mayo Clinic, Scripps Research, Mass Eye and Ear, University of Wisconsin, UIUC, Oregon State University, University of Wyoming; biopharma collaborations including Pfizer, Moderna, Phio Pharmaceuticals, 7 Hills Pharma, and ImmunityBio.',
  ],
};
