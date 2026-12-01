/* Edit the content here. No build step is needed.
   Images are relative to index.html. Replace the SVG placeholders with your own files.
   Descriptions marked "Details to add" are intentionally unfinished, not factual claims. */
window.PORTFOLIO = {
  profile: {
    name: "Oleg V. Ponomarev",
    firstName: "Oleg",
    lastName: "Ponomarev",
    role: "Physicist & computational researcher",
    eyebrow: "PHYSICS · COMPUTATION · DATA",
    introduction: "I work at the intersection of physical modeling, scientific computing and machine learning — turning complex observations into methods that are useful, interpretable and fast.",
    biography: "My work spans ocean sensing, geophysical waves and data-driven methods. I enjoy taking a problem from the underlying physics through numerical methods to a working research pipeline.",
    current: "PhD student in Computational and Data Science and Engineering",
    institution: "Skolkovo Institute of Science and Technology",
    portrait: "assets/portrait-placeholder.svg",
    portraitAlt: "Placeholder for a portrait of Oleg Ponomarev",
    portraitIsPlaceholder: true,
    email: "bumerangxfox@gmail.com",
    github: "https://github.com/Olegg66",
    telegram: "https://t.me/jointherain",
    cv: "assets/cv.pdf"
  },
  interests: [
    {title: "Physical modeling", text: "Understanding geophysical processes through analytical and numerical models.", icon: "wave"},
    {title: "Scientific computing", text: "Building efficient numerical methods and accelerating research with GPUs.", icon: "compute"},
    {title: "Machine learning", text: "Combining physical insight and data to make sense of complex sensor records.", icon: "network"}
  ],
  skills: [
    {label: "Scientific Python", items: "NumPy, SciPy, Pandas, Matplotlib"},
    {label: "Machine learning & GPUs", items: "PyTorch, scikit-learn, CuPy"},
    {label: "Tools & languages", items: "SQL, C++, LaTeX, Excel / VBA"},
    {label: "Languages", items: "English: B2–C1"}
  ],
  education: [
    {id: "skoltech", dates: "2026 – 2029", status: "IN PROGRESS", degree: "PhD in Computational and Data Science and Engineering", institution: "Skolkovo Institute of Science and Technology", abbreviation: "Sk", type: "Doctoral studies", description: "Doctoral studies in computational and data science and engineering.", placeholder: "Add your research topic, laboratory, advisor and expected thesis title."},
    {id: "msu", dates: "2020 – 2026", status: "COMPLETED", degree: "Specialist degree in Physics", institution: "Lomonosov Moscow State University", abbreviation: "MSU", type: "Integrated BSc + MSc", description: "Six-year specialist programme in physics, integrating undergraduate and graduate-level study.", placeholder: "Add your specialisation, thesis title, advisors and selected coursework."},
    {id: "neural-course", dates: "SEP 2024 – JUN 2025", status: "COMPLETED", degree: "Neural Networks in Scientific Research", institution: "Lomonosov Moscow State University", abbreviation: "NN", type: "Graduate-level course · 120 hours", description: "A two-semester graduate-level course on neural networks in scientific research.", placeholder: "Add a course project or the methods most relevant to your work."}
  ],
  publications: [
    {
      id: "sensor-faults", year: "2026", journal: "IEEE Journal of Oceanic Engineering", category: "MACHINE LEARNING",
      title: "Physics-Informed Ensemble Learning for Observed Detection of Malfunctioning Ocean Bottom Pressure Gauges: a case study on the S-net Network",
      authors: "O. V. Ponomarev et al.",
      description: "Reliable tsunami monitoring starts with reliable sensors. This work develops an interpretable quality-control pipeline for Japan’s S-net pressure-sensor network, using limited labeled data.",
      approach: "Pressure time series, spectra and spectrograms are combined into a labeled dataset of more than 1,000 samples. A physics-informed ensemble uses a Random Forest meta-classifier; station-level separation in validation evaluates generalization to unseen stations.",
      result: "MCC = 0.90 ± 0.06; 15 malfunctioning stations detected out of 139.",
      doi: "10.1109/JOE.2026.3686725", code: "https://github.com/Olegg66/SNET-malfunc",
      image: "assets/sensor-network.svg", imageAlt: "Conceptual illustration of sensor signals and a seafloor monitoring network", caption: "Conceptual illustration · replace with a figure from the paper.",
      placeholder: "Add a figure-specific explanation or a more detailed account of the scientific contribution."
    },
    {
      id: "sensor-orientation", year: "2026", journal: "Pure and Applied Geophysics", category: "SCIENTIFIC COMPUTING",
      title: "Method for restoring the orientation of ocean bottom seismometers using distant earthquakes records",
      authors: "O. V. Ponomarev, S. V. Kolesov & M. A. Nosov",
      description: "Ocean-bottom seismometers can be installed with an unknown orientation. This work recovers their three-dimensional orientation from noisy recordings of distant earthquakes.",
      approach: "An end-to-end signal-processing pipeline combines a large-scale parameter search with Nelder–Mead refinement. GPU acceleration makes the orientation search practical across the S-net network.",
      result: "130× speedup on a 16 GB GPU; orientations estimated for all 139 S-net stations.",
      doi: "10.1007/s00024-026-03975-4", code: "https://github.com/Olegg66/Seismometer_orientation",
      image: "assets/sensor-orientation.svg", imageAlt: "Conceptual illustration of a seafloor seismometer with rotated coordinate axes", caption: "Conceptual illustration · replace with a figure from the paper.",
      placeholder: "Add a short explanation of the orientation criterion and the main validation result."
    },
    {
      id: "lamb-waves", year: "2025", journal: "Pure and Applied Geophysics", category: "GEOPHYSICS",
      title: "An analytical near-source shock wave model explaining anomalous periods of volcanic Lamb waves: evidence from the 2022 Hunga Tonga eruption",
      authors: "O. V. Ponomarev",
      description: "Why do volcanic Lamb waves have anomalous periods? This paper develops an analytical near-source shock-wave model and examines evidence from the 2022 Hunga Tonga eruption.",
      approach: "The study connects the description of the source to the periods of atmospheric Lamb waves.",
      result: "Sole-author peer-reviewed publication.",
      doi: "10.1007/s00024-025-03738-7", code: "",
      image: "assets/lamb-waves.svg", imageAlt: "Conceptual illustration of atmospheric wave fronts spreading from a volcanic source", caption: "Conceptual illustration · replace with a figure from the paper.",
      placeholder: "Add the main analytical result, the physical interpretation and a representative figure."
    }
  ],
  career: [
    {
      id: "sogaz", company: "SOGAZ Insurance Group", role: "Actuarial Analyst", dates: "JUL 2023 – APR 2024", type: "Internship → Junior analyst", abbreviation: "S",
      introduction: "Quantitative risk modeling and automation for actuarial analysis. Six months as an intern, followed by four months as a junior analyst.",
      bullets: [
        "Developed a model for heavy-tailed risk evaluation in low-frequency, high-severity business lines.",
        "Built a Python and VBA tool for actuarial reporting, reducing turnaround time from several hours to 10 minutes.",
        "Developed a business-line-specific inflation estimation tool to improve loss reserve adequacy."
      ],
      tags: ["Risk modeling", "Python", "VBA", "Reporting automation"]
    }
  ],
  careerPlaceholder: "Add your next role, organisation, dates and key contributions here.",
  awards: [
    {id: "ras-medal", year: "2026", title: "Medal of the Russian Academy of Sciences", organisation: "Russian Academy of Sciences", category: "Research", description: "Recognition from the Russian Academy of Sciences.", placeholder: "Add the official medal name, the recognised research and the award criteria."},
    {id: "thesis", year: "2026", title: "First Degree Diploma — Master’s Thesis Competition", organisation: "Master’s Thesis Competition", category: "Research", description: "First-degree diploma in a master’s thesis competition.", placeholder: "Add the organiser, thesis title, competition scope and the basis for the award."},
    {id: "kaggle", year: "2025", title: "Kaggle Silver Medal", organisation: "NeurIPS · Ariel Data Challenge", category: "Data science", description: "Silver medal in the NeurIPS Ariel Data Challenge on Kaggle.", placeholder: "Add the final rank, team name, task description and your contribution."},
    {id: "intellect", year: "2025", title: "Best AI Research Prize", organisation: "Intellect Foundation", category: "Research", description: "Prize for best AI research from the Intellect Foundation.", placeholder: "Add the award programme, the recognised project and the selection criteria."},
    {id: "phystech", year: "2020", title: "Second Degree Award — PhysTech Physics Olympiad", organisation: "PhysTech Physics Olympiad", category: "Physics", description: "Second-degree awardee in the PhysTech Physics Olympiad.", placeholder: "Add the competition stage, level and any context you would like to share."},
    {id: "moscow-olympiad", year: "2020", title: "Third Degree Award — Moscow Physics Olympiad", organisation: "Moscow Physics Olympiad", category: "Physics", description: "Third-degree awardee in the Moscow Physics Olympiad.", placeholder: "Add the competition stage, level and any context you would like to share."}
  ]
};
