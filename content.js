/* Edit the content here. No build step is needed.
   Image paths are relative to index.html. Replace the SVG placeholders with your own files.
   Set placeholder to an empty string after filling in the missing details. */
window.PORTFOLIO = {
   graduationPhoto: "assets/IMG_20260701_211027_200.png",
  "profile": {
    "name": "Oleg V. Ponomarev",
    "firstName": "Oleg",
    "lastName": "Ponomarev",
    "role": "Physicist, researcher & data scientist",
    "eyebrow": "PHYSICS · COMPUTATION · DATA",
    "introduction": "I combine physical modeling, scientific computing and machine learning to solve problems in geophysics and quantitative finance — from ocean sensor networks to research tools for Global Markets.",
    "biography": "My work connects physical insight with data-driven methods. I develop models for ocean sensing and geophysical waves, build ML and LLM applications, and design statistically grounded experiments.",
    "current": "Quant (Data Science) · Global Markets",
    "institution": "Sberbank CIB · PhD student at Skoltech",
    "portrait": "assets/portrait-placeholder.svg",
    "portraitAlt": "Placeholder for a portrait of Oleg Ponomarev",
    "portraitIsPlaceholder": true,
    "email": "bumerangxfox@gmail.com",
    "github": "https://github.com/Olegg66",
    "telegram": "https://t.me/jointherain",
    "cv": "assets/cv.pdf"
  },
  "interests": [
    {
      "title": "Physical modeling",
      "text": "Understanding geophysical processes through analytical and numerical models.",
      "icon": "wave"
    },
    {
      "title": "Scientific computing",
      "text": "Building efficient numerical methods and accelerating research with GPUs.",
      "icon": "compute"
    },
    {
      "title": "Machine learning",
      "text": "Developing physics-informed models, semantic retrieval and LLM applications for scientific and financial data.",
      "icon": "network"
    }
  ],
  "skills": [
    {
      "label": "Scientific Python",
      "items": "NumPy, Pandas, SciPy, Matplotlib, statsmodels"
    },
    {
      "label": "Machine learning & GPUs",
      "items": "PyTorch, scikit-learn, CuPy"
    },
    {
      "label": "Development & infrastructure",
      "items": "Git, Linux / bash, Docker, OpenAI Codex"
    },
    {
      "label": "Tools & languages",
      "items": "SQL, C++, LaTeX"
    },
    {
      "label": "Languages",
      "items": "English: B2+"
    }
  ],
  "education": [
    {
      "id": "skoltech",
      "dates": "2026 – 2029",
      "status": "IN PROGRESS",
      "degree": "PhD in Computational and Data Science and Engineering",
      "institution": "Skolkovo Institute of Science and Technology",
      "abbreviation": "Sk",
      "type": "Doctoral studies",
      "description": "Doctoral studies in computational and data science and engineering.",
      "placeholder": "Add your research topic, laboratory, advisor and expected thesis title."
    },
    {
      "id": "msu",
      "dates": "2020 – 2026",
      "status": "COMPLETED",
      "degree": "Specialist degree in Physics",
      "institution": "Lomonosov Moscow State University",
      "abbreviation": "MSU",
      "type": "Integrated BSc + MSc",
      "description": "Six-year specialist programme in physics, integrating undergraduate and graduate-level study. Awarded for the best Master’s thesis in a cohort of 286 students.",
      "placeholder": "Add your specialisation, thesis title, advisors and selected coursework."
    }
  ],
  "publications": [
    {
      "id": "sensor-faults",
      "year": "2026",
      "journal": "IEEE Journal of Oceanic Engineering",
      "category": "MACHINE LEARNING",
      "title": "Physics-Informed Ensemble Learning for Detection of Malfunctioning Ocean Bottom Pressure Gauges: a case study on the S-net Network",
      "authors": "O. V. Ponomarev et al.",
      "description": "Reliable tsunami monitoring starts with reliable sensors. This work develops an interpretable quality-control pipeline for Japan’s S-net pressure-sensor network, using limited labeled data.",
      "approach": "Pressure time series, spectra and spectrograms are combined into a labeled dataset of more than 1,000 samples. A physics-informed ensemble uses a Random Forest meta-classifier; station-level separation in validation evaluates generalization to unseen stations.",
      "result": "MCC = 0.90 ± 0.06; 15 malfunctioning stations detected out of 139.",
      "doi": "10.1109/JOE.2026.3686725",
      "code": "https://github.com/Olegg66/SNET-malfunc",
      "image": "assets/map100.png",
      "imageAlt": "Conceptual illustration of sensor signals and a seafloor monitoring network",
      "caption": "Conceptual illustration · replace with a figure from the paper.",
      "placeholder": "Add a figure-specific explanation or a more detailed account of the scientific contribution."
    },
    {
      "id": "sensor-orientation",
      "year": "2026",
      "journal": "Pure and Applied Geophysics",
      "category": "SCIENTIFIC COMPUTING",
      "title": "Method for restoring the orientation of ocean bottom seismometers using distant earthquakes records",
      "authors": "O. V. Ponomarev, S. V. Kolesov & M. A. Nosov",
      "description": "Ocean-bottom seismometers can be installed with an unknown orientation. This work recovers their three-dimensional orientation from noisy recordings of distant earthquakes.",
      "approach": "An end-to-end signal-processing pipeline combines a large-scale parameter search with Nelder–Mead refinement. GPU acceleration makes the orientation search practical across the S-net network.",
      "result": "130× speedup on a 16 GB GPU; orientations estimated for all 139 S-net stations.",
      "doi": "10.1007/s00024-026-03975-4",
      "code": "https://github.com/Olegg66/Seismometer_orientation",
      "image": "assets/bigpic_4.png",
      "imageAlt": "Conceptual illustration of a seafloor seismometer with rotated coordinate axes",
      "caption": "Conceptual illustration · replace with a figure from the paper.",
      "placeholder": "Add a short explanation of the orientation criterion and the main validation result."
    },
    {
      "id": "lamb-waves",
      "year": "2025",
      "journal": "Pure and Applied Geophysics",
      "category": "GEOPHYSICS",
      "title": "An analytical near-source shock wave model explaining anomalous periods of volcanic Lamb waves: evidence from the 2022 Hunga Tonga eruption",
      "authors": "O. V. Ponomarev",
      "description": "Why do volcanic Lamb waves have anomalous periods? This paper develops an analytical near-source shock-wave model and examines evidence from the 2022 Hunga Tonga eruption.",
      "approach": "The study connects the description of the source to the periods of atmospheric Lamb waves.",
      "result": "Sole-author peer-reviewed publication.",
      "doi": "10.1007/s00024-025-03738-7",
      "code": "",
      "image": "assets/LCO_RAW_axes.png",
      "imageAlt": "Conceptual illustration of atmospheric wave fronts spreading from a volcanic source",
      "caption": "Conceptual illustration · replace with a figure from the paper.",
      "placeholder": "Add the main analytical result, the physical interpretation and a representative figure."
    }
  ],
  "career": [
    {
      "id": "sberbank-cib",
      "company": "Sberbank CIB, Global Markets Department",
      "role": "Quant (Data Science)",
      "dates": "AUG 2026 – PRESENT",
      "type": "Global Markets",
      "abbreviation": "S",
      "introduction": "Machine learning, LLM applications and statistical experimentation for Global Markets.",
      "bullets": [
        "Developed an ML-based corporate news screening system for derivatives sales using multilingual embeddings, semantic retrieval and LLM-based validation. Built an evaluation pipeline and coordinated a two-person annotation team.",
        "Designed two A/B tests of AI assistants, incorporating statistical power analysis, minimum detectable effect (MDE) estimation, CUPED, stratification and robustness checks for heavy-tailed, zero-inflated data.",
        "Enhanced an LLM-based sales assistant to improve its understanding of derivatives terminology and domain-specific language.",
        "Developed reproducible ML experimentation workflows using Python, PyTorch, Docker and Linux / bash on GPU infrastructure with four NVIDIA A100 80 GB GPUs."
      ],
      "tags": [
        "Machine learning",
        "LLMs",
        "Experimental design",
        "Quantitative finance"
      ]
    },
    {
      "id": "msu-research",
      "company": "Lomonosov Moscow State University, Faculty of Physics",
      "role": "Researcher",
      "dates": "FEB 2024 – JUN 2026",
      "type": "Faculty of Physics",
      "abbreviation": "M",
      "introduction": "Research in ocean-bottom sensing, signal analysis and hydrodynamic modeling.",
      "bullets": [
        "Developed a physics-informed ensemble model for detecting malfunctioning ocean-bottom pressure gauges, achieving an MCC of 0.90 ± 0.06 on the test set.",
        "Developed a method for cross-validating pressure sensors and seismometers at ocean-bottom observatories using cross-spectral analysis of time series.",
        "Proposed a volcanic explosion model that explained an effect discovered more than 40 years earlier; published the work as a sole author.",
        "Authored three first-author papers in Q1–Q2 journals.",
        "Awarded the Medal of the Russian Academy of Sciences for Young Scientists in 2025."
      ],
      "tags": [
        "Geophysics",
        "Signal processing",
        "Physics-informed ML",
        "Hydrodynamics"
      ]
    },
    {
      "id": "sogaz",
      "company": "SOGAZ Insurance Group",
      "role": "Risk Analyst",
      "dates": "JUL 2023 – APR 2024",
      "type": "Risk analysis",
      "abbreviation": "S",
      "introduction": "Quantitative risk evaluation and automation of actuarial reporting.",
      "bullets": [
        "Developed a model for heavy-tailed risk evaluation in low-frequency, high-severity business lines.",
        "Built a Python and VBA tool for actuarial reporting, reducing turnaround time from several hours to 10 minutes.",
        "Developed a business-line-specific inflation estimation tool to improve loss reserve adequacy."
      ],
      "tags": [
        "Risk modeling",
        "Python",
        "VBA",
        "Reporting automation"
      ]
    }
  ],
  "careerPlaceholder": "",
  "awards": [
    {
      "id": "thesis",
      "year": "2026",
      "title": "First Degree Diploma — Master’s Thesis Competition",
      "organisation": "Lomonosov Moscow State University",
      "category": "Research",
      "description": "Awarded for the best Master’s thesis in a cohort of 286 students, with a first-degree diploma in the Master’s Thesis Competition.",
      "placeholder": "Add the thesis title and the official competition name."
    },
    {
      "id": "ras-medal",
      "year": "2025",
      "title": "Medal of the Russian Academy of Sciences for Young Scientists",
      "organisation": "Russian Academy of Sciences",
      "category": "Research",
      "description": "Awarded the Medal of the Russian Academy of Sciences for Young Scientists in 2025.",
      "placeholder": "Add the recognised research, official award citation and selection criteria."
    },
    {
      "id": "kaggle",
      "year": "2025",
      "title": "Kaggle Silver Medal",
      "organisation": "NeurIPS · Ariel Data Challenge",
      "category": "Data science",
      "description": "Silver medal in the NeurIPS Ariel Data Challenge on Kaggle.",
      "placeholder": "Add the final rank, team name, task description and your contribution."
    },
    {
      "id": "intellect",
      "year": "2025",
      "title": "Best AI Research Prize",
      "organisation": "Intellect Foundation",
      "category": "Research",
      "description": "Prize for best AI research from the Intellect Foundation.",
      "placeholder": "Add the award programme, the recognised project and the selection criteria."
    },
    {
      "id": "phystech",
      "year": "2020",
      "title": "Second Degree Award — PhysTech Physics Olympiad",
      "organisation": "PhysTech Physics Olympiad",
      "category": "Physics",
      "description": "Second-degree awardee in the PhysTech Physics Olympiad.",
      "placeholder": "Add the competition stage, level and any context you would like to share."
    },
    {
      "id": "moscow-olympiad",
      "year": "2020",
      "title": "Third Degree Award — Moscow Physics Olympiad",
      "organisation": "Moscow Physics Olympiad",
      "category": "Physics",
      "description": "Third-degree awardee in the Moscow Physics Olympiad.",
      "placeholder": "Add the competition stage, level and any context you would like to share."
    }
  ],
  "media": [
    {
      "id": "tass-snet",
      "year": "2026",
      "outlet": "TASS",
      "category": "OCEAN SENSING",
      "language": "Russian",
      "title": "Russia has developed a system for online monitoring of the condition of tsunami warning sensors",
      "description": "Coverage of an online AI system for detecting malfunctioning ocean-bottom instruments used in tsunami monitoring. The article features my work on sensor quality control and quotes my explanation of the approach.",
      "url": "https://tass.ru/nauka/28266039",
      "publicationId": "sensor-faults",
      "relatedLabel": "Sensor fault detection"
    },
    {
      "id": "scientific-russia-lamb",
      "year": "2025",
      "outlet": "Scientific Russia",
      "category": "GEOPHYSICS",
      "language": "Russian",
      "title": "The mystery of atmospheric waves from volcanoes explained using a new hydrodynamic model",
      "description": "A feature on the volcanic-source model developed to explain unusually long atmospheric Lamb waves. It discusses the physical idea behind the model and its application to observations of the 2022 Hunga Tonga eruption.",
      "url": "https://scientificrussia.ru/articles/zagadku-atmosfernyh-voln-ot-vulkanov-obasnili-s-pomosu-novoj-gidrodinamiceskoj-modeli",
      "publicationId": "lamb-waves",
      "relatedLabel": "Volcanic Lamb waves"
    }
  ]
};
