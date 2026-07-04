import { MCQ } from "../types";

export interface SubjectChapter {
  name: string;
  yieldLevel: "High" | "Medium" | "Low";
  referenceBook: string;
  pearls: string[];
}

export interface SubjectData {
  id: string;
  name: string;
  category: "Basic Sciences" | "Medical Sciences" | "Dental Subjects";
  chapters: SubjectChapter[];
  notes: string;
  highYieldFact: string;
}

export const NEET_MDS_SUBJECTS: SubjectData[] = [
  // Basic Sciences
  {
    id: "da",
    name: "Dental Anatomy & Oral Histology",
    category: "Basic Sciences",
    highYieldFact: "Mandibular first molar typically has 5 cusps, with the distal cusp being the smallest. The mesiobuccal cusp is the largest.",
    notes: "Detailed review of morphological dental anatomy, tooth development, enamel rods, dentinogenesis, and cementum structures.",
    chapters: [
      {
        name: "Tooth Morphology & Occlusion",
        yieldLevel: "High",
        referenceBook: "Wheeler's Dental Anatomy, Physiology and Occlusion",
        pearls: [
          "Maxillary 1st molar has the Cusp of Carabelli on the mesiolingual cusp.",
          "Mandibular 2nd premolar often exhibits a 3-cusp type (Y-groove pattern) which is highly high-yield.",
          "Primary teeth have thinner enamel and dentin layers with larger pulp horns."
        ]
      },
      {
        name: "Amelogenesis & Dentinogenesis",
        yieldLevel: "High",
        referenceBook: "Orban's Oral Histology and Embryology",
        pearls: [
          "Enamel rods are keyhole-shaped, oriented perpendicular to the dentinoenamel junction (DEJ).",
          "Lines of von Ebner represent incremental daily deposition of dentin matrix."
        ]
      }
    ]
  },
  {
    id: "ga",
    name: "General Anatomy, Embryology & Histology",
    category: "Basic Sciences",
    highYieldFact: "The cavernous sinus contains cranial nerves III, IV, V1, V2, and VI, along with the internal carotid artery. Mandibular nerve (V3) passes through Foramen Ovale, not cavernous sinus.",
    notes: "Deep anatomical structures of the head and neck, cranial nerve pathways, pharyngeal arch derivatives, and neurovascular anatomy.",
    chapters: [
      {
        name: "Cranial Nerves & Head/Neck Osteology",
        yieldLevel: "High",
        referenceBook: "Gray's Anatomy for Students / BD Chaurasia",
        pearls: [
          "Foramen Rotundum transmits V2 (Maxillary Nerve).",
          "Pterygopalatine ganglion is suspended by the maxillary nerve.",
          "Ansa cervicalis innervates the infrahyoid muscles except thyrohyoid (C1 via hypoglossal)."
        ]
      },
      {
        name: "Pharyngeal Arches and Facial Development",
        yieldLevel: "High",
        referenceBook: "Langman's Medical Embryology",
        pearls: [
          "First Pharyngeal Arch (Mandibular) gives rise to Meckel's cartilage, muscles of mastication, malleus, and incus.",
          "Treacher Collins Syndrome is caused by failure of first arch neural crest cell migration."
        ]
      }
    ]
  },
  // Medical Sciences
  {
    id: "ph",
    name: "General Pharmacology & Therapeutics",
    category: "Medical Sciences",
    highYieldFact: "Clindamycin is the drug of choice for dental infections in patients with severe penicillin allergy. Prophylactic dose for infective endocarditis is 2g Amoxicillin 1hr pre-procedure.",
    notes: "Autonomic nervous system drugs, local anesthetic pharmacology (Amides vs Esters), antibiotics, analgesics, and emergency cardiovascular drugs in dental practice.",
    chapters: [
      {
        name: "Local Anesthetics",
        yieldLevel: "High",
        referenceBook: "Malamed's Handbook of Local Anesthesia",
        pearls: [
          "Amide local anesthetics are metabolized in the liver, while esters are hydrolyzed by plasma pseudocholinesterase.",
          "Bupivacaine is highly cardiotoxic and possesses the longest duration of action.",
          "Pka of a local anesthetic determines its onset of action (lower Pka = faster onset)."
        ]
      },
      {
        name: "Antibiotics & Antiprotozoals",
        yieldLevel: "High",
        referenceBook: "KD Tripathi's Essentials of Medical Pharmacology",
        pearls: [
          "Metronidazole is highly effective against obligate anaerobes (e.g. periodontal pathogens).",
          "Macrolides (Erythromycin/Azithromycin) inhibit bacterial protein synthesis by binding to the 50S ribosomal subunit."
        ]
      }
    ]
  },
  // Dental Subjects
  {
    id: "perio",
    name: "Periodontology",
    category: "Dental Subjects",
    highYieldFact: "Porphyromonas gingivalis is the red complex pathogen key to chronic periodontitis, while Aggregatibacter actinomycetemcomitans (AA) is highly associated with localized aggressive periodontitis.",
    notes: "Clinical features of periodontium, classification of periodontal diseases (2017 AAP guidelines), scaling/root planing mechanics, surgical therapies, and bone grafting.",
    chapters: [
      {
        name: "Classification & Etiology of Periodontal Disease",
        yieldLevel: "High",
        referenceBook: "Carranza's Clinical Periodontology",
        pearls: [
          "The Red Complex includes: Porphyromonas gingivalis, Treponema denticola, and Tannerella forsythia.",
          "AAP Stage IV periodontitis represents severe bone loss with potential for tooth mobility and dentition collapse."
        ]
      },
      {
        name: "Periodontal Instruments & Gracey Curettes",
        yieldLevel: "High",
        referenceBook: "Carranza's Clinical Periodontology",
        pearls: [
          "Gracey 11/12 is engineered for the mesial surfaces of posteriors, while Gracey 13/14 is engineered for distal surfaces.",
          "Working angle of a curette is 70 to 80 degrees; insertion angle is 0 degrees."
        ]
      }
    ]
  },
  {
    id: "cons",
    name: "Conservative Dentistry & Endodontics",
    category: "Dental Subjects",
    highYieldFact: "Sodium Hypochlorite (NaOCl) is the primary root canal irrigant due to its tissue-dissolving and antimicrobial actions. Chelating agents like EDTA are used to remove the inorganic smear layer.",
    notes: "Operative dentistry cavity designs (G.V. Black), dental composites, glass ionomer cements, pulp therapy, endodontic access, root canal preparation, and obturation.",
    chapters: [
      {
        name: "Root Canal Irrigants & Intracanal Medicaments",
        yieldLevel: "High",
        referenceBook: "Cohen's Pathways of the Pulp",
        pearls: [
          "NaOCl works as a dynamic organic solvent; EDTA acts as an inorganic chelator of calcium ions.",
          "Calcium Hydroxide is the gold standard intracanal medicament, maintaining an alkaline pH (~12.5) to destroy microbial cell membranes."
        ]
      }
    ]
  },
  {
    id: "omr",
    name: "Oral Medicine & Radiology",
    category: "Dental Subjects",
    highYieldFact: "Leukoplakia is the most common premalignant lesion of the oral cavity. Erthroplakia carries a significantly higher rate of malignant transformation.",
    notes: "Oral mucosal lesions, systemic diseases with oral manifestations, dental radiology techniques, x-ray physics, and imaging interpretation.",
    chapters: [
      {
        name: "Premalignant Lesions & Oral Cancer",
        yieldLevel: "High",
        referenceBook: "Shafer's Textbook of Oral Pathology / Wood and Goaz",
        pearls: [
          "Biopsy is the absolute gold standard for diagnosing oral epithelial dysplasia.",
          "Oral Submucous Fibrosis (OSMF) is highly correlated with areca nut chewing and exhibits classic fibrous bands."
        ]
      }
    ]
  }
];

export const MOCK_MCQS: MCQ[] = [
  {
    question: "A 45-year-old female patient presents with generalized deep periodontal pockets, BOP, and horizontal bone loss on radiographs. Culture reveals high presence of a Gram-negative anaerobic rod. Which of the following is considered the primary etiologic pathogen of the 'Red Complex' in this patient?",
    options: [
      "Aggregatibacter actinomycetemcomitans",
      "Porphyromonas gingivalis",
      "Streptococcus mutans",
      "Prevotella intermedia"
    ],
    correctOptionIndex: 1,
    explanation: "Porphyromonas gingivalis is a black-pigmented, Gram-negative, obligate anaerobic rod. It is the keystone pathogen in chronic periodontitis and is a key member of Socransky's 'Red Complex' (which also includes Treponema denticola and Tannerella forsythia). Aggregatibacter actinomycetemcomitans is highly associated with aggressive periodontitis, while Streptococcus mutans is the primary initiator of dental caries.",
    keyConcept: "Red Complex Pathogens: P. gingivalis, T. denticola, T. forsythia."
  },
  {
    question: "A patient requires root canal therapy on tooth #26 (Maxillary Left First Molar). During access cavity preparation, which canal configuration is most likely to contain the elusive fourth canal (MB2)?",
    options: [
      "In the distal root canal line",
      "Slightly palatal to the main mesiobuccal canal orifice",
      "Directly beneath the cusp of Carabelli",
      "Co-aligned with the lingual developmental groove"
    ],
    correctOptionIndex: 1,
    explanation: "The MB2 canal (second mesiobuccal canal) is found in a high percentage of maxillary first molars (often exceeding 70-80%). It is located palatally/mesial-palatally to the main mesiobuccal canal orifice, on a line joining the MB1 and palatal orifices. Access should be refined with a troughing cut between MB1 and palatal to locate MB2.",
    keyConcept: "MB2 is located palatally to the MB1 canal orifice."
  },
  {
    question: "What is the primary pharmacological mechanism of action of local anesthetics like Lidocaine?",
    options: [
      "Blockade of voltage-gated potassium channels",
      "Activation of GABA-A chloride channels",
      "Reversible blockade of voltage-gated sodium channels from the inside of the cell membrane",
      "Inhibition of calcium influx through L-type channels"
    ],
    correctOptionIndex: 2,
    explanation: "Local anesthetics are weak bases. The uncharged form diffuses across the nerve cell membrane, becomes ionized in the intracellular space, and reversibly binds to the internal pore of voltage-gated sodium channels. This prevents sodium influx, stopping depolarization and action potential propagation.",
    keyConcept: "Local anesthetics block voltage-gated Na+ channels from the intracellular side."
  },
  {
    question: "A BDS graduate is adapting a Gracey curette for the mesial surface of a mandibular molar. Which Gracey instrument should they select for correct biomechanical adaptation?",
    options: [
      "Gracey 13/14",
      "Gracey 11/12",
      "Gracey 7/8",
      "Gracey 1/2"
    ],
    correctOptionIndex: 1,
    explanation: "Gracey 11/12 (and the modified Gracey 15/16) are site-specific curettes designed specifically for the mesial surfaces of posterior teeth (molars and premolars). In contrast, Gracey 13/14 is engineered for distal surfaces, 7/8 for facial and lingual surfaces of posteriors, and 1/2 for anterior teeth.",
    keyConcept: "Gracey 11/12 = Posterior Mesial; Gracey 13/14 = Posterior Distal."
  }
];

export const MOCK_LEADERBOARD = [
  { rank: 1, name: "Dr. Ananya Sharma", score: 980, speed: "12s/Q", badges: ["AI Tutor Star", "Gracey Master"] },
  { rank: 2, name: "Dr. Rohan Deshmukh", score: 945, speed: "15s/Q", badges: ["Clinical Expert"] },
  { rank: 3, name: "Dr. Syed Fiaz", score: 910, speed: "14s/Q", badges: ["Streak Champion"] },
  { rank: 4, name: "Dr. Meera Nair", score: 895, speed: "18s/Q", badges: ["Mock King"] },
  { rank: 5, name: "Dr. Priya Patel", score: 860, speed: "16s/Q", badges: ["Pathology Ace"] }
];

export const ACHIEVEMENTS = [
  { id: "streak_5", title: "Unstoppable", desc: "Maintain a 5-day study streak", icon: "🔥", unlocked: true },
  { id: "ai_socrates", title: "Socrates' Disciple", desc: "Interact with Socrates-MDS AI Tutor for 5 doubts", icon: "🧠", unlocked: true },
  { id: "perfect_quiz", title: "MDS Gold Medalist", desc: "Get 100% on a custom adaptive quiz", icon: "🥇", unlocked: false },
  { id: "periodontal_master", title: "Curette Virtuoso", desc: "Complete the entire Gracey Curette Interactive module", icon: "🦷", unlocked: true },
  { id: "mock_conqueror", title: "Exam Titan", desc: "Attempt a full-length head-to-head mock exam", icon: "⚡", unlocked: false }
];
