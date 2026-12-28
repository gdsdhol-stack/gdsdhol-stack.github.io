export interface Publication {
  id: string;
  number: number;
  kind: 'article' | 'preprint';
  year: number;
  authors: string;
  title: string;
  journal: string;
  details: string;
  doi: string;
  doiUrl: string;
  firstAuthor: boolean;
  coFirst: boolean;
  representative: number | null;
  tags: string[];
  highlight?: string;
}

export const PEER_REVIEWED_ARTICLES: Publication[] = [
  {
    "id": "article-1",
    "number": 1,
    "kind": "article",
    "year": 2026,
    "authors": "Bermejo-Jambrina, M., Netzl, A., Knabl, L., Schmitt, M. M., Rössler, A., Singh, G., Park, S.-C., Schotsaert, M., Mykytyn, A., Haagmans, B. L., Borena, W., Smith, D. J., & Kimpel, J.",
    "title": "Mapping SARS-CoV-2 immunity after an XBB.1.5 booster by antigenic cartography of merged human and hamster sera",
    "journal": "npj Vaccines",
    "details": "11(1), 215",
    "doi": "10.1038/s41541-026-01516-7",
    "doiUrl": "https://doi.org/10.1038/s41541-026-01516-7",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-2",
    "number": 2,
    "kind": "article",
    "year": 2026,
    "authors": "Singh, G., Cool, K., Ghimire, S., Trujillo, J. D., Morozov, I., Gaudreault, N. N., Lv, H., Jiang, K., Li, Y., Tuvshintulga, B., McDowell, C. D., García-Sastre, A., Wu, N. C., & Richt, J. A.",
    "title": "Compartmentalized cytokine networks and systemic immune remodelling in bovine mammary H5N1 infection",
    "journal": "Emerging Microbes & Infections",
    "details": "15(1), 2686469",
    "doi": "10.1080/22221751.2026.2686469",
    "doiUrl": "https://doi.org/10.1080/22221751.2026.2686469",
    "firstAuthor": true,
    "coFirst": false,
    "representative": 1,
    "tags": [
      "Influenza & H5N1",
      "Zoonotic & Veterinary"
    ],
    "highlight": "Defines compartmentalized cytokine networks and systemic immune remodeling during bovine mammary HPAI H5N1 infection in BSL-3Ag containment."
  },
  {
    "id": "article-3",
    "number": 3,
    "kind": "article",
    "year": 2026,
    "authors": "Diego, J. G.-B., Arranz-Herrero, J., Laghlali, G., Burgess, E., Park, S.-C., Singh, G., Chang, L. A., Warang, P., Noureddine, M., Ochando, J., Nistal-Villan, E., & Schotsaert, M.",
    "title": "Disease modulation by TIV vaccination during secondary pneumococcal infections in influenza-infected mice",
    "journal": "Journal of Virology",
    "details": "100(2), e01774-25",
    "doi": "10.1128/jvi.01774-25",
    "doiUrl": "https://doi.org/10.1128/jvi.01774-25",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-4",
    "number": 4,
    "kind": "article",
    "year": 2025,
    "authors": "Singh, G., Assato, P., Fitz, I., Kafle, S., & Richt, J. A.",
    "title": "Differential host responses and viral replication of highly pathogenic avian influenza H5N1 strains in diverse cell lines with a raw milk supplement",
    "journal": "Life",
    "details": "15(10), 1625",
    "doi": "10.3390/life15101625",
    "doiUrl": "https://doi.org/10.3390/life15101625",
    "firstAuthor": true,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1"
    ]
  },
  {
    "id": "article-5",
    "number": 5,
    "kind": "article",
    "year": 2025,
    "authors": "Chang, L. A., Yeung, S. T., Warang, P., Noureddine, M., Singh, G., Webb, B. T., Burgess, E., & Schotsaert, M.",
    "title": "Transient lung eosinophilia during breakthrough influenza infection in vaccinated mice is associated with protective and balanced Type 1/2 immune responses",
    "journal": "Journal of Virology",
    "details": "99(11), e00965-25",
    "doi": "10.1128/jvi.00965-25",
    "doiUrl": "https://doi.org/10.1128/jvi.00965-25",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1"
    ]
  },
  {
    "id": "article-6",
    "number": 6,
    "kind": "article",
    "year": 2025,
    "authors": "Fantin, R. F., Yuan, M., Park, S.-C., Bozarth, B., Cohn, H., Ignacio, M., Earl, P., Civljak, A., Laghlali, G., Zhang, D., Zhu, X., Crandell, J., Monteiro, V., Clark, J. J., Cotter, C., Burkhardt, M., Singh, G., Warang, P., García-Bernalt Diego, J., Srivastava, K., Lugo, L. A., Pischel, L., Yildirim, I., Omer, S. B., da Silva, D., Krammer, F., Bajic, G., Simon, V., Schotsaert, M., Lucas, C., Wilson, I. A., Moss, B., & Coelho, C. H.",
    "title": "Human monoclonal antibodies targeting A35 protect from death caused by mpox",
    "journal": "Cell",
    "details": "188(22), 6236–6252.e18",
    "doi": "10.1016/j.cell.2025.08.004",
    "doiUrl": "https://doi.org/10.1016/j.cell.2025.08.004",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Mpox",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-7",
    "number": 7,
    "kind": "article",
    "year": 2025,
    "authors": "Singh, G., Kafle, S., Assato, P., Goraya, M., Morozov, I., & Richt, J. A.",
    "title": "Single-cell analysis of host responses in bovine milk somatic cells (bMSCs) following HPAIV bovine H5N1 influenza exposure",
    "journal": "Viruses",
    "details": "17(6), 811",
    "doi": "10.3390/v17060811",
    "doiUrl": "https://doi.org/10.3390/v17060811",
    "firstAuthor": true,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-8",
    "number": 8,
    "kind": "article",
    "year": 2025,
    "authors": "Kwon, T., Trujillo, J. D., Carossino, M., Machkovech, H. M., Cool, K., Lyoo, E. L., Singh, G., Kafle, S., Elango, S., Vediyappan, G., Wei, W., Minor, N., Matias-Ferreyra, F. S., Morozov, I., Gaudreault, N. N., Balasuriya, U. B. R., Hensley, L. E., Diel, D. G., Ma, W., Friedrich, T. C., & Richt, J. A.",
    "title": "Pathogenicity and transmissibility of bovine-derived HPAI H5N1 B3.13 virus in pigs",
    "journal": "Emerging Microbes & Infections",
    "details": "14(1), 2509742",
    "doi": "10.1080/22221751.2025.2509742",
    "doiUrl": "https://doi.org/10.1080/22221751.2025.2509742",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-9",
    "number": 9,
    "kind": "article",
    "year": 2025,
    "authors": "Warang, P., Singh, G., Moshir, M., Binazon, O., Laghlali, G., Chang, L. A., Wouters, H., Vanhoenacker, P., Notebaert, M., Elhemdaoui, N., Augustynková, K., Steeland, S., Ulrichts, P., Baumeister, J., & Schotsaert, M.",
    "title": "Impact of FcRn antagonism on vaccine-induced protective immune responses against viral challenge in COVID-19 and influenza mouse vaccination models",
    "journal": "Human Vaccines & Immunotherapeutics",
    "details": "21(1), 2470542",
    "doi": "10.1080/21645515.2025.2470542",
    "doiUrl": "https://doi.org/10.1080/21645515.2025.2470542",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-10",
    "number": 10,
    "kind": "article",
    "year": 2025,
    "authors": "Stephens, E. B., Kunec, D., Henke, W., Vidal, R. M., Greishaber, B., Saud, R., Kalamvoki, M., Singh, G., Kafle, S., Trujillo, J. D., Ferreyra, F. M., Morozov, I., & Richt, J. A.",
    "title": "The role of the tyrosine-based sorting signals of the ORF3a protein of SARS-CoV-2 in intracellular trafficking and pathogenesis",
    "journal": "Viruses",
    "details": "17(4), 522",
    "doi": "10.3390/v17040522",
    "doiUrl": "https://doi.org/10.3390/v17040522",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2"
    ]
  },
  {
    "id": "article-11",
    "number": 11,
    "kind": "article",
    "year": 2025,
    "authors": "Toner, Y. C., Munitz, J., Prevot, G., Morla-Folch, J., Wang, W., van Elsas, Y., Priem, B., Deckers, J., Anbergen, T., Beldman, T. J., Brechbühl, E. E. S., Aksu, M. D., Ziogas, A., Sarlea, S. A., Ozturk, M., Zhang, Z., Li, W., Li, Y., Maier, A., Fernandes, J. C., Cremers, G. A. O., van Genabeek, B., Kreijtz, J. H., Lutgens, E., Riksen, N. P., Janssen, H. M., Söntjens, S. H. M., Hoeben, F. J. M., Kluza, E., Singh, G., Giamarellos-Bourboulis, E. J., Schotsaert, M., Duivenvoorden, R., van der Meel, R., Joosten, L. A. B., Cai, L., Temel, R. E., Fayad, Z. A., Mhlanga, M. M., van Leent, M. M. T., Teunissen, A. J. P., Netea, M. G., & Mulder, W. J. M.",
    "title": "Targeting mTOR in myeloid cells prevents infection-associated inflammation",
    "journal": "iScience",
    "details": "28(4), 112163",
    "doi": "10.1016/j.isci.2025.112163",
    "doiUrl": "https://doi.org/10.1016/j.isci.2025.112163",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Viral Immunology"
    ]
  },
  {
    "id": "article-12",
    "number": 12,
    "kind": "article",
    "year": 2025,
    "authors": "González-Domínguez, I., Abdeljawad, A., Lai, T. Y., Boza, M., McCroskery, S., Lemus, N., Slamanig, S., Singh, G., Warang, P., Yellin, T., Abbad, A., Carreño, J. M., Dolange, V., Martínez-Guevara, J. L., Singh, G., Barcena-Varela, M., Chang, L. A., Schotsaert, M., Krammer, F., Palese, P., & Sun, W.",
    "title": "Mucosal multivalent NDV-based vaccine provides cross-reactive immune responses against SARS-CoV-2 variants in animal models",
    "journal": "Frontiers in Immunology",
    "details": "16, 1524477",
    "doi": "10.3389/fimmu.2025.1524477",
    "doiUrl": "https://doi.org/10.3389/fimmu.2025.1524477",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-13",
    "number": 13,
    "kind": "article",
    "year": 2025,
    "authors": "Slamanig, S., Lemus, N., Lai, T. Y., Singh, G., Mishra, M., Abdeljawad, A., Boza, M., Dolange, V., Singh, G., Lee, B., González-Domínguez, I., Schotsaert, M., Krammer, F., Palese, P., & Sun, W.",
    "title": "A single immunization with intranasal Newcastle disease virus (NDV)-based XBB.1.5 variant vaccine reduces disease and transmission in animals against matched-variant challenge",
    "journal": "Vaccine",
    "details": "45, 126586",
    "doi": "10.1016/j.vaccine.2024.126586",
    "doiUrl": "https://doi.org/10.1016/j.vaccine.2024.126586",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-14",
    "number": 14,
    "kind": "article",
    "year": 2025,
    "authors": "Halwe, N. J., Cool, K., Breithaupt, A., Schön, J., Trujillo, J. D., Nooruzzaman, M., Kwon, T., Ahrens, A. K., Britzke, T., McDowell, C. D., Piesche, R., Singh, G., Pinho dos Reis, V., Kafle, S., Pohlmann, A., Gaudreault, N. N., Corleis, B., Ferreyra, F. M., Carossino, M., Balasuriya, U. B. R., Hensley, L., Morozov, I., Covaleda, L. M., Diel, D. G., Ulrich, L., Hoffmann, D., Beer, M., & Richt, J. A.",
    "title": "H5N1 clade 2.3.4.4b dynamics in experimentally infected calves and cows",
    "journal": "Nature",
    "details": "637(8047), 903–912",
    "doi": "10.1038/s41586-024-08063-y",
    "doiUrl": "https://doi.org/10.1038/s41586-024-08063-y",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-15",
    "number": 15,
    "kind": "article",
    "year": 2024,
    "authors": "Cool, K., Gaudreault, N. N., Trujillo, J. D., Morozov, I., McDowell, C. D., Bold, D., Kwon, T., Balaraman, V., Assato, P., Madden, D. W., Mantlo, E., Souza-Neto, J., Matias-Ferreyra, F., Retallick, J., Singh, G., Schotsaert, M., Carossino, M., Balasuriya, U. B. R., Wilson, W. C., Pogranichniy, R. M., García-Sastre, A., & Richt, J. A.",
    "title": "Experimental co-infection of calves with SARS-CoV-2 Delta and Omicron variants of concern",
    "journal": "Emerging Microbes & Infections",
    "details": "13(1), 2281356",
    "doi": "10.1080/22221751.2023.2281356",
    "doiUrl": "https://doi.org/10.1080/22221751.2023.2281356",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-16",
    "number": 16,
    "kind": "article",
    "year": 2024,
    "authors": "Vincent, R., Rapoport, D., Balchandani, P., Borrello, J., Schotsaert, M., Karlicek, R., Laghlali, G., Warang, P., Park, S., Singh, G., Morgan, I., Paredes, J., Rathnasinghe, R., Wolf, J., & García-Sastre, A.",
    "title": "Portable UV-C device to treat high flow of infectious aerosols generated during clinical respiratory care",
    "journal": "Scientific Reports",
    "details": "14(1), 31799",
    "doi": "10.1038/s41598-024-82901-x",
    "doiUrl": "https://doi.org/10.1038/s41598-024-82901-x",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Viral Immunology"
    ]
  },
  {
    "id": "article-17",
    "number": 17,
    "kind": "article",
    "year": 2024,
    "authors": "Sakai, A.*, Singh, G.*, Khoshbakht, M., Bittner, S., Löhr, C. V., Diaz-Tapia, R., Warang, P., White, K., Luo, L. L., Tolbert, B., Blanco, M., Chow, A., Guttman, M., Li, C., Bao, Y., Ho, J., Maurer-Stroh, S., Chatterjee, A., Chanda, S., García-Sastre, A., Schotsaert, M., Teijaro, J. R., Moulton, H. M., & Stein, D. A.",
    "title": "Inhibition of SARS-CoV-2 growth in the lungs of mice by a peptide-conjugated morpholino oligomer targeting viral RNA",
    "journal": "Molecular Therapy Nucleic Acids",
    "details": "35(4), 102331",
    "doi": "10.1016/j.omtn.2024.102331",
    "doiUrl": "https://doi.org/10.1016/j.omtn.2024.102331",
    "firstAuthor": true,
    "coFirst": true,
    "representative": null,
    "tags": [
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-18",
    "number": 18,
    "kind": "article",
    "year": 2024,
    "authors": "Singh, G.*, García-Bernalt Diego, J.*, Warang, P., Park, S.-C., Chang, L. A., Noureddine, M., Laghlali, G., Bykov, Y., Prellberg, M., Yan, V., Singh, S., Pache, L., Cuadrado-Castano, S., Webb, B., García-Sastre, A., & Schotsaert, M.",
    "title": "Outcome of SARS-CoV-2 reinfection depends on genetic background in female mice",
    "journal": "Nature Communications",
    "details": "15(1), 10178",
    "doi": "10.1038/s41467-024-54334-7",
    "doiUrl": "https://doi.org/10.1038/s41467-024-54334-7",
    "firstAuthor": true,
    "coFirst": true,
    "representative": 2,
    "tags": [
      "SARS-CoV-2"
    ],
    "highlight": "Demonstrates that host genetic background governs protection versus immunopathology upon SARS-CoV-2 reinfection."
  },
  {
    "id": "article-19",
    "number": 19,
    "kind": "article",
    "year": 2024,
    "authors": "Singh, G., Trujillo, J. D., McDowell, C. D., Matias-Ferreyra, F., Kafle, S., Kwon, T., Gaudreault, N. N., Fitz, I., Noll, L., Morozov, I., Retallick, J., & Richt, J. A.",
    "title": "Detection and characterization of H5N1 HPAIV in environmental samples from a dairy farm",
    "journal": "Virus Genes",
    "details": "60(5), 517–527",
    "doi": "10.1007/s11262-024-02085-4",
    "doiUrl": "https://doi.org/10.1007/s11262-024-02085-4",
    "firstAuthor": true,
    "coFirst": false,
    "representative": 4,
    "tags": [
      "Influenza & H5N1",
      "Zoonotic & Veterinary"
    ],
    "highlight": "Establishes environmental detection and genomic characterization of clade 2.3.4.4b H5N1 HPAIV on an affected dairy farm."
  },
  {
    "id": "article-20",
    "number": 20,
    "kind": "article",
    "year": 2024,
    "authors": "Slamanig, S., González-Domínguez, I., Chang, L. A., Lemus, N., Lai, T. Y., Martínez, J. L., Singh, G., Dolange, V., Abdeljawad, A., Kowdle, S., Noureddine, M., Warang, P., Singh, G., Lee, B., García-Sastre, A., Krammer, F., Schotsaert, M., Palese, P., & Sun, W.",
    "title": "Intranasal SARS-CoV-2 Omicron variant vaccines elicit humoral and cellular mucosal immunity in female mice",
    "journal": "eBioMedicine",
    "details": "105, 105185",
    "doi": "10.1016/j.ebiom.2024.105185",
    "doiUrl": "https://doi.org/10.1016/j.ebiom.2024.105185",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-21",
    "number": 21,
    "kind": "article",
    "year": 2024,
    "authors": "Jangra, S., Lamoot, A., Singh, G., Laghlali, G., Chen, Y., Ye, T., García-Sastre, A., De Geest, B. G., & Schotsaert, M.",
    "title": "Lipid nanoparticle composition for adjuvant formulation modulates disease after influenza virus infection in quadrivalent influenza vaccine vaccinated mice",
    "journal": "Frontiers in Immunology",
    "details": "15, 1370564",
    "doi": "10.3389/fimmu.2024.1370564",
    "doiUrl": "https://doi.org/10.3389/fimmu.2024.1370564",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-22",
    "number": 22,
    "kind": "article",
    "year": 2024,
    "authors": "Losada, A., Izquierdo-Useros, N., Aviles, P., Vergara-Alert, J., Latino, I., Segalés, J., Gonzalez, S. F., Cuevas, C., Raïch-Regué, D., Muñoz-Alonso, M. J., Perez-Zsolt, D., Muñoz-Basagoiti, J., Rodon, J., Chang, L. A., Warang, P., Singh, G., Brustolin, M., Cantero, G., Roca, N., Pérez, M., Bustos-Morán, E., White, K., Schotsaert, M., & García-Sastre, A.",
    "title": "Plitidepsin as an immunomodulator against respiratory viral infections",
    "journal": "The Journal of Immunology",
    "details": "212(8), 1307–1318",
    "doi": "10.4049/jimmunol.2300426",
    "doiUrl": "https://doi.org/10.4049/jimmunol.2300426",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-23",
    "number": 23,
    "kind": "article",
    "year": 2024,
    "authors": "Lamoot, A., Jangra, S., Laghlali, G., Warang, P., Singh, G., Chang, L. A., Park, S., Singh, G., De Swarte, K., Zhong, Z., Louage, B., De Lombaerde, E., Ye, T., Chen, Y., Cuadrado-Castano, S., Lienenklaus, S., Sanders, N. N., Lambrecht, B. N., García-Sastre, A., Schotsaert, M., & De Geest, B. G.",
    "title": "Lipid nanoparticle encapsulation empowers poly(I:C) to activate cytoplasmic RLRs and thereby increases its adjuvanticity",
    "journal": "Small",
    "details": "20(10), 2306892",
    "doi": "10.1002/smll.202306892",
    "doiUrl": "https://doi.org/10.1002/smll.202306892",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-24",
    "number": 24,
    "kind": "article",
    "year": 2024,
    "authors": "Muñoz-Alía, M. Á., Nace, R. A., Balakrishnan, B., Zhang, L., Packiriswamy, N., Singh, G., Warang, P., Mena, I., Narjari, R., Vandergaast, R., Peng, K.-W., García-Sastre, A., Schotsaert, M., & Russell, S. J.",
    "title": "Surface-modified measles vaccines encoding oligomeric, prefusion-stabilized SARS-CoV-2 spike glycoproteins boost neutralizing antibody responses to Omicron and historical variants, independent of measles seropositivity",
    "journal": "mBio",
    "details": "15(2), e02928-23",
    "doi": "10.1128/mbio.02928-23",
    "doiUrl": "https://doi.org/10.1128/mbio.02928-23",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-25",
    "number": 25,
    "kind": "article",
    "year": 2024,
    "authors": "Diego, J. G.-B.*, Singh, G.*, Jangra, S., Handrejk, K., Laporte, M., Chang, L. A., El Zahed, S. S., Pache, L., Chang, M. W., Warang, P., Aslam, S., Mena, I., Webb, B. T., Benner, C., García-Sastre, A., & Schotsaert, M.",
    "title": "Breakthrough infections by SARS-CoV-2 variants boost cross-reactive hybrid immune responses in mRNA-vaccinated Golden Syrian hamsters",
    "journal": "PLOS Pathogens",
    "details": "20(1), e1011805",
    "doi": "10.1371/journal.ppat.1011805",
    "doiUrl": "https://doi.org/10.1371/journal.ppat.1011805",
    "firstAuthor": true,
    "coFirst": true,
    "representative": 3,
    "tags": [
      "Influenza & H5N1",
      "SARS-CoV-2"
    ],
    "highlight": "Shows that variant breakthrough infections in mRNA-vaccinated hamsters broaden cross-reactive hybrid immunity."
  },
  {
    "id": "article-26",
    "number": 26,
    "kind": "article",
    "year": 2023,
    "authors": "Kusakabe, T., Lin, W.-Y., Cheong, J.-G., Singh, G., Ravishankar, A., Yeung, S. T., Mesko, M., DeCelie, M. B., Carriche, G., Zhao, Z., Rand, S., Doron, I., Putzel, G. G., Worgall, S., Cushing, M., Westblade, L., Inghirami, G., Parkhurst, C. N., Guo, C.-J., Schotsaert, M., García-Sastre, A., Josefowicz, S. Z., Salvatore, M., & Iliev, I. D.",
    "title": "Fungal microbiota sustains lasting immune activation of neutrophils and their progenitors in severe COVID-19",
    "journal": "Nature Immunology",
    "details": "24(11), 1879–1889",
    "doi": "10.1038/s41590-023-01637-4",
    "doiUrl": "https://doi.org/10.1038/s41590-023-01637-4",
    "firstAuthor": false,
    "coFirst": false,
    "representative": 5,
    "tags": [
      "Influenza & H5N1",
      "SARS-CoV-2"
    ],
    "highlight": "Links gut fungal microbiota (mycobiome) expansion to persistent neutrophil and progenitor activation in severe COVID-19."
  },
  {
    "id": "article-27",
    "number": 27,
    "kind": "article",
    "year": 2023,
    "authors": "Jangra, S., Landers, J. J., Laghlali, G., Rathnasinghe, R., Warang, P., Park, S.-C., O'Konek, J. J., Singh, G., Janczak, K. W., García-Sastre, A., Arya, N., Karadag, D., Baker, J. R., Schotsaert, M., & Wong, P. T.",
    "title": "Multicomponent intranasal adjuvant for mucosal and durable systemic SARS-CoV-2 immunity in young and aged mice",
    "journal": "npj Vaccines",
    "details": "8(1), 96",
    "doi": "10.1038/s41541-023-00691-1",
    "doiUrl": "https://doi.org/10.1038/s41541-023-00691-1",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-28",
    "number": 28,
    "kind": "article",
    "year": 2022,
    "authors": "Duty, J. A., Kraus, T., Zhou, H., Zhang, Y., Shaabani, N., Yildiz, S., Du, N., Singh, A., Miorin, L., Li, D., Stegman, K., Ophir, S., Cao, X., Atanasoff, K., Lim, R., Mena, I., Bouvier, N. M., Kowdle, S., Carreño, J. M., Rivero-Nava, L., Raskin, A., Moreno, E., Johnson, S., Rathnasinghe, R., Pai, C. I., Kehrer, T., Cabral, E. P., Jangra, S., Healy, L., Singh, G., Warang, P., Simon, V., Sordillo, E. M., van Bakel, H., Liu, Y., Sun, W., Kerwin, L., Teijaro, J., Schotsaert, M., Krammer, F., Bresson, D., García-Sastre, A., Fu, Y., Lee, B., Powers, C., Moran, T., Ji, H., Tortorella, D., & Allen, R.",
    "title": "Discovery and intranasal administration of a SARS-CoV-2 broadly acting neutralizing antibody with activity against multiple Omicron subvariants",
    "journal": "Med",
    "details": "3(10), 705–721.e11",
    "doi": "10.1016/j.medj.2022.08.002",
    "doiUrl": "https://doi.org/10.1016/j.medj.2022.08.002",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-29",
    "number": 29,
    "kind": "article",
    "year": 2022,
    "authors": "Rathnasinghe, R., Jangra, S., Ye, C., Cupic, A., Singh, G., Martínez-Romero, C., Mulder, L. C. F., Kehrer, T., Yildiz, S., Choi, A., Yeung, S. T., Mena, I., Gillespie, V., De Vrieze, J., Aslam, S., Stadlbauer, D., Meekins, D. A., McDowell, C. D., Balaraman, V., Corley, M. J., Richt, J. A., De Geest, B. G., Miorin, L., Kleiner, G., Saksena, M., Srivastava, K., Gleason, C. R., Bermúdez-González, M. C., Beach, K. F., Russo, K. T., Sominsky, L. A., Ferreri, E. D., Chernet, R. L., Eaker, L. Q., Salimbangon, A.-B. T., Jurczyszak, D., Alshammary, H., Mendez, W. A., Amoako, A. A., Fabre, S., Awawda, M. H., Shin, A. S., Krammer, F., Martinez-Sobrido, L., Simon, V., García-Sastre, A., & Schotsaert, M.",
    "title": "Characterization of SARS-CoV-2 Spike mutations important for infection of mice and escape from human immune sera",
    "journal": "Nature Communications",
    "details": "13(1), 3921",
    "doi": "10.1038/s41467-022-30763-0",
    "doiUrl": "https://doi.org/10.1038/s41467-022-30763-0",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2"
    ]
  },
  {
    "id": "article-30",
    "number": 30,
    "kind": "article",
    "year": 2022,
    "authors": "González-Domínguez, I., Martínez, J. L., Slamanig, S., Lemus, N., Liu, Y., Lai, T. Y., Carreño, J. M., Singh, G., Singh, G., Schotsaert, M., Mena, I., McCroskery, S., Coughlan, L., Krammer, F., García-Sastre, A., Palese, P., & Sun, W.",
    "title": "Trivalent NDV-HXP-S vaccine protects against phylogenetically distant SARS-CoV-2 variants of concern in mice",
    "journal": "Microbiology Spectrum",
    "details": "10(3), e01538-22",
    "doi": "10.1128/spectrum.01538-22",
    "doiUrl": "https://doi.org/10.1128/spectrum.01538-22",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2",
      "Vaccines & Biologics"
    ]
  },
  {
    "id": "article-31",
    "number": 31,
    "kind": "article",
    "year": 2022,
    "authors": "Halfmann, P. J., Iida, S., Iwatsuki-Horimoto, K., Maemura, T., Kiso, M., Scheaffer, S. M., Darling, T. L., Joshi, A., Loeber, S., Singh, G., Foster, S. L., Ying, B., Case, J. B., Chong, Z., Whitener, B., Moliva, J., Floyd, K., Ujie, M., Nakajima, N., Ito, M., Wright, R., Uraki, R., Warang, P., Gagne, M., Li, R., Sakai-Tagawa, Y., Liu, Y., Larson, D., Osorio, J. E., Hernandez-Ortiz, J. P., Henry, A. R., Ciuoderis, K., Florek, K. R., Patel, M., Odle, A., Wong, L.-Y. R., Bateman, A. C., Wang, Z., Edara, V.-V., Chong, Z., Franks, J., Jeevan, T., Fabrizio, T., DeBeauchamp, J., Kercher, L., Seiler, P., Gonzalez-Reiche, A. S., Sordillo, E. M., Chang, L. A., van Bakel, H., Simon, V., Alburquerque, B., Alshammary, H., Amoako, A. A., Aslam, S., Banu, R., Cognigni, C., Espinoza-Moraga, M., Farrugia, K., van de Guchte, A., Khalil, Z., Laporte, M., Mena, I., Paniz-Mondolfi, A. E., Polanco, J., Rooker, A., Sominsky, L. A., Douek, D. C., Sullivan, N. J., Thackray, L. B., Ueki, H., Yamayoshi, S., Imai, M., Perlman, S., Webby, R. J., Seder, R. A., Suthar, M. S., García-Sastre, A., Schotsaert, M., Suzuki, T., Boon, A. C. M., Diamond, M. S., & Kawaoka, Y.",
    "title": "SARS-CoV-2 Omicron virus causes attenuated disease in mice and hamsters",
    "journal": "Nature",
    "details": "603(7902), 687–692",
    "doi": "10.1038/s41586-022-04441-6",
    "doiUrl": "https://doi.org/10.1038/s41586-022-04441-6",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2"
    ]
  },
  {
    "id": "article-32",
    "number": 32,
    "kind": "article",
    "year": 2021,
    "authors": "Lee, S., Yu, Y., Trimpert, J., Benthani, F., Mairhofer, M., Richter-Pechanska, P., Wyler, E., Belenki, D., Kaltenbrunner, S., Pammer, M., Kausche, L., Firsching, T. C., Dietert, K., Schotsaert, M., Martínez-Romero, C., Singh, G., Kunz, S., Niemeyer, D., Ghanem, R., Salzer, H. J. F., Paar, C., Mülleder, M., Uccellini, M., Michaelis, E. G., Khan, A., Lau, A., Schönlein, M., Habringer, A., Tomasits, J., Adler, J. M., Kimeswenger, S., Gruber, A. D., Hoetzenecker, W., Steinkellner, H., Purfürst, B., Motz, R., Di Pierro, F., Lamprecht, B., Osterrieder, N., Landthaler, M., Drosten, C., García-Sastre, A., Langer, R., Ralser, M., Eils, R., Reimann, M., Fan, D. N. Y., & Schmitt, C. A.",
    "title": "Virus-induced senescence is a driver and therapeutic target in COVID-19",
    "journal": "Nature",
    "details": "599(7884), 283–289",
    "doi": "10.1038/s41586-021-03995-1",
    "doiUrl": "https://doi.org/10.1038/s41586-021-03995-1",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2"
    ]
  },
  {
    "id": "article-33",
    "number": 33,
    "kind": "article",
    "year": 2021,
    "authors": "Deka, D., Barman, N. N., Deka, N., Batth, B. K., Singh, G., Singh, S., Agrawal, R. K., Mukhopadhyay, C. S., & Ramneek",
    "title": "Sero-epidemiology of porcine parvovirus, circovirus, and classical swine fever virus infections in India",
    "journal": "Tropical Animal Health and Production",
    "details": "53(1), 180",
    "doi": "10.1007/s11250-021-02587-5",
    "doiUrl": "https://doi.org/10.1007/s11250-021-02587-5",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-34",
    "number": 34,
    "kind": "article",
    "year": 2021,
    "authors": "Singh, G., Jorgenson, J., Pringle, T., Nelson, T., & Ramamoorthy, S.",
    "title": "Monitoring SARS-CoV-2 decontamination by dry heat and ultraviolet treatment with a swine coronavirus as a surrogate",
    "journal": "Infection Prevention in Practice",
    "details": "3(1), 100103",
    "doi": "10.1016/j.infpip.2020.100103",
    "doiUrl": "https://doi.org/10.1016/j.infpip.2020.100103",
    "firstAuthor": true,
    "coFirst": false,
    "representative": null,
    "tags": [
      "SARS-CoV-2"
    ]
  },
  {
    "id": "article-35",
    "number": 35,
    "kind": "article",
    "year": 2020,
    "authors": "Rakibuzzaman, A. G. M., Kolyvushko, O., Singh, G., Nara, P., Piñeyro, P., Leclerc, E., Pillatzki, A., & Ramamoorthy, S.",
    "title": "Targeted alteration of antibody-based immunodominance enhances the heterosubtypic immunity of an experimental PCV2 vaccine",
    "journal": "Vaccines",
    "details": "8(3), 506",
    "doi": "10.3390/vaccines8030506",
    "doiUrl": "https://doi.org/10.3390/vaccines8030506",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Vaccines & Biologics",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-36",
    "number": 36,
    "kind": "article",
    "year": 2019,
    "authors": "Vinson, H., Singh, G., Pillatzki, A., Webb, B., Nelson, E., & Ramamoorthy, S.",
    "title": "Delivery of a thermo-enzymatically treated influenza vaccine using pulmonary surfactant in pigs",
    "journal": "Veterinary Microbiology",
    "details": "239, 108492",
    "doi": "10.1016/j.vetmic.2019.108492",
    "doiUrl": "https://doi.org/10.1016/j.vetmic.2019.108492",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Vaccines & Biologics",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-37",
    "number": 37,
    "kind": "article",
    "year": 2019,
    "authors": "Singh, G., Singh, P., Pillatzki, A., Nelson, E., Webb, B., Dillberger-Lawson, S., & Ramamoorthy, S.",
    "title": "A minimally replicative vaccine protects vaccinated piglets against challenge with the porcine epidemic diarrhea virus",
    "journal": "Frontiers in Veterinary Science",
    "details": "6, 347",
    "doi": "10.3389/fvets.2019.00347",
    "doiUrl": "https://doi.org/10.3389/fvets.2019.00347",
    "firstAuthor": true,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Vaccines & Biologics",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-38",
    "number": 38,
    "kind": "article",
    "year": 2019,
    "authors": "Singh, G., Zholobko, O., Pillatzki, A., Webb, B., Nelson, E., Voronov, A., & Ramamoorthy, S.",
    "title": "An amphiphilic invertible polymer as a delivery vehicle for a M2e-HA2-HA1 peptide vaccine against an influenza A virus in pigs",
    "journal": "Vaccine",
    "details": "37(31), 4291–4301",
    "doi": "10.1016/j.vaccine.2019.06.030",
    "doiUrl": "https://doi.org/10.1016/j.vaccine.2019.06.030",
    "firstAuthor": true,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Vaccines & Biologics",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-39",
    "number": 39,
    "kind": "article",
    "year": 2018,
    "authors": "Singh, P., Singh, G., Karsky, J., Nelson, E., & Ramamoorthy, S.",
    "title": "A convenient colorimetric assay for the quantification of porcine epidemic diarrhea virus and neutralizing antibodies",
    "journal": "Journal of Virological Methods",
    "details": "262, 32–37",
    "doi": "10.1016/j.jviromet.2018.09.003",
    "doiUrl": "https://doi.org/10.1016/j.jviromet.2018.09.003",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Vaccines & Biologics",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-40",
    "number": 40,
    "kind": "article",
    "year": 2018,
    "authors": "Singh, G., & Ramamoorthy, S.",
    "title": "Potential for the cross-species transmission of swine torque teno viruses",
    "journal": "Veterinary Microbiology",
    "details": "215, 66–70",
    "doi": "10.1016/j.vetmic.2017.12.017",
    "doiUrl": "https://doi.org/10.1016/j.vetmic.2017.12.017",
    "firstAuthor": true,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-41",
    "number": 41,
    "kind": "article",
    "year": 2017,
    "authors": "Singh, G., Deka, D., Agrawal, R. K., Mitra, N., Batth, B. K., & Ramneek",
    "title": "Molecular detection of avian oncogenic viruses from apparently healthy chickens",
    "journal": "Indian Journal of Poultry Science",
    "details": "52(2), 203–205",
    "doi": "10.5958/0974-8180.2017.00031.9",
    "doiUrl": "https://doi.org/10.5958/0974-8180.2017.00031.9",
    "firstAuthor": true,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "article-42",
    "number": 42,
    "kind": "article",
    "year": 2015,
    "authors": "Bajwa, M., Verma, R., Deka, D., Dhol, G. S., & Barman, N. N.",
    "title": "Sequence analysis of E2 glycoprotein from Indian isolate of classical swine fever virus (CSFV)",
    "journal": "Microbiology and Biotechnology Letters",
    "details": "43(1), 22–30",
    "doi": "10.4014/mbl.1409.09003",
    "doiUrl": "https://doi.org/10.4014/mbl.1409.09003",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Zoonotic & Veterinary"
    ]
  }
];

export const PREPRINTS: Publication[] = [
  {
    "id": "preprint-1",
    "number": 1,
    "kind": "preprint",
    "year": 2026,
    "authors": "Levican, J., Gerpe, N. F., Park, S.-C., Noureddine, M., El-Ayache, F., Yan, V., Gruneberg, L., Prellberg, M., Chang, L., Laghlali, G., Singh, G., Wong, P. T., Levican, A., Palacíos, G., García-Sastre, A., & Schotsaert, M.",
    "title": "Evaluation of new adjuvants in enhancing the immune response to a candidate of severe fever with thrombocytopenia syndrome virus vaccine",
    "journal": "bioRxiv",
    "details": "[Preprint]",
    "doi": "10.64898/2026.09.11.750931",
    "doiUrl": "https://doi.org/10.64898/2026.09.11.750931",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Vaccines & Biologics",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "preprint-2",
    "number": 2,
    "kind": "preprint",
    "year": 2026,
    "authors": "Cool, K., Trujillo, J. D., Kwon, T., Singh, G., Kafle, S., McDowell, C. D., Fitz, I., Elango, S., Lyoo, E., Vediyappan, G., Wei, W., Machkovech, H. M., Matias Ferreyra, F., Wilson, W. C., Cronk, B., Morozov, I., Friedrich, T. C., Diel, D. G., Gaudreault, N. N., & Richt, J. A.",
    "title": "Pathogenesis of H5N1 clade 2.3.4.4b in dry Jersey cows following intramammary inoculation shows within-host compartmentalization",
    "journal": "bioRxiv",
    "details": "[Preprint]",
    "doi": "10.64898/2026.03.04.709389",
    "doiUrl": "https://doi.org/10.64898/2026.03.04.709389",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1",
      "Zoonotic & Veterinary"
    ]
  },
  {
    "id": "preprint-3",
    "number": 3,
    "kind": "preprint",
    "year": 2025,
    "authors": "Cho, S., Laghlali, G., Marin, A., García-Sastre, A., Singh, G., Schotsaert, M., Song, W.-M., & Forst, C. V.",
    "title": "Single-cell network analysis identifies CLEC4E as a key mediator of proinflammatory mDC responses in influenza infection",
    "journal": "bioRxiv",
    "details": "[Preprint]",
    "doi": "10.1101/2025.08.21.671587",
    "doiUrl": "https://doi.org/10.1101/2025.08.21.671587",
    "firstAuthor": false,
    "coFirst": false,
    "representative": null,
    "tags": [
      "Influenza & H5N1"
    ]
  }
];

export const ALL_PUBLICATIONS: Publication[] = [
  ...PEER_REVIEWED_ARTICLES,
  ...PREPRINTS,
];

export const REPRESENTATIVE_PUBLICATIONS: Publication[] = PEER_REVIEWED_ARTICLES
  .filter((p) => p.representative !== null)
  .sort((a, b) => (a.representative ?? 99) - (b.representative ?? 99));

export const PATENTS = [
  {
    title: 'H5N1 Influenza Neuraminidase-Targeting Monoclonal Antibodies',
    institution: 'Kansas State University',
    status: 'Patent Application',
    summary:
      'Intellectual property arising from antiviral monoclonal antibody discovery targeting highly pathogenic avian influenza H5N1 neuraminidase.',
  },
];

export const TALKS_AND_THESES = {
  invitedSeminars: [
    'Singh, G. (October 2023). Invited Seminar, CEZID/CBID Distinguished Speaker Seminar Series, Kansas State University, Manhattan, KS, USA.',
  ],
  conferenceCommunications: [
    'Singh, G., Singh, P., Pillatzki, A., Nelson, E., Webb, B., Dillberger-Lawson, S., & Ramamoorthy, S. (2017). A rapid-response vaccine against porcine epidemic diarrhea virus [Oral presentation]. Conference of Research Workers in Animal Diseases (CRWAD), Chicago, IL, USA.',
    'Singh, G., Singh, P., Pillatzki, A., Nelson, E., Webb, B., Dillberger-Lawson, S., & Ramamoorthy, S. (2017). PEDV: A model for rapid response vaccines. Proceedings of the North Dakota Academy of Science.',
    'Singh, G., & Ramamoorthy, S. (2016). Detection of torque teno sus virus 1 (TTSuV1) DNA and antibodies in other domestic animals and elk. Proceedings of the North Dakota Academy of Science.',
  ],
  theses: [
    'Ph.D. Dissertation (May 2019): RNA viral prophylaxis: Problems and potential solutions. North Dakota State University, Fargo, ND, USA. Advisor: Dr. Sheela Ramamoorthy.',
    'M.S. Thesis (December 2012): Molecular detection of avian oncogenic viruses from apparently healthy chickens. Guru Angad Dev Veterinary and Animal Sciences University (GADVASU), Ludhiana, India. Advisor: Dr. Dipak Deka.',
  ],
};

export const PUBLICATION_TOPICS = [
  'Influenza & H5N1',
  'SARS-CoV-2',
  'Mpox',
  'Vaccines & Biologics',
  'Zoonotic & Veterinary',
] as const;
