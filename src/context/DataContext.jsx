import { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  // Default exams that should always be available
  const defaultExams = [
    {
      id: '1',
      name: 'UPSC Civil Services',
      type: 'government',
      description: 'Union Public Service Commission Civil Services Examination',
      eligibility: 'Graduate degree',
      examDate: '2024-06-16',
      applicationDeadline: '2024-03-20'
    },
    {
      id: '2',
      name: 'SSC CGL',
      type: 'government',
      description: 'Staff Selection Commission Combined Graduate Level',
      eligibility: 'Graduate degree',
      examDate: '2024-07-15',
      applicationDeadline: '2024-04-30'
    },
    {
      id: '3',
      name: 'CAT',
      type: 'private',
      description: 'Common Admission Test for MBA',
      eligibility: 'Graduate degree',
      examDate: '2024-11-24',
      applicationDeadline: '2024-09-15'
    },
    {
      id: '4',
      name: 'TNPSC',
      type: 'government',
      description: 'Tamil Nadu Public Service Commission',
      eligibility: 'Varies by post',
      examDate: '2024-08-15',
      applicationDeadline: '2024-06-30'
    },
    {
      id: '5',
      name: 'IBPS PO',
      type: 'government',
      description: 'Institute of Banking Personnel Selection Probationary Officer',
      eligibility: 'Graduate degree',
      examDate: '2024-10-20',
      applicationDeadline: '2024-08-15'
    },
    {
      id: '6',
      name: 'IBPS Clerk',
      type: 'government',
      description: 'Institute of Banking Personnel Selection Clerk',
      eligibility: 'Graduate degree',
      examDate: '2024-09-25',
      applicationDeadline: '2024-07-20'
    },
    {
      id: '7',
      name: 'RBI Grade A',
      type: 'government',
      description: 'Reserve Bank of India Grade A Officer',
      eligibility: 'Graduate degree',
      examDate: '2024-11-10',
      applicationDeadline: '2024-09-05'
    },
    {
      id: '8',
      name: 'RRB Assistant',
      type: 'government',
      description: 'Railway Recruitment Board Assistant',
      eligibility: 'Varies by post',
      examDate: '2024-09-15',
      applicationDeadline: '2024-07-10'
    },
    {
      id: '9',
      name: 'NTPC',
      type: 'government',
      description: 'National Thermal Power Corporation',
      eligibility: 'Graduate/Diploma',
      examDate: '2024-10-05',
      applicationDeadline: '2024-08-01'
    },
    {
      id: '10',
      name: 'IIT',
      type: 'public',
      description: 'Indian Institutes of Technology Joint Entrance Examination',
      eligibility: '12th pass',
      examDate: '2024-04-15',
      applicationDeadline: '2024-02-28'
    },
    {
      id: '11',
      name: 'JEE',
      type: 'public',
      description: 'Joint Entrance Examination',
      eligibility: '12th pass',
      examDate: '2024-04-20',
      applicationDeadline: '2024-03-05'
    },
    {
      id: '12',
      name: 'NEET',
      type: 'public',
      description: 'National Eligibility cum Entrance Test',
      eligibility: '12th pass with PCB',
      examDate: '2024-05-05',
      applicationDeadline: '2024-03-15'
    },
    {
      id: '13',
      name: 'Defense NDA',
      type: 'government',
      description: 'National Defence Academy',
      eligibility: '12th pass',
      examDate: '2024-09-10',
      applicationDeadline: '2024-06-30'
    },
    {
      id: '14',
      name: 'TRB PG Assistant',
      type: 'government',
      description: 'Teachers Recruitment Board PG Assistant',
      eligibility: 'B.Ed/M.Ed',
      examDate: '2024-08-20',
      applicationDeadline: '2024-06-15'
    },
    {
      id: '15',
      name: 'TNUSRB SI/PC',
      type: 'government',
      description: 'Tamil Nadu Uniformed Services Recruitment Board Sub Inspector/Police Constable',
      eligibility: 'Graduate degree',
      examDate: '2024-09-30',
      applicationDeadline: '2024-07-25'
    }
  ]

  const [exams, setExams] = useState(() => {
    const saved = localStorage.getItem('exams')
    if (saved) {
      try {
        const savedExams = JSON.parse(saved)
        // Create a map of saved exams by id
        const savedById = new Map()
        savedExams.forEach(exam => {
          savedById.set(exam.id, exam)
        })
        
        // Start with default exams, always use default exam data but preserve user edits
        const mergedExams = defaultExams.map(defaultExam => {
          const savedExam = savedById.get(defaultExam.id)
          if (savedExam) {
            // If saved exam exists, merge: use default exam as base but keep saved exam's user-modified fields
            // Always use default name to ensure consistency
            return {
              ...defaultExam,
              ...savedExam,
              name: defaultExam.name, // Always use default name
              id: defaultExam.id // Always use default id
            }
          }
          return defaultExam
        })
        
        // Add any additional saved exams that aren't in defaults (by id)
        savedExams.forEach(savedExam => {
          const existsById = defaultExams.some(def => def.id === savedExam.id)
          if (!existsById) {
            mergedExams.push(savedExam)
          }
        })
        
        return mergedExams
      } catch (e) {
        // If parsing fails, return default exams
        return defaultExams
      }
    }
    return defaultExams
  })

  const [coachingCenters, setCoachingCenters] = useState(() => {
    const defaultCenters = [
      {
        id: '1',
        name: 'Vajiram & Ravi',
        location: 'New Delhi',
        contact: '+91-11-23456789',
        email: 'info@vajiramandravi.com',
        courses: ['UPSC', 'IAS', 'IPS'],
        rating: 4.8
      },
      {
        id: '2',
        name: 'Allen Career Institute',
        location: 'Kota, Rajasthan',
        contact: '+91-744-2750000',
        email: 'info@allen.ac.in',
        courses: ['JEE', 'NEET', 'Foundation'],
        rating: 4.7
      },
      {
        id: '3',
        name: 'Byju\'s IAS Academy',
        location: 'Bangalore',
        contact: '+91-80-12345678',
        email: 'ias@byjus.com',
        courses: ['UPSC', 'IAS', 'IPS', 'IFS'],
        rating: 4.6
      },
      {
        id: '4',
        name: 'Resonance',
        location: 'Kota, Rajasthan',
        contact: '+91-744-2750001',
        email: 'info@resonance.ac.in',
        courses: ['JEE', 'NEET', 'Foundation', 'Olympiad'],
        rating: 4.7
      },
      {
        id: '5',
        name: 'Aakash Institute',
        location: 'Multiple Locations',
        contact: '+91-11-47623456',
        email: 'info@aakash.ac.in',
        courses: ['JEE', 'NEET', 'Foundation', 'Class 11-12'],
        rating: 4.5
      },
      {
        id: '6',
        name: 'FIITJEE',
        location: 'Delhi, Mumbai, Chennai',
        contact: '+91-11-49283400',
        email: 'info@fiitjee.com',
        courses: ['JEE', 'NEET', 'Olympiad', 'Foundation'],
        rating: 4.6
      },
      {
        id: '7',
        name: 'Career Launcher',
        location: 'Delhi, Mumbai, Bangalore',
        contact: '+91-11-40645800',
        email: 'info@careerlauncher.com',
        courses: ['CAT', 'GMAT', 'Banking', 'SSC'],
        rating: 4.4
      },
      {
        id: '8',
        name: 'TIME - Triumphant Institute',
        location: 'Multiple Locations',
        contact: '+91-80-25531900',
        email: 'info@time4education.com',
        courses: ['CAT', 'GMAT', 'Banking', 'SSC', 'UPSC'],
        rating: 4.5
      },
      {
        id: '9',
        name: 'Shankar IAS Academy',
        location: 'Chennai',
        contact: '+91-44-24333636',
        email: 'info@shankariasacademy.com',
        courses: ['UPSC', 'TNPSC', 'Banking'],
        rating: 4.6
      },
      {
        id: '10',
        name: 'Brilliant Tutorials',
        location: 'Chennai',
        contact: '+91-44-28554100',
        email: 'info@brilliant-tutorials.com',
        courses: ['IIT-JEE', 'NEET', 'Foundation'],
        rating: 4.5
      },
      {
        id: '11',
        name: 'Narayana Institute',
        location: 'Hyderabad, Bangalore',
        contact: '+91-40-23456789',
        email: 'info@narayanagroup.com',
        courses: ['JEE', 'NEET', 'Foundation', 'Class 11-12'],
        rating: 4.6
      },
      {
        id: '12',
        name: 'Sri Chaitanya',
        location: 'Hyderabad, Vijayawada',
        contact: '+91-40-23456790',
        email: 'info@srichaitanya.net',
        courses: ['JEE', 'NEET', 'Foundation', 'Class 11-12'],
        rating: 4.5
      },
      {
        id: '13',
        name: 'IMS Learning Resources',
        location: 'Mumbai, Delhi, Bangalore',
        contact: '+91-22-67385500',
        email: 'info@imsindia.com',
        courses: ['CAT', 'GMAT', 'Banking', 'SSC'],
        rating: 4.4
      },
      {
        id: '14',
        name: 'Vidya Mandir Classes',
        location: 'Mumbai',
        contact: '+91-22-23456789',
        email: 'info@vidyamandir.com',
        courses: ['JEE', 'NEET', 'Foundation'],
        rating: 4.5
      },
      {
        id: '15',
        name: 'Made Easy',
        location: 'Delhi, Noida',
        contact: '+91-11-45124600',
        email: 'info@madeeasy.in',
        courses: ['GATE', 'IES', 'PSU', 'Engineering'],
        rating: 4.6
      }
    ]
    
    const saved = localStorage.getItem('coachingCenters')
    if (saved) {
      try {
        const savedCenters = JSON.parse(saved)
        // Merge: keep saved centers, but ensure all defaults are present
        const defaultIds = new Set(defaultCenters.map(c => c.id))
        const savedIds = new Set(savedCenters.map(c => c.id))
        
        // Add any default centers that aren't in saved data
        const merged = [...savedCenters]
        defaultCenters.forEach(defaultCenter => {
          if (!savedIds.has(defaultCenter.id)) {
            merged.push(defaultCenter)
          }
        })
        return merged
      } catch (e) {
        console.error("Failed to parse saved coaching centers, using defaults.", e)
        return defaultCenters
      }
    }
    return defaultCenters
  })

  const [mockTests, setMockTests] = useState(() => {
    const saved = localStorage.getItem('mockTests')
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        examId: '1',
        examName: 'UPSC Civil Services',
        title: 'UPSC Prelims Mock Test 1',
        duration: 120,
        totalQuestions: 100,
        subject: 'General Studies',
        difficulty: 'Medium',
        dateCreated: '2024-01-15'
      },
      {
        id: '2',
        examId: '2',
        examName: 'SSC CGL',
        title: 'SSC CGL Tier 1 Mock Test',
        duration: 60,
        totalQuestions: 100,
        subject: 'Quantitative Aptitude',
        difficulty: 'Easy',
        dateCreated: '2024-01-20'
      }
    ]
  })

  const [preparationMaterials, setPreparationMaterials] = useState(() => {
    const defaultMaterials = [
      {
        id: '1',
        examId: '1',
        examName: 'UPSC Civil Services',
        title: 'Indian Polity - Complete Guide',
        type: 'PDF',
        subject: 'Polity',
        description: 'Comprehensive guide to Indian Constitution and Polity covering all important articles, amendments, and constitutional provisions',
        content: 'Indian Polity Complete Guide\n\n1. Constitution of India\n- Adopted on: 26 November 1949\n- Came into effect: 26 January 1950\n- Total Articles: 395 (originally)\n- Total Parts: 22\n- Total Schedules: 12\n\n2. Important Articles\n- Article 1: Name and territory of the Union\n- Article 14: Equality before law\n- Article 19: Protection of certain rights regarding freedom of speech\n- Article 21: Protection of life and personal liberty\n- Article 32: Right to Constitutional remedies\n\n3. Fundamental Rights\n- Right to Equality (Articles 14-18)\n- Right to Freedom (Articles 19-22)\n- Right against Exploitation (Articles 23-24)\n- Right to Freedom of Religion (Articles 25-28)\n- Cultural and Educational Rights (Articles 29-30)\n- Right to Constitutional Remedies (Article 32)\n\n4. Directive Principles of State Policy\n- Articles 36-51\n- Aim to establish social and economic democracy\n- Not enforceable by courts\n\n5. Fundamental Duties\n- Added by 42nd Amendment Act, 1976\n- Article 51A\n- Total: 11 duties',
        dateAdded: '2024-01-10'
      },
      {
        id: '2',
        examId: '2',
        examName: 'SSC CGL',
        title: 'Quantitative Aptitude Formulas',
        type: 'PDF',
        subject: 'Mathematics',
        description: 'All important formulas for quantitative aptitude including algebra, geometry, trigonometry, and arithmetic',
        content: 'Quantitative Aptitude Formulas\n\n1. Algebra\n- (a+b)² = a² + 2ab + b²\n- (a-b)² = a² - 2ab + b²\n- a² - b² = (a+b)(a-b)\n- (a+b)³ = a³ + 3a²b + 3ab² + b³\n- a³ + b³ = (a+b)(a² - ab + b²)\n\n2. Geometry\n- Area of Triangle = ½ × base × height\n- Area of Circle = πr²\n- Circumference = 2πr\n- Area of Rectangle = length × breadth\n- Area of Square = side²\n\n3. Trigonometry\n- sin²θ + cos²θ = 1\n- 1 + tan²θ = sec²θ\n- 1 + cot²θ = cosec²θ\n- sin(30°) = 1/2, cos(30°) = √3/2\n- sin(45°) = cos(45°) = 1/√2\n- sin(60°) = √3/2, cos(60°) = 1/2\n\n4. Arithmetic\n- Simple Interest = (P × R × T)/100\n- Compound Interest = P(1 + R/100)ⁿ - P\n- Speed = Distance/Time\n- Average = Sum of observations/Number of observations',
        dateAdded: '2024-01-12'
      },
      {
        id: '3',
        examId: '1',
        examName: 'UPSC Civil Services',
        title: 'Indian History - Ancient to Modern',
        type: 'PDF',
        subject: 'History',
        description: 'Complete timeline of Indian history from ancient civilizations to modern India with important events and dates',
        content: 'Indian History Complete Guide\n\nANCIENT INDIA\n- Indus Valley Civilization (3300-1300 BCE)\n- Vedic Period (1500-500 BCE)\n- Mauryan Empire (322-185 BCE)\n- Gupta Empire (320-550 CE)\n\nMEDIEVAL INDIA\n- Delhi Sultanate (1206-1526)\n- Mughal Empire (1526-1857)\n- Vijayanagara Empire (1336-1646)\n\nMODERN INDIA\n- Battle of Plassey (1757)\n- First War of Independence (1857)\n- Indian National Congress (1885)\n- Partition of Bengal (1905)\n- Jallianwala Bagh Massacre (1919)\n- Non-Cooperation Movement (1920)\n- Dandi March (1930)\n- Quit India Movement (1942)\n- Independence (1947)',
        dateAdded: '2024-01-15'
      },
      {
        id: '4',
        examId: '1',
        examName: 'UPSC Civil Services',
        title: 'Indian Geography - Physical Features',
        type: 'PDF',
        subject: 'Geography',
        description: 'Detailed study of India\'s physical geography including mountains, rivers, climate, and natural resources',
        content: 'Indian Geography - Physical Features\n\nMOUNTAINS\n- Himalayas: Northern boundary\n- Western Ghats: Western coast\n- Eastern Ghats: Eastern coast\n- Aravalli Range: Oldest fold mountains\n\nRIVERS\n- Ganga: Longest river (2525 km)\n- Godavari: Longest in South India\n- Yamuna: Major tributary of Ganga\n- Narmada: Flows westwards\n\nCLIMATE\n- Tropical Monsoon Climate\n- Four seasons: Winter, Summer, Monsoon, Post-monsoon\n- Average rainfall: 118 cm\n\nNATURAL RESOURCES\n- Coal: Jharkhand, Odisha, Chhattisgarh\n- Iron Ore: Odisha, Jharkhand, Karnataka\n- Petroleum: Mumbai High, Assam\n- Natural Gas: Krishna-Godavari Basin',
        dateAdded: '2024-01-18'
      },
      {
        id: '5',
        examId: '2',
        examName: 'SSC CGL',
        title: 'General English - Grammar Rules',
        type: 'PDF',
        subject: 'English',
        description: 'Complete grammar guide covering tenses, parts of speech, sentence structure, and common errors',
        content: 'General English Grammar Rules\n\nTENSES\n- Present Simple: I go\n- Present Continuous: I am going\n- Past Simple: I went\n- Past Continuous: I was going\n- Future Simple: I will go\n\nPARTS OF SPEECH\n- Noun: Names a person, place, thing\n- Verb: Shows action or state\n- Adjective: Describes noun\n- Adverb: Describes verb\n- Pronoun: Replaces noun\n- Preposition: Shows relationship\n- Conjunction: Joins words/clauses\n- Interjection: Expresses emotion\n\nCOMMON ERRORS\n- Subject-verb agreement\n- Pronoun-antecedent agreement\n- Parallel structure\n- Dangling modifiers\n- Run-on sentences',
        dateAdded: '2024-01-20'
      },
      {
        id: '6',
        examId: '3',
        examName: 'CAT',
        title: 'Data Interpretation - Shortcuts',
        type: 'PDF',
        subject: 'Data Interpretation',
        description: 'Quick calculation methods and shortcuts for solving DI problems efficiently in CAT exam',
        content: 'Data Interpretation Shortcuts\n\nPERCENTAGE CALCULATIONS\n- 10% of X = X/10\n- 20% of X = X/5\n- 25% of X = X/4\n- 50% of X = X/2\n- 75% of X = 3X/4\n\nRATIO & PROPORTION\n- If a:b = c:d, then ad = bc\n- If a/b = c/d, then (a+b)/(a-b) = (c+d)/(c-d)\n\nAVERAGE SHORTCUTS\n- Average of consecutive numbers = (First + Last)/2\n- If numbers are in AP, average = middle number\n\nPERCENTAGE CHANGE\n- Percentage increase = (New - Old)/Old × 100\n- Percentage decrease = (Old - New)/Old × 100',
        dateAdded: '2024-01-22'
      },
      {
        id: '7',
        examId: '4',
        examName: 'TNPSC',
        title: 'Tamil Nadu History & Culture',
        type: 'PDF',
        subject: 'History',
        description: 'Comprehensive guide to Tamil Nadu history, culture, literature, and important personalities',
        content: 'Tamil Nadu History & Culture\n\nANCIENT TAMIL KINGDOMS\n- Chera, Chola, Pandya (Sangam Age)\n- Pallava Dynasty (275-897 CE)\n- Chola Empire (850-1279 CE)\n\nCULTURAL HERITAGE\n- Tamil Literature: Sangam Literature\n- Temples: Brihadeeswarar, Meenakshi\n- Classical Dance: Bharatanatyam\n- Music: Carnatic Music\n\nFAMOUS PERSONALITIES\n- Thiruvalluvar: Tamil Poet\n- Subramania Bharati: National Poet\n- C. Rajagopalachari: First Governor-General\n- K. Kamaraj: Former Chief Minister',
        dateAdded: '2024-01-25'
      },
      {
        id: '8',
        examId: '5',
        examName: 'IBPS PO',
        title: 'Banking Awareness - Complete Guide',
        type: 'PDF',
        subject: 'Banking',
        description: 'Complete banking awareness covering RBI, banking terms, financial institutions, and current banking updates',
        content: 'Banking Awareness Complete Guide\n\nRESERVE BANK OF INDIA\n- Established: 1935\n- Nationalized: 1949\n- Functions: Monetary policy, currency issue, banking regulation\n\nBANKING TERMS\n- NPA: Non-Performing Asset\n- CRR: Cash Reserve Ratio\n- SLR: Statutory Liquidity Ratio\n- Repo Rate: Rate at which RBI lends\n- Reverse Repo: Rate at which RBI borrows\n\nFINANCIAL INSTITUTIONS\n- SBI: Largest public sector bank\n- NABARD: National Bank for Agriculture\n- EXIM Bank: Export-Import Bank\n- IDBI: Industrial Development Bank',
        dateAdded: '2024-01-28'
      },
      {
        id: '9',
        examId: '11',
        examName: 'JEE',
        title: 'Physics Formulas - Complete List',
        type: 'PDF',
        subject: 'Physics',
        description: 'All important physics formulas for JEE Main and Advanced covering mechanics, thermodynamics, optics, and modern physics',
        content: 'Physics Formulas for JEE\n\nMECHANICS\n- Force: F = ma\n- Momentum: p = mv\n- Kinetic Energy: KE = ½mv²\n- Potential Energy: PE = mgh\n- Work: W = Fd cos θ\n\nTHERMODYNAMICS\n- First Law: ΔU = Q - W\n- Ideal Gas: PV = nRT\n- Efficiency: η = 1 - T₂/T₁\n\nOPTICS\n- Lens Formula: 1/f = 1/v - 1/u\n- Magnification: m = v/u\n- Snell\'s Law: n₁sinθ₁ = n₂sinθ₂\n\nMODERN PHYSICS\n- Photon Energy: E = hf\n- De Broglie: λ = h/p\n- Mass-Energy: E = mc²',
        dateAdded: '2024-02-01'
      },
      {
        id: '10',
        examId: '12',
        examName: 'NEET',
        title: 'Biology - Important Diagrams',
        type: 'PDF',
        subject: 'Biology',
        description: 'Important biological diagrams and labeled structures for NEET exam including human anatomy, plant anatomy, and cell biology',
        content: 'Biology Important Diagrams\n\nHUMAN ANATOMY\n- Digestive System\n- Respiratory System\n- Circulatory System\n- Nervous System\n- Excretory System\n\nPLANT ANATOMY\n- Root Structure\n- Stem Structure\n- Leaf Structure\n- Flower Structure\n\nCELL BIOLOGY\n- Plant Cell\n- Animal Cell\n- Cell Division (Mitosis/Meiosis)\n- DNA Structure\n- Protein Synthesis\n\nECOLOGY\n- Food Chain\n- Food Web\n- Ecosystem Structure\n- Nitrogen Cycle',
        dateAdded: '2024-02-05'
      },
      {
        id: '11',
        examId: '13',
        examName: 'Defense NDA',
        title: 'Defence Studies - Strategy & Warfare',
        type: 'PDF',
        subject: 'Defence Studies',
        description: 'Key concepts of defence strategy, warfare tactics, and military history for NDA and other defence exams',
        content: 'Defence Studies - Strategy & Warfare\n\nBASICS OF DEFENCE STUDIES\n- National Security Concepts\n- Types of Warfare\n- Conventional vs Unconventional Warfare\n\nMILITARY STRATEGY\n- Sun Tzu\'s Art of War\n- Principles of War\n- Offensive and Defensive Operations\n- Guerrilla Warfare\n\nINDIA\'S DEFENCE STRUCTURE\n- Army, Navy, Air Force\n- Chief of Defence Staff (CDS)\n- Theatre Commands (proposed)\n- Defence Procurement Procedure\n\nIMPORTANT WARS\n- Indo-Pak Wars (1947, 1965, 1971, 1999)\n- Kargil Conflict\n- India-China War (1962)\n- UN Peacekeeping Missions\n\nEXAM RELEVANCE\n- Important for NDA, CDS, CAPF, SSC, and State Police Service exams.',
        dateAdded: '2024-02-10'
      },
      {
        id: '12',
        examId: '10',
        examName: 'IIT',
        title: 'Advanced Calculus Problem Set',
        type: 'PDF',
        subject: 'Mathematics',
        description: 'Challenging problems on limits, continuity, differentiation, and integration for IIT JEE Advanced preparation',
        content: 'Advanced Calculus Problem Set\n\nTOPICS COVERED\n- Limits and Continuity\n- Differentiation Techniques\n- Applications of Derivatives\n- Indefinite and Definite Integrals\n- Area under Curves\n\nPRACTICE SETS\n- Limit Evaluation Problems\n- Differentiation of Composite Functions\n- Maxima and Minima\n- Definite Integral Properties\n- Integration by Parts and Substitution\n\nSOLUTIONS\n- Step-by-step solutions\n- Shortcut methods\n- Common mistakes to avoid\n- Tips for time management in exams.',
        dateAdded: '2024-02-12'
      },
      {
        id: '13',
        examId: '3',
        examName: 'CAT',
        title: 'Logical Reasoning & Data Interpretation Drills',
        type: 'PDF',
        subject: 'LRDI',
        description: 'Intensive practice sets for Logical Reasoning and Data Interpretation questions asked in CAT exam',
        content: 'LRDI Practice Drills\n\nLOGICAL REASONING\n- Seating Arrangements\n- Blood Relations\n- Direction Sense\n- Syllogisms\n- Puzzles\n\nDATA INTERPRETATION\n- Tables and Charts\n- Caselets\n- Data Sufficiency\n- Venn Diagrams\n- Data Comparison\n\nSTRATEGY\n- Time Management Techniques\n- Elimination Methods\n- Shortcuts and Tricks\n- Common Traps and How to Avoid Them.',
        dateAdded: '2024-02-15'
      },
      {
        id: '14',
        examId: '1',
        examName: 'UPSC Civil Services',
        title: 'Indian Economy - Summary Notes',
        type: 'PDF',
        subject: 'Economy',
        description: 'Concise notes on Indian economy including budgeting, planning, banking, taxation, and external sector',
        content: 'Indian Economy - Summary Notes\n\nMACROECONOMIC INDICATORS\n- GDP, GNP, NNP\n- Inflation and Deflation\n- Unemployment Types\n\nFISCAL POLICY\n- Budget Components\n- Deficit Types\n- FRBM Act\n\nMONETARY POLICY\n- Role of RBI\n- Policy Rates (Repo, Reverse Repo, CRR, SLR)\n- Monetary Policy Committee (MPC)\n\nEXTERNAL SECTOR\n- Balance of Payments\n- Exchange Rate Systems\n- Foreign Exchange Reserves\n- FDI and FII\n\nGOVERNMENT SCHEMES\n- MGNREGA\n- PM-KISAN\n- Startup India\n- Make in India',
        dateAdded: '2024-02-18'
      },
      {
        id: '15',
        examId: '2',
        examName: 'SSC CGL',
        title: 'Reasoning Ability Master Workbook',
        type: 'PDF',
        subject: 'Reasoning',
        description: 'Comprehensive practice workbook for verbal and non-verbal reasoning for SSC and other competitive exams',
        content: 'Reasoning Ability Master Workbook\n\nVERBAL REASONING\n- Coding-Decoding\n- Blood Relations\n- Syllogism\n- Direction Sense\n- Rankings and Order\n\nNON-VERBAL REASONING\n- Series Completion\n- Analogy\n- Classification\n- Mirror and Water Images\n- Paper Folding\n\nPRACTICE SETS\n- Topic-wise Questions\n- Previous Year Questions\n- Detailed Solutions\n- Time Management Tips.',
        dateAdded: '2024-02-20'
      },
      {
        id: '16',
        examId: '6',
        examName: 'IBPS Clerk',
        title: 'Computer Awareness for Bank Exams',
        type: 'PDF',
        subject: 'Computer Knowledge',
        description: 'Essential computer knowledge for banking exams including MS Office, internet, and basic IT concepts',
        content: 'Computer Awareness for Bank Exams\n\nCOMPUTER FUNDAMENTALS\n- Hardware and Software\n- Input and Output Devices\n- Memory Types\n\nOPERATING SYSTEMS\n- Windows Basics\n- File Management\n- Shortcuts and Commands\n\nMS OFFICE\n- MS Word\n- MS Excel\n- MS PowerPoint\n\nINTERNET & NETWORKING\n- Internet Protocols\n- Email Basics\n- Cyber Security Basics\n- Digital Payments\n\nEXAM RELEVANCE\n- Important for IBPS, SBI, RRB, and other bank exams.',
        dateAdded: '2024-02-22'
      },
      {
        id: '17',
        examId: '9',
        examName: 'NTPC',
        title: 'Electrical Engineering Objective Questions',
        type: 'PDF',
        subject: 'Electrical Engineering',
        description: 'Objective questions on electrical machines, power systems, and measurements for NTPC and PSU exams',
        content: 'Electrical Engineering Objective Questions\n\nELECTRICAL MACHINES\n- Transformers\n- Induction Motors\n- Synchronous Machines\n\nPOWER SYSTEMS\n- Generation, Transmission, Distribution\n- Protection Devices\n- Load Flow Analysis\n\nMEASUREMENTS\n- Measuring Instruments\n- Error Analysis\n- Instrument Transformers\n\nPRACTICE QUESTIONS\n- Topic-wise MCQs with answers\n- Previous year questions\n- Short tricks and formulas.',
        dateAdded: '2024-02-25'
      },
      {
        id: '18',
        examId: '10',
        examName: 'IIT',
        title: 'Organic Chemistry Mechanisms',
        type: 'PDF',
        subject: 'Chemistry',
        description: 'Detailed mechanisms of important organic reactions for IIT JEE and other engineering entrance exams',
        content: 'Organic Chemistry Mechanisms\n\nBASIC CONCEPTS\n- Types of Reactions\n- Reaction Intermediates\n- Carbocations, Carbanions, Free Radicals\n\nIMPORTANT REACTIONS\n- SN1 and SN2 Reactions\n- E1 and E2 Reactions\n- Electrophilic Aromatic Substitution\n- Nucleophilic Substitution\n\nNAMED REACTIONS\n- Aldol Condensation\n- Cannizzaro Reaction\n- Friedel-Crafts Reaction\n- Kolbe\'s Reaction\n\nPRACTICE PROBLEMS\n- Mechanism-based Questions\n- Predict the Product\n- Stereochemistry-based Problems.',
        dateAdded: '2024-02-27'
      },
      {
        id: '19',
        examId: '12',
        examName: 'NEET',
        title: 'Human Physiology - Detailed Notes',
        type: 'PDF',
        subject: 'Biology',
        description: 'In-depth notes on human physiology including all major systems for NEET aspirants',
        content: 'Human Physiology - Detailed Notes\n\nCIRCULATORY SYSTEM\n- Structure of Heart\n- Cardiac Cycle\n- Blood Vessels\n- Blood Groups\n\nRESPIRATORY SYSTEM\n- Mechanism of Breathing\n- Exchange of Gases\n- Transport of Gases\n\nDIGESTIVE SYSTEM\n- Digestive Organs\n- Enzymes and Hormones\n- Absorption of Nutrients\n\nNERVOUS SYSTEM\n- Neuron Structure\n- Synapse and Reflex Action\n- Central and Peripheral Nervous System\n\nEXCRETORY SYSTEM\n- Structure of Nephron\n- Urine Formation\n- Osmoregulation.',
        dateAdded: '2024-03-01'
      },
      {
        id: '20',
        examId: '14',
        examName: 'TRB PG Assistant',
        title: 'Teaching Pedagogy & Educational Psychology',
        type: 'PDF',
        subject: 'Teaching Aptitude',
        description: 'Key concepts of teaching methods, pedagogy, and educational psychology for TRB PG Assistant exam',
        content: 'Teaching Pedagogy & Educational Psychology\n\nTEACHING METHODS\n- Lecture Method\n- Discussion Method\n- Project Method\n- Demonstration Method\n\nLEARNING THEORIES\n- Behaviorism\n- Constructivism\n- Social Learning Theory\n- Cognitive Development (Piaget)\n\nCLASSROOM MANAGEMENT\n- Discipline Techniques\n- Motivation Strategies\n- Classroom Communication\n\nEVALUATION & ASSESSMENT\n- Formative and Summative Assessment\n- Continuous and Comprehensive Evaluation\n- Bloom\'s Taxonomy\n\nEXAM RELEVANCE\n- Important for TRB, CTET, TET, and other teaching exams.',
        dateAdded: '2024-03-05'
      }
    ]
    
    const saved = localStorage.getItem('preparationMaterials')
    if (saved) {
      try {
        const savedMaterials = JSON.parse(saved)
        // Merge: keep saved materials, but ensure all defaults are present
        const defaultIds = new Set(defaultMaterials.map(m => m.id))
        const savedIds = new Set(savedMaterials.map(m => m.id))
        
        // Add any default materials that aren't in saved data
        const merged = [...savedMaterials]
        defaultMaterials.forEach(defaultMaterial => {
          if (!savedIds.has(defaultMaterial.id)) {
            merged.push(defaultMaterial)
          }
        })
        return merged
      } catch (e) {
        console.error("Failed to parse saved preparation materials, using defaults.", e)
        return defaultMaterials
      }
    }
    return defaultMaterials
  })

  const [currentAffairs, setCurrentAffairs] = useState(() => {
    const defaultAffairs = [
      {
        id: '1',
        title: 'Union Budget 2024-25 Highlights',
        category: 'Economy',
        description: 'Key highlights and analysis of the Union Budget 2024-25 with focus on infrastructure, healthcare, and education',
        date: '2024-02-01',
        source: 'The Hindu',
        relevance: ['UPSC', 'SSC', 'Banking', 'IBPS PO'],
        content: 'The Union Budget 2024-25 was presented by Finance Minister on February 1, 2024. Key highlights include:\n\nMAJOR ALLOCATIONS:\n- Infrastructure: ₹11.11 lakh crore allocated (highest ever)\n- Healthcare: ₹90,171 crore allocated\n- Education: ₹1.12 lakh crore allocated\n- Defense: ₹6.21 lakh crore allocated\n\nTAX CHANGES:\n- No changes in income tax slabs\n- Corporate tax rates remain unchanged\n- Focus on simplifying GST structure\n\nSECTORAL FOCUS:\n- Green Energy: ₹35,000 crore for energy transition\n- Railways: ₹2.55 lakh crore allocation\n- Agriculture: ₹1.27 lakh crore for rural development\n- Digital India: ₹14,903 crore allocation\n\nIMPORTANCE FOR EXAMS:\nThis budget is crucial for UPSC, SSC, and Banking exams as it covers economic policies, government schemes, and fiscal measures.'
      },
      {
        id: '2',
        title: 'New Education Policy (NEP) 2020 Implementation Updates',
        category: 'Education',
        description: 'Comprehensive updates on NEP 2020 implementation across various states and its impact on education system',
        date: '2024-01-28',
        source: 'Times of India',
        relevance: ['UPSC', 'Teaching', 'TNPSC', 'TRB PG Assistant'],
        content: 'The New Education Policy (NEP) 2020 is being implemented across India with significant changes:\n\nKEY FEATURES:\n- 5+3+3+4 structure replacing 10+2 system\n- Focus on multilingualism and mother tongue\n- Vocational education from Class 6\n- Board exams twice a year\n- 50% Gross Enrollment Ratio by 2035\n\nSTATE IMPLEMENTATION:\n- Karnataka: First state to implement NEP fully\n- Maharashtra: Phased implementation from 2024-25\n- Tamil Nadu: Customized approach with Tamil focus\n- Delhi: Focus on skill development\n\nHIGHER EDUCATION CHANGES:\n- Multiple entry and exit points in degree courses\n- Credit transfer system\n- Academic Bank of Credits (ABC)\n- Multidisciplinary education\n\nTEACHER TRAINING:\n- 50 hours of Continuous Professional Development (CPD)\n- National Professional Standards for Teachers\n- Digital training platforms\n\nEXAM RELEVANCE:\nImportant for UPSC, Teaching exams, and state PSC exams covering education policies and reforms.'
      },
      {
        id: '3',
        title: 'India\'s G20 Presidency - Key Achievements',
        category: 'International',
        description: 'Comprehensive overview of India\'s G20 presidency achievements and global initiatives',
        date: '2024-01-15',
        source: 'The Hindu',
        relevance: ['UPSC', 'SSC', 'Banking', 'IBPS PO'],
        content: 'India successfully concluded its G20 presidency in 2023 with significant achievements:\n\nKEY THEMES:\n- Vasudhaiva Kutumbakam: One Earth, One Family, One Future\n- Focus on Global South\n- Climate action and sustainable development\n- Digital transformation\n\nMAJOR OUTCOMES:\n- New Delhi Leaders\' Declaration adopted unanimously\n- African Union admitted as permanent member\n- Green Development Pact\n- Action Plan for Sustainable Development Goals\n\nINDIA\'S INITIATIVES:\n- Digital Public Infrastructure (DPI) model\n- Lifestyle for Environment (LiFE)\n- Global Biofuels Alliance\n- International Year of Millets 2023\n\nECONOMIC COOPERATION:\n- Infrastructure investment commitments\n- Trade facilitation measures\n- Financial inclusion initiatives\n- Technology transfer agreements\n\nCLIMATE ACTION:\n- Commitment to renewable energy targets\n- Climate finance mobilization\n- Adaptation and mitigation strategies\n- Carbon neutrality goals\n\nEXAM SIGNIFICANCE:\nHighly relevant for UPSC, SSC, and Banking exams covering international relations, economy, and current affairs.'
      },
      {
        id: '4',
        title: 'Chandrayaan-3 Mission Success - India\'s Lunar Achievement',
        category: 'Science',
        description: 'Detailed analysis of India\'s successful Chandrayaan-3 mission and its scientific significance',
        date: '2024-01-10',
        source: 'The Hindu',
        relevance: ['UPSC', 'SSC', 'JEE', 'NEET', 'Defense NDA'],
        content: 'India achieved a historic milestone with the successful landing of Chandrayaan-3 on the Moon\'s south pole:\n\nMISSION DETAILS:\n- Launch Date: July 14, 2023\n- Landing Date: August 23, 2023\n- Landing Site: Moon\'s South Pole (69.37°S, 32.35°E)\n- Mission Duration: 14 Earth days (1 lunar day)\n\nKEY ACHIEVEMENTS:\n- First country to land on Moon\'s south pole\n- Successful soft landing after Chandrayaan-2 setback\n- Pragyan rover traveled 100+ meters\n- Confirmed presence of Sulphur on lunar surface\n\nSCIENTIFIC INSTRUMENTS:\n- RAMBHA: Radio Anatomy of Moon Bound Hypersensitive ionosphere and Atmosphere\n- ChaSTE: Chandra\'s Surface Thermophysical Experiment\n- ILSA: Instrument for Lunar Seismic Activity\n- APXS: Alpha Particle X-Ray Spectrometer\n\nTECHNOLOGICAL ADVANCES:\n- Advanced landing technology\n- Autonomous navigation systems\n- Precision landing capabilities\n- Robust communication systems\n\nIMPORTANCE:\n- Opens possibilities for future lunar exploration\n- Potential for water ice extraction\n- Scientific research opportunities\n- International space cooperation\n\nEXAM RELEVANCE:\nCritical for UPSC, SSC, Science exams, and Defense exams covering space technology and achievements.'
      },
      {
        id: '5',
        title: 'Digital India Act 2023 - New Framework for Digital Governance',
        category: 'Technology',
        description: 'Comprehensive overview of the Digital India Act and its implications for digital governance',
        date: '2024-01-05',
        source: 'Economic Times',
        relevance: ['UPSC', 'SSC', 'Banking', 'IBPS PO'],
        content: 'The Digital India Act 2023 represents a comprehensive framework for digital governance in India:\n\nKEY PROVISIONS:\n- Replaces Information Technology Act, 2000\n- Focus on user rights and data protection\n- Regulation of emerging technologies\n- Cybersecurity measures\n\nMAJOR SECTIONS:\n- Digital Personal Data Protection\n- Online Safety and Trust\n- Open Internet\n- Digital Competition\n- Emerging Technologies Regulation\n\nUSER RIGHTS:\n- Right to be forgotten\n- Right to data portability\n- Right to grievance redressal\n- Protection against cyberbullying\n- Age-gating for online platforms\n\nPLATFORM REGULATION:\n- Classification of digital platforms\n- Intermediary liability framework\n- Content moderation guidelines\n- Algorithmic transparency\n\nCYBERSECURITY:\n- National Cyber Security Strategy\n- Critical Information Infrastructure protection\n- Incident response framework\n- Cybercrime prevention\n\nARTIFICIAL INTELLIGENCE:\n- AI governance framework\n- Ethical AI guidelines\n- Risk-based regulation\n- Innovation promotion\n\nEXAM IMPORTANCE:\nEssential for UPSC, SSC, and Banking exams covering technology policy, governance, and current affairs.'
      },
      {
        id: '6',
        title: 'National Health Mission - Ayushman Bharat Expansion',
        category: 'Health',
        description: 'Latest updates on Ayushman Bharat scheme expansion and healthcare initiatives',
        date: '2024-01-20',
        source: 'The Hindu',
        relevance: ['UPSC', 'SSC', 'TNPSC', 'Banking'],
        content: 'The government has expanded the Ayushman Bharat scheme with new initiatives:\n\nAYUSHMAN BHARAT COVERAGE:\n- Over 50 crore beneficiaries covered\n- Cashless treatment up to ₹5 lakh per family\n- Coverage extended to ASHA and Anganwadi workers\n- New categories added in 2024\n\nHEALTH INFRASTRUCTURE:\n- 1.5 lakh Health and Wellness Centers (HWCs) operational\n- 25,000 new HWCs planned\n- Strengthening of district hospitals\n- Telemedicine services expansion\n\nDIGITAL HEALTH INITIATIVES:\n- Ayushman Bharat Digital Mission (ABDM)\n- Health ID for all citizens\n- Unified Health Interface (UHI)\n- Electronic Health Records (EHR)\n\nSCHEME COMPONENTS:\n- Pradhan Mantri Jan Arogya Yojana (PM-JAY)\n- Health and Wellness Centers\n- National Health Protection Scheme\n- Free diagnostics and drugs\n\nMATERNAL AND CHILD HEALTH:\n- Pradhan Mantri Surakshit Matritva Abhiyan\n- Mission Indradhanush for immunization\n- Poshan Abhiyan for nutrition\n- Anemia Mukt Bharat\n\nDISEASE CONTROL:\n- National Tuberculosis Elimination Program\n- National Vector Borne Disease Control Program\n- Non-Communicable Disease (NCD) prevention\n- Mental Health Program\n\nEXAM RELEVANCE:\nImportant for UPSC, SSC, TNPSC, and Banking exams covering health policies and government schemes.'
      },
      {
        id: '7',
        title: 'Green Hydrogen Mission - India\'s Clean Energy Initiative',
        category: 'Environment',
        description: 'Comprehensive analysis of India\'s National Green Hydrogen Mission and renewable energy goals',
        date: '2024-01-12',
        source: 'Business Standard',
        relevance: ['UPSC', 'SSC', 'Banking', 'IBPS PO'],
        content: 'India launched the National Green Hydrogen Mission with ambitious targets:\n\nMISSION OBJECTIVES:\n- Production of 5 MMT green hydrogen by 2030\n- Reduce fossil fuel imports\n- Decarbonize industrial sector\n- Create export opportunities\n\nBUDGET ALLOCATION:\n- ₹19,744 crore allocated\n- ₹17,490 crore for SIGHT (Strategic Interventions)\n- ₹1,466 crore for pilot projects\n- ₹400 crore for R&D\n\nKEY INITIATIVES:\n- Green Hydrogen Hubs\n- Production-linked incentives\n- Electrolyzer manufacturing support\n- Research and development funding\n\nTARGET SECTORS:\n- Refining: 38% of total production\n- Fertilizer: 25% of total production\n- Steel: 15% of total production\n- Transport: 10% of total production\n\nENVIRONMENTAL IMPACT:\n- Reduce CO2 emissions by 50 MMT annually\n- Support India\'s net-zero target by 2070\n- Reduce fossil fuel dependency\n- Promote renewable energy integration\n\nINTERNATIONAL COOPERATION:\n- Partnership with European Union\n- Collaboration with Japan\n- Bilateral agreements with Australia\n- Global Green Hydrogen Alliance\n\nEXAM SIGNIFICANCE:\nCritical for UPSC, SSC, and Banking exams covering environment, energy, and government policies.'
      },
      {
        id: '8',
        title: 'One Nation One Election - Electoral Reforms Proposal',
        category: 'Politics',
        description: 'Analysis of the One Nation One Election proposal and its implications for Indian democracy',
        date: '2024-01-18',
        source: 'The Hindu',
        relevance: ['UPSC', 'SSC', 'TNPSC', 'Banking'],
        content: 'The government has proposed "One Nation One Election" to synchronize elections across India:\n\nPROPOSAL DETAILS:\n- Simultaneous elections for Lok Sabha and State Assemblies\n- Reduce frequency of elections\n- Constitutional amendments required\n- Implementation challenges discussed\n\nBENEFITS ARGUED:\n- Reduced election expenditure\n- Less disruption to governance\n- Focus on development work\n- Reduced security deployment\n- Lower campaign costs\n\nCHALLENGES:\n- Constitutional complexities\n- Federal structure concerns\n- Logistical arrangements\n- Political consensus required\n- State autonomy issues\n\nCONSTITUTIONAL ASPECTS:\n- Article 83: Duration of Lok Sabha\n- Article 172: Duration of State Legislatures\n- Article 356: President\'s Rule provisions\n- Constitutional amendment process\n\nCOMMITTEE RECOMMENDATIONS:\n- High-level committee formed\n- Stakeholder consultations\n- Legal framework suggestions\n- Implementation roadmap\n\nPOLITICAL PERSPECTIVES:\n- Support from ruling party\n- Opposition concerns\n- Regional party views\n- Civil society opinions\n\nEXAM RELEVANCE:\nImportant for UPSC, SSC, TNPSC, and Banking exams covering political system, constitution, and governance.'
      },
      {
        id: '9',
        title: 'PM Gati Shakti - National Master Plan for Infrastructure',
        category: 'Economy',
        description: 'Comprehensive overview of PM Gati Shakti initiative and infrastructure development',
        date: '2024-01-25',
        source: 'Economic Times',
        relevance: ['UPSC', 'SSC', 'Banking', 'IBPS PO'],
        content: 'PM Gati Shakti is a transformative initiative for integrated infrastructure development:\n\nOBJECTIVES:\n- Integrated planning and execution\n- Multi-modal connectivity\n- Reduce logistics costs\n- Improve infrastructure efficiency\n- Boost economic growth\n\nSEVEN ENGINES:\n1. Roads and Highways\n2. Railways\n3. Ports and Waterways\n4. Airports\n5. Mass Transport\n6. Logistics Infrastructure\n7. Gas and Petroleum Pipelines\n\nKEY PROJECTS:\n- Bharatmala Pariyojana: 35,000 km highways\n- Sagarmala: Port development\n- UDAN: Regional connectivity\n- Dedicated Freight Corridors\n- National Infrastructure Pipeline\n\nINVESTMENT TARGETS:\n- ₹100 lakh crore investment planned\n- Public-private partnerships\n- Foreign direct investment\n- Multilateral funding\n\nDIGITAL PLATFORM:\n- GIS-based planning tool\n- Real-time project monitoring\n- Inter-ministerial coordination\n- Data-driven decision making\n\nIMPACT:\n- Reduce logistics costs from 14% to 8% of GDP\n- Improve connectivity\n- Boost manufacturing\n- Create employment opportunities\n\nEXAM IMPORTANCE:\nEssential for UPSC, SSC, and Banking exams covering infrastructure, economy, and government schemes.'
      },
      {
        id: '10',
        title: 'India\'s Semiconductor Mission - Chip Manufacturing Initiative',
        category: 'Technology',
        description: 'Detailed analysis of India\'s semiconductor manufacturing mission and electronics industry',
        date: '2024-01-30',
        source: 'The Hindu',
        relevance: ['UPSC', 'SSC', 'Banking', 'JEE', 'NEET'],
        content: 'India has launched an ambitious semiconductor mission to become a global chip manufacturing hub:\n\nMISSION GOALS:\n- Establish semiconductor manufacturing ecosystem\n- Reduce import dependency\n- Create employment opportunities\n- Attract global investments\n- Build design capabilities\n\nINCENTIVE SCHEME:\n- ₹76,000 crore incentive package\n- 50% fiscal support for fabs\n- 30% for display fabs\n- 50% for compound semiconductors\n- Support for design and packaging\n\nAPPROVED PROJECTS:\n- Micron Technology: $2.75 billion investment\n- Tata Electronics: Semiconductor assembly\n- CG Power: OSAT facility\n- Multiple design centers approved\n\nMANUFACTURING ECOSYSTEM:\n- Semiconductor fabs\n- Display fabs\n- Compound semiconductors\n- Assembly, Testing, Marking, and Packaging (ATMP)\n- Design ecosystem\n\nSKILL DEVELOPMENT:\n- Chip Design Centers\n- Training programs\n- Industry-academia collaboration\n- Research and development\n\nGLOBAL POSITIONING:\n- Compete with China, Taiwan, South Korea\n- Supply chain diversification\n- Strategic importance\n- Export opportunities\n\nEXAM RELEVANCE:\nCritical for UPSC, SSC, Banking, and Science exams covering technology, economy, and industrial policy.'
      },
      {
        id: '11',
        title: 'Global Climate Action Summit - Key Outcomes',
        category: 'Environment',
        description: 'Summary of major agreements and outcomes from the latest global climate summit',
        date: '2024-02-05',
        source: 'UNFCCC / The Hindu',
        relevance: ['UPSC', 'SSC', 'TNPSC', 'Banking'],
        content: 'Global Climate Action Summit 2024 concluded with crucial agreements:\n\nKEY OUTCOMES:\n- Enhanced NDC commitments by major economies\n- Agreement on climate finance roadmap\n- Focus on loss and damage fund operationalization\n\nMITIGATION MEASURES:\n- Phase-down of unabated coal\n- Acceleration of renewable energy deployment\n- Energy efficiency targets for industries\n\nADAPTATION STRATEGIES:\n- Support for climate-resilient infrastructure\n- Early warning systems for climate disasters\n- Agriculture adaptation programmes\n\nCLIMATE FINANCE:\n- Commitment to mobilize $100 billion annually\n- New mechanisms for green bonds\n- Support for developing countries\n\nEXAM RELEVANCE:\nImportant for UPSC and state PSC exams covering environment, climate change, and international agreements.'
      },
      {
        id: '12',
        title: 'Indian Space Programme - Recent Developments',
        category: 'Science',
        description: 'Overview of recent ISRO missions and upcoming projects',
        date: '2024-02-10',
        source: 'ISRO / PIB',
        relevance: ['UPSC', 'SSC', 'JEE', 'NEET', 'Defense NDA'],
        content: 'India\'s space programme continues to achieve new milestones:\n\nRECENT MISSIONS:\n- Aditya-L1: India\'s first solar mission\n- Gaganyaan: Preparations for human spaceflight\n- Small Satellite Launch Vehicle (SSLV)\n\nUPCOMING PROJECTS:\n- Chandrayaan-4 (proposed)\n- Venus Orbiter Mission\n- Space Station Module\n\nAPPLICATIONS:\n- Remote sensing for agriculture\n- Navigation (NavIC)\n- Disaster management support\n\nEXAM RELEVANCE:\nImportant for science and technology sections of UPSC, SSC, and defence exams.'
      },
      {
        id: '13',
        title: 'RBI Monetary Policy Committee - Latest Decisions',
        category: 'Economy',
        description: 'Key points from the latest RBI Monetary Policy Committee meeting',
        date: '2024-02-08',
        source: 'RBI / Economic Times',
        relevance: ['UPSC', 'SSC', 'Banking', 'IBPS PO'],
        content: 'The RBI Monetary Policy Committee (MPC) announced its latest decisions:\n\nPOLICY RATES (UNCHANGED EXAMPLE):\n- Repo Rate: 6.50%\n- Reverse Repo Rate: 3.35%\n- Bank Rate: 6.75%\n\nSTANCE:\n- Withdrawal of accommodation\n\nKEY ANNOUNCEMENTS:\n- Inflation outlook and projections\n- GDP growth estimates\n- Liquidity management measures\n\nEXAM IMPORTANCE:\nFrequently asked in banking and UPSC exams under current economic affairs and monetary policy.'
      },
      {
        id: '14',
        title: 'Digital Public Infrastructure - India Stack Expansion',
        category: 'Technology',
        description: 'Updates on UPI, Aadhaar, and other components of India Stack being expanded globally',
        date: '2024-02-12',
        source: 'PIB / RBI',
        relevance: ['UPSC', 'SSC', 'Banking'],
        content: 'India\'s Digital Public Infrastructure (DPI) model is being adopted globally:\n\nKEY COMPONENTS:\n- Aadhaar: Digital identity\n- UPI: Unified Payments Interface\n- DigiLocker: Digital document storage\n- eKYC: Electronic Know Your Customer\n\nGLOBAL REACH:\n- UPI linkages with other countries\n- MoUs on DPI sharing\n- International recognition at G20\n\nEXAM RELEVANCE:\nImportant for questions on digital economy, financial inclusion, and governance.'
      },
      {
        id: '15',
        title: 'Women Reservation Bill - Constitutional Amendment',
        category: 'Politics',
        description: 'Summary of the women reservation bill for legislatures and its key provisions',
        date: '2024-01-22',
        source: 'Parliament / The Hindu',
        relevance: ['UPSC', 'SSC', 'TNPSC'],
        content: 'The Women Reservation Bill aims to reserve seats for women in legislatures:\n\nKEY FEATURES:\n- 33% reservation for women in Lok Sabha and State Assemblies\n- Reservation for SC/ST women within reserved seats\n- Reservation to come into effect after delimitation\n\nCONSTITUTIONAL PROVISIONS:\n- Amendment of relevant Articles and Schedules\n- Duration of reservation and review mechanism\n\nEXAM RELEVANCE:\nImportant for polity and governance sections of UPSC and state exams.'
      },
      {
        id: '16',
        title: 'UN Sustainable Development Goals - India\'s Progress Report',
        category: 'International',
        description: 'Overview of India\'s progress on SDGs as per latest report',
        date: '2024-02-15',
        source: 'NITI Aayog / UNDP',
        relevance: ['UPSC', 'SSC', 'TNPSC', 'Banking'],
        content: 'India\'s SDG progress report highlights:\n\nKEY AREAS OF IMPROVEMENT:\n- Poverty reduction\n- Access to electricity\n- Financial inclusion\n\nCHALLENGES:\n- Nutrition levels\n- Quality of education\n- Environmental sustainability\n\nSDG INDEX:\n- State-wise performance\n- Aspirational districts\n\nEXAM RELEVANCE:\nFrequently asked in UPSC and other competitive exams under social development and international indices.'
      },
      {
        id: '17',
        title: 'National Education Policy - Skill Development Focus',
        category: 'Education',
        description: 'Updates on skill development and vocational education under NEP implementation',
        date: '2024-02-18',
        source: 'PIB / Ministry of Education',
        relevance: ['UPSC', 'Teaching', 'TNPSC'],
        content: 'NEP implementation continues with emphasis on skills:\n\nSKILL DEVELOPMENT MEASURES:\n- Vocational courses from Class 6\n- Internship and apprenticeship programmes\n- Collaboration with industry\n\nHIGHER EDUCATION:\n- Skill universities\n- Credit-based skill courses\n\nEXAM RELEVANCE:\nUseful for education policy and governance questions.'
      },
      {
        id: '18',
        title: 'India\'s GDP Growth Forecast - Latest Projections',
        category: 'Economy',
        description: 'Latest GDP growth forecasts by RBI and international agencies',
        date: '2024-02-20',
        source: 'RBI / World Bank / IMF',
        relevance: ['UPSC', 'SSC', 'Banking'],
        content: 'Latest GDP projections for India:\n\nRBI PROJECTION (EXAMPLE):\n- FY 2024-25 growth forecast: around 7%\n\nINTERNATIONAL AGENCIES:\n- World Bank forecast\n- IMF forecast\n\nFACTORS AFFECTING GROWTH:\n- Domestic demand\n- Global headwinds\n- Inflation and interest rates\n\nEXAM RELEVANCE:\nImportant for economic and current affairs questions.'
      },
      {
        id: '19',
        title: 'Make in India & Production Linked Incentive (PLI) Schemes',
        category: 'Economy',
        description: 'Overview of PLI schemes across sectors and their impact on manufacturing',
        date: '2024-02-25',
        source: 'PIB / Economic Times',
        relevance: ['UPSC', 'SSC', 'Banking'],
        content: 'PLI schemes are boosting manufacturing in India:\n\nKEY SECTORS:\n- Electronics\n- Pharmaceuticals\n- Automotive and EVs\n- Textiles\n\nOBJECTIVES:\n- Increase domestic production\n- Promote exports\n- Generate employment\n\nEXAM RELEVANCE:\nImportant for economy and government schemes sections.'
      },
      {
        id: '20',
        title: 'India\'s Renewable Energy Targets - Solar and Wind Expansion',
        category: 'Environment',
        description: 'Details of India\'s renewable energy capacity targets and recent achievements',
        date: '2024-03-01',
        source: 'MNRE / The Hindu',
        relevance: ['UPSC', 'SSC', 'TNPSC', 'Banking'],
        content: 'India is rapidly expanding its renewable energy capacity:\n\nTARGETS:\n- 500 GW non-fossil fuel capacity by 2030\n- Net-zero emissions by 2070\n\nACHIEVEMENTS:\n- Significant solar and wind installations\n- World\'s largest renewable energy parks\n\nPOLICIES:\n- Solar rooftop schemes\n- Wind energy auctions\n- International Solar Alliance\n\nEXAM RELEVANCE:\nKey topic for environment and energy questions.'
      }
    ]
    
    const saved = localStorage.getItem('currentAffairs')
    if (saved) {
      try {
        const savedAffairs = JSON.parse(saved)
        // Merge: keep saved affairs, but ensure all defaults are present
        const defaultIds = new Set(defaultAffairs.map(a => a.id))
        const savedIds = new Set(savedAffairs.map(a => a.id))
        
        // Add any default affairs that aren't in saved data
        const merged = [...savedAffairs]
        defaultAffairs.forEach(defaultAffair => {
          if (!savedIds.has(defaultAffair.id)) {
            merged.push(defaultAffair)
          }
        })
        return merged
      } catch (e) {
        console.error("Failed to parse saved current affairs, using defaults.", e)
        return defaultAffairs
      }
    }
    return defaultAffairs
  })

  // Ensure default exams are always present with correct names
  useEffect(() => {
    setExams(prevExams => {
      const examMap = new Map(prevExams.map(exam => [exam.id, exam]))
      const updatedExams = defaultExams.map(defaultExam => {
        const existing = examMap.get(defaultExam.id)
        if (existing) {
          // Update name and description to match defaults, but keep other user data
          return {
            ...existing,
            name: defaultExam.name,
            description: defaultExam.description,
            type: defaultExam.type,
            eligibility: defaultExam.eligibility
          }
        }
        return defaultExam
      })
      
      // Add any custom exams not in defaults
      prevExams.forEach(exam => {
        if (!defaultExams.some(def => def.id === exam.id)) {
          updatedExams.push(exam)
        }
      })
      
      return updatedExams
    })
  }, []) // Run once on mount

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('exams', JSON.stringify(exams))
  }, [exams])

  useEffect(() => {
    localStorage.setItem('coachingCenters', JSON.stringify(coachingCenters))
  }, [coachingCenters])

  useEffect(() => {
    localStorage.setItem('mockTests', JSON.stringify(mockTests))
  }, [mockTests])

  useEffect(() => {
    localStorage.setItem('preparationMaterials', JSON.stringify(preparationMaterials))
  }, [preparationMaterials])

  useEffect(() => {
    localStorage.setItem('currentAffairs', JSON.stringify(currentAffairs))
  }, [currentAffairs])

  // Exams CRUD
  const addExam = (exam) => {
    const newExam = { ...exam, id: Date.now().toString() }
    setExams([...exams, newExam])
  }

  const updateExam = (id, updatedExam) => {
    setExams(exams.map(exam => exam.id === id ? { ...updatedExam, id } : exam))
  }

  const deleteExam = (id) => {
    setExams(exams.filter(exam => exam.id !== id))
  }

  // Coaching Centers CRUD
  const addCoachingCenter = (center) => {
    const newCenter = { ...center, id: Date.now().toString() }
    setCoachingCenters([...coachingCenters, newCenter])
  }

  const updateCoachingCenter = (id, updatedCenter) => {
    setCoachingCenters(coachingCenters.map(center => 
      center.id === id ? { ...updatedCenter, id } : center
    ))
  }

  const deleteCoachingCenter = (id) => {
    setCoachingCenters(coachingCenters.filter(center => center.id !== id))
  }

  // Mock Tests CRUD
  const addMockTest = (mockTest) => {
    const newMockTest = { ...mockTest, id: Date.now().toString() }
    setMockTests([...mockTests, newMockTest])
  }

  const updateMockTest = (id, updatedMockTest) => {
    setMockTests(mockTests.map(test => 
      test.id === id ? { ...updatedMockTest, id } : test
    ))
  }

  const deleteMockTest = (id) => {
    setMockTests(mockTests.filter(test => test.id !== id))
  }

  // Preparation Materials CRUD
  const addPreparationMaterial = (material) => {
    const newMaterial = { ...material, id: Date.now().toString() }
    setPreparationMaterials([...preparationMaterials, newMaterial])
  }

  const updatePreparationMaterial = (id, updatedMaterial) => {
    setPreparationMaterials(preparationMaterials.map(material => 
      material.id === id ? { ...updatedMaterial, id } : material
    ))
  }

  const deletePreparationMaterial = (id) => {
    setPreparationMaterials(preparationMaterials.filter(material => material.id !== id))
  }

  // Current Affairs CRUD
  const addCurrentAffair = (affair) => {
    const newAffair = { ...affair, id: Date.now().toString() }
    setCurrentAffairs([...currentAffairs, newAffair])
  }

  const updateCurrentAffair = (id, updatedAffair) => {
    setCurrentAffairs(currentAffairs.map(affair => 
      affair.id === id ? { ...updatedAffair, id } : affair
    ))
  }

  const deleteCurrentAffair = (id) => {
    setCurrentAffairs(currentAffairs.filter(affair => affair.id !== id))
  }

  // Generate sample questions for mock tests
  const generateSampleQuestions = (examId, count = 10) => {
    // Use timestamp and session storage for better randomization and uniqueness
    const timestamp = Date.now()
    const attemptId = `${examId}_${timestamp}_${Math.random().toString(36).substr(2, 9)}`
    
    // Get previously used questions from session storage to avoid repetition
    const usedQuestionsKey = `used_questions_${examId}`
    let usedQuestionTexts = []
    try {
      const stored = sessionStorage.getItem(usedQuestionsKey)
      if (stored) {
        usedQuestionTexts = JSON.parse(stored)
      }
    } catch (e) {
      // Ignore errors
    }
    
    // Enhanced random seed combining multiple factors
    const examNumeric = Number.isNaN(Number(examId)) ? 0 : Number(examId)
    const randomSeed = (timestamp % 100000) + Math.random() * 10000 + examNumeric * 1000
    
    const sampleQuestions = {
      '1': [ // UPSC questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'Which of the following is the highest peak in India?',
          options: ['Mount Everest', 'Kanchenjunga', 'Nanda Devi', 'Kamet'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'The Constitution of India was adopted on:',
          options: ['26 January 1950', '15 August 1947', '26 November 1949', '30 January 1948'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'Who was the first Prime Minister of India?',
          options: ['Sardar Patel', 'Jawaharlal Nehru', 'Rajendra Prasad', 'Mahatma Gandhi'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'The longest river in India is:',
          options: ['Yamuna', 'Ganga', 'Godavari', 'Brahmaputra'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'The Indian National Congress was founded in:',
          options: ['1885', '1887', '1890', '1892'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'Who wrote the Indian National Anthem?',
          options: ['Rabindranath Tagore', 'Bankim Chandra Chatterjee', 'Sarojini Naidu', 'Subramania Bharati'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'The Battle of Plassey was fought in:',
          options: ['1757', '1764', '1857', '1947'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'Which article of the Indian Constitution deals with Fundamental Rights?',
          options: ['Article 12-35', 'Article 36-51', 'Article 52-78', 'Article 79-122'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'The first woman President of India was:',
          options: ['Indira Gandhi', 'Pratibha Patil', 'Sonia Gandhi', 'Meira Kumar'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'Which state has the longest coastline in India?',
          options: ['Gujarat', 'Maharashtra', 'Tamil Nadu', 'Kerala'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'The Quit India Movement was launched in:',
          options: ['1940', '1942', '1945', '1947'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Who is known as the Father of the Indian Constitution?',
          options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'B.R. Ambedkar', 'Sardar Patel'],
          correctAnswer: 2
        },
        {
          id: 'q13',
          question: 'The first satellite of India was:',
          options: ['Aryabhata', 'Bhaskara', 'Rohini', 'INSAT'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'Which is the smallest state of India by area?',
          options: ['Goa', 'Sikkim', 'Tripura', 'Mizoram'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'The first nuclear test of India was conducted in:',
          options: ['1972', '1974', '1998', '2000'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Who was the first Indian to win Nobel Prize?',
          options: ['C.V. Raman', 'Rabindranath Tagore', 'Mother Teresa', 'Amartya Sen'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'The highest waterfall in India is:',
          options: ['Jog Falls', 'Dudhsagar Falls', 'Kunchikal Falls', 'Athirappilly Falls'],
          correctAnswer: 2
        },
        {
          id: 'q18',
          question: 'The first Lok Sabha election was held in:',
          options: ['1947', '1950', '1952', '1957'],
          correctAnswer: 2
        },
        {
          id: 'q19',
          question: 'Which river is known as the Sorrow of Bengal?',
          options: ['Ganga', 'Damodar', 'Hooghly', 'Teesta'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'The first woman Chief Minister of India was:',
          options: ['Indira Gandhi', 'Sucheta Kripalani', 'Jayalalithaa', 'Mayawati'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'The first session of the Indian National Congress was held in:',
          options: ['Bombay (1885)', 'Calcutta (1886)', 'Madras (1887)', 'Allahabad (1888)'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Which is the largest state of India by area?',
          options: ['Madhya Pradesh', 'Rajasthan', 'Maharashtra', 'Uttar Pradesh'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'The first Governor-General of India was:',
          options: ['Warren Hastings', 'Lord Mountbatten', 'C. Rajagopalachari', 'Lord Canning'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'Which is the national animal of India?',
          options: ['Lion', 'Tiger', 'Elephant', 'Peacock'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'The first woman to become Prime Minister of India was:',
          options: ['Pratibha Patil', 'Indira Gandhi', 'Sonia Gandhi', 'Meira Kumar'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which is the national flower of India?',
          options: ['Rose', 'Lotus', 'Sunflower', 'Marigold'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'The first Indian to go to space was:',
          options: ['Kalpana Chawla', 'Rakesh Sharma', 'Sunita Williams', 'Ravish Malhotra'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'Which is the smallest union territory of India?',
          options: ['Lakshadweep', 'Daman and Diu', 'Dadra and Nagar Haveli', 'Andaman and Nicobar'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'The first Indian to win an Olympic gold medal was:',
          options: ['Milkha Singh', 'Abhinav Bindra', 'P.T. Usha', 'K.D. Jadhav'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which article of the Indian Constitution deals with the Right to Education?',
          options: ['Article 21A', 'Article 22', 'Article 23', 'Article 24'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'The first Indian state to be formed on linguistic basis was:',
          options: ['Tamil Nadu', 'Andhra Pradesh', 'Karnataka', 'Kerala'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'Which is the longest national highway in India?',
          options: ['NH-1', 'NH-2', 'NH-44', 'NH-48'],
          correctAnswer: 2
        },
        {
          id: 'q33',
          question: 'The first Indian to receive Bharat Ratna was:',
          options: ['C. Rajagopalachari', 'S. Radhakrishnan', 'C.V. Raman', 'Jawaharlal Nehru'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'Which is the highest civilian award in India?',
          options: ['Padma Vibhushan', 'Bharat Ratna', 'Padma Bhushan', 'Padma Shri'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'The first Indian woman to climb Mount Everest was:',
          options: ['Bachendri Pal', 'Santosh Yadav', 'Arunima Sinha', 'Premlata Agrawal'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which is the national tree of India?',
          options: ['Banyan', 'Peepal', 'Neem', 'Mango'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'The first Indian to win a Nobel Prize in Physics was:',
          options: ['C.V. Raman', 'Hargobind Khorana', 'Subrahmanyan Chandrasekhar', 'Venkatraman Ramakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Which is the largest desert in India?',
          options: ['Thar Desert', 'Kutch Desert', 'Ladakh Desert', 'Rann of Kutch'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'The first Indian to win an individual Olympic medal was:',
          options: ['Abhinav Bindra', 'Rajyavardhan Singh Rathore', 'Vijender Singh', 'Sushil Kumar'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Which is the national aquatic animal of India?',
          options: ['Dolphin', 'Ganges River Dolphin', 'Whale', 'Shark'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'The first Indian to win an Oscar was:',
          options: ['A.R. Rahman', 'Bhanu Athaiya', 'Satyajit Ray', 'Gulzar'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'Which is the national calendar of India?',
          options: ['Gregorian', 'Vikram Samvat', 'Saka', 'Hijri'],
          correctAnswer: 2
        },
        {
          id: 'q43',
          question: 'The first Indian state to implement the Right to Information Act was:',
          options: ['Tamil Nadu', 'Maharashtra', 'Rajasthan', 'Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'Which is the national song of India?',
          options: ['Jana Gana Mana', 'Vande Mataram', 'Sare Jahan Se Achha', 'Saare Jahan Se Achha'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'The first Indian to receive the Nobel Prize in Literature was:',
          options: ['Rabindranath Tagore', 'C.V. Raman', 'Mother Teresa', 'Amartya Sen'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'Which is the national currency of India?',
          options: ['Rupee', 'Dollar', 'Euro', 'Yen'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'The first Indian to win a Grammy Award was:',
          options: ['A.R. Rahman', 'Zubin Mehta', 'Ravi Shankar', 'Anoushka Shankar'],
          correctAnswer: 2
        },
        {
          id: 'q48',
          question: 'Which is the national game of India?',
          options: ['Cricket', 'Hockey', 'Football', 'Kabaddi'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'The first Indian to win a Pulitzer Prize was:',
          options: ['Jhumpa Lahiri', 'Aravind Adiga', 'Salman Rushdie', 'Vikram Seth'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'Which is the national heritage animal of India?',
          options: ['Elephant', 'Tiger', 'Lion', 'Rhinoceros'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'The first Indian to win an Olympic individual gold medal was:',
          options: ['Abhinav Bindra', 'Rajyavardhan Singh Rathore', 'Vijender Singh', 'Sushil Kumar'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'Which is the national river of India?',
          options: ['Ganga', 'Yamuna', 'Godavari', 'Brahmaputra'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'The first Indian to win a Booker Prize was:',
          options: ['Aravind Adiga', 'Salman Rushdie', 'Arundhati Roy', 'Kiran Desai'],
          correctAnswer: 1
        },
        {
          id: 'q54',
          question: 'Which is the national language of India?',
          options: ['Hindi', 'English', 'Sanskrit', 'No national language'],
          correctAnswer: 3
        },
        {
          id: 'q55',
          question: 'The first Indian to win a Padma Vibhushan was:',
          options: ['C. Rajagopalachari', 'S. Radhakrishnan', 'C.V. Raman', 'Jawaharlal Nehru'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'Which is the national bird of India?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'The first Indian to win a Dadasaheb Phalke Award was:',
          options: ['Devika Rani', 'Prithviraj Kapoor', 'Raj Kapoor', 'Dilip Kumar'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'Which is the national fruit of India?',
          options: ['Mango', 'Apple', 'Banana', 'Orange'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'The first Indian to win a Ramon Magsaysay Award was:',
          options: ['Vinoba Bhave', 'Mother Teresa', 'J.R.D. Tata', 'C.V. Raman'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'Which is the national vegetable of India?',
          options: ['Potato', 'Tomato', 'Onion', 'No national vegetable'],
          correctAnswer: 3
        },
        {
          id: 'q61',
          question: 'The first Indian to win a Fields Medal was:',
          options: ['C.V. Raman', 'Srinivasa Ramanujan', 'Harish-Chandra', 'Manjul Bhargava'],
          correctAnswer: 3
        },
        {
          id: 'q62',
          question: 'Which is the national reptile of India?',
          options: ['Cobra', 'King Cobra', 'Python', 'Crocodile'],
          correctAnswer: 1
        },
        {
          id: 'q63',
          question: 'The first Indian to win a Turing Award was:',
          options: ['Raj Reddy', 'Manindra Agrawal', 'Narendra Karmarkar', 'No Indian has won yet'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'Which is the national sport of India?',
          options: ['Cricket', 'Hockey', 'Football', 'No national sport'],
          correctAnswer: 3
        },
        {
          id: 'q65',
          question: 'The first Indian to win a Padma Shri was:',
          options: ['C. Rajagopalachari', 'S. Radhakrishnan', 'C.V. Raman', 'Jawaharlal Nehru'],
          correctAnswer: 2
        },
        {
          id: 'q66',
          question: 'Which is the national insect of India?',
          options: ['Butterfly', 'Honeybee', 'Dragonfly', 'No national insect'],
          correctAnswer: 1
        },
        {
          id: 'q67',
          question: 'The first Indian to win a Golden Globe Award was:',
          options: ['A.R. Rahman', 'Anil Kapoor', 'Priyanka Chopra', 'Irrfan Khan'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'Which is the national sweet of India?',
          options: ['Gulab Jamun', 'Jalebi', 'Laddu', 'No national sweet'],
          correctAnswer: 3
        },
        {
          id: 'q69',
          question: 'The first Indian to win a BAFTA Award was:',
          options: ['A.R. Rahman', 'Anil Kapoor', 'Priyanka Chopra', 'Irrfan Khan'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'Which is the national dance of India?',
          options: ['Bharatanatyam', 'Kathak', 'Odissi', 'No national dance'],
          correctAnswer: 3
        },
        {
          id: 'q71',
          question: 'The first Indian to win a Cannes Film Festival award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'Which is the national monument of India?',
          options: ['Taj Mahal', 'Red Fort', 'India Gate', 'No national monument'],
          correctAnswer: 3
        },
        {
          id: 'q73',
          question: 'The first Indian to win a Venice Film Festival award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'Which is the national festival of India?',
          options: ['Diwali', 'Holi', 'Independence Day', 'No national festival'],
          correctAnswer: 3
        },
        {
          id: 'q75',
          question: 'The first Indian to win a Berlin Film Festival award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'Which is the national drink of India?',
          options: ['Tea', 'Coffee', 'Lassi', 'No national drink'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'The first Indian to win a Sundance Film Festival award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 3
        },
        {
          id: 'q78',
          question: 'Which is the national instrument of India?',
          options: ['Sitar', 'Tabla', 'Veena', 'No national instrument'],
          correctAnswer: 3
        },
        {
          id: 'q79',
          question: 'The first Indian to win a Golden Bear award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'Which is the national flower of India?',
          options: ['Rose', 'Lotus', 'Sunflower', 'Marigold'],
          correctAnswer: 1
        },
        {
          id: 'q81',
          question: 'The first Indian to win a Palme d\'Or was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'No Indian has won yet'],
          correctAnswer: 3
        },
        {
          id: 'q82',
          question: 'Which is the national tree of India?',
          options: ['Banyan', 'Peepal', 'Neem', 'Mango'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'The first Indian to win a Golden Lion award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'No Indian has won yet'],
          correctAnswer: 3
        },
        {
          id: 'q84',
          question: 'Which is the national animal of India?',
          options: ['Lion', 'Tiger', 'Elephant', 'Peacock'],
          correctAnswer: 1
        },
        {
          id: 'q85',
          question: 'The first Indian to win a Silver Bear award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'Which is the national bird of India?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'The first Indian to win a Crystal Bear award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'Which is the national aquatic animal of India?',
          options: ['Dolphin', 'Ganges River Dolphin', 'Whale', 'Shark'],
          correctAnswer: 1
        },
        {
          id: 'q89',
          question: 'The first Indian to win a FIPRESCI award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Mira Nair'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'Which is the national heritage animal of India?',
          options: ['Elephant', 'Tiger', 'Lion', 'Rhinoceros'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'The first Indian state to implement e-governance was:',
          options: ['Karnataka', 'Andhra Pradesh', 'Tamil Nadu', 'Kerala'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'Which is the largest producer of cotton in India?',
          options: ['Gujarat', 'Maharashtra', 'Punjab', 'Haryana'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'The first Indian to win a Padma Bhushan was:',
          options: ['C. Rajagopalachari', 'S. Radhakrishnan', 'C.V. Raman', 'Jawaharlal Nehru'],
          correctAnswer: 2
        },
        {
          id: 'q94',
          question: 'Which is the largest producer of sugarcane in India?',
          options: ['Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'The first Indian to win a Dronacharya Award was:',
          options: ['Om Prakash Bhardwaj', 'Bhalchandra Bhaskar Bhagwat', 'Gurbaksh Singh Sandhu', 'Mahabir Prasad'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'Which is the largest producer of rice in India?',
          options: ['West Bengal', 'Punjab', 'Uttar Pradesh', 'Andhra Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'The first Indian to win an Arjuna Award was:',
          options: ['Salim Durani', 'Man Singh', 'Gurbaksh Singh', 'Jaswant Singh'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'Which is the largest producer of wheat in India?',
          options: ['Punjab', 'Uttar Pradesh', 'Haryana', 'Madhya Pradesh'],
          correctAnswer: 1
        },
        {
          id: 'q99',
          question: 'The first Indian to win a Rajiv Gandhi Khel Ratna Award was:',
          options: ['Vishwanathan Anand', 'Leander Paes', 'Karnam Malleswari', 'Abhinav Bindra'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'Which is the largest producer of tea in India?',
          options: ['Assam', 'West Bengal', 'Tamil Nadu', 'Kerala'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'The first Indian to win a Dhyan Chand Award was:',
          options: ['Aparna Ghosh', 'Shankar Laxman', 'Ashok Kumar', 'Ajit Pal Singh'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'Which is the largest producer of coffee in India?',
          options: ['Karnataka', 'Kerala', 'Tamil Nadu', 'Andhra Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'The first Indian to win a Major Dhyan Chand Khel Ratna Award was:',
          options: ['Mary Kom', 'PV Sindhu', 'Sakshi Malik', 'Deepa Malik'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'Which is the largest producer of jute in India?',
          options: ['West Bengal', 'Bihar', 'Assam', 'Odisha'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'The first Indian to win a Tenzing Norgay National Adventure Award was:',
          options: ['Bachendri Pal', 'Santosh Yadav', 'Arunima Sinha', 'Premlata Agrawal'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'Which is the largest producer of rubber in India?',
          options: ['Kerala', 'Tamil Nadu', 'Karnataka', 'Andhra Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'The first Indian to win a Shanti Swarup Bhatnagar Prize was:',
          options: ['C.V. Raman', 'Homi Bhabha', 'S.N. Bose', 'Meghnad Saha'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'Which is the largest producer of spices in India?',
          options: ['Kerala', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'The first Indian to win a Jnanpith Award was:',
          options: ['G. Sankara Kurup', 'Tarashankar Bandopadhyay', 'Umashankar Joshi', 'Sumitranandan Pant'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'Which is the largest producer of cashew in India?',
          options: ['Kerala', 'Karnataka', 'Tamil Nadu', 'Maharashtra'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'The first Indian to win a Sahitya Akademi Award was:',
          options: ['R.K. Narayan', 'Mulk Raj Anand', 'Raja Rao', 'K.R. Srinivasa Iyengar'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'Which is the largest producer of coconut in India?',
          options: ['Kerala', 'Tamil Nadu', 'Karnataka', 'Andhra Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'The first Indian to win a Filmfare Award was:',
          options: ['Dilip Kumar', 'Nargis', 'Meena Kumari', 'Raj Kapoor'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'Which is the largest producer of groundnut in India?',
          options: ['Gujarat', 'Andhra Pradesh', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'The first Indian to win a National Film Award was:',
          options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Bimal Roy'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'Which is the largest producer of soybean in India?',
          options: ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Gujarat'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'The first Indian to win a Sangeet Natak Akademi Award was:',
          options: ['Rukmini Devi Arundale', 'Bismillah Khan', 'Ravi Shankar', 'Ali Akbar Khan'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'Which is the largest producer of sunflower in India?',
          options: ['Karnataka', 'Andhra Pradesh', 'Maharashtra', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'The first Indian to win a Padma Vibhushan was:',
          options: ['C. Rajagopalachari', 'S. Radhakrishnan', 'C.V. Raman', 'Jawaharlal Nehru'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'Which is the largest producer of mustard in India?',
          options: ['Rajasthan', 'Haryana', 'Punjab', 'Uttar Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'The first Indian to win a Padma Shri was:',
          options: ['C. Rajagopalachari', 'S. Radhakrishnan', 'C.V. Raman', 'Jawaharlal Nehru'],
          correctAnswer: 2
        },
        {
          id: 'q122',
          question: 'Which is the largest producer of sesame in India?',
          options: ['Gujarat', 'Rajasthan', 'West Bengal', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'The first Indian to win a Dadasaheb Phalke Award was:',
          options: ['Devika Rani', 'Prithviraj Kapoor', 'Raj Kapoor', 'Dilip Kumar'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'Which is the largest producer of linseed in India?',
          options: ['Madhya Pradesh', 'Uttar Pradesh', 'Bihar', 'Rajasthan'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'The first Indian to win a Ramon Magsaysay Award was:',
          options: ['Vinoba Bhave', 'Mother Teresa', 'J.R.D. Tata', 'C.V. Raman'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'Which is the largest producer of castor in India?',
          options: ['Gujarat', 'Rajasthan', 'Andhra Pradesh', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'The first Indian to win a Right Livelihood Award was:',
          options: ['Chipko Movement', 'Narmada Bachao Andolan', 'Sulabh International', 'Self-Employed Women\'s Association'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'Which is the largest producer of safflower in India?',
          options: ['Maharashtra', 'Karnataka', 'Andhra Pradesh', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'The first Indian to win a Templeton Prize was:',
          options: ['Mother Teresa', 'Dalai Lama', 'Swami Vivekananda', 'Sri Aurobindo'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'Which is the largest producer of niger in India?',
          options: ['Odisha', 'Madhya Pradesh', 'Chhattisgarh', 'Jharkhand'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'The first Indian to win a Goldman Environmental Prize was:',
          options: ['Medha Patkar', 'Sunita Narain', 'Rashida Bee', 'Champa Devi Shukla'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'Which is the largest producer of rapeseed in India?',
          options: ['Rajasthan', 'Haryana', 'Punjab', 'Uttar Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'The first Indian to win a Stockholm Water Prize was:',
          options: ['Rajendra Singh', 'Sunita Narain', 'Medha Patkar', 'Anupam Mishra'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'Which is the largest producer of toria in India?',
          options: ['Rajasthan', 'Haryana', 'Punjab', 'Uttar Pradesh'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'The first Indian to win a Blue Planet Prize was:',
          options: ['Anil Agarwal', 'Sunita Narain', 'Medha Patkar', 'Rajendra Singh'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'Which is the largest producer of til in India?',
          options: ['Gujarat', 'Rajasthan', 'West Bengal', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'The first Indian to win a Tyler Prize for Environmental Achievement was:',
          options: ['Madhav Gadgil', 'Sunita Narain', 'Medha Patkar', 'Anil Agarwal'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'Which is the largest producer of karanja in India?',
          options: ['Odisha', 'Madhya Pradesh', 'Chhattisgarh', 'Jharkhand'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'The first Indian to win a Volvo Environment Prize was:',
          options: ['Madhav Gadgil', 'Sunita Narain', 'Medha Patkar', 'Anil Agarwal'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'Which is the largest producer of mahua in India?',
          options: ['Madhya Pradesh', 'Chhattisgarh', 'Odisha', 'Jharkhand'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'The first Indian to win a Zayed Future Energy Prize was:',
          options: ['SELCO India', 'Barefoot College', 'Gram Vikas', 'Swayam Shikshan Prayog'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'Which is the largest producer of neem in India?',
          options: ['Tamil Nadu', 'Andhra Pradesh', 'Karnataka', 'Kerala'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'The first Indian to win a Ashden Award was:',
          options: ['SELCO India', 'Barefoot College', 'Gram Vikas', 'Swayam Shikshan Prayog'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'Which is the largest producer of kusum in India?',
          options: ['Odisha', 'Madhya Pradesh', 'Chhattisgarh', 'Jharkhand'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'The first Indian to win a Energy Globe Award was:',
          options: ['SELCO India', 'Barefoot College', 'Gram Vikas', 'Swayam Shikshan Prayog'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'Which is the largest producer of jatropha in India?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Chhattisgarh'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'The first Indian to win a UNEP Champions of the Earth Award was:',
          options: ['Sunita Narain', 'Medha Patkar', 'Rajendra Singh', 'Anil Agarwal'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'Which is the largest producer of pongamia in India?',
          options: ['Tamil Nadu', 'Andhra Pradesh', 'Karnataka', 'Kerala'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'The first Indian to win a World Food Prize was:',
          options: ['M.S. Swaminathan', 'Verghese Kurien', 'B.R. Barwale', 'R.K. Pachauri'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'Which is the largest producer of palm oil in India?',
          options: ['Andhra Pradesh', 'Tamil Nadu', 'Karnataka', 'Kerala'],
          correctAnswer: 0
        }
      ],
      '2': [ // SSC CGL questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is 25% of 200?',
          options: ['25', '50', '75', '100'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'If a train travels 120 km in 2 hours, what is its speed?',
          options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'What is the square root of 144?',
          options: ['10', '11', '12', '13'],
          correctAnswer: 2
        },
        {
          id: 'q4',
          question: 'If 3x + 5 = 20, what is the value of x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'What is 15% of 300?',
          options: ['30', '35', '40', '45'],
          correctAnswer: 3
        },
        {
          id: 'q6',
          question: 'If the area of a square is 64 cm², what is its perimeter?',
          options: ['16 cm', '32 cm', '48 cm', '64 cm'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What is the LCM of 12 and 18?',
          options: ['24', '36', '48', '54'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'If 5 men can complete a work in 10 days, how many days will 10 men take?',
          options: ['3 days', '5 days', '7 days', '10 days'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'What is the value of 2³ × 3²?',
          options: ['36', '54', '72', '108'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'If the selling price is Rs. 120 and profit is 20%, what is the cost price?',
          options: ['Rs. 90', 'Rs. 100', 'Rs. 110', 'Rs. 115'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'What is the HCF of 24 and 36?',
          options: ['6', '12', '18', '24'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'If a number is increased by 20% and then decreased by 20%, the net change is:',
          options: ['No change', '4% decrease', '4% increase', '20% decrease'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'What is the area of a circle with radius 7 cm? (π = 22/7)',
          options: ['154 cm²', '164 cm²', '174 cm²', '184 cm²'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'If 2x - 3 = 7, what is the value of x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 2
        },
        {
          id: 'q15',
          question: 'What is the sum of first 10 natural numbers?',
          options: ['45', '50', '55', '60'],
          correctAnswer: 2
        },
        {
          id: 'q16',
          question: 'If the simple interest on Rs. 1000 for 2 years is Rs. 100, what is the rate?',
          options: ['3%', '4%', '5%', '6%'],
          correctAnswer: 2
        },
        {
          id: 'q17',
          question: 'What is the value of 0.5 × 0.5?',
          options: ['0.25', '0.5', '1.0', '2.5'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'If a:b = 2:3 and b:c = 4:5, what is a:c?',
          options: ['8:15', '6:10', '4:5', '2:3'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'What is the average of 10, 20, 30, 40, and 50?',
          options: ['25', '30', '35', '40'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'If the perimeter of a rectangle is 30 cm and length is 10 cm, what is the breadth?',
          options: ['3 cm', '5 cm', '7 cm', '10 cm'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the value of 7² + 8²?',
          options: ['100', '113', '120', '125'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'If a number is divided by 7, the remainder is 4. What is the remainder when 3 times the number is divided by 7?',
          options: ['1', '2', '5', '6'],
          correctAnswer: 2
        },
        {
          id: 'q23',
          question: 'What is the value of (2³)²?',
          options: ['32', '64', '128', '256'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'If the cost of 8 apples is Rs. 120, what is the cost of 12 apples?',
          options: ['Rs. 150', 'Rs. 180', 'Rs. 200', 'Rs. 240'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'What is the value of 1/4 + 1/6?',
          options: ['5/12', '1/2', '2/3', '3/4'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'If the area of a rectangle is 48 cm² and length is 8 cm, what is the breadth?',
          options: ['4 cm', '6 cm', '8 cm', '10 cm'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'What is the value of 0.75 as a fraction?',
          options: ['1/4', '1/2', '3/4', '4/5'],
          correctAnswer: 2
        },
        {
          id: 'q28',
          question: 'If 4x = 28, what is the value of x?',
          options: ['5', '6', '7', '8'],
          correctAnswer: 2
        },
        {
          id: 'q29',
          question: 'What is the value of 12 × 15?',
          options: ['160', '170', '180', '190'],
          correctAnswer: 2
        },
        {
          id: 'q30',
          question: 'If a:b = 5:6 and b:c = 3:4, what is a:c?',
          options: ['5:8', '15:24', '5:4', '3:2'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'What is the value of √169?',
          options: ['11', '12', '13', '14'],
          correctAnswer: 2
        },
        {
          id: 'q32',
          question: 'If the simple interest on Rs. 5000 for 3 years is Rs. 750, what is the rate?',
          options: ['4%', '5%', '6%', '7%'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'What is the value of 9! / 7!?',
          options: ['56', '63', '72', '81'],
          correctAnswer: 2
        },
        {
          id: 'q34',
          question: 'If the volume of a cube is 125 cm³, what is its side length?',
          options: ['3 cm', '4 cm', '5 cm', '6 cm'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'What is the value of 2⁴ + 3³?',
          options: ['25', '35', '43', '51'],
          correctAnswer: 2
        },
        {
          id: 'q36',
          question: 'If 30% of a number is 45, what is the number?',
          options: ['120', '135', '150', '165'],
          correctAnswer: 2
        },
        {
          id: 'q37',
          question: 'What is the value of (5 + 3) × (10 - 4)?',
          options: ['40', '48', '56', '64'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'If the sum of two numbers is 25 and their difference is 5, what is the larger number?',
          options: ['10', '12', '15', '20'],
          correctAnswer: 2
        },
        {
          id: 'q39',
          question: 'What is the value of 100 ÷ 0.25?',
          options: ['250', '300', '400', '500'],
          correctAnswer: 2
        },
        {
          id: 'q40',
          question: 'If the perimeter of a square is 40 cm, what is its area?',
          options: ['80 cm²', '100 cm²', '120 cm²', '160 cm²'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is the value of 15²?',
          options: ['200', '225', '250', '275'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'If 3x + 7 = 22, what is x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 2
        },
        {
          id: 'q43',
          question: 'What is the value of 8³?',
          options: ['384', '512', '640', '768'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'If a circle has radius 7 cm, what is its area? (π = 22/7)',
          options: ['154 cm²', '168 cm²', '176 cm²', '196 cm²'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What is the value of 0.6 × 0.4?',
          options: ['0.24', '0.28', '0.32', '0.36'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'If 2/5 of a number is 40, what is the number?',
          options: ['80', '100', '120', '160'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'What is the value of 144 ÷ 12?',
          options: ['10', '12', '14', '16'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'If the area of a rectangle is 60 cm² and width is 5 cm, what is the length?',
          options: ['10 cm', '12 cm', '15 cm', '18 cm'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'What is the value of 5/8 + 3/8?',
          options: ['7/8', '1', '9/8', '5/4'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'If 20% of a number is 30, what is the number?',
          options: ['120', '150', '180', '200'],
          correctAnswer: 1
        },
        {
          id: 'q51',
          question: 'What is the value of √256?',
          options: ['14', '16', '18', '20'],
          correctAnswer: 1
        },
        {
          id: 'q52',
          question: 'If x + y = 15 and x - y = 5, what is x?',
          options: ['8', '9', '10', '11'],
          correctAnswer: 2
        },
        {
          id: 'q53',
          question: 'What is the value of 7 × 8 + 3 × 4?',
          options: ['60', '68', '72', '80'],
          correctAnswer: 1
        },
        {
          id: 'q54',
          question: 'If a triangle has base 10 cm and height 8 cm, what is its area?',
          options: ['30 cm²', '40 cm²', '50 cm²', '60 cm²'],
          correctAnswer: 1
        },
        {
          id: 'q55',
          question: 'What is the value of 1.5 + 2.5?',
          options: ['3.5', '4', '4.5', '5'],
          correctAnswer: 1
        },
        {
          id: 'q56',
          question: 'If 4 workers can build a wall in 6 days, how many days will 6 workers take?',
          options: ['3 days', '4 days', '5 days', '6 days'],
          correctAnswer: 1
        },
        {
          id: 'q57',
          question: 'What is the value of 3/4 of 80?',
          options: ['50', '60', '70', '80'],
          correctAnswer: 1
        },
        {
          id: 'q58',
          question: 'If the sum of angles in a triangle is 180°, what is the third angle if two are 60° and 70°?',
          options: ['40°', '50°', '60°', '70°'],
          correctAnswer: 1
        },
        {
          id: 'q59',
          question: 'What is the value of 9² - 7²?',
          options: ['28', '32', '36', '40'],
          correctAnswer: 1
        },
        {
          id: 'q60',
          question: 'If a number is increased by 25%, it becomes 125. What is the original number?',
          options: ['90', '100', '110', '120'],
          correctAnswer: 1
        },
        {
          id: 'q61',
          question: 'What is the value of 6! (6 factorial)?',
          options: ['600', '720', '840', '960'],
          correctAnswer: 1
        },
        {
          id: 'q62',
          question: 'If the volume of a cube is 64 cm³, what is its side length?',
          options: ['3 cm', '4 cm', '5 cm', '6 cm'],
          correctAnswer: 1
        },
        {
          id: 'q63',
          question: 'What is the value of 2⁶?',
          options: ['32', '48', '64', '128'],
          correctAnswer: 2
        },
        {
          id: 'q64',
          question: 'If 5x = 3x + 16, what is x?',
          options: ['6', '7', '8', '9'],
          correctAnswer: 2
        },
        {
          id: 'q65',
          question: 'What is the value of 0.8 as a fraction?',
          options: ['2/5', '3/5', '4/5', '5/6'],
          correctAnswer: 2
        },
        {
          id: 'q66',
          question: 'If the circumference of a circle is 44 cm (π = 22/7), what is its radius?',
          options: ['5 cm', '6 cm', '7 cm', '8 cm'],
          correctAnswer: 2
        },
        {
          id: 'q67',
          question: 'What is the value of 11 × 12?',
          options: ['120', '132', '144', '156'],
          correctAnswer: 1
        },
        {
          id: 'q68',
          question: 'If 30% of a number is 60, what is 70% of the same number?',
          options: ['120', '140', '160', '180'],
          correctAnswer: 1
        },
        {
          id: 'q69',
          question: 'What is the value of (3 + 4)²?',
          options: ['42', '49', '56', '64'],
          correctAnswer: 1
        },
        {
          id: 'q70',
          question: 'If the area of a square is 81 cm², what is its perimeter?',
          options: ['32 cm', '36 cm', '40 cm', '44 cm'],
          correctAnswer: 1
        },
        {
          id: 'q71',
          question: 'What is the value of 1/3 + 1/6?',
          options: ['1/2', '2/3', '3/4', '5/6'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'If a train travels 300 km in 5 hours, what is its average speed?',
          options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
          correctAnswer: 1
        },
        {
          id: 'q73',
          question: 'What is the value of 13²?',
          options: ['156', '169', '182', '196'],
          correctAnswer: 1
        },
        {
          id: 'q74',
          question: 'If 2x + 3y = 20 and x = 4, what is y?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 1
        },
        {
          id: 'q75',
          question: 'What is the value of 0.125 × 8?',
          options: ['0.5', '1', '1.5', '2'],
          correctAnswer: 1
        },
        {
          id: 'q76',
          question: 'If the perimeter of a rectangle is 36 cm and length is 12 cm, what is the breadth?',
          options: ['4 cm', '5 cm', '6 cm', '7 cm'],
          correctAnswer: 2
        },
        {
          id: 'q77',
          question: 'What is the value of 14 × 15?',
          options: ['190', '200', '210', '220'],
          correctAnswer: 2
        },
        {
          id: 'q78',
          question: 'If 3/4 of a number is 45, what is the number?',
          options: ['50', '55', '60', '65'],
          correctAnswer: 2
        },
        {
          id: 'q79',
          question: 'What is the value of √(100 + 44)?',
          options: ['10', '12', '14', '16'],
          correctAnswer: 1
        },
        {
          id: 'q80',
          question: 'If a discount of 15% is given on an item priced at Rs. 200, what is the final price?',
          options: ['Rs. 160', 'Rs. 170', 'Rs. 180', 'Rs. 190'],
          correctAnswer: 1
        },
        {
          id: 'q81',
          question: 'What is the value of 16²?',
          options: ['240', '256', '272', '288'],
          correctAnswer: 1
        },
        {
          id: 'q82',
          question: 'If the simple interest on Rs. 3000 for 2 years is Rs. 300, what is the rate?',
          options: ['4%', '5%', '6%', '7%'],
          correctAnswer: 1
        },
        {
          id: 'q83',
          question: 'What is the value of 1/2 + 1/4 + 1/4?',
          options: ['1', '1.25', '1.5', '2'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'If the area of a circle is 154 cm² (π = 22/7), what is its diameter?',
          options: ['12 cm', '14 cm', '16 cm', '18 cm'],
          correctAnswer: 1
        },
        {
          id: 'q85',
          question: 'What is the value of 17 × 18?',
          options: ['296', '306', '316', '326'],
          correctAnswer: 1
        },
        {
          id: 'q86',
          question: 'If 25% of a number is 50, what is 75% of the same number?',
          options: ['120', '150', '180', '200'],
          correctAnswer: 1
        },
        {
          id: 'q87',
          question: 'What is the value of 3⁴?',
          options: ['64', '81', '100', '121'],
          correctAnswer: 1
        },
        {
          id: 'q88',
          question: 'If x² = 64, what is x?',
          options: ['6', '7', '8', '9'],
          correctAnswer: 2
        },
        {
          id: 'q89',
          question: 'What is the value of 0.5 + 0.25 + 0.25?',
          options: ['0.75', '1', '1.25', '1.5'],
          correctAnswer: 1
        },
        {
          id: 'q90',
          question: 'If the volume of a rectangular box is 120 cm³ and length is 5 cm and width is 4 cm, what is the height?',
          options: ['5 cm', '6 cm', '7 cm', '8 cm'],
          correctAnswer: 1
        },
        {
          id: 'q91',
          question: 'What is the value of 15% of 240?',
          options: ['30', '36', '40', '45'],
          correctAnswer: 1
        },
        {
          id: 'q92',
          question: 'If 3x + 5 = 20, what is the value of x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 2
        },
        {
          id: 'q93',
          question: 'What is the square root of 144?',
          options: ['10', '11', '12', '13'],
          correctAnswer: 2
        },
        {
          id: 'q94',
          question: 'If a car travels 180 km in 3 hours, what is its speed?',
          options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
          correctAnswer: 1
        },
        {
          id: 'q95',
          question: 'What is the value of 2³ × 3²?',
          options: ['48', '54', '64', '72'],
          correctAnswer: 3
        },
        {
          id: 'q96',
          question: 'If the area of a circle is 154 cm², what is its radius? (π = 22/7)',
          options: ['5 cm', '6 cm', '7 cm', '8 cm'],
          correctAnswer: 2
        },
        {
          id: 'q97',
          question: 'What is the value of 0.75 as a fraction?',
          options: ['1/4', '2/4', '3/4', '4/4'],
          correctAnswer: 2
        },
        {
          id: 'q98',
          question: 'If 5 workers can complete a job in 8 days, how many days will 10 workers take?',
          options: ['2 days', '4 days', '6 days', '8 days'],
          correctAnswer: 1
        },
        {
          id: 'q99',
          question: 'What is the value of 12 × 15?',
          options: ['160', '170', '180', '190'],
          correctAnswer: 2
        },
        {
          id: 'q100',
          question: 'If the cost of 5 pens is Rs. 75, what is the cost of 8 pens?',
          options: ['Rs. 100', 'Rs. 110', 'Rs. 120', 'Rs. 130'],
          correctAnswer: 2
        },
        {
          id: 'q101',
          question: 'What is the value of 25²?',
          options: ['500', '525', '600', '625'],
          correctAnswer: 3
        },
        {
          id: 'q102',
          question: 'If a number is increased by 20% and becomes 120, what was the original number?',
          options: ['90', '100', '110', '115'],
          correctAnswer: 1
        },
        {
          id: 'q103',
          question: 'What is the value of 1/2 + 1/3?',
          options: ['2/5', '3/5', '5/6', '6/5'],
          correctAnswer: 2
        },
        {
          id: 'q104',
          question: 'If the perimeter of a square is 40 cm, what is its area?',
          options: ['80 cm²', '90 cm²', '100 cm²', '110 cm²'],
          correctAnswer: 2
        },
        {
          id: 'q105',
          question: 'What is the value of 18 ÷ 3 + 4 × 2?',
          options: ['12', '14', '16', '18'],
          correctAnswer: 1
        },
        {
          id: 'q106',
          question: 'If 30% of a number is 45, what is 60% of the same number?',
          options: ['75', '80', '85', '90'],
          correctAnswer: 3
        },
        {
          id: 'q107',
          question: 'What is the value of 7² - 5²?',
          options: ['20', '24', '28', '32'],
          correctAnswer: 1
        },
        {
          id: 'q108',
          question: 'If a train travels 300 km in 5 hours, what is its average speed?',
          options: ['50 km/h', '55 km/h', '60 km/h', '65 km/h'],
          correctAnswer: 2
        },
        {
          id: 'q109',
          question: 'What is the value of 0.4 × 0.5?',
          options: ['0.1', '0.2', '0.3', '0.4'],
          correctAnswer: 1
        },
        {
          id: 'q110',
          question: 'If the sum of two numbers is 50 and their difference is 10, what is the larger number?',
          options: ['25', '30', '35', '40'],
          correctAnswer: 1
        },
        {
          id: 'q111',
          question: 'What is the value of 8! / 6!?',
          options: ['48', '56', '64', '72'],
          correctAnswer: 1
        },
        {
          id: 'q112',
          question: 'If a discount of 15% reduces the price to Rs. 85, what was the original price?',
          options: ['Rs. 95', 'Rs. 100', 'Rs. 105', 'Rs. 110'],
          correctAnswer: 1
        },
        {
          id: 'q113',
          question: 'What is the value of √(64 + 36)?',
          options: ['8', '9', '10', '11'],
          correctAnswer: 2
        },
        {
          id: 'q114',
          question: 'If 4x - 3 = 13, what is the value of x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 1
        },
        {
          id: 'q115',
          question: 'What is the value of 3/4 of 80?',
          options: ['50', '55', '60', '65'],
          correctAnswer: 2
        },
        {
          id: 'q116',
          question: 'If the area of a rectangle is 60 cm² and length is 10 cm, what is the breadth?',
          options: ['4 cm', '5 cm', '6 cm', '7 cm'],
          correctAnswer: 2
        },
        {
          id: 'q117',
          question: 'What is the value of 2⁴ + 3²?',
          options: ['20', '23', '25', '27'],
          correctAnswer: 2
        },
        {
          id: 'q118',
          question: 'If 6 men can do a work in 10 days, how many men are needed to do it in 5 days?',
          options: ['10', '12', '15', '18'],
          correctAnswer: 1
        },
        {
          id: 'q119',
          question: 'What is the value of 0.125 as a fraction?',
          options: ['1/6', '1/7', '1/8', '1/9'],
          correctAnswer: 2
        },
        {
          id: 'q120',
          question: 'If a number is decreased by 25% and becomes 75, what was the original number?',
          options: ['90', '95', '100', '105'],
          correctAnswer: 2
        },
        {
          id: 'q121',
          question: 'What is the value of 11 × 12?',
          options: ['120', '130', '132', '140'],
          correctAnswer: 2
        },
        {
          id: 'q122',
          question: 'If the cost price is Rs. 80 and selling price is Rs. 100, what is the profit percentage?',
          options: ['20%', '25%', '30%', '35%'],
          correctAnswer: 1
        },
        {
          id: 'q123',
          question: 'What is the value of 5³?',
          options: ['100', '115', '125', '135'],
          correctAnswer: 2
        },
        {
          id: 'q124',
          question: 'If the simple interest on Rs. 1000 at 5% per annum for 2 years is Rs. 100, what is the principal?',
          options: ['Rs. 800', 'Rs. 900', 'Rs. 1000', 'Rs. 1100'],
          correctAnswer: 2
        },
        {
          id: 'q125',
          question: 'What is the value of 1/3 + 1/4?',
          options: ['5/12', '6/12', '7/12', '8/12'],
          correctAnswer: 2
        },
        {
          id: 'q126',
          question: 'If the perimeter of a rectangle is 30 cm and length is 10 cm, what is the breadth?',
          options: ['3 cm', '4 cm', '5 cm', '6 cm'],
          correctAnswer: 2
        },
        {
          id: 'q127',
          question: 'What is the value of 9² - 7²?',
          options: ['28', '30', '32', '34'],
          correctAnswer: 2
        },
        {
          id: 'q128',
          question: 'If 20% of a number is 30, what is the number?',
          options: ['120', '130', '140', '150'],
          correctAnswer: 3
        },
        {
          id: 'q129',
          question: 'What is the value of 0.6 + 0.4?',
          options: ['0.9', '1.0', '1.1', '1.2'],
          correctAnswer: 1
        },
        {
          id: 'q130',
          question: 'If a number is multiplied by 5 and then 10 is added, the result is 60. What is the number?',
          options: ['8', '9', '10', '11'],
          correctAnswer: 2
        },
        {
          id: 'q131',
          question: 'What is the value of 14 × 15?',
          options: ['200', '205', '210', '215'],
          correctAnswer: 2
        },
        {
          id: 'q132',
          question: 'If the area of a triangle is 24 cm² and base is 8 cm, what is the height?',
          options: ['4 cm', '5 cm', '6 cm', '7 cm'],
          correctAnswer: 2
        },
        {
          id: 'q133',
          question: 'What is the value of 6³?',
          options: ['196', '206', '216', '226'],
          correctAnswer: 2
        },
        {
          id: 'q134',
          question: 'If 3/5 of a number is 45, what is the number?',
          options: ['65', '70', '75', '80'],
          correctAnswer: 2
        },
        {
          id: 'q135',
          question: 'What is the value of 16 ÷ 4 + 3 × 2?',
          options: ['8', '9', '10', '11'],
          correctAnswer: 2
        },
        {
          id: 'q136',
          question: 'If a discount of 20% reduces the price to Rs. 80, what was the original price?',
          options: ['Rs. 95', 'Rs. 100', 'Rs. 105', 'Rs. 110'],
          correctAnswer: 1
        },
        {
          id: 'q137',
          question: 'What is the value of √(100 - 36)?',
          options: ['6', '7', '8', '9'],
          correctAnswer: 2
        },
        {
          id: 'q138',
          question: 'If 2x + 3 = 11, what is the value of x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 1
        },
        {
          id: 'q139',
          question: 'What is the value of 0.8 - 0.3?',
          options: ['0.4', '0.5', '0.6', '0.7'],
          correctAnswer: 1
        },
        {
          id: 'q140',
          question: 'If the sum of three consecutive even numbers is 42, what is the middle number?',
          options: ['12', '13', '14', '15'],
          correctAnswer: 2
        },
        {
          id: 'q141',
          question: 'What is the value of 13 × 14?',
          options: ['180', '182', '184', '186'],
          correctAnswer: 1
        },
        {
          id: 'q142',
          question: 'If the cost price is Rs. 60 and loss is 10%, what is the selling price?',
          options: ['Rs. 52', 'Rs. 54', 'Rs. 56', 'Rs. 58'],
          correctAnswer: 1
        },
        {
          id: 'q143',
          question: 'What is the value of 4⁴?',
          options: ['240', '250', '256', '260'],
          correctAnswer: 2
        },
        {
          id: 'q144',
          question: 'If 40% of a number is 60, what is 80% of the same number?',
          options: ['100', '110', '120', '130'],
          correctAnswer: 2
        },
        {
          id: 'q145',
          question: 'What is the value of 1/5 + 1/10?',
          options: ['2/10', '3/10', '4/10', '5/10'],
          correctAnswer: 1
        },
        {
          id: 'q146',
          question: 'If the perimeter of a square is 32 cm, what is its area?',
          options: ['56 cm²', '60 cm²', '64 cm²', '68 cm²'],
          correctAnswer: 2
        },
        {
          id: 'q147',
          question: 'What is the value of 10² - 8²?',
          options: ['32', '34', '36', '38'],
          correctAnswer: 2
        },
        {
          id: 'q148',
          question: 'If a number is increased by 30% and becomes 130, what was the original number?',
          options: ['95', '100', '105', '110'],
          correctAnswer: 1
        },
        {
          id: 'q149',
          question: 'What is the value of 17 × 18?',
          options: ['300', '304', '306', '310'],
          correctAnswer: 2
        },
        {
          id: 'q150',
          question: 'If the area of a circle is 314 cm² (π = 3.14), what is its radius?',
          options: ['8 cm', '9 cm', '10 cm', '11 cm'],
          correctAnswer: 2
        }
      ],
      '3': [ // CAT questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'If the price of a product is increased by 20% and then decreased by 20%, what is the net change?',
          options: ['No change', '4% decrease', '4% increase', '20% decrease'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'A shopkeeper sells an item at a profit of 25%. If the cost price is Rs. 400, what is the selling price?',
          options: ['Rs. 450', 'Rs. 500', 'Rs. 550', 'Rs. 600'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'In a class of 60 students, 40% are girls. How many boys are there?',
          options: ['24', '30', '36', '40'],
          correctAnswer: 2
        },
        {
          id: 'q4',
          question: 'If log₁₀(100) = x, what is the value of x?',
          options: ['1', '2', '10', '100'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'A train 150m long passes a platform 300m long in 18 seconds. What is the speed of the train?',
          options: ['25 m/s', '30 m/s', '35 m/s', '40 m/s'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'If A:B = 3:4 and B:C = 5:6, what is A:C?',
          options: ['5:8', '15:24', '3:6', '5:6'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'What is the compound interest on Rs. 10,000 at 10% per annum for 2 years?',
          options: ['Rs. 2,000', 'Rs. 2,100', 'Rs. 2,200', 'Rs. 2,300'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'If the average of 5 numbers is 20, what is their sum?',
          options: ['80', '100', '120', '150'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'A man can row 15 km downstream in 3 hours. If the speed of the stream is 2 km/h, what is his speed in still water?',
          options: ['3 km/h', '4 km/h', '5 km/h', '6 km/h'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'If x² - 5x + 6 = 0, what are the values of x?',
          options: ['2 and 3', '1 and 6', '-2 and -3', '0 and 5'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'What is the value of (1/2 + 1/3 + 1/6)?',
          options: ['1', '1.5', '2', '2.5'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'If a discount of 10% is given on an item priced at Rs. 500, what is the final price?',
          options: ['Rs. 400', 'Rs. 450', 'Rs. 480', 'Rs. 490'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'What is the value of 5! (5 factorial)?',
          options: ['100', '120', '150', '200'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'If the ratio of boys to girls in a class is 3:2 and there are 30 students, how many girls are there?',
          options: ['10', '12', '15', '18'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'What is the value of √(144 + 256)?',
          options: ['18', '20', '22', '24'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'If a number is divided by 5, the remainder is 3. What is the remainder when twice the number is divided by 5?',
          options: ['1', '2', '3', '6'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'What is the value of 2⁵?',
          options: ['16', '32', '64', '128'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'If the cost of 5 pens is Rs. 75, what is the cost of 8 pens?',
          options: ['Rs. 100', 'Rs. 120', 'Rs. 140', 'Rs. 160'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'What is the value of sin(30°)?',
          options: ['0', '0.5', '1', '√3/2'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'If the perimeter of a square is 40 cm, what is its area?',
          options: ['50 cm²', '100 cm²', '150 cm²', '200 cm²'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the compound interest on Rs. 5000 at 8% per annum for 2 years?',
          options: ['Rs. 800', 'Rs. 832', 'Rs. 850', 'Rs. 900'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'If the selling price of an item is Rs. 600 and the profit is 20%, what is the cost price?',
          options: ['Rs. 480', 'Rs. 500', 'Rs. 520', 'Rs. 550'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'What is the value of log₂(8)?',
          options: ['2', '3', '4', '8'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'If 2x + 3y = 15 and x - y = 2, what is the value of x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'What is the value of (a + b)² when a = 5 and b = 3?',
          options: ['49', '64', '81', '100'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'If the area of a circle is 154 cm² (π = 22/7), what is its radius?',
          options: ['5 cm', '6 cm', '7 cm', '8 cm'],
          correctAnswer: 2
        },
        {
          id: 'q27',
          question: 'What is the value of 0.125 as a fraction?',
          options: ['1/4', '1/6', '1/8', '1/10'],
          correctAnswer: 2
        },
        {
          id: 'q28',
          question: 'If 5 workers can complete a job in 12 days, how many days will 6 workers take?',
          options: ['8 days', '10 days', '12 days', '15 days'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'What is the value of 3³ + 4²?',
          options: ['35', '43', '51', '59'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'If the sum of three consecutive numbers is 45, what is the middle number?',
          options: ['14', '15', '16', '17'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'What is the value of 1/5 + 2/5?',
          options: ['2/5', '3/5', '4/5', '1'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'If a train covers 240 km in 4 hours, what is its average speed?',
          options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'What is the value of 6² - 4²?',
          options: ['16', '20', '24', '28'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'If 40% of a number is 80, what is 60% of the same number?',
          options: ['100', '120', '140', '160'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'What is the value of (10 - 3) × (8 + 2)?',
          options: ['50', '60', '70', '80'],
          correctAnswer: 2
        },
        {
          id: 'q36',
          question: 'If the perimeter of a rectangle is 50 cm and length is 15 cm, what is the breadth?',
          options: ['8 cm', '10 cm', '12 cm', '15 cm'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'What is the value of 2/3 of 90?',
          options: ['50', '60', '70', '80'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'If a:b = 2:3 and the sum is 50, what is the value of a?',
          options: ['15', '20', '25', '30'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'What is the value of √(81 + 64)?',
          options: ['11', '12', '13', '14'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'If the simple interest on Rs. 2000 for 4 years is Rs. 400, what is the rate?',
          options: ['4%', '5%', '6%', '7%'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'A shopkeeper marks his goods 20% above cost price and gives a discount of 10%. What is his profit percentage?',
          options: ['8%', '10%', '12%', '15%'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'If the ratio of A:B is 3:4 and B:C is 5:6, what is A:C?',
          options: ['5:8', '15:24', '3:6', '5:6'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What is the compound interest on Rs. 8000 at 10% per annum for 2 years?',
          options: ['Rs. 1600', 'Rs. 1680', 'Rs. 1800', 'Rs. 2000'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'If 15 men can complete a work in 12 days, how many days will 20 men take?',
          options: ['8 days', '9 days', '10 days', '12 days'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'What is the value of log₁₀(1000)?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'If the selling price of an item is Rs. 720 and the loss is 10%, what is the cost price?',
          options: ['Rs. 800', 'Rs. 850', 'Rs. 900', 'Rs. 950'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'What is the value of (a + b)² - (a - b)²?',
          options: ['2ab', '4ab', 'a² + b²', '2a² + 2b²'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'If a train 200m long passes a platform 300m long in 20 seconds, what is its speed?',
          options: ['25 m/s', '30 m/s', '35 m/s', '40 m/s'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What is the value of 1/2 + 1/3 + 1/4?',
          options: ['11/12', '13/12', '5/6', '7/8'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'If the average of 6 numbers is 25, what is their sum?',
          options: ['120', '150', '180', '200'],
          correctAnswer: 1
        },
        {
          id: 'q51',
          question: 'What is the value of sin(60°)?',
          options: ['1/2', '√3/2', '1', '√2/2'],
          correctAnswer: 1
        },
        {
          id: 'q52',
          question: 'If a boat can row 12 km upstream in 3 hours and 12 km downstream in 2 hours, what is the speed of the stream?',
          options: ['1 km/h', '2 km/h', '3 km/h', '4 km/h'],
          correctAnswer: 1
        },
        {
          id: 'q53',
          question: 'What is the value of 0.75 × 0.8?',
          options: ['0.5', '0.6', '0.7', '0.8'],
          correctAnswer: 1
        },
        {
          id: 'q54',
          question: 'If 40% of a number is 120, what is 60% of the same number?',
          options: ['150', '180', '200', '240'],
          correctAnswer: 1
        },
        {
          id: 'q55',
          question: 'What is the value of 2³ × 3²?',
          options: ['48', '54', '64', '72'],
          correctAnswer: 3
        },
        {
          id: 'q56',
          question: 'If the perimeter of a rectangle is 60 cm and length is 18 cm, what is the breadth?',
          options: ['10 cm', '12 cm', '14 cm', '16 cm'],
          correctAnswer: 1
        },
        {
          id: 'q57',
          question: 'What is the value of 1/5 + 2/5 + 3/5?',
          options: ['1', '1.2', '1.5', '2'],
          correctAnswer: 1
        },
        {
          id: 'q58',
          question: 'If a number is divided by 6, the remainder is 4. What is the remainder when 3 times the number is divided by 6?',
          options: ['0', '1', '2', '3'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the value of √(144 + 81)?',
          options: ['13', '15', '17', '19'],
          correctAnswer: 1
        },
        {
          id: 'q60',
          question: 'If the cost price of 20 articles is equal to the selling price of 15 articles, what is the profit percentage?',
          options: ['25%', '33.33%', '40%', '50%'],
          correctAnswer: 1
        },
        {
          id: 'q61',
          question: 'What is the value of cos(30°)?',
          options: ['1/2', '√3/2', '1', '√2/2'],
          correctAnswer: 1
        },
        {
          id: 'q62',
          question: 'If 8 workers can complete a job in 15 days, how many workers are needed to complete it in 10 days?',
          options: ['10', '12', '15', '18'],
          correctAnswer: 1
        },
        {
          id: 'q63',
          question: 'What is the value of 0.4 + 0.04 + 0.004?',
          options: ['0.444', '0.448', '0.454', '0.464'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'If the area of a square is 144 cm², what is its perimeter?',
          options: ['40 cm', '44 cm', '48 cm', '52 cm'],
          correctAnswer: 2
        },
        {
          id: 'q65',
          question: 'What is the value of 5/6 - 1/3?',
          options: ['1/2', '1/3', '1/4', '1/6'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'If a:b = 2:3 and b:c = 4:5, what is a:c?',
          options: ['8:15', '2:5', '4:5', '6:7'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'What is the value of 4³?',
          options: ['48', '64', '72', '96'],
          correctAnswer: 1
        },
        {
          id: 'q68',
          question: 'If the simple interest on Rs. 6000 for 3 years is Rs. 900, what is the rate?',
          options: ['4%', '5%', '6%', '7%'],
          correctAnswer: 1
        },
        {
          id: 'q69',
          question: 'What is the value of tan(45°)?',
          options: ['0', '1', '√3', '∞'],
          correctAnswer: 1
        },
        {
          id: 'q70',
          question: 'If 25% of a number is 75, what is the number?',
          options: ['250', '300', '350', '400'],
          correctAnswer: 1
        },
        {
          id: 'q71',
          question: 'What is the value of 6² + 8²?',
          options: ['90', '100', '110', '120'],
          correctAnswer: 1
        },
        {
          id: 'q72',
          question: 'If a discount of 20% is given on an item priced at Rs. 500, what is the final price?',
          options: ['Rs. 400', 'Rs. 420', 'Rs. 450', 'Rs. 480'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What is the value of 1/8 + 3/8?',
          options: ['1/2', '3/4', '1', '5/8'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'If the volume of a cube is 216 cm³, what is its side length?',
          options: ['5 cm', '6 cm', '7 cm', '8 cm'],
          correctAnswer: 1
        },
        {
          id: 'q75',
          question: 'What is the value of 7 × 9 + 5 × 3?',
          options: ['68', '78', '88', '98'],
          correctAnswer: 1
        },
        {
          id: 'q76',
          question: 'If the sum of three consecutive numbers is 45, what is the largest number?',
          options: ['14', '15', '16', '17'],
          correctAnswer: 2
        },
        {
          id: 'q77',
          question: 'What is the value of 0.6 × 0.5?',
          options: ['0.3', '0.4', '0.5', '0.6'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'If a number is increased by 20% and then decreased by 20%, what is the net change?',
          options: ['No change', '4% decrease', '4% increase', '20% decrease'],
          correctAnswer: 1
        },
        {
          id: 'q79',
          question: 'What is the value of 9² - 5²?',
          options: ['56', '64', '72', '80'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'If the area of a rectangle is 96 cm² and length is 12 cm, what is the breadth?',
          options: ['6 cm', '7 cm', '8 cm', '9 cm'],
          correctAnswer: 2
        },
        {
          id: 'q81',
          question: 'What is the value of 1/3 + 1/4?',
          options: ['5/12', '7/12', '1/2', '2/3'],
          correctAnswer: 1
        },
        {
          id: 'q82',
          question: 'If 12 workers can complete a job in 8 days, how many days will 16 workers take?',
          options: ['5 days', '6 days', '7 days', '8 days'],
          correctAnswer: 1
        },
        {
          id: 'q83',
          question: 'What is the value of √(225 - 144)?',
          options: ['7', '8', '9', '10'],
          correctAnswer: 2
        },
        {
          id: 'q84',
          question: 'If the cost price of 25 articles is Rs. 500, what is the cost price of 40 articles?',
          options: ['Rs. 700', 'Rs. 800', 'Rs. 900', 'Rs. 1000'],
          correctAnswer: 1
        },
        {
          id: 'q85',
          question: 'What is the value of 10² + 11²?',
          options: ['221', '231', '241', '251'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'If a train covers 360 km in 6 hours, what is its average speed?',
          options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
          correctAnswer: 1
        },
        {
          id: 'q87',
          question: 'What is the value of 2/3 of 90?',
          options: ['50', '60', '70', '80'],
          correctAnswer: 1
        },
        {
          id: 'q88',
          question: 'If the perimeter of a square is 48 cm, what is its area?',
          options: ['120 cm²', '144 cm²', '160 cm²', '180 cm²'],
          correctAnswer: 1
        },
        {
          id: 'q89',
          question: 'What is the value of 0.9 - 0.3?',
          options: ['0.5', '0.6', '0.7', '0.8'],
          correctAnswer: 1
        },
        {
          id: 'q90',
          question: 'If the compound interest on Rs. 5000 at 8% per annum for 2 years is Rs. 832, what is the simple interest for the same period?',
          options: ['Rs. 800', 'Rs. 850', 'Rs. 900', 'Rs. 950'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'If log₁₀(100) = x, what is the value of x?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q92',
          question: 'What is the value of 15% of 300?',
          options: ['40', '45', '50', '55'],
          correctAnswer: 1
        },
        {
          id: 'q93',
          question: 'If a:b = 3:4 and b:c = 5:6, what is a:c?',
          options: ['5:8', '5:9', '15:24', '15:20'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'What is the value of (a+b)² - (a-b)²?',
          options: ['2ab', '4ab', 'a²+b²', '2a²+2b²'],
          correctAnswer: 1
        },
        {
          id: 'q95',
          question: 'If the average of 5 numbers is 20, what is their sum?',
          options: ['90', '95', '100', '105'],
          correctAnswer: 2
        },
        {
          id: 'q96',
          question: 'What is the value of 2⁵?',
          options: ['28', '30', '32', '34'],
          correctAnswer: 2
        },
        {
          id: 'q97',
          question: 'If 25% of x = 50, what is x?',
          options: ['150', '180', '200', '250'],
          correctAnswer: 2
        },
        {
          id: 'q98',
          question: 'What is the value of √(81 × 64)?',
          options: ['64', '72', '80', '88'],
          correctAnswer: 1
        },
        {
          id: 'q99',
          question: 'If the cost of 8 articles is Rs. 240, what is the cost of 12 articles?',
          options: ['Rs. 320', 'Rs. 340', 'Rs. 360', 'Rs. 380'],
          correctAnswer: 2
        },
        {
          id: 'q100',
          question: 'What is the value of 1/6 + 1/3?',
          options: ['1/2', '2/3', '3/4', '4/5'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'If a number is divided by 5 and then 3 is added, the result is 15. What is the number?',
          options: ['55', '60', '65', '70'],
          correctAnswer: 1
        },
        {
          id: 'q102',
          question: 'What is the value of 0.25 × 0.4?',
          options: ['0.08', '0.1', '0.12', '0.15'],
          correctAnswer: 1
        },
        {
          id: 'q103',
          question: 'If the perimeter of a rectangle is 50 cm and length is 15 cm, what is the area?',
          options: ['120 cm²', '130 cm²', '140 cm²', '150 cm²'],
          correctAnswer: 3
        },
        {
          id: 'q104',
          question: 'What is the value of 7³?',
          options: ['323', '333', '343', '353'],
          correctAnswer: 2
        },
        {
          id: 'q105',
          question: 'If 3/4 of a number is 75, what is the number?',
          options: ['90', '95', '100', '105'],
          correctAnswer: 2
        },
        {
          id: 'q106',
          question: 'What is the value of 12² - 8²?',
          options: ['60', '70', '80', '90'],
          correctAnswer: 2
        },
        {
          id: 'q107',
          question: 'If a train covers 360 km in 6 hours, what is its speed?',
          options: ['55 km/h', '60 km/h', '65 km/h', '70 km/h'],
          correctAnswer: 1
        },
        {
          id: 'q108',
          question: 'What is the value of 0.9 - 0.4?',
          options: ['0.4', '0.5', '0.6', '0.7'],
          correctAnswer: 1
        },
        {
          id: 'q109',
          question: 'If 20% of a number is 40, what is 60% of the same number?',
          options: ['100', '110', '120', '130'],
          correctAnswer: 2
        },
        {
          id: 'q110',
          question: 'What is the value of 9 × 11?',
          options: ['95', '97', '99', '101'],
          correctAnswer: 2
        },
        {
          id: 'q111',
          question: 'If the area of a square is 169 cm², what is its perimeter?',
          options: ['48 cm', '50 cm', '52 cm', '54 cm'],
          correctAnswer: 2
        },
        {
          id: 'q112',
          question: 'What is the value of 6⁴?',
          options: ['1276', '1296', '1316', '1336'],
          correctAnswer: 1
        },
        {
          id: 'q113',
          question: 'If a discount of 25% reduces the price to Rs. 75, what was the original price?',
          options: ['Rs. 95', 'Rs. 100', 'Rs. 105', 'Rs. 110'],
          correctAnswer: 1
        },
        {
          id: 'q114',
          question: 'What is the value of √(144 + 25)?',
          options: ['11', '12', '13', '14'],
          correctAnswer: 2
        },
        {
          id: 'q115',
          question: 'If 4x + 5 = 25, what is the value of x?',
          options: ['4', '5', '6', '7'],
          correctAnswer: 1
        },
        {
          id: 'q116',
          question: 'What is the value of 2/3 of 90?',
          options: ['55', '60', '65', '70'],
          correctAnswer: 1
        },
        {
          id: 'q117',
          question: 'If the cost price is Rs. 90 and profit is 20%, what is the selling price?',
          options: ['Rs. 105', 'Rs. 108', 'Rs. 110', 'Rs. 115'],
          correctAnswer: 1
        },
        {
          id: 'q118',
          question: 'What is the value of 11³?',
          options: ['1311', '1321', '1331', '1341'],
          correctAnswer: 2
        },
        {
          id: 'q119',
          question: 'If 5 workers can complete a job in 12 days, how many workers are needed to complete it in 6 days?',
          options: ['8', '9', '10', '12'],
          correctAnswer: 2
        },
        {
          id: 'q120',
          question: 'What is the value of 0.6 × 0.7?',
          options: ['0.40', '0.42', '0.44', '0.46'],
          correctAnswer: 1
        },
        {
          id: 'q121',
          question: 'If a number is multiplied by 4 and then 8 is subtracted, the result is 32. What is the number?',
          options: ['8', '9', '10', '11'],
          correctAnswer: 2
        },
        {
          id: 'q122',
          question: 'What is the value of 13 × 15?',
          options: ['190', '195', '200', '205'],
          correctAnswer: 1
        },
        {
          id: 'q123',
          question: 'If the area of a triangle is 30 cm² and base is 10 cm, what is the height?',
          options: ['5 cm', '6 cm', '7 cm', '8 cm'],
          correctAnswer: 1
        },
        {
          id: 'q124',
          question: 'What is the value of 8⁴?',
          options: ['4096', '4106', '4116', '4126'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'If 35% of a number is 70, what is the number?',
          options: ['180', '190', '200', '210'],
          correctAnswer: 2
        },
        {
          id: 'q126',
          question: 'What is the value of 1/7 + 1/14?',
          options: ['2/14', '3/14', '4/14', '5/14'],
          correctAnswer: 1
        },
        {
          id: 'q127',
          question: 'If the perimeter of a rectangle is 40 cm and breadth is 8 cm, what is the length?',
          options: ['10 cm', '11 cm', '12 cm', '13 cm'],
          correctAnswer: 2
        },
        {
          id: 'q128',
          question: 'What is the value of 14² - 10²?',
          options: ['86', '90', '94', '96'],
          correctAnswer: 3
        },
        {
          id: 'q129',
          question: 'If a number is decreased by 15% and becomes 85, what was the original number?',
          options: ['95', '98', '100', '105'],
          correctAnswer: 2
        },
        {
          id: 'q130',
          question: 'What is the value of 16 × 17?',
          options: ['270', '272', '274', '276'],
          correctAnswer: 1
        },
        {
          id: 'q131',
          question: 'If the simple interest on Rs. 2000 at 6% per annum for 3 years is Rs. 360, what is the principal?',
          options: ['Rs. 1800', 'Rs. 1900', 'Rs. 2000', 'Rs. 2100'],
          correctAnswer: 2
        },
        {
          id: 'q132',
          question: 'What is the value of 0.8 + 0.12?',
          options: ['0.90', '0.92', '0.94', '0.96'],
          correctAnswer: 1
        },
        {
          id: 'q133',
          question: 'If the sum of two numbers is 80 and their difference is 20, what is the smaller number?',
          options: ['25', '30', '35', '40'],
          correctAnswer: 1
        },
        {
          id: 'q134',
          question: 'What is the value of 15³?',
          options: ['3355', '3375', '3395', '3415'],
          correctAnswer: 1
        },
        {
          id: 'q135',
          question: 'If 2/5 of a number is 40, what is the number?',
          options: ['90', '95', '100', '105'],
          correctAnswer: 2
        },
        {
          id: 'q136',
          question: 'What is the value of 18 ÷ 6 + 4 × 3?',
          options: ['13', '14', '15', '16'],
          correctAnswer: 2
        },
        {
          id: 'q137',
          question: 'If a discount of 30% reduces the price to Rs. 70, what was the original price?',
          options: ['Rs. 95', 'Rs. 100', 'Rs. 105', 'Rs. 110'],
          correctAnswer: 1
        },
        {
          id: 'q138',
          question: 'What is the value of √(225 - 64)?',
          options: ['11', '12', '13', '14'],
          correctAnswer: 2
        },
        {
          id: 'q139',
          question: 'If 6x - 4 = 20, what is the value of x?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 1
        },
        {
          id: 'q140',
          question: 'What is the value of 0.75 - 0.25?',
          options: ['0.40', '0.45', '0.50', '0.55'],
          correctAnswer: 2
        },
        {
          id: 'q141',
          question: 'If the cost price is Rs. 120 and loss is 15%, what is the selling price?',
          options: ['Rs. 100', 'Rs. 102', 'Rs. 104', 'Rs. 106'],
          correctAnswer: 1
        },
        {
          id: 'q142',
          question: 'What is the value of 19 × 20?',
          options: ['370', '375', '380', '385'],
          correctAnswer: 2
        },
        {
          id: 'q143',
          question: 'If the area of a circle is 78.5 cm² (π = 3.14), what is its radius?',
          options: ['4 cm', '5 cm', '6 cm', '7 cm'],
          correctAnswer: 1
        },
        {
          id: 'q144',
          question: 'What is the value of 5⁵?',
          options: ['3105', '3125', '3145', '3165'],
          correctAnswer: 1
        },
        {
          id: 'q145',
          question: 'If 45% of a number is 90, what is 75% of the same number?',
          options: ['140', '145', '150', '155'],
          correctAnswer: 2
        },
        {
          id: 'q146',
          question: 'What is the value of 1/8 + 1/4?',
          options: ['2/8', '3/8', '4/8', '5/8'],
          correctAnswer: 1
        },
        {
          id: 'q147',
          question: 'If the perimeter of a square is 48 cm, what is its area?',
          options: ['140 cm²', '142 cm²', '144 cm²', '146 cm²'],
          correctAnswer: 2
        },
        {
          id: 'q148',
          question: 'What is the value of 20² - 15²?',
          options: ['165', '170', '175', '180'],
          correctAnswer: 2
        },
        {
          id: 'q149',
          question: 'If a number is increased by 40% and becomes 140, what was the original number?',
          options: ['95', '98', '100', '105'],
          correctAnswer: 2
        },
        {
          id: 'q150',
          question: 'What is the value of 21 × 22?',
          options: ['460', '462', '464', '466'],
          correctAnswer: 1
        }
      ],
      '4': [ // TNPSC questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'Who was the first Chief Minister of Tamil Nadu?',
          options: ['C. Rajagopalachari', 'K. Kamaraj', 'M. Karunanidhi', 'J. Jayalalithaa'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'Which is the longest river in Tamil Nadu?',
          options: ['Kaveri', 'Palar', 'Vaigai', 'Thamirabarani'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'The famous Meenakshi Temple is located in:',
          options: ['Chennai', 'Madurai', 'Trichy', 'Coimbatore'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'Tamil Nadu was formed in which year?',
          options: ['1956', '1947', '1960', '1950'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'Which port is known as the Gateway of Tamil Nadu?',
          options: ['Tuticorin', 'Chennai', 'Ennore', 'Nagapattinam'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'The official language of Tamil Nadu is:',
          options: ['Tamil', 'English', 'Telugu', 'Malayalam'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'Which district is known as the Rice Bowl of Tamil Nadu?',
          options: ['Thanjavur', 'Coimbatore', 'Salem', 'Madurai'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'The capital of Tamil Nadu is:',
          options: ['Coimbatore', 'Madurai', 'Chennai', 'Trichy'],
          correctAnswer: 2
        },
        {
          id: 'q9',
          question: 'How many districts are there in Tamil Nadu?',
          options: ['32', '35', '38', '40'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'The famous Marina Beach is located in:',
          options: ['Pondicherry', 'Chennai', 'Mahabalipuram', 'Rameswaram'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'Which is the official state tree of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'The famous Brihadeeswarar Temple is located in:',
          options: ['Madurai', 'Thanjavur', 'Kanchipuram', 'Tirunelveli'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'Tamil Nadu shares its border with how many states?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 2
        },
        {
          id: 'q14',
          question: 'Which is the largest district in Tamil Nadu by area?',
          options: ['Coimbatore', 'Salem', 'Dindigul', 'Erode'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'The famous Pongal festival is celebrated in which month?',
          options: ['December', 'January', 'February', 'March'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'The first Chief Minister of Tamil Nadu was:',
          options: ['C. Rajagopalachari', 'K. Kamaraj', 'M. Karunanidhi', 'C.N. Annadurai'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'Which is the largest city in Tamil Nadu by population?',
          options: ['Coimbatore', 'Chennai', 'Madurai', 'Salem'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'The famous Kodaikanal hill station is located in which district?',
          options: ['Theni', 'Dindigul', 'Madurai', 'Coimbatore'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Tamil Nadu was previously known as:',
          options: ['Madras State', 'Carnatic State', 'Pandya State', 'Chola State'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'Which is the official state bird of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'The famous Brihadeeswarar Temple is located in:',
          options: ['Madurai', 'Thanjavur', 'Kanchipuram', 'Tirunelveli'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'Tamil Nadu shares its border with how many states?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'Which is the largest district in Tamil Nadu by area?',
          options: ['Coimbatore', 'Salem', 'Dindigul', 'Erode'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'The famous Pongal festival is celebrated in which month?',
          options: ['December', 'January', 'February', 'March'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'The first Chief Minister of Tamil Nadu was:',
          options: ['C. Rajagopalachari', 'K. Kamaraj', 'M. Karunanidhi', 'C.N. Annadurai'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Which is the largest city in Tamil Nadu by population?',
          options: ['Coimbatore', 'Chennai', 'Madurai', 'Salem'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'The famous Kodaikanal hill station is located in which district?',
          options: ['Theni', 'Dindigul', 'Madurai', 'Coimbatore'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which river flows through Chennai?',
          options: ['Kaveri', 'Palar', 'Cooum', 'Vaigai'],
          correctAnswer: 2
        },
        {
          id: 'q31',
          question: 'The famous Rameswaram Temple is dedicated to:',
          options: ['Lord Shiva', 'Lord Vishnu', 'Lord Brahma', 'Goddess Parvati'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'Which is the state animal of Tamil Nadu?',
          options: ['Tiger', 'Elephant', 'Nilgiri Tahr', 'Deer'],
          correctAnswer: 2
        },
        {
          id: 'q33',
          question: 'The famous Meenakshi Amman Temple is located in:',
          options: ['Chennai', 'Madurai', 'Trichy', 'Coimbatore'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which is the official language of Tamil Nadu?',
          options: ['Tamil', 'English', 'Telugu', 'Malayalam'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'The famous Ooty hill station is located in which district?',
          options: ['Coimbatore', 'Nilgiris', 'Erode', 'Salem'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'Which is the state flower of Tamil Nadu?',
          options: ['Jasmine', 'Lotus', 'Rose', 'Hibiscus'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'The famous Chidambaram Temple is dedicated to:',
          options: ['Lord Shiva', 'Lord Vishnu', 'Lord Murugan', 'Goddess Meenakshi'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Which is the longest river in Tamil Nadu?',
          options: ['Kaveri', 'Palar', 'Vaigai', 'Thamirabarani'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'The famous Mahabalipuram is known for:',
          options: ['Beaches', 'Temples', 'Rock-cut monuments', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q40',
          question: 'Which is the state sport of Tamil Nadu?',
          options: ['Cricket', 'Kabaddi', 'Hockey', 'Football'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'The famous Marina Beach is located in:',
          options: ['Chennai', 'Madurai', 'Coimbatore', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Which is the official state language of Tamil Nadu?',
          options: ['Tamil', 'English', 'Telugu', 'Malayalam'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'The famous Pichavaram mangrove forest is located in:',
          options: ['Chennai', 'Cuddalore', 'Pondicherry', 'Karaikal'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which is the largest district in Tamil Nadu by population?',
          options: ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'The famous Srirangam Temple is located in:',
          options: ['Trichy', 'Madurai', 'Thanjavur', 'Kumbakonam'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'The famous Courtallam Falls is located in:',
          options: ['Tirunelveli', 'Kanyakumari', 'Theni', 'Dindigul'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Which is the state tree of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'The famous Vivekananda Rock Memorial is located in:',
          options: ['Kanyakumari', 'Rameswaram', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'Which is the state flower of Tamil Nadu?',
          options: ['Jasmine', 'Lotus', 'Rose', 'Hibiscus'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'The famous Gingee Fort is located in:',
          options: ['Villupuram', 'Cuddalore', 'Pondicherry', 'Karaikal'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'Which is the state animal of Tamil Nadu?',
          options: ['Tiger', 'Elephant', 'Nilgiri Tahr', 'Deer'],
          correctAnswer: 2
        },
        {
          id: 'q53',
          question: 'The famous Hogenakkal Falls is located on the border of:',
          options: ['Tamil Nadu and Karnataka', 'Tamil Nadu and Kerala', 'Tamil Nadu and Andhra Pradesh', 'Tamil Nadu and Telangana'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'Which is the longest river in Tamil Nadu?',
          options: ['Kaveri', 'Palar', 'Vaigai', 'Thamirabarani'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'The famous Chidambaram Temple is dedicated to:',
          options: ['Lord Shiva', 'Lord Vishnu', 'Lord Murugan', 'Goddess Meenakshi'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'Which is the state fish of Tamil Nadu?',
          options: ['Rohu', 'Catla', 'Channa', 'No state fish'],
          correctAnswer: 3
        },
        {
          id: 'q57',
          question: 'The famous Vellore Fort is located in:',
          options: ['Vellore', 'Krishnagiri', 'Dharmapuri', 'Salem'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'Which is the state butterfly of Tamil Nadu?',
          options: ['Monarch', 'Tamil Yeoman', 'Common Rose', 'No state butterfly'],
          correctAnswer: 1
        },
        {
          id: 'q59',
          question: 'The famous Thanjavur Big Temple was built by:',
          options: ['Raja Raja Chola', 'Rajendra Chola', 'Karikala Chola', 'Vikrama Chola'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'Which is the state fruit of Tamil Nadu?',
          options: ['Mango', 'Jackfruit', 'Banana', 'No state fruit'],
          correctAnswer: 3
        },
        {
          id: 'q61',
          question: 'The famous Mudumalai National Park is located in:',
          options: ['Nilgiris', 'Coimbatore', 'Erode', 'Salem'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'Which is the state reptile of Tamil Nadu?',
          options: ['Cobra', 'King Cobra', 'Python', 'No state reptile'],
          correctAnswer: 3
        },
        {
          id: 'q63',
          question: 'The famous Kalakkad Mundanthurai Tiger Reserve is located in:',
          options: ['Tirunelveli', 'Kanyakumari', 'Theni', 'Dindigul'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'Which is the state dance of Tamil Nadu?',
          options: ['Bharatanatyam', 'Kathak', 'Odissi', 'Kuchipudi'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'The famous Guindy National Park is located in:',
          options: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'Which is the state song of Tamil Nadu?',
          options: ['Tamil Thai Vazhthu', 'Jana Gana Mana', 'Vande Mataram', 'No state song'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'The famous Sathanur Dam is located in:',
          options: ['Tiruvannamalai', 'Vellore', 'Krishnagiri', 'Dharmapuri'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'Which is the state emblem of Tamil Nadu?',
          options: ['Lion Capital', 'Temple Tower', 'Peacock', 'No state emblem'],
          correctAnswer: 1
        },
        {
          id: 'q69',
          question: 'The famous Pulicat Lake is located on the border of:',
          options: ['Tamil Nadu and Andhra Pradesh', 'Tamil Nadu and Karnataka', 'Tamil Nadu and Kerala', 'Tamil Nadu and Telangana'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'Which is the state motto of Tamil Nadu?',
          options: ['Truth Alone Triumphs', 'Unity in Diversity', 'No state motto', 'Service Before Self'],
          correctAnswer: 2
        },
        {
          id: 'q71',
          question: 'The famous Vandalur Zoo is located in:',
          options: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'Which is the state heritage animal of Tamil Nadu?',
          options: ['Elephant', 'Tiger', 'Nilgiri Tahr', 'No state heritage animal'],
          correctAnswer: 3
        },
        {
          id: 'q73',
          question: 'The famous Kolli Hills is located in:',
          options: ['Namakkal', 'Salem', 'Dharmapuri', 'Krishnagiri'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'Which is the state aquatic animal of Tamil Nadu?',
          options: ['Dolphin', 'Whale', 'Shark', 'No state aquatic animal'],
          correctAnswer: 3
        },
        {
          id: 'q75',
          question: 'The famous Yercaud Hill Station is located in:',
          options: ['Salem', 'Coimbatore', 'Erode', 'Nilgiris'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'The famous Vellore Golden Temple is located in:',
          options: ['Vellore', 'Krishnagiri', 'Dharmapuri', 'Salem'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'Which is the state tree of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        },
        {
          id: 'q79',
          question: 'The famous Kanyakumari Beach is located in:',
          options: ['Kanyakumari', 'Rameswaram', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'Which is the state flower of Tamil Nadu?',
          options: ['Jasmine', 'Lotus', 'Rose', 'Hibiscus'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'The famous Rameswaram Temple is dedicated to:',
          options: ['Lord Shiva', 'Lord Vishnu', 'Lord Murugan', 'Goddess Meenakshi'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'Which is the state sport of Tamil Nadu?',
          options: ['Cricket', 'Kabaddi', 'Hockey', 'Football'],
          correctAnswer: 1
        },
        {
          id: 'q83',
          question: 'The famous Mahabalipuram is a UNESCO World Heritage Site located in:',
          options: ['Kanchipuram', 'Chennai', 'Pondicherry', 'Cuddalore'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'Which is the state animal of Tamil Nadu?',
          options: ['Tiger', 'Elephant', 'Nilgiri Tahr', 'Deer'],
          correctAnswer: 2
        },
        {
          id: 'q85',
          question: 'The famous Velankanni Church is located in:',
          options: ['Nagapattinam', 'Thanjavur', 'Kumbakonam', 'Karaikal'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'The famous Papanasam Falls is located in:',
          options: ['Tirunelveli', 'Kanyakumari', 'Theni', 'Dindigul'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'Which is the state tree of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        },
        {
          id: 'q89',
          question: 'The famous Thiruvalluvar Statue is located in:',
          options: ['Kanyakumari', 'Rameswaram', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'Which is the state flower of Tamil Nadu?',
          options: ['Jasmine', 'Lotus', 'Rose', 'Hibiscus'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'The famous Meenakshi Temple is located in:',
          options: ['Madurai', 'Trichy', 'Chennai', 'Coimbatore'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'The famous Brihadeeswarar Temple is located in:',
          options: ['Thanjavur', 'Madurai', 'Trichy', 'Kanchipuram'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'Which is the state animal of Tamil Nadu?',
          options: ['Tiger', 'Elephant', 'Lion', 'Deer'],
          correctAnswer: 1
        },
        {
          id: 'q95',
          question: 'The famous Marina Beach is located in:',
          options: ['Chennai', 'Madurai', 'Trichy', 'Coimbatore'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'Which is the state tree of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        },
        {
          id: 'q97',
          question: 'The famous Thiruvalluvar Statue is located in:',
          options: ['Kanyakumari', 'Rameswaram', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'Which is the longest river in Tamil Nadu?',
          options: ['Kaveri', 'Vaigai', 'Thamirabarani', 'Palar'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'The famous Rameswaram Temple is located in:',
          options: ['Rameswaram', 'Kanyakumari', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'Which is the state dance of Tamil Nadu?',
          options: ['Bharatanatyam', 'Kathak', 'Odissi', 'Kuchipudi'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'The famous Kodaikanal is a:',
          options: ['Hill station', 'Beach', 'Desert', 'Forest'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'Which is the state language of Tamil Nadu?',
          options: ['Tamil', 'Telugu', 'Malayalam', 'Kannada'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'The famous Ooty is located in:',
          options: ['Nilgiris', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'Which is the largest city in Tamil Nadu?',
          options: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'The famous Mahabalipuram is known for:',
          options: ['Shore temples', 'Beaches', 'Forests', 'Mountains'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'Which is the state sport of Tamil Nadu?',
          options: ['Kabaddi', 'Hockey', 'Football', 'Cricket'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'The famous Srirangam Temple is located in:',
          options: ['Trichy', 'Madurai', 'Chennai', 'Coimbatore'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'Which is the state fruit of Tamil Nadu?',
          options: ['Mango', 'Banana', 'Guava', 'Papaya'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'The famous Papanasam Falls is located in:',
          options: ['Tirunelveli', 'Kanyakumari', 'Theni', 'Dindigul'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'Which is the state vegetable of Tamil Nadu?',
          options: ['Brinjal', 'Tomato', 'Onion', 'Potato'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'The famous Courtallam Falls is located in:',
          options: ['Tirunelveli', 'Kanyakumari', 'Theni', 'Dindigul'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'Which is the state sweet of Tamil Nadu?',
          options: ['Laddu', 'Jalebi', 'Gulab Jamun', 'Pongal'],
          correctAnswer: 3
        },
        {
          id: 'q113',
          question: 'The famous Hogenakkal Falls is located in:',
          options: ['Dharmapuri', 'Krishnagiri', 'Salem', 'Namakkal'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'Which is the state drink of Tamil Nadu?',
          options: ['Tea', 'Coffee', 'Lassi', 'Buttermilk'],
          correctAnswer: 1
        },
        {
          id: 'q115',
          question: 'The famous Yercaud is a:',
          options: ['Hill station', 'Beach', 'Desert', 'Forest'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'Which is the state festival of Tamil Nadu?',
          options: ['Pongal', 'Diwali', 'Holi', 'Eid'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'The famous Velankanni Church is located in:',
          options: ['Nagapattinam', 'Thanjavur', 'Trichy', 'Madurai'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'Which is the state flower of Tamil Nadu?',
          options: ['Jasmine', 'Lotus', 'Rose', 'Hibiscus'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'The famous Vellore Fort is located in:',
          options: ['Vellore', 'Krishnagiri', 'Salem', 'Namakkal'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'The famous Tranquebar is a:',
          options: ['Beach', 'Hill station', 'Desert', 'Forest'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'Which is the state animal of Tamil Nadu?',
          options: ['Tiger', 'Elephant', 'Lion', 'Deer'],
          correctAnswer: 1
        },
        {
          id: 'q123',
          question: 'The famous Gingee Fort is located in:',
          options: ['Villupuram', 'Cuddalore', 'Puducherry', 'Kanchipuram'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'Which is the state tree of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        },
        {
          id: 'q125',
          question: 'The famous Chidambaram Temple is located in:',
          options: ['Cuddalore', 'Villupuram', 'Puducherry', 'Kanchipuram'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'Which is the state dance of Tamil Nadu?',
          options: ['Bharatanatyam', 'Kathak', 'Odissi', 'Kuchipudi'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'The famous Thanjavur Palace is located in:',
          options: ['Thanjavur', 'Trichy', 'Madurai', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'Which is the state language of Tamil Nadu?',
          options: ['Tamil', 'Telugu', 'Malayalam', 'Kannada'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'The famous Chettinad is known for:',
          options: ['Cuisine', 'Temples', 'Beaches', 'Forests'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'Which is the largest district in Tamil Nadu?',
          options: ['Coimbatore', 'Chennai', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'The famous Kalakkad Mundanthurai Tiger Reserve is located in:',
          options: ['Tirunelveli', 'Kanyakumari', 'Theni', 'Dindigul'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'Which is the state sport of Tamil Nadu?',
          options: ['Kabaddi', 'Hockey', 'Football', 'Cricket'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'The famous Mudumalai National Park is located in:',
          options: ['Nilgiris', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'Which is the state fruit of Tamil Nadu?',
          options: ['Mango', 'Banana', 'Guava', 'Papaya'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'The famous Sathyamangalam Tiger Reserve is located in:',
          options: ['Erode', 'Coimbatore', 'Salem', 'Namakkal'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'Which is the state vegetable of Tamil Nadu?',
          options: ['Brinjal', 'Tomato', 'Onion', 'Potato'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'The famous Anamalai Tiger Reserve is located in:',
          options: ['Coimbatore', 'Erode', 'Salem', 'Namakkal'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'Which is the state sweet of Tamil Nadu?',
          options: ['Laddu', 'Jalebi', 'Gulab Jamun', 'Pongal'],
          correctAnswer: 3
        },
        {
          id: 'q139',
          question: 'The famous Guindy National Park is located in:',
          options: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'Which is the state drink of Tamil Nadu?',
          options: ['Tea', 'Coffee', 'Lassi', 'Buttermilk'],
          correctAnswer: 1
        },
        {
          id: 'q141',
          question: 'The famous Point Calimere Wildlife Sanctuary is located in:',
          options: ['Nagapattinam', 'Thanjavur', 'Trichy', 'Madurai'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'Which is the state festival of Tamil Nadu?',
          options: ['Pongal', 'Diwali', 'Holi', 'Eid'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'The famous Vandalur Zoo is located in:',
          options: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'Which is the state flower of Tamil Nadu?',
          options: ['Jasmine', 'Lotus', 'Rose', 'Hibiscus'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'The famous Pulicat Lake is located in:',
          options: ['Tiruvallur', 'Kanchipuram', 'Chennai', 'Vellore'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'Which is the state bird of Tamil Nadu?',
          options: ['Peacock', 'Parrot', 'Eagle', 'Sparrow'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'The famous Vedanthangal Bird Sanctuary is located in:',
          options: ['Kanchipuram', 'Tiruvallur', 'Chennai', 'Vellore'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'Which is the state animal of Tamil Nadu?',
          options: ['Tiger', 'Elephant', 'Lion', 'Deer'],
          correctAnswer: 1
        },
        {
          id: 'q149',
          question: 'The famous Kanyakumari is the:',
          options: ['Southernmost point of India', 'Northernmost point', 'Easternmost point', 'Westernmost point'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'Which is the state tree of Tamil Nadu?',
          options: ['Coconut', 'Palmyra', 'Neem', 'Banyan'],
          correctAnswer: 1
        }
      ],
      '5': [ // IBPS PO questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is the full form of NPA in banking?',
          options: ['Non-Performing Asset', 'Non-Payment Account', 'Net Profit Amount', 'National Payment Authority'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'The Reserve Bank of India was established in:',
          options: ['1930', '1935', '1947', '1950'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'What is the current repo rate set by RBI? (Approximate)',
          options: ['4.5%', '5.5%', '6.5%', '7.5%'],
          correctAnswer: 2
        },
        {
          id: 'q4',
          question: 'Which is the largest public sector bank in India?',
          options: ['SBI', 'PNB', 'BOI', 'Canara Bank'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'What does KYC stand for in banking?',
          options: ['Know Your Customer', 'Keep Your Cash', 'Key Your Code', 'Know Your Currency'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'The minimum age to open a savings account is:',
          options: ['16 years', '18 years', '21 years', 'No minimum'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What is the full form of RTGS?',
          options: ['Real Time Gross Settlement', 'Real Time Government System', 'Rapid Transfer Gateway System', 'Real Time Global Service'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'Which committee recommended the formation of NABARD?',
          options: ['Narasimham Committee', 'Shivaraman Committee', 'Rangarajan Committee', 'Bimal Jalan Committee'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'What is the maximum deposit insurance coverage per account?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakhs', 'Rs. 5 lakhs', 'Rs. 10 lakhs'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'The headquarters of IBPS is located in:',
          options: ['Mumbai', 'Delhi', 'Pune', 'Bangalore'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'What is the maximum deposit insurance coverage per depositor per bank?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakhs', 'Rs. 5 lakhs', 'Rs. 10 lakhs'],
          correctAnswer: 2
        },
        {
          id: 'q12',
          question: 'Which is the largest private sector bank in India?',
          options: ['HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'What does CRR stand for?',
          options: ['Cash Reserve Ratio', 'Credit Reserve Ratio', 'Currency Reserve Ratio', 'Capital Reserve Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'The minimum age to open a fixed deposit account is:',
          options: ['16 years', '18 years', '21 years', 'No minimum'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'What is the full form of NEFT?',
          options: ['National Electronic Funds Transfer', 'National Economic Financial Transfer', 'New Electronic Financial Transaction', 'National Electronic Financial Technology'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'Which committee recommended the formation of NABARD?',
          options: ['Narasimham Committee', 'Shivaraman Committee', 'Rangarajan Committee', 'Bimal Jalan Committee'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'The minimum balance required for a zero balance account is:',
          options: ['Rs. 0', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'What is the full form of IMPS?',
          options: ['Immediate Payment Service', 'Indian Mobile Payment System', 'Instant Money Payment Service', 'Interbank Mobile Payment Service'],
          correctAnswer: 3
        },
        {
          id: 'q19',
          question: 'The validity period of a demand draft is:',
          options: ['3 months', '6 months', '1 year', '3 years'],
          correctAnswer: 3
        },
        {
          id: 'q20',
          question: 'Which bank was the first to introduce ATM in India?',
          options: ['SBI', 'HSBC', 'ICICI', 'HDFC'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the full form of CASA in banking?',
          options: ['Current Account Savings Account', 'Cash Account Savings Account', 'Credit Account Savings Account', 'Customer Account Savings Account'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Which is the base rate for loans in Indian banks?',
          options: ['Repo Rate', 'Reverse Repo Rate', 'Bank Rate', 'MCLR'],
          correctAnswer: 3
        },
        {
          id: 'q23',
          question: 'What is the maximum deposit insurance coverage per depositor per bank?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'Which committee recommended the establishment of Regional Rural Banks?',
          options: ['Narasimham Committee', 'Rangarajan Committee', 'Malegam Committee', 'Bhandari Committee'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'What is the full form of CRR?',
          options: ['Cash Reserve Ratio', 'Credit Reserve Ratio', 'Currency Reserve Ratio', 'Capital Reserve Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'Which is the oldest bank in India?',
          options: ['SBI', 'Bank of Baroda', 'Allahabad Bank', 'Punjab National Bank'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'What is the full form of SLR?',
          options: ['Statutory Liquidity Ratio', 'Standard Liquidity Ratio', 'System Liquidity Ratio', 'Secured Liquidity Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Which bank introduced the first credit card in India?',
          options: ['SBI', 'HDFC', 'ICICI', 'Central Bank'],
          correctAnswer: 3
        },
        {
          id: 'q29',
          question: 'What is the minimum capital requirement for a new bank in India?',
          options: ['Rs. 100 crore', 'Rs. 500 crore', 'Rs. 1000 crore', 'Rs. 2000 crore'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which is the largest private sector bank in India?',
          options: ['HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'What is the full form of NEFT?',
          options: ['National Electronic Funds Transfer', 'National Electronic Financial Transfer', 'National Electronic Fund Transaction', 'National Electronic Financial Transaction'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'Which bank was the first to introduce internet banking in India?',
          options: ['SBI', 'ICICI', 'HDFC', 'Axis'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'What is the maximum tenure for a fixed deposit in Indian banks?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which is the regulator for cooperative banks in India?',
          options: ['RBI', 'NABARD', 'State Governments', 'Both A and C'],
          correctAnswer: 3
        },
        {
          id: 'q35',
          question: 'What is the full form of UPI?',
          options: ['Unified Payment Interface', 'Universal Payment Interface', 'United Payment Interface', 'Unique Payment Interface'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which bank introduced the first mobile banking service in India?',
          options: ['SBI', 'ICICI', 'HDFC', 'Axis'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'What is the minimum age to open a savings account in India?',
          options: ['10 years', '12 years', '14 years', '18 years'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Which is the largest bank in the world by assets?',
          options: ['ICBC', 'JPMorgan Chase', 'Bank of America', 'Wells Fargo'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'What is the full form of IFSC?',
          options: ['Indian Financial System Code', 'International Financial System Code', 'Indian Financial Service Code', 'International Financial Service Code'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Which bank was the first to introduce core banking solution in India?',
          options: ['SBI', 'ICICI', 'HDFC', 'Axis'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is the full form of CIBIL?',
          options: ['Credit Information Bureau India Limited', 'Credit Information Bureau of India Limited', 'Credit Information Board India Limited', 'Credit Information Board of India Limited'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'Which is the minimum capital requirement for a new private bank in India?',
          options: ['Rs. 200 crore', 'Rs. 500 crore', 'Rs. 1000 crore', 'Rs. 2000 crore'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'What is the full form of NPCI?',
          options: ['National Payments Corporation of India', 'National Payment Corporation of India', 'National Payments Council of India', 'National Payment Council of India'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'Which is the maximum amount for a single NEFT transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q45',
          question: 'What is the full form of IMPS?',
          options: ['Immediate Payment Service', 'Instant Money Payment Service', 'Immediate Money Payment System', 'Instant Payment Service'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'Which is the minimum amount for a single RTGS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'What is the full form of AEPS?',
          options: ['Aadhaar Enabled Payment System', 'Aadhaar Enabled Payment Service', 'Aadhaar Electronic Payment System', 'Aadhaar Electronic Payment Service'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Which is the maximum amount for a single IMPS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'What is the full form of BBPS?',
          options: ['Bharat Bill Payment System', 'Bharat Bill Payment Service', 'Bharat Bill Processing System', 'Bharat Bill Processing Service'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'Which is the minimum balance for a basic savings account?',
          options: ['Rs. 0', 'Rs. 100', 'Rs. 500', 'Rs. 1000'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'What is the full form of CTS?',
          options: ['Cheque Truncation System', 'Cheque Transaction System', 'Cheque Transfer System', 'Cheque Transmission System'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'Which is the maximum amount for a single UPI transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'What is the full form of PPI?',
          options: ['Prepaid Payment Instrument', 'Prepaid Payment Interface', 'Prepaid Payment Institution', 'Prepaid Payment Investment'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'Which is the minimum age to open a savings account?',
          options: ['10 years', '12 years', '14 years', '18 years'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'What is the full form of WMA?',
          options: ['Ways and Means Advance', 'Ways and Means Account', 'Ways and Means Agreement', 'Ways and Means Authority'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'Which is the maximum amount for a single cash deposit without PAN?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 2
        },
        {
          id: 'q57',
          question: 'What is the full form of LCR?',
          options: ['Liquidity Coverage Ratio', 'Liquidity Coverage Rate', 'Liquidity Capital Ratio', 'Liquidity Capital Rate'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'Which is the minimum amount for a fixed deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the full form of NSFR?',
          options: ['Net Stable Funding Ratio', 'Net Stable Funding Rate', 'Net Stable Finance Ratio', 'Net Stable Finance Rate'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'Which is the maximum amount for a single cash withdrawal without reporting?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 2
        },
        {
          id: 'q61',
          question: 'What is the full form of CAR?',
          options: ['Capital Adequacy Ratio', 'Capital Adequacy Rate', 'Capital Asset Ratio', 'Capital Asset Rate'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'Which is the minimum capital adequacy ratio required for banks?',
          options: ['8%', '9%', '10%', '11%'],
          correctAnswer: 1
        },
        {
          id: 'q63',
          question: 'What is the full form of BASEL?',
          options: ['Bank for International Settlements', 'Banking Accord for Settlement and Exchange', 'Banking Agreement for Settlement and Exchange', 'Banking Accord for Settlement and Exchange'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'Which is the maximum tenure for a fixed deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q65',
          question: 'What is the full form of OTC?',
          options: ['Over The Counter', 'Over The Cash', 'Over The Credit', 'Over The Currency'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'Which is the minimum amount for a recurring deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'What is the full form of LIBOR?',
          options: ['London Interbank Offered Rate', 'London Interbank Operating Rate', 'London Interbank Official Rate', 'London Interbank Opening Rate'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'Which is the maximum amount for a single PPF deposit per year?',
          options: ['Rs. 1 lakh', 'Rs. 1.5 lakh', 'Rs. 2 lakh', 'Rs. 2.5 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q69',
          question: 'What is the full form of MCLR?',
          options: ['Marginal Cost of Funds Based Lending Rate', 'Marginal Cost of Funds Based Loan Rate', 'Marginal Cost of Funds Based Lending Ratio', 'Marginal Cost of Funds Based Loan Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'Which is the minimum amount for a single PPF deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 1
        },
        {
          id: 'q71',
          question: 'What is the full form of ECS?',
          options: ['Electronic Clearing Service', 'Electronic Clearing System', 'Electronic Cash Service', 'Electronic Cash System'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'Which is the maximum amount for a single cash transaction without reporting?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 2
        },
        {
          id: 'q73',
          question: 'What is the full form of CBS?',
          options: ['Core Banking Solution', 'Core Banking System', 'Central Banking Solution', 'Central Banking System'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'Which is the minimum amount for a single NSC purchase?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the full form of DICGC?',
          options: ['Deposit Insurance and Credit Guarantee Corporation', 'Deposit Insurance and Credit Guarantee Company', 'Deposit Insurance and Credit Guarantee Council', 'Deposit Insurance and Credit Guarantee Committee'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'Which is the maximum amount insured by DICGC per depositor?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 2
        },
        {
          id: 'q77',
          question: 'What is the full form of SARFAESI?',
          options: ['Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Investment', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Income', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Insurance'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'Which is the minimum amount for a single Kisan Vikas Patra purchase?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'What is the full form of FCNR?',
          options: ['Foreign Currency Non-Resident', 'Foreign Currency Non-Repatriable', 'Foreign Currency Non-Refundable', 'Foreign Currency Non-Redeemable'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'Which is the maximum amount for a single FCNR deposit?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'What is the full form of NRE?',
          options: ['Non-Resident External', 'Non-Resident Exchange', 'Non-Resident Export', 'Non-Resident External'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'Which is the minimum amount for a single NRE deposit?',
          options: ['Rs. 10,000', 'Rs. 25,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 1
        },
        {
          id: 'q83',
          question: 'What is the full form of NRO?',
          options: ['Non-Resident Ordinary', 'Non-Resident Overseas', 'Non-Resident Official', 'Non-Resident Operational'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'Which is the maximum amount for a single NRO deposit?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the full form of FEMA?',
          options: ['Foreign Exchange Management Act', 'Foreign Exchange Management Authority', 'Foreign Exchange Management Agency', 'Foreign Exchange Management Association'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'Which is the minimum amount for a single FCNR deposit?',
          options: ['Rs. 10,000', 'Rs. 25,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 1
        },
        {
          id: 'q87',
          question: 'What is the full form of LAF?',
          options: ['Liquidity Adjustment Facility', 'Liquidity Allocation Facility', 'Liquidity Adjustment Fund', 'Liquidity Allocation Fund'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'Which is the maximum amount for a single LAF transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q89',
          question: 'What is the full form of MSF?',
          options: ['Marginal Standing Facility', 'Marginal Standing Fund', 'Marginal Standing Framework', 'Marginal Standing Finance'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'Which is the maximum amount for a single MSF transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'What is the full form of NEFT?',
          options: ['National Electronic Funds Transfer', 'National Electronic Financial Transfer', 'National Electronic Fund Transfer', 'National Electronic Finance Transfer'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'Which is the minimum amount for a single NEFT transaction?',
          options: ['Rs. 1', 'Rs. 10', 'Rs. 100', 'Rs. 1000'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'What is the full form of IMPS?',
          options: ['Immediate Payment Service', 'Instant Payment Service', 'Immediate Payment System', 'Instant Payment System'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'Which is the maximum amount for a single IMPS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 1
        },
        {
          id: 'q95',
          question: 'What is the full form of AEPS?',
          options: ['Aadhaar Enabled Payment System', 'Aadhaar Enabled Payment Service', 'Aadhaar Enabled Payment Scheme', 'Aadhaar Enabled Payment Solution'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'Which is the maximum amount for a single AEPS transaction?',
          options: ['Rs. 5,000', 'Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000'],
          correctAnswer: 1
        },
        {
          id: 'q97',
          question: 'What is the full form of BHIM?',
          options: ['Bharat Interface for Money', 'Bharat Interface for Mobile', 'Bharat Interface for Money Transfer', 'Bharat Interface for Mobile Transfer'],
          correctAnswer: 1
        },
        {
          id: 'q98',
          question: 'Which is the maximum amount for a single BHIM transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 1
        },
        {
          id: 'q99',
          question: 'What is the full form of NPCI?',
          options: ['National Payments Corporation of India', 'National Payment Corporation of India', 'National Payments Company of India', 'National Payment Company of India'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'Which is the maximum amount for a single NPCI transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q101',
          question: 'What is the full form of CTS?',
          options: ['Cheque Truncation System', 'Cheque Transfer System', 'Cheque Transaction System', 'Cheque Transmission System'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'Which is the maximum amount for a single CTS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q103',
          question: 'What is the full form of MICR?',
          options: ['Magnetic Ink Character Recognition', 'Magnetic Ink Character Reader', 'Magnetic Ink Code Recognition', 'Magnetic Ink Code Reader'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'Which is the maximum amount for a single MICR transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q105',
          question: 'What is the full form of IFSC?',
          options: ['Indian Financial System Code', 'Indian Financial Service Code', 'Indian Financial System Character', 'Indian Financial Service Character'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'Which is the maximum amount for a single IFSC transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q107',
          question: 'What is the full form of SWIFT?',
          options: ['Society for Worldwide Interbank Financial Telecommunication', 'Society for Worldwide Interbank Financial Transfer', 'Society for Worldwide Interbank Financial Transaction', 'Society for Worldwide Interbank Financial Transmission'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'Which is the maximum amount for a single SWIFT transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q109',
          question: 'What is the full form of CHIPS?',
          options: ['Clearing House Interbank Payments System', 'Clearing House Interbank Payment System', 'Clearing House Interbank Payments Service', 'Clearing House Interbank Payment Service'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'Which is the maximum amount for a single CHIPS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q111',
          question: 'What is the full form of FEDWIRE?',
          options: ['Federal Reserve Wire Network', 'Federal Reserve Wire Network System', 'Federal Reserve Wire Network Service', 'Federal Reserve Wire Network Transfer'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'Which is the maximum amount for a single FEDWIRE transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q113',
          question: 'What is the full form of TARGET?',
          options: ['Trans-European Automated Real-time Gross Settlement Express Transfer', 'Trans-European Automated Real-time Gross Settlement Express Transaction', 'Trans-European Automated Real-time Gross Settlement Express Transmission', 'Trans-European Automated Real-time Gross Settlement Express Transfer System'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'Which is the maximum amount for a single TARGET transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q115',
          question: 'What is the full form of CHAPS?',
          options: ['Clearing House Automated Payment System', 'Clearing House Automated Payment Service', 'Clearing House Automated Payment Scheme', 'Clearing House Automated Payment Solution'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'Which is the maximum amount for a single CHAPS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q117',
          question: 'What is the full form of BACS?',
          options: ['Bankers\' Automated Clearing Services', 'Bankers\' Automated Clearing System', 'Bankers\' Automated Clearing Service', 'Bankers\' Automated Clearing Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'Which is the maximum amount for a single BACS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q119',
          question: 'What is the full form of SEPA?',
          options: ['Single Euro Payments Area', 'Single Euro Payment Area', 'Single Euro Payments Area System', 'Single Euro Payment Area System'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'Which is the maximum amount for a single SEPA transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q121',
          question: 'What is the full form of ACH?',
          options: ['Automated Clearing House', 'Automated Clearing House System', 'Automated Clearing House Service', 'Automated Clearing House Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'Which is the maximum amount for a single ACH transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q123',
          question: 'What is the full form of EFT?',
          options: ['Electronic Funds Transfer', 'Electronic Fund Transfer', 'Electronic Financial Transfer', 'Electronic Finance Transfer'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'Which is the maximum amount for a single EFT transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q125',
          question: 'What is the full form of WIRE?',
          options: ['Wire Transfer', 'Wire Transaction', 'Wire Transmission', 'Wire Transfer System'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'Which is the maximum amount for a single WIRE transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q127',
          question: 'What is the full form of GIRO?',
          options: ['General Interbank Recurring Order', 'General Interbank Recurring Order System', 'General Interbank Recurring Order Service', 'General Interbank Recurring Order Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'Which is the maximum amount for a single GIRO transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q129',
          question: 'What is the full form of BPAY?',
          options: ['Bill Payment', 'Bill Payment System', 'Bill Payment Service', 'Bill Payment Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'Which is the maximum amount for a single BPAY transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q131',
          question: 'What is the full form of POLi?',
          options: ['Payment Online', 'Payment Online System', 'Payment Online Service', 'Payment Online Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'Which is the maximum amount for a single POLi transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q133',
          question: 'What is the full form of BECS?',
          options: ['Bulk Electronic Clearing System', 'Bulk Electronic Clearing Service', 'Bulk Electronic Clearing Scheme', 'Bulk Electronic Clearing Solution'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'Which is the maximum amount for a single BECS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q135',
          question: 'What is the full form of BPAY?',
          options: ['Bill Payment', 'Bill Payment System', 'Bill Payment Service', 'Bill Payment Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'Which is the maximum amount for a single BPAY transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q137',
          question: 'What is the full form of EFTPOS?',
          options: ['Electronic Funds Transfer at Point of Sale', 'Electronic Fund Transfer at Point of Sale', 'Electronic Financial Transfer at Point of Sale', 'Electronic Finance Transfer at Point of Sale'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'Which is the maximum amount for a single EFTPOS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q139',
          question: 'What is the full form of EMV?',
          options: ['Europay, Mastercard, and Visa', 'Europay, Mastercard, and Visa System', 'Europay, Mastercard, and Visa Service', 'Europay, Mastercard, and Visa Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'Which is the maximum amount for a single EMV transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q141',
          question: 'What is the full form of NFC?',
          options: ['Near Field Communication', 'Near Field Communication System', 'Near Field Communication Service', 'Near Field Communication Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'Which is the maximum amount for a single NFC transaction?',
          options: ['Rs. 1,000', 'Rs. 2,000', 'Rs. 5,000', 'Rs. 10,000'],
          correctAnswer: 1
        },
        {
          id: 'q143',
          question: 'What is the full form of QR?',
          options: ['Quick Response', 'Quick Response Code', 'Quick Response System', 'Quick Response Service'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'Which is the maximum amount for a single QR transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 1
        },
        {
          id: 'q145',
          question: 'What is the full form of POS?',
          options: ['Point of Sale', 'Point of Sale System', 'Point of Sale Service', 'Point of Sale Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'Which is the maximum amount for a single POS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q147',
          question: 'What is the full form of ATM?',
          options: ['Automated Teller Machine', 'Automated Teller Machine System', 'Automated Teller Machine Service', 'Automated Teller Machine Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'Which is the maximum amount for a single ATM transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 1
        },
        {
          id: 'q149',
          question: 'What is the full form of CDM?',
          options: ['Cash Deposit Machine', 'Cash Deposit Machine System', 'Cash Deposit Machine Service', 'Cash Deposit Machine Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'Which is the maximum amount for a single CDM transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        }
      ],
      '6': [ // IBPS Clerk questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is the minimum balance required for a basic savings account?',
          options: ['Zero', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'Which document is mandatory for opening a bank account?',
          options: ['PAN Card', 'Aadhaar Card', 'Both A and B', 'Driving License'],
          correctAnswer: 2
        },
        {
          id: 'q3',
          question: 'What is the full form of NEFT?',
          options: ['National Electronic Funds Transfer', 'National Economic Financial Transfer', 'New Electronic Financial Transaction', 'National Electronic Financial Technology'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'The maximum amount that can be withdrawn from ATM per day is typically:',
          options: ['Rs. 20,000', 'Rs. 40,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'What does CASA ratio represent in banking?',
          options: ['Current Account Savings Account', 'Credit Account Savings Account', 'Cash Account Savings Account', 'Corporate Account Savings Account'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'The interest rate on savings account is typically:',
          options: ['2-3%', '4-5%', '6-7%', '8-9%'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'What is the validity period of a cheque?',
          options: ['3 months', '6 months', '1 year', '2 years'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'Which is the oldest bank in India?',
          options: ['SBI', 'Bank of Baroda', 'Allahabad Bank', 'Bank of Hindustan'],
          correctAnswer: 3
        },
        {
          id: 'q9',
          question: 'What does MICR stand for?',
          options: ['Magnetic Ink Character Recognition', 'Magnetic Image Character Recognition', 'Machine Ink Character Recognition', 'Magnetic Input Character Recognition'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'The maximum number of free ATM transactions per month in other bank ATMs is:',
          options: ['3', '5', '10', 'Unlimited'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'What is the minimum balance for a basic savings account?',
          options: ['Zero', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'The interest rate on savings account is typically:',
          options: ['2-3%', '4-5%', '6-7%', '8-9%'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'What is the validity period of a cheque?',
          options: ['3 months', '6 months', '1 year', '2 years'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'Which is the oldest bank in India?',
          options: ['SBI', 'Bank of Baroda', 'Allahabad Bank', 'Bank of Hindustan'],
          correctAnswer: 3
        },
        {
          id: 'q15',
          question: 'What does MICR stand for?',
          options: ['Magnetic Ink Character Recognition', 'Magnetic Image Character Recognition', 'Machine Ink Character Recognition', 'Magnetic Input Character Recognition'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'The maximum amount that can be withdrawn from ATM per day is typically:',
          options: ['Rs. 20,000', 'Rs. 40,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'What does CASA ratio represent in banking?',
          options: ['Current Account Savings Account', 'Credit Account Savings Account', 'Cash Account Savings Account', 'Corporate Account Savings Account'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'Which document is mandatory for opening a bank account?',
          options: ['PAN Card', 'Aadhaar Card', 'Both A and B', 'Driving License'],
          correctAnswer: 2
        },
        {
          id: 'q19',
          question: 'The interest rate on fixed deposits is typically:',
          options: ['2-4%', '5-7%', '8-10%', '10-12%'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'What is the full form of RTGS?',
          options: ['Real Time Gross Settlement', 'Real Time Government System', 'Rapid Transfer Gateway System', 'Real Time Global Service'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'What is the minimum balance for a zero balance savings account?',
          options: ['Rs. 0', 'Rs. 100', 'Rs. 500', 'Rs. 1000'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Which is the maximum amount that can be withdrawn from ATM per day?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 40,000', 'Rs. 50,000'],
          correctAnswer: 2
        },
        {
          id: 'q23',
          question: 'What is the full form of MICR?',
          options: ['Magnetic Ink Character Recognition', 'Magnetic Ink Code Recognition', 'Magnetic Ink Character Reader', 'Magnetic Ink Code Reader'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'Which document is required for KYC compliance?',
          options: ['PAN Card', 'Aadhaar Card', 'Passport', 'Any of the above'],
          correctAnswer: 3
        },
        {
          id: 'q25',
          question: 'What is the interest rate on savings account typically?',
          options: ['2-3%', '3-4%', '4-5%', '5-6%'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which is the maximum number of transactions allowed in a savings account per month?',
          options: ['10', '20', '30', 'Unlimited'],
          correctAnswer: 3
        },
        {
          id: 'q27',
          question: 'What is the full form of IMPS?',
          options: ['Immediate Payment Service', 'Instant Money Payment Service', 'Immediate Money Payment System', 'Instant Payment Service'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Which is the minimum amount for a fixed deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'What is the tenure for a recurring deposit typically?',
          options: ['6 months to 10 years', '1 year to 10 years', '2 years to 10 years', '3 years to 10 years'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'Which is the maximum amount for a cash deposit without PAN?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 2
        },
        {
          id: 'q31',
          question: 'What is the full form of PPF?',
          options: ['Public Provident Fund', 'Private Provident Fund', 'Postal Provident Fund', 'Personal Provident Fund'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'Which is the minimum balance for a current account?',
          options: ['Rs. 0', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q33',
          question: 'What is the maximum amount for a cash withdrawal without reporting?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 2
        },
        {
          id: 'q34',
          question: 'Which is the interest rate on PPF?',
          options: ['6-7%', '7-8%', '8-9%', '9-10%'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'What is the full form of NSC?',
          options: ['National Savings Certificate', 'National Savings Card', 'National Security Certificate', 'National Security Card'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which is the maximum amount for a single NEFT transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q37',
          question: 'What is the minimum age to open a fixed deposit?',
          options: ['10 years', '12 years', '14 years', '18 years'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Which is the maximum tenure for a PPF account?',
          options: ['10 years', '15 years', '20 years', '25 years'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'What is the full form of ACH?',
          options: ['Automated Clearing House', 'Automatic Clearing House', 'Automated Clearing Hub', 'Automatic Clearing Hub'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Which is the minimum amount for a recurring deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'What is the minimum balance for a zero balance savings account?',
          options: ['Rs. 0', 'Rs. 100', 'Rs. 500', 'Rs. 1000'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Which is the maximum amount that can be withdrawn from ATM per day?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 40,000', 'Rs. 50,000'],
          correctAnswer: 2
        },
        {
          id: 'q43',
          question: 'What is the full form of MICR?',
          options: ['Magnetic Ink Character Recognition', 'Magnetic Ink Code Recognition', 'Magnetic Ink Character Reader', 'Magnetic Ink Code Reader'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'Which document is required for KYC compliance?',
          options: ['PAN Card', 'Aadhaar Card', 'Passport', 'Any of the above'],
          correctAnswer: 3
        },
        {
          id: 'q45',
          question: 'What is the interest rate on savings account typically?',
          options: ['2-3%', '3-4%', '4-5%', '5-6%'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'Which is the maximum number of transactions allowed in a savings account per month?',
          options: ['10', '20', '30', 'Unlimited'],
          correctAnswer: 3
        },
        {
          id: 'q47',
          question: 'What is the full form of IMPS?',
          options: ['Immediate Payment Service', 'Instant Money Payment Service', 'Immediate Money Payment System', 'Instant Payment Service'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Which is the minimum amount for a fixed deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What is the tenure for a recurring deposit typically?',
          options: ['6 months to 10 years', '1 year to 10 years', '2 years to 10 years', '3 years to 10 years'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'Which is the maximum amount for a cash deposit without PAN?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 2
        },
        {
          id: 'q51',
          question: 'What is the full form of PPF?',
          options: ['Public Provident Fund', 'Private Provident Fund', 'Postal Provident Fund', 'Personal Provident Fund'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'Which is the minimum balance for a current account?',
          options: ['Rs. 0', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q53',
          question: 'What is the maximum amount for a cash withdrawal without reporting?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 2
        },
        {
          id: 'q54',
          question: 'Which is the interest rate on PPF?',
          options: ['6-7%', '7-8%', '8-9%', '9-10%'],
          correctAnswer: 1
        },
        {
          id: 'q55',
          question: 'What is the full form of NSC?',
          options: ['National Savings Certificate', 'National Savings Card', 'National Security Certificate', 'National Security Card'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'Which is the maximum amount for a single NEFT transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q57',
          question: 'What is the minimum age to open a fixed deposit?',
          options: ['10 years', '12 years', '14 years', '18 years'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'Which is the maximum tenure for a PPF account?',
          options: ['10 years', '15 years', '20 years', '25 years'],
          correctAnswer: 1
        },
        {
          id: 'q59',
          question: 'What is the full form of ACH?',
          options: ['Automated Clearing House', 'Automatic Clearing House', 'Automated Clearing Hub', 'Automatic Clearing Hub'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'Which is the minimum amount for a recurring deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1000', 'Rs. 5000'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the full form of IFSC?',
          options: ['Indian Financial System Code', 'International Financial System Code', 'Indian Financial Service Code', 'International Financial Service Code'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'Which is the maximum amount for a single RTGS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q63',
          question: 'What is the full form of UPI?',
          options: ['Unified Payment Interface', 'Universal Payment Interface', 'United Payment Interface', 'Unique Payment Interface'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'Which is the maximum amount for a single UPI transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'What is the full form of AEPS?',
          options: ['Aadhaar Enabled Payment System', 'Aadhaar Enabled Payment Service', 'Aadhaar Electronic Payment System', 'Aadhaar Electronic Payment Service'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'Which is the maximum amount for a single AEPS transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'What is the full form of BBPS?',
          options: ['Bharat Bill Payment System', 'Bharat Bill Payment Service', 'Bharat Bill Processing System', 'Bharat Bill Processing Service'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'Which is the maximum amount for a single BBPS transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q69',
          question: 'What is the full form of CTS?',
          options: ['Cheque Truncation System', 'Cheque Transaction System', 'Cheque Transfer System', 'Cheque Transmission System'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'Which is the maximum amount for a single cheque transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q71',
          question: 'What is the full form of PPI?',
          options: ['Prepaid Payment Instrument', 'Prepaid Payment Interface', 'Prepaid Payment Institution', 'Prepaid Payment Investment'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'Which is the maximum amount for a single PPI transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What is the full form of WMA?',
          options: ['Ways and Means Advance', 'Ways and Means Account', 'Ways and Means Agreement', 'Ways and Means Authority'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'Which is the maximum amount for a single WMA transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the full form of LCR?',
          options: ['Liquidity Coverage Ratio', 'Liquidity Coverage Rate', 'Liquidity Capital Ratio', 'Liquidity Capital Rate'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'Which is the minimum LCR required for banks?',
          options: ['80%', '90%', '100%', '110%'],
          correctAnswer: 2
        },
        {
          id: 'q77',
          question: 'What is the full form of NSFR?',
          options: ['Net Stable Funding Ratio', 'Net Stable Funding Rate', 'Net Stable Finance Ratio', 'Net Stable Finance Rate'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'Which is the minimum NSFR required for banks?',
          options: ['80%', '90%', '100%', '110%'],
          correctAnswer: 2
        },
        {
          id: 'q79',
          question: 'What is the full form of CAR?',
          options: ['Capital Adequacy Ratio', 'Capital Adequacy Rate', 'Capital Asset Ratio', 'Capital Asset Rate'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'Which is the minimum CAR required for banks?',
          options: ['8%', '9%', '10%', '11%'],
          correctAnswer: 1
        },
        {
          id: 'q81',
          question: 'What is the full form of BASEL?',
          options: ['Bank for International Settlements', 'Banking Accord for Settlement and Exchange', 'Banking Agreement for Settlement and Exchange', 'Banking Accord for Settlement and Exchange'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'Which is the current BASEL framework?',
          options: ['BASEL I', 'BASEL II', 'BASEL III', 'BASEL IV'],
          correctAnswer: 2
        },
        {
          id: 'q83',
          question: 'What is the full form of OTC?',
          options: ['Over The Counter', 'Over The Cash', 'Over The Credit', 'Over The Currency'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'Which is the maximum amount for a single OTC transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q85',
          question: 'What is the full form of LIBOR?',
          options: ['London Interbank Offered Rate', 'London Interbank Operating Rate', 'London Interbank Official Rate', 'London Interbank Opening Rate'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'Which is the maximum amount for a single LIBOR transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What is the full form of MCLR?',
          options: ['Marginal Cost of Funds Based Lending Rate', 'Marginal Cost of Funds Based Loan Rate', 'Marginal Cost of Funds Based Lending Ratio', 'Marginal Cost of Funds Based Loan Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'Which is the maximum amount for a single MCLR transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q89',
          question: 'What is the full form of ECS?',
          options: ['Electronic Clearing Service', 'Electronic Clearing System', 'Electronic Cash Service', 'Electronic Cash System'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'Which is the maximum amount for a single ECS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q91',
          question: 'What is the minimum balance required for a savings account?',
          options: ['Rs. 500', 'Rs. 1,000', 'Rs. 2,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q92',
          question: 'What is the maximum number of transactions allowed per month in a savings account?',
          options: ['10', '20', '30', 'Unlimited'],
          correctAnswer: 3
        },
        {
          id: 'q93',
          question: 'What is the minimum balance required for a current account?',
          options: ['Rs. 5,000', 'Rs. 10,000', 'Rs. 25,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q94',
          question: 'What is the maximum number of transactions allowed per month in a current account?',
          options: ['50', '100', '200', 'Unlimited'],
          correctAnswer: 3
        },
        {
          id: 'q95',
          question: 'What is the minimum balance required for a fixed deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q96',
          question: 'What is the maximum tenure for a fixed deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q97',
          question: 'What is the minimum balance required for a recurring deposit?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q98',
          question: 'What is the maximum tenure for a recurring deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q99',
          question: 'What is the minimum balance required for a PPF account?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Rs. 5,000'],
          correctAnswer: 1
        },
        {
          id: 'q100',
          question: 'What is the maximum amount that can be deposited in a PPF account per year?',
          options: ['Rs. 1 lakh', 'Rs. 1.5 lakh', 'Rs. 2 lakh', 'Rs. 2.5 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q101',
          question: 'What is the minimum balance required for a Sukanya Samriddhi account?',
          options: ['Rs. 100', 'Rs. 250', 'Rs. 500', 'Rs. 1,000'],
          correctAnswer: 1
        },
        {
          id: 'q102',
          question: 'What is the maximum amount that can be deposited in a Sukanya Samriddhi account per year?',
          options: ['Rs. 1 lakh', 'Rs. 1.5 lakh', 'Rs. 2 lakh', 'Rs. 2.5 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q103',
          question: 'What is the minimum balance required for a Senior Citizen Savings Scheme account?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Rs. 25,000'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'What is the maximum amount that can be deposited in a Senior Citizen Savings Scheme account?',
          options: ['Rs. 5 lakh', 'Rs. 10 lakh', 'Rs. 15 lakh', 'Rs. 20 lakh'],
          correctAnswer: 2
        },
        {
          id: 'q105',
          question: 'What is the minimum balance required for a Kisan Vikas Patra?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Rs. 5,000'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is the maximum amount that can be deposited in a Kisan Vikas Patra?',
          options: ['Rs. 5 lakh', 'Rs. 10 lakh', 'Rs. 15 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q107',
          question: 'What is the minimum balance required for a National Savings Certificate?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Rs. 5,000'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is the maximum amount that can be deposited in a National Savings Certificate?',
          options: ['Rs. 5 lakh', 'Rs. 10 lakh', 'Rs. 15 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q109',
          question: 'What is the minimum balance required for a Public Provident Fund account?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Rs. 5,000'],
          correctAnswer: 1
        },
        {
          id: 'q110',
          question: 'What is the maximum amount that can be deposited in a Public Provident Fund account per year?',
          options: ['Rs. 1 lakh', 'Rs. 1.5 lakh', 'Rs. 2 lakh', 'Rs. 2.5 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q111',
          question: 'What is the minimum balance required for a Mahila Samman Savings Certificate?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Rs. 5,000'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'What is the maximum amount that can be deposited in a Mahila Samman Savings Certificate?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q113',
          question: 'What is the minimum balance required for a Monthly Income Scheme account?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Rs. 25,000'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'What is the maximum amount that can be deposited in a Monthly Income Scheme account?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 3 lakh', 'Rs. 4.5 lakh'],
          correctAnswer: 3
        },
        {
          id: 'q115',
          question: 'What is the minimum balance required for a Recurring Deposit account?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q116',
          question: 'What is the maximum tenure for a Recurring Deposit account?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q117',
          question: 'What is the minimum balance required for a Term Deposit account?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q118',
          question: 'What is the maximum tenure for a Term Deposit account?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q119',
          question: 'What is the minimum balance required for a Flexi Deposit account?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q120',
          question: 'What is the maximum tenure for a Flexi Deposit account?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q121',
          question: 'What is the minimum balance required for a Tax Saver Fixed Deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Rs. 25,000'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'What is the maximum amount that can be deposited in a Tax Saver Fixed Deposit?',
          options: ['Rs. 1 lakh', 'Rs. 1.5 lakh', 'Rs. 2 lakh', 'Rs. 2.5 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q123',
          question: 'What is the minimum balance required for a Senior Citizen Fixed Deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q124',
          question: 'What is the maximum tenure for a Senior Citizen Fixed Deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q125',
          question: 'What is the minimum balance required for a NRI Fixed Deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q126',
          question: 'What is the maximum tenure for a NRI Fixed Deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q127',
          question: 'What is the minimum balance required for a FCNR Fixed Deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q128',
          question: 'What is the maximum tenure for a FCNR Fixed Deposit?',
          options: ['1 year', '3 years', '5 years', '10 years'],
          correctAnswer: 2
        },
        {
          id: 'q129',
          question: 'What is the minimum balance required for a NRE Fixed Deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q130',
          question: 'What is the maximum tenure for a NRE Fixed Deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q131',
          question: 'What is the minimum balance required for a NRO Fixed Deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q132',
          question: 'What is the maximum tenure for a NRO Fixed Deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q133',
          question: 'What is the minimum balance required for a Sweep-in Fixed Deposit?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q134',
          question: 'What is the maximum tenure for a Sweep-in Fixed Deposit?',
          options: ['5 years', '10 years', '15 years', '20 years'],
          correctAnswer: 1
        },
        {
          id: 'q135',
          question: 'What is the minimum balance required for a Systematic Investment Plan?',
          options: ['Rs. 100', 'Rs. 500', 'Rs. 1,000', 'Varies by scheme'],
          correctAnswer: 3
        },
        {
          id: 'q136',
          question: 'What is the maximum amount that can be invested in a Systematic Investment Plan per month?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q137',
          question: 'What is the minimum balance required for a Systematic Transfer Plan?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by scheme'],
          correctAnswer: 3
        },
        {
          id: 'q138',
          question: 'What is the maximum amount that can be transferred in a Systematic Transfer Plan per month?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q139',
          question: 'What is the minimum balance required for a Systematic Withdrawal Plan?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by scheme'],
          correctAnswer: 3
        },
        {
          id: 'q140',
          question: 'What is the maximum amount that can be withdrawn in a Systematic Withdrawal Plan per month?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q141',
          question: 'What is the minimum balance required for a Unit Linked Insurance Plan?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by plan'],
          correctAnswer: 3
        },
        {
          id: 'q142',
          question: 'What is the maximum amount that can be invested in a Unit Linked Insurance Plan per year?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q143',
          question: 'What is the minimum balance required for a Pension Plan?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by plan'],
          correctAnswer: 3
        },
        {
          id: 'q144',
          question: 'What is the maximum amount that can be invested in a Pension Plan per year?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q145',
          question: 'What is the minimum balance required for a Health Insurance Plan?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by plan'],
          correctAnswer: 3
        },
        {
          id: 'q146',
          question: 'What is the maximum coverage amount for a Health Insurance Plan?',
          options: ['Rs. 1 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh', 'Varies by plan'],
          correctAnswer: 3
        },
        {
          id: 'q147',
          question: 'What is the minimum balance required for a Life Insurance Plan?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by plan'],
          correctAnswer: 3
        },
        {
          id: 'q148',
          question: 'What is the maximum coverage amount for a Life Insurance Plan?',
          options: ['Rs. 1 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh', 'Varies by plan'],
          correctAnswer: 3
        },
        {
          id: 'q149',
          question: 'What is the minimum balance required for a Term Insurance Plan?',
          options: ['Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000', 'Varies by plan'],
          correctAnswer: 3
        },
        {
          id: 'q150',
          question: 'What is the maximum coverage amount for a Term Insurance Plan?',
          options: ['Rs. 1 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh', 'Varies by plan'],
          correctAnswer: 3
        }
      ],
      '7': [ // RBI Grade A questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'Who is the current Governor of RBI?',
          options: ['Shaktikanta Das', 'Urjit Patel', 'Raghuram Rajan', 'D. Subbarao'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'The Reserve Bank of India Act was passed in:',
          options: ['1934', '1935', '1947', '1950'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'What is the main function of RBI?',
          options: ['Currency Issuance', 'Monetary Policy', 'Banking Regulation', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q4',
          question: 'RBI was nationalized in:',
          options: ['1947', '1949', '1951', '1955'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'What is the full form of MPC?',
          options: ['Monetary Policy Committee', 'Monetary Planning Committee', 'Money Policy Council', 'Monetary Planning Council'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'The headquarters of RBI is located in:',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What is the reverse repo rate?',
          options: ['Rate at which RBI borrows from banks', 'Rate at which banks borrow from RBI', 'Rate at which banks lend to customers', 'Rate of inflation'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'How many members are there in the Monetary Policy Committee?',
          options: ['4', '5', '6', '7'],
          correctAnswer: 2
        },
        {
          id: 'q9',
          question: 'What is the minimum capital requirement for a new bank in India?',
          options: ['Rs. 100 crores', 'Rs. 500 crores', 'Rs. 1000 crores', 'Rs. 2000 crores'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'The currency notes are printed at:',
          options: ['RBI', 'Security Printing and Minting Corporation', 'Government Press', 'Private Printing Press'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'What is the current repo rate set by RBI? (Approximate)',
          options: ['4.5%', '5.5%', '6.5%', '7.5%'],
          correctAnswer: 2
        },
        {
          id: 'q12',
          question: 'How many members are there in the Monetary Policy Committee?',
          options: ['4', '5', '6', '7'],
          correctAnswer: 2
        },
        {
          id: 'q13',
          question: 'What is the minimum capital requirement for a new bank in India?',
          options: ['Rs. 100 crores', 'Rs. 500 crores', 'Rs. 1000 crores', 'Rs. 2000 crores'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'RBI was nationalized in:',
          options: ['1947', '1949', '1951', '1955'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'What is the full form of MPC?',
          options: ['Monetary Policy Committee', 'Monetary Planning Committee', 'Money Policy Council', 'Monetary Planning Council'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'The headquarters of RBI is located in:',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'What is the reverse repo rate?',
          options: ['Rate at which RBI borrows from banks', 'Rate at which banks borrow from RBI', 'Rate at which banks lend to customers', 'Rate of inflation'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'Who is the current Governor of RBI?',
          options: ['Shaktikanta Das', 'Urjit Patel', 'Raghuram Rajan', 'D. Subbarao'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'The Reserve Bank of India Act was passed in:',
          options: ['1934', '1935', '1947', '1950'],
          correctAnswer: 0
        },
        {
          id: 'q20',
          question: 'What is the main function of RBI?',
          options: ['Currency Issuance', 'Monetary Policy', 'Banking Regulation', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q21',
          question: 'What is the full form of MPC?',
          options: ['Monetary Policy Committee', 'Monetary Planning Committee', 'Monetary Policy Council', 'Monetary Planning Council'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Which is the current Governor of RBI?',
          options: ['Raghuram Rajan', 'Urjit Patel', 'Shaktikanta Das', 'D. Subbarao'],
          correctAnswer: 2
        },
        {
          id: 'q23',
          question: 'What is the full form of OMO?',
          options: ['Open Market Operations', 'Open Market Options', 'Open Market Orders', 'Open Market Opportunities'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'Which is the policy rate used by RBI to control inflation?',
          options: ['Repo Rate', 'Reverse Repo Rate', 'Bank Rate', 'CRR'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'What is the full form of LAF?',
          options: ['Liquidity Adjustment Facility', 'Liquidity Allocation Facility', 'Liquidity Adjustment Fund', 'Liquidity Allocation Fund'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'Which is the minimum capital requirement for a bank in India?',
          options: ['Rs. 100 crore', 'Rs. 500 crore', 'Rs. 1000 crore', 'Rs. 2000 crore'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'What is the full form of MSF?',
          options: ['Marginal Standing Facility', 'Marginal Standing Fund', 'Marginal Standing Framework', 'Marginal Standing Finance'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Which is the inflation target set by RBI?',
          options: ['2-4%', '3-5%', '4-6%', '5-7%'],
          correctAnswer: 2
        },
        {
          id: 'q29',
          question: 'What is the full form of G-Sec?',
          options: ['Government Securities', 'Government Sector', 'Government Service', 'Government System'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'Which is the maximum amount for a single RTGS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q31',
          question: 'What is the full form of FCNR?',
          options: ['Foreign Currency Non-Resident', 'Foreign Currency Non-Repatriable', 'Foreign Currency Non-Refundable', 'Foreign Currency Non-Redeemable'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'Which is the minimum CRR maintained by banks?',
          options: ['2%', '3%', '4%', '5%'],
          correctAnswer: 2
        },
        {
          id: 'q33',
          question: 'What is the full form of SARFAESI?',
          options: ['Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Investment', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Income', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Insurance'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'Which is the maximum SLR maintained by banks?',
          options: ['15%', '18%', '20%', '25%'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'What is the full form of DICGC?',
          options: ['Deposit Insurance and Credit Guarantee Corporation', 'Deposit Insurance and Credit Guarantee Company', 'Deposit Insurance and Credit Guarantee Council', 'Deposit Insurance and Credit Guarantee Committee'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which is the policy rate corridor used by RBI?',
          options: ['Repo Rate ± 0.25%', 'Repo Rate ± 0.50%', 'Repo Rate ± 0.75%', 'Repo Rate ± 1%'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'What is the full form of NDTL?',
          options: ['Net Demand and Time Liabilities', 'Net Demand and Time Loans', 'Net Demand and Time Liquidity', 'Net Demand and Time Leverage'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Which is the minimum amount for a single RTGS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'What is the full form of FEMA?',
          options: ['Foreign Exchange Management Act', 'Foreign Exchange Management Authority', 'Foreign Exchange Management Agency', 'Foreign Exchange Management Association'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Which is the maximum amount insured by DICGC per depositor?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 2
        },
        {
          id: 'q41',
          question: 'What is the full form of MPC?',
          options: ['Monetary Policy Committee', 'Monetary Planning Committee', 'Monetary Policy Council', 'Monetary Planning Council'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Which is the current Governor of RBI?',
          options: ['Raghuram Rajan', 'Urjit Patel', 'Shaktikanta Das', 'D. Subbarao'],
          correctAnswer: 2
        },
        {
          id: 'q43',
          question: 'What is the full form of OMO?',
          options: ['Open Market Operations', 'Open Market Options', 'Open Market Orders', 'Open Market Opportunities'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'Which is the policy rate used by RBI to control inflation?',
          options: ['Repo Rate', 'Reverse Repo Rate', 'Bank Rate', 'CRR'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What is the full form of LAF?',
          options: ['Liquidity Adjustment Facility', 'Liquidity Allocation Facility', 'Liquidity Adjustment Fund', 'Liquidity Allocation Fund'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'Which is the minimum capital requirement for a bank in India?',
          options: ['Rs. 100 crore', 'Rs. 500 crore', 'Rs. 1000 crore', 'Rs. 2000 crore'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'What is the full form of MSF?',
          options: ['Marginal Standing Facility', 'Marginal Standing Fund', 'Marginal Standing Framework', 'Marginal Standing Finance'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Which is the inflation target set by RBI?',
          options: ['2-4%', '3-5%', '4-6%', '5-7%'],
          correctAnswer: 2
        },
        {
          id: 'q49',
          question: 'What is the full form of G-Sec?',
          options: ['Government Securities', 'Government Sector', 'Government Service', 'Government System'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'Which is the maximum amount for a single RTGS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q51',
          question: 'What is the full form of FCNR?',
          options: ['Foreign Currency Non-Resident', 'Foreign Currency Non-Repatriable', 'Foreign Currency Non-Refundable', 'Foreign Currency Non-Redeemable'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'Which is the minimum CRR maintained by banks?',
          options: ['2%', '3%', '4%', '5%'],
          correctAnswer: 2
        },
        {
          id: 'q53',
          question: 'What is the full form of SARFAESI?',
          options: ['Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Investment', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Income', 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Insurance'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'Which is the maximum SLR maintained by banks?',
          options: ['15%', '18%', '20%', '25%'],
          correctAnswer: 1
        },
        {
          id: 'q55',
          question: 'What is the full form of DICGC?',
          options: ['Deposit Insurance and Credit Guarantee Corporation', 'Deposit Insurance and Credit Guarantee Company', 'Deposit Insurance and Credit Guarantee Council', 'Deposit Insurance and Credit Guarantee Committee'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'Which is the policy rate corridor used by RBI?',
          options: ['Repo Rate ± 0.25%', 'Repo Rate ± 0.50%', 'Repo Rate ± 0.75%', 'Repo Rate ± 1%'],
          correctAnswer: 1
        },
        {
          id: 'q57',
          question: 'What is the full form of NDTL?',
          options: ['Net Demand and Time Liabilities', 'Net Demand and Time Loans', 'Net Demand and Time Liquidity', 'Net Demand and Time Leverage'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'Which is the minimum amount for a single RTGS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the full form of FEMA?',
          options: ['Foreign Exchange Management Act', 'Foreign Exchange Management Authority', 'Foreign Exchange Management Agency', 'Foreign Exchange Management Association'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'Which is the maximum amount insured by DICGC per depositor?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 2
        },
        {
          id: 'q61',
          question: 'What is the full form of WMA?',
          options: ['Ways and Means Advance', 'Ways and Means Account', 'Ways and Means Agreement', 'Ways and Means Authority'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'Which is the maximum amount for a single WMA transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'What is the full form of LCR?',
          options: ['Liquidity Coverage Ratio', 'Liquidity Coverage Rate', 'Liquidity Capital Ratio', 'Liquidity Capital Rate'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'Which is the minimum LCR required for banks?',
          options: ['80%', '90%', '100%', '110%'],
          correctAnswer: 2
        },
        {
          id: 'q65',
          question: 'What is the full form of NSFR?',
          options: ['Net Stable Funding Ratio', 'Net Stable Funding Rate', 'Net Stable Finance Ratio', 'Net Stable Finance Rate'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'Which is the minimum NSFR required for banks?',
          options: ['80%', '90%', '100%', '110%'],
          correctAnswer: 2
        },
        {
          id: 'q67',
          question: 'What is the full form of CAR?',
          options: ['Capital Adequacy Ratio', 'Capital Adequacy Rate', 'Capital Asset Ratio', 'Capital Asset Rate'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'Which is the minimum CAR required for banks?',
          options: ['8%', '9%', '10%', '11%'],
          correctAnswer: 1
        },
        {
          id: 'q69',
          question: 'What is the full form of BASEL?',
          options: ['Bank for International Settlements', 'Banking Accord for Settlement and Exchange', 'Banking Agreement for Settlement and Exchange', 'Banking Accord for Settlement and Exchange'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'Which is the current BASEL framework?',
          options: ['BASEL I', 'BASEL II', 'BASEL III', 'BASEL IV'],
          correctAnswer: 2
        },
        {
          id: 'q71',
          question: 'What is the full form of OTC?',
          options: ['Over The Counter', 'Over The Cash', 'Over The Credit', 'Over The Currency'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'Which is the maximum amount for a single OTC transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q73',
          question: 'What is the full form of LIBOR?',
          options: ['London Interbank Offered Rate', 'London Interbank Operating Rate', 'London Interbank Official Rate', 'London Interbank Opening Rate'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'Which is the maximum amount for a single LIBOR transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the full form of MCLR?',
          options: ['Marginal Cost of Funds Based Lending Rate', 'Marginal Cost of Funds Based Loan Rate', 'Marginal Cost of Funds Based Lending Ratio', 'Marginal Cost of Funds Based Loan Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'Which is the maximum amount for a single MCLR transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'What is the full form of ECS?',
          options: ['Electronic Clearing Service', 'Electronic Clearing System', 'Electronic Cash Service', 'Electronic Cash System'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'Which is the maximum amount for a single ECS transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q79',
          question: 'What is the full form of CBS?',
          options: ['Core Banking Solution', 'Core Banking System', 'Central Banking Solution', 'Central Banking System'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'Which is the maximum amount for a single CBS transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'What is the full form of IFSC?',
          options: ['Indian Financial System Code', 'International Financial System Code', 'Indian Financial Service Code', 'International Financial Service Code'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'Which is the maximum amount for a single IFSC transaction?',
          options: ['No limit', 'Rs. 1 crore', 'Rs. 5 crore', 'Rs. 10 crore'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What is the full form of UPI?',
          options: ['Unified Payment Interface', 'Universal Payment Interface', 'United Payment Interface', 'Unique Payment Interface'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'Which is the maximum amount for a single UPI transaction?',
          options: ['Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 5 lakh', 'No limit'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the full form of AEPS?',
          options: ['Aadhaar Enabled Payment System', 'Aadhaar Enabled Payment Service', 'Aadhaar Electronic Payment System', 'Aadhaar Electronic Payment Service'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'Which is the maximum amount for a single AEPS transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What is the full form of BBPS?',
          options: ['Bharat Bill Payment System', 'Bharat Bill Payment Service', 'Bharat Bill Processing System', 'Bharat Bill Processing Service'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'Which is the maximum amount for a single BBPS transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'No limit'],
          correctAnswer: 3
        },
        {
          id: 'q89',
          question: 'What is the full form of PPI?',
          options: ['Prepaid Payment Instrument', 'Prepaid Payment Interface', 'Prepaid Payment Institution', 'Prepaid Payment Investment'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'Which is the maximum amount for a single PPI transaction?',
          options: ['Rs. 10,000', 'Rs. 20,000', 'Rs. 50,000', 'Rs. 1,00,000'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'What is the current Repo Rate set by RBI?',
          options: ['6.25%', '6.50%', '6.75%', '7.00%'],
          correctAnswer: 1
        },
        {
          id: 'q92',
          question: 'What is the current Reverse Repo Rate set by RBI?',
          options: ['3.25%', '3.35%', '3.50%', '3.75%'],
          correctAnswer: 1
        },
        {
          id: 'q93',
          question: 'What is the current CRR maintained by banks?',
          options: ['4.00%', '4.50%', '5.00%', '5.50%'],
          correctAnswer: 1
        },
        {
          id: 'q94',
          question: 'What is the current SLR maintained by banks?',
          options: ['17.50%', '18.00%', '18.50%', '19.00%'],
          correctAnswer: 1
        },
        {
          id: 'q95',
          question: 'What is the current Bank Rate set by RBI?',
          options: ['6.75%', '7.00%', '7.25%', '7.50%'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'What is the current MSF Rate set by RBI?',
          options: ['6.75%', '7.00%', '7.25%', '7.50%'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'What is the current Base Rate set by banks?',
          options: ['8.50%', '9.00%', '9.50%', '10.00%'],
          correctAnswer: 1
        },
        {
          id: 'q98',
          question: 'What is the current MCLR set by banks?',
          options: ['8.00%', '8.50%', '9.00%', '9.50%'],
          correctAnswer: 1
        },
        {
          id: 'q99',
          question: 'What is the current Savings Bank Rate?',
          options: ['3.00%', '3.50%', '4.00%', '4.50%'],
          correctAnswer: 1
        },
        {
          id: 'q100',
          question: 'What is the current Fixed Deposit Rate for 1 year?',
          options: ['6.00%', '6.50%', '7.00%', '7.50%'],
          correctAnswer: 1
        },
        {
          id: 'q101',
          question: 'What is the current Fixed Deposit Rate for 3 years?',
          options: ['6.50%', '7.00%', '7.50%', '8.00%'],
          correctAnswer: 1
        },
        {
          id: 'q102',
          question: 'What is the current Fixed Deposit Rate for 5 years?',
          options: ['6.75%', '7.25%', '7.75%', '8.25%'],
          correctAnswer: 1
        },
        {
          id: 'q103',
          question: 'What is the current Recurring Deposit Rate?',
          options: ['6.00%', '6.50%', '7.00%', '7.50%'],
          correctAnswer: 1
        },
        {
          id: 'q104',
          question: 'What is the current PPF Rate?',
          options: ['7.10%', '7.50%', '8.00%', '8.50%'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'What is the current NSC Rate?',
          options: ['6.80%', '7.20%', '7.60%', '8.00%'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is the current Senior Citizen Savings Scheme Rate?',
          options: ['7.40%', '7.80%', '8.20%', '8.60%'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'What is the current Sukanya Samriddhi Yojana Rate?',
          options: ['7.60%', '8.00%', '8.40%', '8.80%'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is the current Kisan Vikas Patra Rate?',
          options: ['6.90%', '7.30%', '7.70%', '8.10%'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'What is the current Monthly Income Scheme Rate?',
          options: ['6.60%', '7.00%', '7.40%', '7.80%'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'What is the current Public Provident Fund Rate?',
          options: ['7.10%', '7.50%', '8.00%', '8.50%'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'What is the current Mahila Samman Savings Certificate Rate?',
          options: ['7.50%', '8.00%', '8.50%', '9.00%'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'What is the current inflation target set by RBI?',
          options: ['2-4%', '3-5%', '4-6%', '5-7%'],
          correctAnswer: 2
        },
        {
          id: 'q113',
          question: 'What is the current GDP growth target set by RBI?',
          options: ['6.0%', '6.5%', '7.0%', '7.5%'],
          correctAnswer: 1
        },
        {
          id: 'q114',
          question: 'What is the current foreign exchange reserves of India?',
          options: ['$500 billion', '$600 billion', '$700 billion', '$800 billion'],
          correctAnswer: 1
        },
        {
          id: 'q115',
          question: 'What is the current gold reserves of India?',
          options: ['600 tonnes', '700 tonnes', '800 tonnes', '900 tonnes'],
          correctAnswer: 1
        },
        {
          id: 'q116',
          question: 'What is the current SDR allocation to India?',
          options: ['$10 billion', '$12.5 billion', '$15 billion', '$17.5 billion'],
          correctAnswer: 1
        },
        {
          id: 'q117',
          question: 'What is the current IMF quota of India?',
          options: ['2.5%', '2.75%', '3.0%', '3.25%'],
          correctAnswer: 1
        },
        {
          id: 'q118',
          question: 'What is the current World Bank voting power of India?',
          options: ['2.5%', '2.75%', '3.0%', '3.25%'],
          correctAnswer: 1
        },
        {
          id: 'q119',
          question: 'What is the current ADB voting power of India?',
          options: ['5.0%', '5.5%', '6.0%', '6.5%'],
          correctAnswer: 1
        },
        {
          id: 'q120',
          question: 'What is the current AIIB voting power of India?',
          options: ['7.5%', '8.0%', '8.5%', '9.0%'],
          correctAnswer: 1
        },
        {
          id: 'q121',
          question: 'What is the current NDB voting power of India?',
          options: ['18.0%', '19.0%', '20.0%', '21.0%'],
          correctAnswer: 1
        },
        {
          id: 'q122',
          question: 'What is the current BRICS Contingent Reserve Arrangement contribution of India?',
          options: ['$18 billion', '$20 billion', '$22 billion', '$24 billion'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'What is the current currency in circulation in India?',
          options: ['Rs. 30 lakh crore', 'Rs. 32 lakh crore', 'Rs. 34 lakh crore', 'Rs. 36 lakh crore'],
          correctAnswer: 1
        },
        {
          id: 'q124',
          question: 'What is the current digital payments volume in India?',
          options: ['100 billion transactions', '120 billion transactions', '140 billion transactions', '160 billion transactions'],
          correctAnswer: 1
        },
        {
          id: 'q125',
          question: 'What is the current UPI transaction volume in India?',
          options: ['8 billion transactions', '10 billion transactions', '12 billion transactions', '14 billion transactions'],
          correctAnswer: 1
        },
        {
          id: 'q126',
          question: 'What is the current UPI transaction value in India?',
          options: ['Rs. 15 lakh crore', 'Rs. 18 lakh crore', 'Rs. 21 lakh crore', 'Rs. 24 lakh crore'],
          correctAnswer: 1
        },
        {
          id: 'q127',
          question: 'What is the current number of bank branches in India?',
          options: ['1.4 lakh', '1.5 lakh', '1.6 lakh', '1.7 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q128',
          question: 'What is the current number of ATMs in India?',
          options: ['2.3 lakh', '2.5 lakh', '2.7 lakh', '2.9 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q129',
          question: 'What is the current number of POS terminals in India?',
          options: ['50 lakh', '60 lakh', '70 lakh', '80 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q130',
          question: 'What is the current number of mobile banking users in India?',
          options: ['500 million', '600 million', '700 million', '800 million'],
          correctAnswer: 1
        },
        {
          id: 'q131',
          question: 'What is the current number of internet banking users in India?',
          options: ['300 million', '400 million', '500 million', '600 million'],
          correctAnswer: 1
        },
        {
          id: 'q132',
          question: 'What is the current number of credit card users in India?',
          options: ['60 million', '70 million', '80 million', '90 million'],
          correctAnswer: 1
        },
        {
          id: 'q133',
          question: 'What is the current number of debit card users in India?',
          options: ['900 million', '950 million', '1 billion', '1.05 billion'],
          correctAnswer: 1
        },
        {
          id: 'q134',
          question: 'What is the current number of prepaid card users in India?',
          options: ['200 million', '250 million', '300 million', '350 million'],
          correctAnswer: 1
        },
        {
          id: 'q135',
          question: 'What is the current number of digital wallet users in India?',
          options: ['400 million', '450 million', '500 million', '550 million'],
          correctAnswer: 1
        },
        {
          id: 'q136',
          question: 'What is the current number of UPI users in India?',
          options: ['300 million', '350 million', '400 million', '450 million'],
          correctAnswer: 1
        },
        {
          id: 'q137',
          question: 'What is the current number of bank accounts in India?',
          options: ['1.2 billion', '1.3 billion', '1.4 billion', '1.5 billion'],
          correctAnswer: 1
        },
        {
          id: 'q138',
          question: 'What is the current number of Jan Dhan accounts in India?',
          options: ['450 million', '480 million', '500 million', '520 million'],
          correctAnswer: 1
        },
        {
          id: 'q139',
          question: 'What is the current number of PMJDY accounts in India?',
          options: ['450 million', '480 million', '500 million', '520 million'],
          correctAnswer: 1
        },
        {
          id: 'q140',
          question: 'What is the current number of PMSBY accounts in India?',
          options: ['150 million', '180 million', '200 million', '220 million'],
          correctAnswer: 1
        },
        {
          id: 'q141',
          question: 'What is the current number of PMJJBY accounts in India?',
          options: ['120 million', '140 million', '160 million', '180 million'],
          correctAnswer: 1
        },
        {
          id: 'q142',
          question: 'What is the current number of APY accounts in India?',
          options: ['40 million', '45 million', '50 million', '55 million'],
          correctAnswer: 1
        },
        {
          id: 'q143',
          question: 'What is the current number of PMMY accounts in India?',
          options: ['30 million', '35 million', '40 million', '45 million'],
          correctAnswer: 1
        },
        {
          id: 'q144',
          question: 'What is the current number of Stand-Up India accounts in India?',
          options: ['1.5 lakh', '2 lakh', '2.5 lakh', '3 lakh'],
          correctAnswer: 1
        },
        {
          id: 'q145',
          question: 'What is the current number of MUDRA accounts in India?',
          options: ['350 million', '380 million', '400 million', '420 million'],
          correctAnswer: 1
        },
        {
          id: 'q146',
          question: 'What is the current number of KCC accounts in India?',
          options: ['70 million', '75 million', '80 million', '85 million'],
          correctAnswer: 1
        },
        {
          id: 'q147',
          question: 'What is the current number of GCC accounts in India?',
          options: ['15 million', '18 million', '20 million', '22 million'],
          correctAnswer: 1
        },
        {
          id: 'q148',
          question: 'What is the current number of SHG accounts in India?',
          options: ['120 million', '140 million', '160 million', '180 million'],
          correctAnswer: 1
        },
        {
          id: 'q149',
          question: 'What is the current number of JLG accounts in India?',
          options: ['50 million', '55 million', '60 million', '65 million'],
          correctAnswer: 1
        },
        {
          id: 'q150',
          question: 'What is the current number of MFI accounts in India?',
          options: ['80 million', '85 million', '90 million', '95 million'],
          correctAnswer: 1
        }
      ],
      '8': [ // RRB Assistant questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'Which is the longest railway platform in India?',
          options: ['Gorakhpur', 'Kharagpur', 'Howrah', 'New Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'The first train in India ran between:',
          options: ['Mumbai-Thane', 'Delhi-Agra', 'Kolkata-Howrah', 'Chennai-Bangalore'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'Indian Railways was nationalized in:',
          options: ['1947', '1950', '1951', '1952'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'Which is the fastest train in India?',
          options: ['Rajdhani Express', 'Shatabdi Express', 'Gatimaan Express', 'Duronto Express'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'The headquarters of Indian Railways is located in:',
          options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'How many railway zones are there in India?',
          options: ['16', '17', '18', '19'],
          correctAnswer: 2
        },
        {
          id: 'q7',
          question: 'Which railway zone has the maximum route length?',
          options: ['Northern Railway', 'Western Railway', 'Southern Railway', 'Central Railway'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'The first electric train in India ran in:',
          options: ['1925', '1930', '1935', '1940'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'What is the gauge of Indian Railways?',
          options: ['Broad Gauge', 'Narrow Gauge', 'Standard Gauge', 'Mixed Gauge'],
          correctAnswer: 3
        },
        {
          id: 'q10',
          question: 'The longest railway bridge in India is:',
          options: ['Vembanad Rail Bridge', 'Bogibeel Bridge', 'Chenab Bridge', 'Dhola-Sadiya Bridge'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'The first train in India ran between:',
          options: ['Mumbai-Thane', 'Delhi-Agra', 'Kolkata-Howrah', 'Chennai-Bangalore'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'Indian Railways was nationalized in:',
          options: ['1947', '1950', '1951', '1952'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'Which is the fastest train in India?',
          options: ['Rajdhani Express', 'Shatabdi Express', 'Gatimaan Express', 'Duronto Express'],
          correctAnswer: 2
        },
        {
          id: 'q14',
          question: 'The headquarters of Indian Railways is located in:',
          options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'How many railway zones are there in India?',
          options: ['16', '17', '18', '19'],
          correctAnswer: 2
        },
        {
          id: 'q16',
          question: 'Which railway zone has the maximum route length?',
          options: ['Northern Railway', 'Western Railway', 'Southern Railway', 'Central Railway'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'The first electric train in India ran in:',
          options: ['1925', '1930', '1935', '1940'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'What is the gauge of Indian Railways?',
          options: ['Broad Gauge', 'Narrow Gauge', 'Standard Gauge', 'Mixed Gauge'],
          correctAnswer: 3
        },
        {
          id: 'q19',
          question: 'Which is the longest railway platform in India?',
          options: ['Gorakhpur', 'Kharagpur', 'Howrah', 'New Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q20',
          question: 'The first railway line in India was opened in:',
          options: ['1850', '1853', '1857', '1860'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'Which is the busiest railway station in India?',
          options: ['New Delhi', 'Howrah', 'Mumbai Central', 'Chennai Central'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'The first electric train in India ran between:',
          options: ['Mumbai-Pune', 'Delhi-Agra', 'Kolkata-Howrah', 'Chennai-Bangalore'],
          correctAnswer: 2
        },
        {
          id: 'q23',
          question: 'Which is the fastest train in India?',
          options: ['Rajdhani Express', 'Shatabdi Express', 'Gatimaan Express', 'Vande Bharat Express'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'The first railway bridge in India was built over:',
          options: ['Ganga', 'Yamuna', 'Godavari', 'Krishna'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'Which is the longest railway route in India?',
          options: ['Dibrugarh-Kanyakumari', 'Jammu-Tirunelveli', 'Kolkata-Chennai', 'Mumbai-Kolkata'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'The first railway tunnel in India was built in:',
          options: ['Mumbai', 'Kolkata', 'Chennai', 'Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'Which is the highest railway station in India?',
          options: ['Ghum', 'Ooty', 'Shimla', 'Darjeeling'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'The first railway workshop in India was established in:',
          options: ['Mumbai', 'Kolkata', 'Chennai', 'Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'Which is the longest railway platform in the world?',
          options: ['Gorakhpur', 'Kharagpur', 'Howrah', 'Hubli'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'The first railway budget in India was presented in:',
          options: ['1920', '1924', '1928', '1932'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'Which is the first railway zone in India?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'The first railway museum in India was established in:',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'Which is the first railway to use electric locomotives?',
          options: ['Mumbai Suburban', 'Kolkata Metro', 'Delhi Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'The first railway to use diesel locomotives was:',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'Which is the first railway to introduce online ticket booking?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'The first railway to introduce women-only coaches was:',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'Which is the first railway to introduce bio-toilets?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'The first railway to introduce Wi-Fi was:',
          options: ['Mumbai Central', 'New Delhi', 'Howrah', 'Chennai Central'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Which is the first railway to introduce GPS-based tracking?',
          options: ['Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Gatimaan Express'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'The first railway to introduce e-ticketing was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'Which is the busiest railway station in India?',
          options: ['New Delhi', 'Howrah', 'Mumbai Central', 'Chennai Central'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'The first electric train in India ran between:',
          options: ['Mumbai-Pune', 'Delhi-Agra', 'Kolkata-Howrah', 'Chennai-Bangalore'],
          correctAnswer: 2
        },
        {
          id: 'q43',
          question: 'Which is the fastest train in India?',
          options: ['Rajdhani Express', 'Shatabdi Express', 'Gatimaan Express', 'Vande Bharat Express'],
          correctAnswer: 2
        },
        {
          id: 'q44',
          question: 'The first railway bridge in India was built over:',
          options: ['Ganga', 'Yamuna', 'Godavari', 'Krishna'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Which is the longest railway route in India?',
          options: ['Dibrugarh-Kanyakumari', 'Jammu-Tirunelveli', 'Kolkata-Chennai', 'Mumbai-Kolkata'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'The first railway tunnel in India was built in:',
          options: ['Mumbai', 'Kolkata', 'Chennai', 'Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'Which is the highest railway station in India?',
          options: ['Ghum', 'Ooty', 'Shimla', 'Darjeeling'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'The first railway workshop in India was established in:',
          options: ['Mumbai', 'Kolkata', 'Chennai', 'Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'Which is the longest railway platform in the world?',
          options: ['Gorakhpur', 'Kharagpur', 'Howrah', 'Hubli'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'The first railway budget in India was presented in:',
          options: ['1920', '1924', '1928', '1932'],
          correctAnswer: 1
        },
        {
          id: 'q51',
          question: 'Which is the first railway zone in India?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'The first railway museum in India was established in:',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'Which is the first railway to use electric locomotives?',
          options: ['Mumbai Suburban', 'Kolkata Metro', 'Delhi Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'The first railway to use diesel locomotives was:',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'Which is the first railway to introduce online ticket booking?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'The first railway to introduce women-only coaches was:',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'Which is the first railway to introduce bio-toilets?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'The first railway to introduce Wi-Fi was:',
          options: ['Mumbai Central', 'New Delhi', 'Howrah', 'Chennai Central'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'Which is the first railway to introduce GPS-based tracking?',
          options: ['Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Gatimaan Express'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'The first railway to introduce mobile ticketing was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'Which is the first railway to introduce paperless ticketing?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'The first railway to introduce automatic ticket vending machines was:',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'Which is the first railway to introduce smart card ticketing?',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'The first railway to introduce contactless ticketing was:',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'Which is the first railway to introduce QR code ticketing?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'The first railway to introduce digital payment was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'Which is the first railway to introduce UPI payment?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'The first railway to introduce wallet payment was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q69',
          question: 'Which is the first railway to introduce credit card payment?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'The first railway to introduce debit card payment was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q71',
          question: 'Which is the first railway to introduce net banking payment?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'The first railway to introduce mobile app booking was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'Which is the first railway to introduce SMS booking?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'The first railway to introduce phone booking was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'Which is the first railway to introduce counter booking?',
          options: ['Mumbai', 'Kolkata', 'Chennai', 'Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'The first railway to introduce reservation system was:',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'Which is the first railway to introduce waiting list system?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'The first railway to introduce RAC system was:',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'Which is the first railway to introduce tatkal booking?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'The first railway to introduce premium tatkal was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'Which is the first railway to introduce current booking?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'The first railway to introduce platform ticket was:',
          options: ['Mumbai', 'Kolkata', 'Chennai', 'Delhi'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'Which is the first railway to introduce season ticket?',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'The first railway to introduce monthly pass was:',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'Which is the first railway to introduce student pass?',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'The first railway to introduce senior citizen pass was:',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'Which is the first railway to introduce disabled person pass?',
          options: ['Mumbai Suburban', 'Delhi Metro', 'Kolkata Metro', 'Chennai Suburban'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'The first railway to introduce tourist pass was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q89',
          question: 'Which is the first railway to introduce group booking?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'The first railway to introduce bulk booking was:',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'Which is the fastest train in India?',
          options: ['Gatimaan Express', 'Vande Bharat Express', 'Rajdhani Express', 'Shatabdi Express'],
          correctAnswer: 1
        },
        {
          id: 'q92',
          question: 'Which is the longest railway route in India?',
          options: ['Dibrugarh to Kanyakumari', 'Jammu to Kanyakumari', 'Delhi to Chennai', 'Mumbai to Kolkata'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'Which is the highest railway station in India?',
          options: ['Ghum', 'Jammu Tawi', 'Katra', 'Udhampur'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'Which is the busiest railway station in India?',
          options: ['Howrah', 'New Delhi', 'Mumbai Central', 'Chennai Central'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'Which is the oldest railway station in India?',
          options: ['Bori Bunder', 'Howrah', 'Chhatrapati Shivaji Terminus', 'Chennai Central'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'Which is the largest railway zone in India?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'Which is the smallest railway zone in India?',
          options: ['North Eastern Railway', 'North Central Railway', 'South Central Railway', 'South Western Railway'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'Which is the first railway to introduce e-ticketing?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'Which is the first railway to introduce mobile ticketing?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'Which is the first railway to introduce paperless ticketing?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'Which is the first railway to introduce dynamic pricing?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'Which is the first railway to introduce flexi-fare?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'Which is the first railway to introduce premium tatkal?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'Which is the first railway to introduce suvidha trains?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'Which is the first railway to introduce humsafar trains?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'Which is the first railway to introduce tejas trains?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'Which is the first railway to introduce antodaya trains?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'Which is the first railway to introduce utkrisht trains?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'Which is the first railway to introduce anubhuti trains?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'Which is the first railway to introduce vistadome coaches?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'Which is the first railway to introduce smart coaches?',
          options: ['IRCTC', 'Northern Railway', 'Western Railway', 'Eastern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'Which is the first railway to introduce bio-toilets?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'Which is the first railway to introduce LED lights?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'Which is the first railway to introduce CCTV cameras?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'Which is the first railway to introduce GPS tracking?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'Which is the first railway to introduce Wi-Fi?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'Which is the first railway to introduce charging points?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'Which is the first railway to introduce entertainment systems?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'Which is the first railway to introduce catering services?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'Which is the first railway to introduce bedroll services?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'Which is the first railway to introduce porter services?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'Which is the first railway to introduce wheelchair services?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'Which is the first railway to introduce braille signage?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'Which is the first railway to introduce audio announcements?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'Which is the first railway to introduce digital displays?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'Which is the first railway to introduce escalators?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'Which is the first railway to introduce elevators?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'Which is the first railway to introduce foot over bridges?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'Which is the first railway to introduce subways?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'Which is the first railway to introduce waiting rooms?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'Which is the first railway to introduce retiring rooms?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'Which is the first railway to introduce dormitories?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'Which is the first railway to introduce cloak rooms?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'Which is the first railway to introduce parcel services?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'Which is the first railway to introduce freight services?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'Which is the first railway to introduce container services?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'Which is the first railway to introduce refrigerated wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'Which is the first railway to introduce tank wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'Which is the first railway to introduce flat wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'Which is the first railway to introduce open wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'Which is the first railway to introduce covered wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'Which is the first railway to introduce hopper wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'Which is the first railway to introduce box wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'Which is the first railway to introduce bogie wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'Which is the first railway to introduce special wagons?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'Which is the first railway to introduce double stack containers?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'Which is the first railway to introduce dedicated freight corridors?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'Which is the first railway to introduce high-speed trains?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'Which is the first railway to introduce bullet trains?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'Which is the first railway to introduce maglev trains?',
          options: ['Northern Railway', 'Western Railway', 'Eastern Railway', 'Southern Railway'],
          correctAnswer: 0
        }
      ],
      '9': [ // NTPC questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is the full form of NTPC?',
          options: ['National Thermal Power Corporation', 'National Thermal Power Company', 'National Thermal Power Commission', 'National Thermal Power Council'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'NTPC was established in:',
          options: ['1973', '1975', '1977', '1980'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'The headquarters of NTPC is located in:',
          options: ['Mumbai', 'New Delhi', 'Kolkata', 'Bangalore'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'Which is the largest power plant of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'NTPC is a:',
          options: ['Private Company', 'Public Sector Undertaking', 'Cooperative Society', 'Joint Venture'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'What percentage of Indias total power generation does NTPC contribute?',
          options: ['Approximately 15%', 'Approximately 25%', 'Approximately 35%', 'Approximately 45%'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'NTPC generates power mainly from:',
          options: ['Coal', 'Hydro', 'Nuclear', 'Solar'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'The first power plant of NTPC was established at:',
          options: ['Singrauli', 'Korba', 'Farakka', 'Talcher'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'NTPC is listed on:',
          options: ['BSE and NSE', 'Only BSE', 'Only NSE', 'Not listed'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'What is the installed capacity of NTPC? (Approximate)',
          options: ['50,000 MW', '60,000 MW', '70,000 MW', '80,000 MW'],
          correctAnswer: 2
        },
        {
          id: 'q11',
          question: 'NTPC was established in:',
          options: ['1973', '1975', '1977', '1980'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'The headquarters of NTPC is located in:',
          options: ['Mumbai', 'New Delhi', 'Kolkata', 'Bangalore'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'Which is the largest power plant of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'NTPC is a:',
          options: ['Private Company', 'Public Sector Undertaking', 'Cooperative Society', 'Joint Venture'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'What percentage of Indias total power generation does NTPC contribute?',
          options: ['Approximately 15%', 'Approximately 25%', 'Approximately 35%', 'Approximately 45%'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'NTPC generates power mainly from:',
          options: ['Coal', 'Hydro', 'Nuclear', 'Solar'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'The first power plant of NTPC was established at:',
          options: ['Singrauli', 'Korba', 'Farakka', 'Talcher'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'NTPC is listed on:',
          options: ['BSE and NSE', 'Only BSE', 'Only NSE', 'Not listed'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'What is the full form of NTPC?',
          options: ['National Thermal Power Corporation', 'National Thermal Power Company', 'National Thermal Power Commission', 'National Thermal Power Council'],
          correctAnswer: 0
        },
        {
          id: 'q20',
          question: 'NTPC is under the administrative control of:',
          options: ['Ministry of Power', 'Ministry of Energy', 'Ministry of Coal', 'Ministry of Finance'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'What is the full form of NTPC?',
          options: ['National Thermal Power Corporation', 'National Thermal Power Company', 'National Thermal Power Commission', 'National Thermal Power Council'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'NTPC was established in:',
          options: ['1973', '1975', '1977', '1980'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'Which is the largest power plant of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'NTPC headquarters is located in:',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'Which is the first power plant of NTPC?',
          options: ['Singrauli', 'Korba', 'Farakka', 'Ramagundam'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'NTPC is a:',
          options: ['Public Sector Undertaking', 'Private Company', 'Cooperative Society', 'Government Department'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'Which is the renewable energy capacity target of NTPC by 2032?',
          options: ['30 GW', '40 GW', '50 GW', '60 GW'],
          correctAnswer: 3
        },
        {
          id: 'q28',
          question: 'NTPC is listed on:',
          options: ['BSE and NSE', 'BSE only', 'NSE only', 'NYSE'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'Which is the first solar power plant of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'NTPC is the largest power generation company in:',
          options: ['India', 'Asia', 'World', 'South Asia'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'Which is the first hydroelectric project of NTPC?',
          options: ['Koldam', 'Loharinag Pala', 'Tapovan Vishnugad', 'Ranganadi'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'NTPC has power plants in how many states?',
          options: ['15+', '20+', '25+', '30+'],
          correctAnswer: 2
        },
        {
          id: 'q33',
          question: 'Which is the first gas-based power plant of NTPC?',
          options: ['Anta', 'Auraiya', 'Faridabad', 'Dadri'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'NTPC has a total installed capacity of approximately:',
          options: ['50 GW', '60 GW', '70 GW', '80 GW'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'Which is the first wind power project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'NTPC is planning to become carbon neutral by:',
          options: ['2030', '2032', '2040', '2050'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'Which is the first supercritical thermal power plant of NTPC?',
          options: ['Sipat', 'Barh', 'Kudgi', 'Mouda'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'NTPC has joint ventures with how many countries?',
          options: ['5+', '10+', '15+', '20+'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'Which is the first ultra-mega power project of NTPC?',
          options: ['Mundra', 'Sasan', 'Krishnapatnam', 'Tilaiya'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'NTPC is planning to add how much renewable energy capacity by 2032?',
          options: ['50 GW', '60 GW', '70 GW', '80 GW'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is the full form of NTPC?',
          options: ['National Thermal Power Corporation', 'National Thermal Power Company', 'National Thermal Power Commission', 'National Thermal Power Council'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'NTPC was established in:',
          options: ['1973', '1975', '1977', '1980'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'Which is the largest power plant of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'NTPC headquarters is located in:',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'Which is the first power plant of NTPC?',
          options: ['Singrauli', 'Korba', 'Farakka', 'Ramagundam'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'NTPC is a:',
          options: ['Public Sector Undertaking', 'Private Company', 'Cooperative Society', 'Government Department'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'Which is the renewable energy capacity target of NTPC by 2032?',
          options: ['30 GW', '40 GW', '50 GW', '60 GW'],
          correctAnswer: 3
        },
        {
          id: 'q48',
          question: 'NTPC is listed on:',
          options: ['BSE and NSE', 'BSE only', 'NSE only', 'NYSE'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'Which is the first solar power plant of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Tamil Nadu'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'NTPC is the largest power generation company in:',
          options: ['India', 'Asia', 'World', 'South Asia'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'Which is the first hydroelectric project of NTPC?',
          options: ['Koldam', 'Loharinag Pala', 'Tapovan Vishnugad', 'Ranganadi'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'NTPC has power plants in how many states?',
          options: ['15+', '20+', '25+', '30+'],
          correctAnswer: 2
        },
        {
          id: 'q53',
          question: 'Which is the first gas-based power plant of NTPC?',
          options: ['Anta', 'Auraiya', 'Faridabad', 'Dadri'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'NTPC has a total installed capacity of approximately:',
          options: ['50 GW', '60 GW', '70 GW', '80 GW'],
          correctAnswer: 2
        },
        {
          id: 'q55',
          question: 'Which is the first wind power project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 1
        },
        {
          id: 'q56',
          question: 'NTPC is planning to become carbon neutral by:',
          options: ['2030', '2032', '2040', '2050'],
          correctAnswer: 1
        },
        {
          id: 'q57',
          question: 'Which is the first supercritical thermal power plant of NTPC?',
          options: ['Sipat', 'Barh', 'Kudgi', 'Mouda'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'NTPC has joint ventures with how many countries?',
          options: ['5+', '10+', '15+', '20+'],
          correctAnswer: 1
        },
        {
          id: 'q59',
          question: 'Which is the first ultra-mega power project of NTPC?',
          options: ['Mundra', 'Sasan', 'Krishnapatnam', 'Tilaiya'],
          correctAnswer: 1
        },
        {
          id: 'q60',
          question: 'NTPC is planning to add how much renewable energy capacity by 2032?',
          options: ['50 GW', '60 GW', '70 GW', '80 GW'],
          correctAnswer: 1
        },
        {
          id: 'q61',
          question: 'What is the full form of NTPC?',
          options: ['National Thermal Power Corporation', 'National Thermal Power Company', 'National Thermal Power Commission', 'National Thermal Power Council'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'NTPC was established under which act?',
          options: ['Companies Act 1956', 'Companies Act 2013', 'Electricity Act 2003', 'Power Act 2003'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'Which is the first coal-based power plant of NTPC?',
          options: ['Singrauli', 'Korba', 'Farakka', 'Ramagundam'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'NTPC is under the administrative control of:',
          options: ['Ministry of Power', 'Ministry of Energy', 'Ministry of Coal', 'Ministry of Finance'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'Which is the first nuclear power project of NTPC?',
          options: ['Kudankulam', 'Tarapur', 'Rawatbhata', 'Kaiga'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'NTPC has how many power stations?',
          options: ['50+', '60+', '70+', '80+'],
          correctAnswer: 2
        },
        {
          id: 'q67',
          question: 'Which is the first biomass power project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'NTPC is planning to achieve net zero emissions by:',
          options: ['2030', '2032', '2040', '2050'],
          correctAnswer: 1
        },
        {
          id: 'q69',
          question: 'Which is the first floating solar power project of NTPC?',
          options: ['Kerala', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'NTPC has how many employees?',
          options: ['20,000+', '30,000+', '40,000+', '50,000+'],
          correctAnswer: 1
        },
        {
          id: 'q71',
          question: 'Which is the first rooftop solar power project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'NTPC is planning to add how much solar energy capacity by 2032?',
          options: ['30 GW', '40 GW', '50 GW', '60 GW'],
          correctAnswer: 3
        },
        {
          id: 'q73',
          question: 'Which is the first wind-solar hybrid project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'NTPC has how many subsidiaries?',
          options: ['10+', '15+', '20+', '25+'],
          correctAnswer: 2
        },
        {
          id: 'q75',
          question: 'Which is the first battery storage project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'NTPC is planning to add how much wind energy capacity by 2032?',
          options: ['10 GW', '20 GW', '30 GW', '40 GW'],
          correctAnswer: 1
        },
        {
          id: 'q77',
          question: 'Which is the first green hydrogen project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'NTPC has how many joint ventures?',
          options: ['10+', '15+', '20+', '25+'],
          correctAnswer: 2
        },
        {
          id: 'q79',
          question: 'Which is the first pumped storage project of NTPC?',
          options: ['Koldam', 'Loharinag Pala', 'Tapovan Vishnugad', 'Ranganadi'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'NTPC is planning to add how much hydro energy capacity by 2032?',
          options: ['5 GW', '10 GW', '15 GW', '20 GW'],
          correctAnswer: 1
        },
        {
          id: 'q81',
          question: 'Which is the first geothermal power project of NTPC?',
          options: ['Himachal Pradesh', 'Uttarakhand', 'Jammu and Kashmir', 'Ladakh'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'NTPC has how many international projects?',
          options: ['5+', '10+', '15+', '20+'],
          correctAnswer: 1
        },
        {
          id: 'q83',
          question: 'Which is the first tidal power project of NTPC?',
          options: ['Gujarat', 'Tamil Nadu', 'Karnataka', 'Kerala'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'NTPC is planning to add how much biomass energy capacity by 2032?',
          options: ['1 GW', '2 GW', '3 GW', '4 GW'],
          correctAnswer: 1
        },
        {
          id: 'q85',
          question: 'Which is the first waste-to-energy project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'NTPC has how many research and development centers?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 2
        },
        {
          id: 'q87',
          question: 'Which is the first smart grid project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'NTPC is planning to add how much energy storage capacity by 2032?',
          options: ['5 GW', '10 GW', '15 GW', '20 GW'],
          correctAnswer: 1
        },
        {
          id: 'q89',
          question: 'Which is the first microgrid project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'NTPC is planning to add how much total energy capacity by 2032?',
          options: ['100 GW', '120 GW', '140 GW', '160 GW'],
          correctAnswer: 1
        },
        {
          id: 'q91',
          question: 'What is the current installed capacity of NTPC?',
          options: ['60 GW', '65 GW', '70 GW', '75 GW'],
          correctAnswer: 1
        },
        {
          id: 'q92',
          question: 'Which is the largest thermal power plant of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'Which is the first solar power project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'Which is the first wind power project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 1
        },
        {
          id: 'q95',
          question: 'Which is the first hydroelectric project of NTPC?',
          options: ['Koldam', 'Loharinag Pala', 'Tapovan Vishnugad', 'Ranganadi'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'Which is the first nuclear power project of NTPC?',
          options: ['Kudankulam', 'Tarapur', 'Rawatbhata', 'Kaiga'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'Which is the first gas-based power project of NTPC?',
          options: ['Anta', 'Auraiya', 'Faridabad', 'Dadri'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'Which is the first coal-based power project of NTPC?',
          options: ['Singrauli', 'Korba', 'Ramagundam', 'Farakka'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'Which is the first supercritical power project of NTPC?',
          options: ['Sipat', 'Barh', 'Indira Gandhi', 'Rihand'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'Which is the first ultra-supercritical power project of NTPC?',
          options: ['Khargone', 'Gadarwara', 'Lara', 'Darlipali'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'Which is the first FGD project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'Which is the first SCR project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'Which is the first ESP project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'Which is the first bag filter project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'Which is the first zero liquid discharge project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'Which is the first carbon capture project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'Which is the first green hydrogen project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'Which is the first battery storage project of NTPC?',
          options: ['Vindhyachal', 'Talcher', 'Sipat', 'Korba'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'Which is the first pumped storage project of NTPC?',
          options: ['Koldam', 'Loharinag Pala', 'Tapovan Vishnugad', 'Ranganadi'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'Which is the first floating solar project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'Which is the first rooftop solar project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'Which is the first canal-top solar project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka'],
          correctAnswer: 1
        },
        {
          id: 'q113',
          question: 'Which is the first agri-voltaic project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'Which is the first hybrid power project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'Which is the first offshore wind project of NTPC?',
          options: ['Gujarat', 'Tamil Nadu', 'Andhra Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'Which is the first tidal power project of NTPC?',
          options: ['Gujarat', 'Tamil Nadu', 'Andhra Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'Which is the first geothermal power project of NTPC?',
          options: ['Himachal Pradesh', 'Uttarakhand', 'Jammu and Kashmir', 'Ladakh'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'Which is the first biomass power project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Madhya Pradesh', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'Which is the first waste-to-energy project of NTPC?',
          options: ['Delhi', 'Mumbai', 'Chennai', 'Kolkata'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'Which is the first smart grid project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'Which is the first microgrid project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'Which is the first energy storage project of NTPC?',
          options: ['Rajasthan', 'Gujarat', 'Tamil Nadu', 'Karnataka'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'Which is the first demand response project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'Which is the first time-of-use pricing project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'Which is the first net metering project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'Which is the first virtual net metering project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'Which is the first peer-to-peer trading project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'Which is the first blockchain project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'Which is the first AI project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'Which is the first IoT project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'Which is the first big data project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'Which is the first cloud computing project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'Which is the first cybersecurity project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'Which is the first digital transformation project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'Which is the first automation project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'Which is the first robotics project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'Which is the first drone project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'Which is the first 3D printing project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'Which is the first augmented reality project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'Which is the first virtual reality project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'Which is the first mixed reality project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'Which is the first quantum computing project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'Which is the first edge computing project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'Which is the first 5G project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'Which is the first 6G project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'Which is the first satellite communication project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'Which is the first fiber optic project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'Which is the first wireless communication project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'Which is the first Li-Fi project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'Which is the first Wi-Fi 6 project of NTPC?',
          options: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
          correctAnswer: 0
        }
      ],
      '10': [ // IIT questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is the value of sin(90°)?',
          options: ['0', '1', '0.5', '√2/2'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'If f(x) = x² + 3x + 2, what is f(2)?',
          options: ['10', '12', '14', '16'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'What is the derivative of x³?',
          options: ['3x²', 'x²', '3x', 'x³'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'In a triangle, if two angles are 45° and 60°, what is the third angle?',
          options: ['60°', '75°', '90°', '105°'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'What is the value of log₁₀(1000)?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 2
        },
        {
          id: 'q6',
          question: 'If a² + b² = 25 and ab = 12, what is (a + b)²?',
          options: ['37', '49', '61', '73'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What is the integral of 2x?',
          options: ['x²', 'x² + C', '2x²', 'x'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'In a circle, if the radius is 7 cm, what is the area?',
          options: ['49π cm²', '14π cm²', '28π cm²', '7π cm²'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'What is the value of tan(45°)?',
          options: ['0', '1', '√3', '∞'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'If 2x + 3y = 12 and x - y = 1, what is the value of x?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'What is the value of cos(60°)?',
          options: ['0', '0.5', '1', '√3/2'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'What is the derivative of eˣ?',
          options: ['eˣ', 'xeˣ', 'eˣ/x', 'ln(x)'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'What is the value of ∫(x²)dx?',
          options: ['x³/3 + C', 'x³ + C', '2x + C', 'x²/2 + C'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'In a triangle, if two sides are 5 cm and 12 cm, what is the maximum possible length of the third side?',
          options: ['16 cm', '17 cm', '18 cm', '19 cm'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'What is the value of tan(45°)?',
          options: ['0', '1', '√3', '∞'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'What is the value of log₁₀(100)?',
          options: ['1', '2', '10', '100'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'If a² + b² = 25 and ab = 12, what is (a + b)²?',
          options: ['37', '49', '61', '73'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'What is the value of sin²(30°) + cos²(30°)?',
          options: ['0', '0.5', '1', '1.5'],
          correctAnswer: 2
        },
        {
          id: 'q19',
          question: 'What is the integral of 1/x?',
          options: ['x + C', 'ln(x) + C', '1/x² + C', 'x²/2 + C'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'If the radius of a circle is 10 cm, what is its circumference? (π = 3.14)',
          options: ['31.4 cm', '62.8 cm', '94.2 cm', '125.6 cm'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the value of sin²θ + cos²θ?',
          options: ['0', '1', '2', 'sin(2θ)'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'If f(x) = x² + 3x + 2, what is f(2)?',
          options: ['10', '12', '14', '16'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'What is the derivative of x³?',
          options: ['x²', '2x²', '3x²', '4x²'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'If log₁₀(1000) = x, what is x?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 2
        },
        {
          id: 'q25',
          question: 'What is the value of ∫(2x)dx?',
          options: ['x²', 'x² + C', '2x²', '2x² + C'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'If a triangle has sides 3, 4, and 5, what type of triangle is it?',
          options: ['Equilateral', 'Isosceles', 'Right-angled', 'Scalene'],
          correctAnswer: 2
        },
        {
          id: 'q27',
          question: 'What is the value of e⁰?',
          options: ['0', '1', 'e', '∞'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'If A = {1, 2, 3} and B = {3, 4, 5}, what is A ∩ B?',
          options: ['{1, 2, 3, 4, 5}', '{3}', '{1, 2}', '{4, 5}'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'What is the value of lim(x→0) sin(x)/x?',
          options: ['0', '1', '∞', 'Undefined'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'If the quadratic equation x² - 5x + 6 = 0 has roots α and β, what is α + β?',
          options: ['-5', '5', '6', '-6'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'What is the value of 2⁵?',
          options: ['16', '32', '64', '128'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'If a matrix A has 3 rows and 2 columns, what is its order?',
          options: ['2×3', '3×2', '3×3', '2×2'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'What is the value of tan(45°)?',
          options: ['0', '1', '√3', '∞'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'If the probability of an event is 0.5, what is the probability of its complement?',
          options: ['0', '0.25', '0.5', '1'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'What is the value of √(-1)?',
          options: ['-1', '0', 'i', '1'],
          correctAnswer: 2
        },
        {
          id: 'q36',
          question: 'If a sequence has first term a = 2 and common difference d = 3, what is the 5th term?',
          options: ['11', '14', '17', '20'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'What is the value of ∫(1/x)dx?',
          options: ['x', 'ln(x)', 'ln(x) + C', '1/x'],
          correctAnswer: 2
        },
        {
          id: 'q38',
          question: 'If a vector has magnitude 5 and direction 30°, what is its x-component?',
          options: ['2.5', '4.33', '5', '7.5'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'What is the value of C(5,2)?',
          options: ['5', '10', '15', '20'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'If a function f(x) = x² is reflected over the x-axis, what is the new function?',
          options: ['-x²', 'x²', '(-x)²', '1/x²'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'What is the value of ∫(x²)dx?',
          options: ['x³/3', 'x³/3 + C', '2x', '2x + C'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'If f(x) = sin(x), what is f\'(x)?',
          options: ['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What is the value of lim(x→0) (1 - cos(x))/x?',
          options: ['0', '1', '∞', 'Undefined'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'If A = {1, 2, 3} and B = {2, 3, 4}, what is A ∪ B?',
          options: ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1, 2, 3}'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What is the value of e¹?',
          options: ['0', '1', 'e', '∞'],
          correctAnswer: 2
        },
        {
          id: 'q46',
          question: 'If the quadratic equation x² - 6x + 9 = 0 has roots α and β, what is α × β?',
          options: ['3', '6', '9', '12'],
          correctAnswer: 2
        },
        {
          id: 'q47',
          question: 'What is the value of 3⁴?',
          options: ['64', '81', '100', '121'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'If a matrix A has 2 rows and 3 columns, what is its order?',
          options: ['2×3', '3×2', '2×2', '3×3'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What is the value of cos(60°)?',
          options: ['0', '1/2', '√3/2', '1'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'If the probability of an event is 0.3, what is the probability of its complement?',
          options: ['0', '0.3', '0.7', '1'],
          correctAnswer: 2
        },
        {
          id: 'q51',
          question: 'What is the value of √(-4)?',
          options: ['-2', '0', '2i', '4i'],
          correctAnswer: 2
        },
        {
          id: 'q52',
          question: 'If a sequence has first term a = 3 and common ratio r = 2, what is the 4th term?',
          options: ['12', '18', '24', '30'],
          correctAnswer: 2
        },
        {
          id: 'q53',
          question: 'What is the value of ∫(1/x)dx?',
          options: ['x', 'ln(x)', 'ln(x) + C', '1/x'],
          correctAnswer: 2
        },
        {
          id: 'q54',
          question: 'If a vector has magnitude 10 and direction 45°, what is its y-component?',
          options: ['5', '7.07', '10', '14.14'],
          correctAnswer: 1
        },
        {
          id: 'q55',
          question: 'What is the value of P(5,3)?',
          options: ['30', '40', '50', '60'],
          correctAnswer: 3
        },
        {
          id: 'q56',
          question: 'If a function f(x) = x³ is shifted 2 units right, what is the new function?',
          options: ['(x-2)³', '(x+2)³', 'x³-2', 'x³+2'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'What is the value of ∫(eˣ)dx?',
          options: ['eˣ', 'eˣ + C', 'xeˣ', 'xeˣ + C'],
          correctAnswer: 1
        },
        {
          id: 'q58',
          question: 'If f(x) = ln(x), what is f\'(x)?',
          options: ['1/x', '-1/x', 'x', '-x'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the value of lim(x→∞) (1 + 1/x)ˣ?',
          options: ['0', '1', 'e', '∞'],
          correctAnswer: 2
        },
        {
          id: 'q60',
          question: 'If A = {1, 2, 3} and B = {3, 4, 5}, what is A - B?',
          options: ['{1, 2}', '{3}', '{4, 5}', '{1, 2, 3, 4, 5}'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the value of log₁₀(100)?',
          options: ['1', '2', '10', '100'],
          correctAnswer: 1
        },
        {
          id: 'q62',
          question: 'If the quadratic equation x² + 5x + 6 = 0 has roots α and β, what is α + β?',
          options: ['-5', '5', '-6', '6'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'What is the value of 4³?',
          options: ['48', '64', '72', '96'],
          correctAnswer: 1
        },
        {
          id: 'q64',
          question: 'If a matrix A has 3 rows and 3 columns, what is its order?',
          options: ['2×3', '3×2', '3×3', '2×2'],
          correctAnswer: 2
        },
        {
          id: 'q65',
          question: 'What is the value of tan(60°)?',
          options: ['0', '1', '√3', '∞'],
          correctAnswer: 2
        },
        {
          id: 'q66',
          question: 'If the probability of an event is 0.8, what is the probability of its complement?',
          options: ['0', '0.2', '0.8', '1'],
          correctAnswer: 1
        },
        {
          id: 'q67',
          question: 'What is the value of √(-9)?',
          options: ['-3', '0', '3i', '9i'],
          correctAnswer: 2
        },
        {
          id: 'q68',
          question: 'If a sequence has first term a = 5 and common difference d = 4, what is the 6th term?',
          options: ['20', '24', '25', '30'],
          correctAnswer: 2
        },
        {
          id: 'q69',
          question: 'What is the value of ∫(cos(x))dx?',
          options: ['sin(x)', 'sin(x) + C', '-sin(x)', '-sin(x) + C'],
          correctAnswer: 1
        },
        {
          id: 'q70',
          question: 'If a vector has magnitude 8 and direction 30°, what is its x-component?',
          options: ['4', '6.93', '8', '13.86'],
          correctAnswer: 1
        },
        {
          id: 'q71',
          question: 'What is the value of C(6,2)?',
          options: ['10', '15', '20', '30'],
          correctAnswer: 1
        },
        {
          id: 'q72',
          question: 'If a function f(x) = x² is shifted 3 units up, what is the new function?',
          options: ['(x-3)²', '(x+3)²', 'x²-3', 'x²+3'],
          correctAnswer: 3
        },
        {
          id: 'q73',
          question: 'What is the value of ∫(sin(x))dx?',
          options: ['cos(x)', 'cos(x) + C', '-cos(x)', '-cos(x) + C'],
          correctAnswer: 3
        },
        {
          id: 'q74',
          question: 'If f(x) = eˣ, what is f\'(x)?',
          options: ['eˣ', '-eˣ', 'xeˣ', '-xeˣ'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the value of lim(x→0) tan(x)/x?',
          options: ['0', '1', '∞', 'Undefined'],
          correctAnswer: 1
        },
        {
          id: 'q76',
          question: 'If A = {1, 2, 3} and B = {2, 3, 4}, what is A ∩ B?',
          options: ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1, 2, 3}'],
          correctAnswer: 1
        },
        {
          id: 'q77',
          question: 'What is the value of log₂(8)?',
          options: ['2', '3', '4', '8'],
          correctAnswer: 1
        },
        {
          id: 'q78',
          question: 'If the quadratic equation x² - 7x + 12 = 0 has roots α and β, what is α × β?',
          options: ['7', '12', '-7', '-12'],
          correctAnswer: 1
        },
        {
          id: 'q79',
          question: 'What is the value of 5³?',
          options: ['100', '125', '150', '200'],
          correctAnswer: 1
        },
        {
          id: 'q80',
          question: 'If a matrix A has 4 rows and 2 columns, what is its order?',
          options: ['2×4', '4×2', '2×2', '4×4'],
          correctAnswer: 1
        },
        {
          id: 'q81',
          question: 'What is the value of sec(60°)?',
          options: ['0', '1', '2', '∞'],
          correctAnswer: 2
        },
        {
          id: 'q82',
          question: 'If the probability of an event is 0.6, what is the probability of its complement?',
          options: ['0', '0.4', '0.6', '1'],
          correctAnswer: 1
        },
        {
          id: 'q83',
          question: 'What is the value of √(-16)?',
          options: ['-4', '0', '4i', '16i'],
          correctAnswer: 2
        },
        {
          id: 'q84',
          question: 'If a sequence has first term a = 7 and common ratio r = 3, what is the 3rd term?',
          options: ['21', '42', '63', '84'],
          correctAnswer: 2
        },
        {
          id: 'q85',
          question: 'What is the value of ∫(x³)dx?',
          options: ['x⁴/4', 'x⁴/4 + C', '3x²', '3x² + C'],
          correctAnswer: 1
        },
        {
          id: 'q86',
          question: 'If a vector has magnitude 12 and direction 60°, what is its y-component?',
          options: ['6', '10.39', '12', '20.78'],
          correctAnswer: 1
        },
        {
          id: 'q87',
          question: 'What is the value of P(6,2)?',
          options: ['20', '30', '40', '50'],
          correctAnswer: 1
        },
        {
          id: 'q88',
          question: 'If a function f(x) = x⁴ is reflected over the y-axis, what is the new function?',
          options: ['-x⁴', 'x⁴', '(-x)⁴', '1/x⁴'],
          correctAnswer: 2
        },
        {
          id: 'q89',
          question: 'What is the value of ∫(1/(1+x²))dx?',
          options: ['tan⁻¹(x)', 'tan⁻¹(x) + C', 'cot⁻¹(x)', 'cot⁻¹(x) + C'],
          correctAnswer: 1
        },
        {
          id: 'q90',
          question: 'If f(x) = x⁵, what is f\'(x)?',
          options: ['5x⁴', 'x⁴', '5x⁵', 'x⁵'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'What is the derivative of e^x?',
          options: ['e^x', 'xe^x', 'e^(x-1)', 'ln(x)'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'What is the derivative of ln(x)?',
          options: ['1/x', 'x', '1/x²', 'x²'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'What is the derivative of sin(x)?',
          options: ['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'What is the derivative of cos(x)?',
          options: ['-sin(x)', 'sin(x)', '-cos(x)', 'cos(x)'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'What is the derivative of tan(x)?',
          options: ['sec²(x)', 'csc²(x)', 'cot²(x)', 'tan²(x)'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'What is the derivative of sec(x)?',
          options: ['sec(x)tan(x)', 'csc(x)cot(x)', 'sec²(x)', 'csc²(x)'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'What is the derivative of csc(x)?',
          options: ['-csc(x)cot(x)', 'csc(x)cot(x)', '-sec(x)tan(x)', 'sec(x)tan(x)'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'What is the derivative of cot(x)?',
          options: ['-csc²(x)', 'csc²(x)', '-sec²(x)', 'sec²(x)'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'What is the derivative of arcsin(x)?',
          options: ['1/√(1-x²)', '1/√(1+x²)', '1/(1-x²)', '1/(1+x²)'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'What is the derivative of arccos(x)?',
          options: ['-1/√(1-x²)', '1/√(1-x²)', '-1/√(1+x²)', '1/√(1+x²)'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'What is the derivative of arctan(x)?',
          options: ['1/(1+x²)', '1/(1-x²)', '1/√(1+x²)', '1/√(1-x²)'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'What is the integral of e^x?',
          options: ['e^x + C', 'xe^x + C', 'e^(x+1) + C', 'ln(x) + C'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'What is the integral of 1/x?',
          options: ['ln|x| + C', 'x + C', '1/x² + C', 'x² + C'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'What is the integral of sin(x)?',
          options: ['-cos(x) + C', 'cos(x) + C', 'sin(x) + C', '-sin(x) + C'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'What is the integral of cos(x)?',
          options: ['sin(x) + C', '-sin(x) + C', 'cos(x) + C', '-cos(x) + C'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is the integral of sec²(x)?',
          options: ['tan(x) + C', 'cot(x) + C', 'sec(x) + C', 'csc(x) + C'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'What is the integral of 1/(1+x²)?',
          options: ['arctan(x) + C', 'arcsin(x) + C', 'arccos(x) + C', 'ln(x) + C'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is the integral of 1/√(1-x²)?',
          options: ['arcsin(x) + C', 'arccos(x) + C', 'arctan(x) + C', 'ln(x) + C'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'What is the limit of (1 + 1/n)^n as n approaches infinity?',
          options: ['e', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'What is the limit of sin(x)/x as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'What is the limit of (e^x - 1)/x as x approaches 0?',
          options: ['1', '0', 'e', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'What is the limit of (1 - cos(x))/x as x approaches 0?',
          options: ['0', '1', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'What is the limit of (ln(1+x))/x as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'What is the limit of (a^x - 1)/x as x approaches 0?',
          options: ['ln(a)', 'a', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'What is the limit of (x^n - a^n)/(x - a) as x approaches a?',
          options: ['na^(n-1)', 'a^n', 'n', '0'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'What is the limit of (sin(ax))/(sin(bx)) as x approaches 0?',
          options: ['a/b', 'b/a', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'What is the limit of (tan(x))/x as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'What is the limit of (1 - cos(x))/x² as x approaches 0?',
          options: ['1/2', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'What is the limit of (e^x - e^(-x))/(2x) as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'What is the limit of (1 + x)^(1/x) as x approaches 0?',
          options: ['e', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'What is the limit of (x^2 - 4)/(x - 2) as x approaches 2?',
          options: ['4', '2', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'What is the limit of (x^3 - 8)/(x - 2) as x approaches 2?',
          options: ['12', '8', '6', '4'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'What is the limit of (√(x+1) - 1)/x as x approaches 0?',
          options: ['1/2', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'What is the limit of (x - sin(x))/x³ as x approaches 0?',
          options: ['1/6', '1/2', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'What is the limit of (1 - cos(x))/x as x approaches 0?',
          options: ['0', '1', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'What is the limit of (e^x - 1 - x)/x² as x approaches 0?',
          options: ['1/2', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'What is the limit of (ln(1+x) - x)/x² as x approaches 0?',
          options: ['-1/2', '1/2', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'What is the limit of (sin(x) - x)/x³ as x approaches 0?',
          options: ['-1/6', '1/6', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'What is the limit of (cos(x) - 1)/x² as x approaches 0?',
          options: ['-1/2', '1/2', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'What is the limit of (tan(x) - x)/x³ as x approaches 0?',
          options: ['1/3', '1/2', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'What is the limit of (arcsin(x))/x as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'What is the limit of (arctan(x))/x as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'What is the limit of (e^x - 1)/x as x approaches 0?',
          options: ['1', '0', 'e', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'What is the limit of (a^x - 1)/x as x approaches 0?',
          options: ['ln(a)', 'a', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'What is the limit of (x^a - 1)/(x - 1) as x approaches 1?',
          options: ['a', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'What is the limit of (log_a(1+x))/x as x approaches 0?',
          options: ['1/ln(a)', 'ln(a)', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'What is the limit of (sinh(x))/x as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'What is the limit of (cosh(x) - 1)/x² as x approaches 0?',
          options: ['1/2', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'What is the limit of (tanh(x))/x as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'What is the limit of (x - ln(1+x))/x² as x approaches 0?',
          options: ['1/2', '1', '0', '∞'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'What is the limit of (e^x - e^(-x))/(2x) as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'What is the limit of (e^x + e^(-x) - 2)/x² as x approaches 0?',
          options: ['1', '0', '∞', 'undefined'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'What is the limit of (sin(x) - x + x³/6)/x⁵ as x approaches 0?',
          options: ['1/120', '1/24', '1/6', '1'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'What is the limit of (cos(x) - 1 + x²/2)/x⁴ as x approaches 0?',
          options: ['1/24', '1/12', '1/6', '1'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'What is the limit of (tan(x) - x - x³/3)/x⁵ as x approaches 0?',
          options: ['2/15', '1/15', '1/5', '1'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'What is the limit of (arcsin(x) - x)/x³ as x approaches 0?',
          options: ['1/6', '1/2', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'What is the limit of (arctan(x) - x)/x³ as x approaches 0?',
          options: ['-1/3', '1/3', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'What is the limit of (ln(1+x) - x + x²/2)/x³ as x approaches 0?',
          options: ['1/3', '1/2', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'What is the limit of (e^x - 1 - x - x²/2)/x³ as x approaches 0?',
          options: ['1/6', '1/2', '1', '0'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'What is the limit of (sinh(x) - x)/x³ as x approaches 0?',
          options: ['1/6', '1/2', '1', '0'],
          correctAnswer: 0
        }
      ],
      '11': [ // JEE questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is the value of lim(x→0) sin(x)/x?',
          options: ['0', '1', '∞', 'Does not exist'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'If the velocity of light is 3 × 10⁸ m/s, what is its value in km/s?',
          options: ['3 × 10⁵', '3 × 10⁶', '3 × 10⁷', '3 × 10⁸'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'What is the pH of a neutral solution?',
          options: ['0', '7', '14', '1'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'In which direction does the electric field point for a positive charge?',
          options: ['Away from the charge', 'Towards the charge', 'Perpendicular', 'No direction'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'What is the atomic number of Carbon?',
          options: ['4', '6', '8', '12'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'If a body moves with constant acceleration, what is the shape of its velocity-time graph?',
          options: ['Parabola', 'Straight line', 'Circle', 'Hyperbola'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What is the value of Avogadros number?',
          options: ['6.022 × 10²²', '6.022 × 10²³', '6.022 × 10²⁴', '6.022 × 10²⁵'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'What is the SI unit of force?',
          options: ['Joule', 'Newton', 'Watt', 'Pascal'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'In which process is heat absorbed?',
          options: ['Condensation', 'Freezing', 'Evaporation', 'Deposition'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'What is the formula for kinetic energy?',
          options: ['mv', 'mgh', '½mv²', 'mgh²'],
          correctAnswer: 2
        },
        {
          id: 'q11',
          question: 'What is the value of Avogadros number?',
          options: ['6.022 × 10²²', '6.022 × 10²³', '6.022 × 10²⁴', '6.022 × 10²⁵'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'What is the SI unit of force?',
          options: ['Joule', 'Newton', 'Watt', 'Pascal'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'In which process is heat absorbed?',
          options: ['Condensation', 'Freezing', 'Evaporation', 'Deposition'],
          correctAnswer: 2
        },
        {
          id: 'q14',
          question: 'What is the pH of a neutral solution?',
          options: ['0', '7', '14', '1'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'What is the atomic number of Carbon?',
          options: ['4', '6', '8', '12'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'If the velocity of light is 3 × 10⁸ m/s, what is its value in km/s?',
          options: ['3 × 10⁵', '3 × 10⁶', '3 × 10⁷', '3 × 10⁸'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'What is the value of lim(x→0) sin(x)/x?',
          options: ['0', '1', '∞', 'Does not exist'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'In which direction does the electric field point for a positive charge?',
          options: ['Away from the charge', 'Towards the charge', 'Perpendicular', 'No direction'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'If a body moves with constant acceleration, what is the shape of its velocity-time graph?',
          options: ['Parabola', 'Straight line', 'Circle', 'Hyperbola'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'What is the formula for potential energy?',
          options: ['mv', 'mgh', '½mv²', 'Fd'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the value of Avogadro\'s number?',
          options: ['6.022 × 10²³', '6.022 × 10²²', '6.022 × 10²⁴', '6.022 × 10²⁵'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'What is the speed of light in vacuum?',
          options: ['3 × 10⁸ m/s', '3 × 10⁹ m/s', '3 × 10¹⁰ m/s', '3 × 10¹¹ m/s'],
          correctAnswer: 0
        },
        {
          id: 'q23',
          question: 'What is the formula for kinetic energy?',
          options: ['mv', 'mgh', '½mv²', 'Fd'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'What is the charge of an electron?',
          options: ['+1.6 × 10⁻¹⁹ C', '-1.6 × 10⁻¹⁹ C', '+1.6 × 10⁻¹⁸ C', '-1.6 × 10⁻¹⁸ C'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'What is the value of Planck\'s constant?',
          options: ['6.626 × 10⁻³⁴ J·s', '6.626 × 10⁻³³ J·s', '6.626 × 10⁻³⁵ J·s', '6.626 × 10⁻³⁶ J·s'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'What is the formula for force?',
          options: ['mv', 'ma', 'mgh', '½mv²'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'What is the value of gravitational constant G?',
          options: ['6.674 × 10⁻¹¹ N·m²/kg²', '6.674 × 10⁻¹² N·m²/kg²', '6.674 × 10⁻¹³ N·m²/kg²', '6.674 × 10⁻¹⁴ N·m²/kg²'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'What is the formula for momentum?',
          options: ['mv', 'ma', 'mgh', '½mv²'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'What is the value of Boltzmann constant?',
          options: ['1.38 × 10⁻²³ J/K', '1.38 × 10⁻²² J/K', '1.38 × 10⁻²⁴ J/K', '1.38 × 10⁻²⁵ J/K'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'What is the formula for work done?',
          options: ['mv', 'ma', 'Fd', '½mv²'],
          correctAnswer: 2
        },
        {
          id: 'q31',
          question: 'What is the value of elementary charge?',
          options: ['1.6 × 10⁻¹⁹ C', '1.6 × 10⁻¹⁸ C', '1.6 × 10⁻²⁰ C', '1.6 × 10⁻²¹ C'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'What is the formula for power?',
          options: ['W/t', 'Fd', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'What is the value of Rydberg constant?',
          options: ['1.097 × 10⁷ m⁻¹', '1.097 × 10⁶ m⁻¹', '1.097 × 10⁸ m⁻¹', '1.097 × 10⁹ m⁻¹'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'What is the formula for acceleration?',
          options: ['v/t', 'd/t', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'What is the value of Stefan-Boltzmann constant?',
          options: ['5.67 × 10⁻⁸ W/m²K⁴', '5.67 × 10⁻⁹ W/m²K⁴', '5.67 × 10⁻⁷ W/m²K⁴', '5.67 × 10⁻¹⁰ W/m²K⁴'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'What is the formula for pressure?',
          options: ['F/A', 'Fd', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'What is the value of gas constant R?',
          options: ['8.314 J/mol·K', '8.314 J/mol·K²', '8.314 J²/mol·K', '8.314 J/mol²·K'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'What is the formula for density?',
          options: ['m/V', 'V/m', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'What is the value of permittivity of free space?',
          options: ['8.854 × 10⁻¹² C²/N·m²', '8.854 × 10⁻¹³ C²/N·m²', '8.854 × 10⁻¹¹ C²/N·m²', '8.854 × 10⁻¹⁴ C²/N·m²'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'What is the formula for electric field?',
          options: ['F/q', 'q/F', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'What is the value of Avogadro\'s number?',
          options: ['6.022 × 10²³', '6.022 × 10²²', '6.022 × 10²⁴', '6.022 × 10²⁵'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'What is the speed of light in vacuum?',
          options: ['3 × 10⁸ m/s', '3 × 10⁹ m/s', '3 × 10¹⁰ m/s', '3 × 10¹¹ m/s'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What is the formula for kinetic energy?',
          options: ['mv', 'mgh', '½mv²', 'Fd'],
          correctAnswer: 2
        },
        {
          id: 'q44',
          question: 'What is the charge of an electron?',
          options: ['+1.6 × 10⁻¹⁹ C', '-1.6 × 10⁻¹⁹ C', '+1.6 × 10⁻¹⁸ C', '-1.6 × 10⁻¹⁸ C'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'What is the value of Planck\'s constant?',
          options: ['6.626 × 10⁻³⁴ J·s', '6.626 × 10⁻³³ J·s', '6.626 × 10⁻³⁵ J·s', '6.626 × 10⁻³⁶ J·s'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'What is the formula for force?',
          options: ['mv', 'ma', 'mgh', '½mv²'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'What is the value of gravitational constant G?',
          options: ['6.674 × 10⁻¹¹ N·m²/kg²', '6.674 × 10⁻¹² N·m²/kg²', '6.674 × 10⁻¹³ N·m²/kg²', '6.674 × 10⁻¹⁴ N·m²/kg²'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'What is the formula for momentum?',
          options: ['mv', 'ma', 'mgh', '½mv²'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What is the value of Boltzmann constant?',
          options: ['1.38 × 10⁻²³ J/K', '1.38 × 10⁻²² J/K', '1.38 × 10⁻²⁴ J/K', '1.38 × 10⁻²⁵ J/K'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'What is the formula for work done?',
          options: ['mv', 'ma', 'Fd', '½mv²'],
          correctAnswer: 2
        },
        {
          id: 'q51',
          question: 'What is the value of elementary charge?',
          options: ['1.6 × 10⁻¹⁹ C', '1.6 × 10⁻¹⁸ C', '1.6 × 10⁻²⁰ C', '1.6 × 10⁻²¹ C'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'What is the formula for power?',
          options: ['W/t', 'Fd', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'What is the value of Rydberg constant?',
          options: ['1.097 × 10⁷ m⁻¹', '1.097 × 10⁶ m⁻¹', '1.097 × 10⁸ m⁻¹', '1.097 × 10⁹ m⁻¹'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'What is the formula for acceleration?',
          options: ['v/t', 'd/t', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'What is the value of Stefan-Boltzmann constant?',
          options: ['5.67 × 10⁻⁸ W/m²K⁴', '5.67 × 10⁻⁹ W/m²K⁴', '5.67 × 10⁻⁷ W/m²K⁴', '5.67 × 10⁻¹⁰ W/m²K⁴'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'What is the formula for pressure?',
          options: ['F/A', 'Fd', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'What is the value of gas constant R?',
          options: ['8.314 J/mol·K', '8.314 J/mol·K²', '8.314 J²/mol·K', '8.314 J/mol²·K'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'What is the formula for density?',
          options: ['m/V', 'V/m', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the value of permittivity of free space?',
          options: ['8.854 × 10⁻¹² C²/N·m²', '8.854 × 10⁻¹³ C²/N·m²', '8.854 × 10⁻¹¹ C²/N·m²', '8.854 × 10⁻¹⁴ C²/N·m²'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'What is the formula for electric field?',
          options: ['F/q', 'q/F', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the value of permeability of free space?',
          options: ['4π × 10⁻⁷ H/m', '4π × 10⁻⁸ H/m', '4π × 10⁻⁹ H/m', '4π × 10⁻¹⁰ H/m'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'What is the formula for magnetic field?',
          options: ['F/qv', 'qv/F', 'mv', 'ma'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'What is the value of electron mass?',
          options: ['9.109 × 10⁻³¹ kg', '9.109 × 10⁻³² kg', '9.109 × 10⁻³³ kg', '9.109 × 10⁻³⁴ kg'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'What is the formula for capacitance?',
          options: ['Q/V', 'V/Q', 'QV', 'Q/V²'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'What is the value of proton mass?',
          options: ['1.673 × 10⁻²⁷ kg', '1.673 × 10⁻²⁸ kg', '1.673 × 10⁻²⁹ kg', '1.673 × 10⁻³⁰ kg'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'What is the formula for inductance?',
          options: ['Φ/I', 'I/Φ', 'ΦI', 'Φ/I²'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'What is the value of neutron mass?',
          options: ['1.675 × 10⁻²⁷ kg', '1.675 × 10⁻²⁸ kg', '1.675 × 10⁻²⁹ kg', '1.675 × 10⁻³⁰ kg'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'What is the formula for resistance?',
          options: ['V/I', 'I/V', 'VI', 'V/I²'],
          correctAnswer: 0
        },
        {
          id: 'q69',
          question: 'What is the value of speed of sound in air?',
          options: ['330 m/s', '340 m/s', '350 m/s', '360 m/s'],
          correctAnswer: 1
        },
        {
          id: 'q70',
          question: 'What is the formula for frequency?',
          options: ['1/T', 'T/1', 'T', '1/T²'],
          correctAnswer: 0
        },
        {
          id: 'q71',
          question: 'What is the value of acceleration due to gravity?',
          options: ['9.8 m/s²', '10 m/s²', '9.81 m/s²', '9.9 m/s²'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'What is the formula for wavelength?',
          options: ['v/f', 'f/v', 'vf', 'v/f²'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What is the value of specific heat of water?',
          options: ['4186 J/kg·K', '4200 J/kg·K', '4300 J/kg·K', '4400 J/kg·K'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'What is the formula for angular velocity?',
          options: ['θ/t', 't/θ', 'θt', 'θ/t²'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the value of universal gas constant?',
          options: ['8.314 J/mol·K', '8.314 J/mol·K²', '8.314 J²/mol·K', '8.314 J/mol²·K'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'What is the formula for angular acceleration?',
          options: ['ω/t', 't/ω', 'ωt', 'ω/t²'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'What is the value of Faraday constant?',
          options: ['96485 C/mol', '96500 C/mol', '96600 C/mol', '97000 C/mol'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'What is the formula for torque?',
          options: ['rF sin(θ)', 'rF cos(θ)', 'rF tan(θ)', 'rF cot(θ)'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'What is the value of electron charge magnitude?',
          options: ['1.602 × 10⁻¹⁹ C', '1.602 × 10⁻¹⁸ C', '1.602 × 10⁻²⁰ C', '1.602 × 10⁻²¹ C'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'What is the formula for angular momentum?',
          options: ['Iω', 'ω/I', 'Iω²', 'I/ω'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'What is the value of speed of light in water?',
          options: ['2.25 × 10⁸ m/s', '2.26 × 10⁸ m/s', '2.27 × 10⁸ m/s', '2.28 × 10⁸ m/s'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'What is the formula for centripetal force?',
          options: ['mv²/r', 'r/mv²', 'mv²r', 'mv²/r²'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What is the value of permittivity of water?',
          options: ['80.1', '81.1', '82.1', '83.1'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'What is the formula for centripetal acceleration?',
          options: ['v²/r', 'r/v²', 'v²r', 'v²/r²'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the value of magnetic permeability of vacuum?',
          options: ['4π × 10⁻⁷ H/m', '4π × 10⁻⁸ H/m', '4π × 10⁻⁹ H/m', '4π × 10⁻¹⁰ H/m'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'What is the formula for magnetic flux?',
          options: ['BA cos(θ)', 'BA sin(θ)', 'BA tan(θ)', 'BA cot(θ)'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What is the value of specific heat of air?',
          options: ['1005 J/kg·K', '1010 J/kg·K', '1020 J/kg·K', '1030 J/kg·K'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'What is the formula for magnetic moment?',
          options: ['IA', 'A/I', 'IA²', 'I/A'],
          correctAnswer: 0
        },
        {
          id: 'q89',
          question: 'What is the value of thermal conductivity of water?',
          options: ['0.6 W/m·K', '0.7 W/m·K', '0.8 W/m·K', '0.9 W/m·K'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'What is the formula for magnetic force?',
          options: ['qvB sin(θ)', 'qvB cos(θ)', 'qvB tan(θ)', 'qvB cot(θ)'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'What is the formula for electric force?',
          options: ['kq₁q₂/r²', 'kq₁q₂/r', 'q₁q₂/r²', 'q₁q₂/r'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'What is the formula for gravitational force?',
          options: ['Gm₁m₂/r²', 'Gm₁m₂/r', 'm₁m₂/r²', 'm₁m₂/r'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'What is the formula for centripetal force?',
          options: ['mv²/r', 'mv/r', 'm²v/r', 'mv²/r²'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'What is the formula for kinetic energy?',
          options: ['(1/2)mv²', 'mv²', '(1/2)mv', 'mv'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'What is the formula for potential energy?',
          options: ['mgh', 'mg', 'mh', 'gh'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'What is the formula for work?',
          options: ['F·d', 'Fd', 'F/d', 'd/F'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'What is the formula for power?',
          options: ['W/t', 'Wt', 'W+t', 'W-t'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'What is the formula for momentum?',
          options: ['mv', 'm/v', 'v/m', 'm²v'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'What is the formula for impulse?',
          options: ['FΔt', 'F/Δt', 'F+Δt', 'F-Δt'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'What is the formula for angular momentum?',
          options: ['Iω', 'I/ω', 'I+ω', 'I-ω'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'What is the formula for torque?',
          options: ['r×F', 'r·F', 'r/F', 'F/r'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'What is the formula for moment of inertia?',
          options: ['Σmr²', 'Σmr', 'Σm/r²', 'Σm²r'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'What is the formula for angular velocity?',
          options: ['ω = dθ/dt', 'ω = dt/dθ', 'ω = θ/t', 'ω = t/θ'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'What is the formula for angular acceleration?',
          options: ['α = dω/dt', 'α = dt/dω', 'α = ω/t', 'α = t/ω'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'What is the formula for simple harmonic motion?',
          options: ['x = A sin(ωt + φ)', 'x = A cos(ωt + φ)', 'x = A tan(ωt + φ)', 'x = A cot(ωt + φ)'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is the formula for period of simple harmonic motion?',
          options: ['T = 2π√(m/k)', 'T = 2π√(k/m)', 'T = 2π(m/k)', 'T = 2π(k/m)'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'What is the formula for frequency?',
          options: ['f = 1/T', 'f = T', 'f = T²', 'f = √T'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is the formula for wave speed?',
          options: ['v = fλ', 'v = f/λ', 'v = λ/f', 'v = f+λ'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'What is the formula for Doppler effect?',
          options: ['f\' = f(v ± v₀)/(v ∓ vₛ)', 'f\' = f(v ∓ v₀)/(v ± vₛ)', 'f\' = f(v ± v₀)/(v ± vₛ)', 'f\' = f(v ∓ v₀)/(v ∓ vₛ)'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'What is the formula for electric field?',
          options: ['E = F/q', 'E = Fq', 'E = F+q', 'E = F-q'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'What is the formula for electric potential?',
          options: ['V = kq/r', 'V = kq/r²', 'V = kq²/r', 'V = kq²/r²'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'What is the formula for capacitance?',
          options: ['C = Q/V', 'C = QV', 'C = Q+V', 'C = Q-V'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'What is the formula for resistance?',
          options: ['R = V/I', 'R = VI', 'R = V+I', 'R = V-I'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'What is the formula for Ohm\'s law?',
          options: ['V = IR', 'V = I/R', 'V = R/I', 'V = I+R'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'What is the formula for power in electrical circuits?',
          options: ['P = IV', 'P = I/V', 'P = V/I', 'P = I+V'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'What is the formula for magnetic field due to a current?',
          options: ['B = μ₀I/(2πr)', 'B = μ₀I/(2πr²)', 'B = μ₀I²/(2πr)', 'B = μ₀I²/(2πr²)'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'What is the formula for magnetic flux?',
          options: ['Φ = B·A', 'Φ = BA', 'Φ = B/A', 'Φ = A/B'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'What is the formula for Faraday\'s law?',
          options: ['ε = -dΦ/dt', 'ε = dΦ/dt', 'ε = -dΦ/d²t', 'ε = dΦ/d²t'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'What is the formula for Lenz\'s law?',
          options: ['Induced EMF opposes change in flux', 'Induced EMF supports change in flux', 'Induced EMF equals change in flux', 'Induced EMF is independent of flux'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'What is the formula for self-inductance?',
          options: ['L = Φ/I', 'L = ΦI', 'L = Φ+I', 'L = Φ-I'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'What is the formula for mutual inductance?',
          options: ['M = Φ₂₁/I₁', 'M = Φ₂₁I₁', 'M = Φ₂₁+I₁', 'M = Φ₂₁-I₁'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'What is the formula for energy stored in inductor?',
          options: ['U = (1/2)LI²', 'U = LI²', 'U = (1/2)LI', 'U = LI'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'What is the formula for energy stored in capacitor?',
          options: ['U = (1/2)CV²', 'U = CV²', 'U = (1/2)CV', 'U = CV'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'What is the formula for RMS current?',
          options: ['I_rms = I₀/√2', 'I_rms = I₀√2', 'I_rms = I₀/2', 'I_rms = 2I₀'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'What is the formula for RMS voltage?',
          options: ['V_rms = V₀/√2', 'V_rms = V₀√2', 'V_rms = V₀/2', 'V_rms = 2V₀'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'What is the formula for impedance?',
          options: ['Z = √(R² + (X_L - X_C)²)', 'Z = R + (X_L - X_C)', 'Z = R² + (X_L - X_C)²', 'Z = R(X_L - X_C)'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'What is the formula for phase angle?',
          options: ['φ = arctan((X_L - X_C)/R)', 'φ = arctan(R/(X_L - X_C))', 'φ = arctan((X_L + X_C)/R)', 'φ = arctan(R/(X_L + X_C))'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'What is the formula for resonant frequency?',
          options: ['f = 1/(2π√(LC))', 'f = 2π√(LC)', 'f = 1/(2πLC)', 'f = 2πLC'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'What is the formula for de Broglie wavelength?',
          options: ['λ = h/p', 'λ = h/p²', 'λ = hp', 'λ = hp²'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'What is the formula for photoelectric effect?',
          options: ['E = hf - φ', 'E = hf + φ', 'E = hf/φ', 'E = hfφ'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'What is the formula for Compton effect?',
          options: ['Δλ = (h/(mc))(1 - cos(θ))', 'Δλ = (h/(mc²))(1 - cos(θ))', 'Δλ = (h/(m²c))(1 - cos(θ))', 'Δλ = (h/(m²c²))(1 - cos(θ))'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'What is the formula for uncertainty principle?',
          options: ['ΔxΔp ≥ ℏ/2', 'ΔxΔp ≥ ℏ', 'ΔxΔp ≥ 2ℏ', 'ΔxΔp ≥ ℏ²'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'What is the formula for Schrödinger equation?',
          options: ['iℏ∂ψ/∂t = Ĥψ', 'iℏ∂²ψ/∂t² = Ĥψ', 'iℏ∂ψ/∂t = Ĥ²ψ', 'iℏ∂²ψ/∂t² = Ĥ²ψ'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'What is the formula for energy levels in hydrogen atom?',
          options: ['E_n = -13.6/n² eV', 'E_n = 13.6/n² eV', 'E_n = -13.6n² eV', 'E_n = 13.6n² eV'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'What is the formula for Rydberg constant?',
          options: ['R = 1.097×10⁷ m⁻¹', 'R = 1.097×10⁶ m⁻¹', 'R = 1.097×10⁸ m⁻¹', 'R = 1.097×10⁹ m⁻¹'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'What is the formula for Bohr radius?',
          options: ['a₀ = 5.29×10⁻¹¹ m', 'a₀ = 5.29×10⁻¹⁰ m', 'a₀ = 5.29×10⁻¹² m', 'a₀ = 5.29×10⁻¹³ m'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'What is the formula for nuclear binding energy?',
          options: ['E = Δmc²', 'E = Δm/c²', 'E = Δm²c²', 'E = Δm²/c²'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'What is the formula for half-life?',
          options: ['T₁/₂ = (ln 2)/λ', 'T₁/₂ = λ/(ln 2)', 'T₁/₂ = (ln 2)λ', 'T₁/₂ = λ²/(ln 2)'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'What is the formula for radioactive decay?',
          options: ['N = N₀e^(-λt)', 'N = N₀e^(λt)', 'N = N₀e^(-λt²)', 'N = N₀e^(λt²)'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'What is the formula for activity?',
          options: ['A = λN', 'A = N/λ', 'A = λN²', 'A = N²/λ'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'What is the formula for mass-energy equivalence?',
          options: ['E = mc²', 'E = m/c²', 'E = m²c²', 'E = m²/c²'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'What is the formula for relativistic momentum?',
          options: ['p = γmv', 'p = mv/γ', 'p = γmv²', 'p = mv²/γ'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'What is the formula for time dilation?',
          options: ['Δt = γΔt₀', 'Δt = Δt₀/γ', 'Δt = γ²Δt₀', 'Δt = Δt₀/γ²'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'What is the formula for length contraction?',
          options: ['L = L₀/γ', 'L = γL₀', 'L = L₀/γ²', 'L = γ²L₀'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'What is the formula for Lorentz factor?',
          options: ['γ = 1/√(1 - v²/c²)', 'γ = √(1 - v²/c²)', 'γ = 1/(1 - v²/c²)', 'γ = (1 - v²/c²)'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'What is the formula for relativistic energy?',
          options: ['E = γmc²', 'E = mc²/γ', 'E = γ²mc²', 'E = mc²/γ²'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'What is the formula for kinetic energy in relativity?',
          options: ['K = (γ - 1)mc²', 'K = (γ + 1)mc²', 'K = γmc²', 'K = mc²/γ'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'What is the formula for rest energy?',
          options: ['E₀ = mc²', 'E₀ = mc', 'E₀ = m²c²', 'E₀ = m²c'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'What is the formula for total energy?',
          options: ['E = √((pc)² + (mc²)²)', 'E = (pc)² + (mc²)²', 'E = √(pc + mc²)', 'E = pc + mc²'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'What is the formula for velocity addition in relativity?',
          options: ['u = (v + u\')/(1 + vu\'/c²)', 'u = (v + u\')/(1 - vu\'/c²)', 'u = (v - u\')/(1 + vu\'/c²)', 'u = (v - u\')/(1 - vu\'/c²)'],
          correctAnswer: 0
        }
      ],
      '12': [ // NEET questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'Which organelle is known as the powerhouse of the cell?',
          options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'What is the normal human body temperature?',
          options: ['36.5°C', '37°C', '37.5°C', '38°C'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'Which blood group is known as the universal donor?',
          options: ['A', 'B', 'AB', 'O'],
          correctAnswer: 3
        },
        {
          id: 'q4',
          question: 'How many chambers does the human heart have?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'What is the largest organ in the human body?',
          options: ['Liver', 'Lungs', 'Skin', 'Intestine'],
          correctAnswer: 2
        },
        {
          id: 'q6',
          question: 'Which vitamin is produced by the human body when exposed to sunlight?',
          options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
          correctAnswer: 2
        },
        {
          id: 'q7',
          question: 'What is the basic unit of heredity?',
          options: ['Chromosome', 'Gene', 'DNA', 'RNA'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'How many bones are there in an adult human body?',
          options: ['196', '206', '216', '226'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'Which part of the brain controls breathing?',
          options: ['Cerebrum', 'Cerebellum', 'Medulla Oblongata', 'Hypothalamus'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'What is the pH of human blood?',
          options: ['6.8', '7.0', '7.4', '8.0'],
          correctAnswer: 2
        },
        {
          id: 'q11',
          question: 'Which organelle is known as the powerhouse of the cell?',
          options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'What is the normal human body temperature?',
          options: ['36.5°C', '37°C', '37.5°C', '38°C'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'Which blood group is known as the universal donor?',
          options: ['A', 'B', 'AB', 'O'],
          correctAnswer: 3
        },
        {
          id: 'q14',
          question: 'How many chambers does the human heart have?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 2
        },
        {
          id: 'q15',
          question: 'What is the largest organ in the human body?',
          options: ['Liver', 'Lungs', 'Skin', 'Intestine'],
          correctAnswer: 2
        },
        {
          id: 'q16',
          question: 'Which vitamin is produced by the human body when exposed to sunlight?',
          options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
          correctAnswer: 2
        },
        {
          id: 'q17',
          question: 'What is the basic unit of heredity?',
          options: ['Chromosome', 'Gene', 'DNA', 'RNA'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'How many bones are there in an adult human body?',
          options: ['196', '206', '216', '226'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'Which part of the brain controls breathing?',
          options: ['Cerebrum', 'Cerebellum', 'Medulla Oblongata', 'Hypothalamus'],
          correctAnswer: 2
        },
        {
          id: 'q20',
          question: 'Which blood group is known as the universal recipient?',
          options: ['A', 'B', 'AB', 'O'],
          correctAnswer: 2
        },
        {
          id: 'q21',
          question: 'What is the largest organ in the human body?',
          options: ['Liver', 'Lungs', 'Skin', 'Intestine'],
          correctAnswer: 2
        },
        {
          id: 'q22',
          question: 'Which blood group is known as the universal donor?',
          options: ['A', 'B', 'AB', 'O'],
          correctAnswer: 3
        },
        {
          id: 'q23',
          question: 'What is the normal human body temperature?',
          options: ['36.5°C', '37°C', '37.5°C', '38°C'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'How many chambers does the human heart have?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 2
        },
        {
          id: 'q25',
          question: 'What is the largest bone in the human body?',
          options: ['Femur', 'Tibia', 'Humerus', 'Radius'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'Which is the smallest bone in the human body?',
          options: ['Stapes', 'Incus', 'Malleus', 'Cochlea'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'What is the normal resting heart rate for adults?',
          options: ['40-60 bpm', '60-100 bpm', '100-120 bpm', '120-140 bpm'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'How many pairs of ribs does a human have?',
          options: ['10', '11', '12', '13'],
          correctAnswer: 2
        },
        {
          id: 'q29',
          question: 'What is the pH of human blood?',
          options: ['6.8-7.0', '7.0-7.2', '7.35-7.45', '7.5-7.8'],
          correctAnswer: 2
        },
        {
          id: 'q30',
          question: 'Which is the longest nerve in the human body?',
          options: ['Sciatic nerve', 'Vagus nerve', 'Optic nerve', 'Spinal nerve'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'How many chromosomes does a human have?',
          options: ['42', '44', '46', '48'],
          correctAnswer: 2
        },
        {
          id: 'q32',
          question: 'What is the largest part of the human brain?',
          options: ['Cerebrum', 'Cerebellum', 'Brainstem', 'Medulla'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'Which is the smallest organ in the human body?',
          options: ['Pineal gland', 'Pituitary gland', 'Thyroid gland', 'Adrenal gland'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'What is the normal blood pressure for adults?',
          options: ['90/60 mmHg', '100/70 mmHg', '120/80 mmHg', '140/90 mmHg'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'How many bones are there in an adult human body?',
          options: ['196', '206', '216', '226'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'What is the function of red blood cells?',
          options: ['Fight infection', 'Carry oxygen', 'Clot blood', 'Produce antibodies'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'Which is the largest gland in the human body?',
          options: ['Liver', 'Pancreas', 'Thyroid', 'Adrenal'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'What is the normal breathing rate for adults?',
          options: ['10-12 per minute', '12-16 per minute', '16-20 per minute', '20-24 per minute'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'How many teeth does an adult human have?',
          options: ['28', '30', '32', '34'],
          correctAnswer: 2
        },
        {
          id: 'q40',
          question: 'What is the function of white blood cells?',
          options: ['Carry oxygen', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is the largest organ in the human body?',
          options: ['Liver', 'Lungs', 'Skin', 'Intestine'],
          correctAnswer: 2
        },
        {
          id: 'q42',
          question: 'Which blood group is known as the universal donor?',
          options: ['A', 'B', 'AB', 'O'],
          correctAnswer: 3
        },
        {
          id: 'q43',
          question: 'What is the normal human body temperature?',
          options: ['36.5°C', '37°C', '37.5°C', '38°C'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'How many chambers does the human heart have?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 2
        },
        {
          id: 'q45',
          question: 'What is the largest bone in the human body?',
          options: ['Femur', 'Tibia', 'Humerus', 'Radius'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'Which is the smallest bone in the human body?',
          options: ['Stapes', 'Incus', 'Malleus', 'Cochlea'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'What is the normal resting heart rate for adults?',
          options: ['40-60 bpm', '60-100 bpm', '100-120 bpm', '120-140 bpm'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'How many pairs of ribs does a human have?',
          options: ['10', '11', '12', '13'],
          correctAnswer: 2
        },
        {
          id: 'q49',
          question: 'What is the pH of human blood?',
          options: ['6.8-7.0', '7.0-7.2', '7.35-7.45', '7.5-7.8'],
          correctAnswer: 2
        },
        {
          id: 'q50',
          question: 'Which is the longest nerve in the human body?',
          options: ['Sciatic nerve', 'Vagus nerve', 'Optic nerve', 'Spinal nerve'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'How many chromosomes does a human have?',
          options: ['42', '44', '46', '48'],
          correctAnswer: 2
        },
        {
          id: 'q52',
          question: 'What is the largest part of the human brain?',
          options: ['Cerebrum', 'Cerebellum', 'Brainstem', 'Medulla'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'Which is the smallest organ in the human body?',
          options: ['Pineal gland', 'Pituitary gland', 'Thyroid gland', 'Adrenal gland'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'What is the normal blood pressure for adults?',
          options: ['90/60 mmHg', '100/70 mmHg', '120/80 mmHg', '140/90 mmHg'],
          correctAnswer: 2
        },
        {
          id: 'q55',
          question: 'How many bones are there in an adult human body?',
          options: ['196', '206', '216', '226'],
          correctAnswer: 1
        },
        {
          id: 'q56',
          question: 'What is the function of red blood cells?',
          options: ['Fight infection', 'Carry oxygen', 'Clot blood', 'Produce antibodies'],
          correctAnswer: 1
        },
        {
          id: 'q57',
          question: 'Which is the largest gland in the human body?',
          options: ['Liver', 'Pancreas', 'Thyroid', 'Adrenal'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'What is the normal breathing rate for adults?',
          options: ['10-12 per minute', '12-16 per minute', '16-20 per minute', '20-24 per minute'],
          correctAnswer: 1
        },
        {
          id: 'q59',
          question: 'How many teeth does an adult human have?',
          options: ['28', '30', '32', '34'],
          correctAnswer: 2
        },
        {
          id: 'q60',
          question: 'What is the function of white blood cells?',
          options: ['Carry oxygen', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 1
        },
        {
          id: 'q61',
          question: 'Which is the longest bone in the human body?',
          options: ['Femur', 'Tibia', 'Humerus', 'Radius'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'What is the function of platelets?',
          options: ['Carry oxygen', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 2
        },
        {
          id: 'q63',
          question: 'Which is the smallest bone in the human body?',
          options: ['Stapes', 'Incus', 'Malleus', 'Cochlea'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'What is the function of plasma?',
          options: ['Carry oxygen', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 3
        },
        {
          id: 'q65',
          question: 'Which is the largest artery in the human body?',
          options: ['Aorta', 'Pulmonary artery', 'Carotid artery', 'Femoral artery'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'What is the function of hemoglobin?',
          options: ['Carry oxygen', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'Which is the largest vein in the human body?',
          options: ['Superior vena cava', 'Inferior vena cava', 'Pulmonary vein', 'Jugular vein'],
          correctAnswer: 1
        },
        {
          id: 'q68',
          question: 'What is the function of insulin?',
          options: ['Regulate blood sugar', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q69',
          question: 'Which is the largest muscle in the human body?',
          options: ['Gluteus maximus', 'Quadriceps', 'Latissimus dorsi', 'Deltoid'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'What is the function of adrenaline?',
          options: ['Regulate blood pressure', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q71',
          question: 'Which is the smallest muscle in the human body?',
          options: ['Stapedius', 'Tensor tympani', 'Auricularis', 'Orbicularis oculi'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'What is the function of thyroxine?',
          options: ['Regulate metabolism', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'Which is the largest organelle in the cell?',
          options: ['Nucleus', 'Mitochondria', 'Endoplasmic reticulum', 'Golgi apparatus'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'What is the function of DNA?',
          options: ['Store genetic information', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'Which is the smallest organelle in the cell?',
          options: ['Ribosome', 'Mitochondria', 'Endoplasmic reticulum', 'Golgi apparatus'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'What is the function of RNA?',
          options: ['Protein synthesis', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'Which is the largest cell in the human body?',
          options: ['Ovum', 'Sperm', 'Neuron', 'Muscle cell'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'What is the function of mitochondria?',
          options: ['Produce energy', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'Which is the smallest cell in the human body?',
          options: ['Sperm', 'Ovum', 'Neuron', 'Muscle cell'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'What is the function of ribosomes?',
          options: ['Protein synthesis', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'Which is the largest part of the digestive system?',
          options: ['Stomach', 'Small intestine', 'Large intestine', 'Liver'],
          correctAnswer: 1
        },
        {
          id: 'q82',
          question: 'What is the function of the liver?',
          options: ['Detoxify blood', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'Which is the largest part of the respiratory system?',
          options: ['Trachea', 'Bronchi', 'Lungs', 'Alveoli'],
          correctAnswer: 2
        },
        {
          id: 'q84',
          question: 'What is the function of the kidneys?',
          options: ['Filter blood', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'Which is the largest part of the nervous system?',
          options: ['Brain', 'Spinal cord', 'Nerves', 'Neurons'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'What is the function of the pancreas?',
          options: ['Produce insulin', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'Which is the largest part of the endocrine system?',
          options: ['Pituitary gland', 'Thyroid gland', 'Adrenal gland', 'Pancreas'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'What is the function of the spleen?',
          options: ['Filter blood', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 1
        },
        {
          id: 'q89',
          question: 'Which is the largest part of the immune system?',
          options: ['Spleen', 'Lymph nodes', 'Bone marrow', 'Thymus'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'What is the function of the thymus?',
          options: ['Produce T cells', 'Fight infection', 'Clot blood', 'Transport nutrients'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'Which is the largest organ in the human body?',
          options: ['Liver', 'Skin', 'Lungs', 'Intestines'],
          correctAnswer: 1
        },
        {
          id: 'q92',
          question: 'Which is the smallest bone in the human body?',
          options: ['Stapes', 'Incus', 'Malleus', 'Cochlea'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'Which is the longest bone in the human body?',
          options: ['Femur', 'Tibia', 'Fibula', 'Humerus'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'Which is the strongest muscle in the human body?',
          options: ['Masseter', 'Heart', 'Gluteus maximus', 'Quadriceps'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'Which is the largest muscle in the human body?',
          options: ['Gluteus maximus', 'Latissimus dorsi', 'Quadriceps', 'Hamstrings'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'Which is the smallest muscle in the human body?',
          options: ['Stapedius', 'Tensor tympani', 'Auricularis', 'Orbicularis oculi'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'Which is the largest artery in the human body?',
          options: ['Aorta', 'Pulmonary artery', 'Carotid artery', 'Femoral artery'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'Which is the largest vein in the human body?',
          options: ['Vena cava', 'Pulmonary vein', 'Jugular vein', 'Femoral vein'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'Which is the largest gland in the human body?',
          options: ['Liver', 'Pancreas', 'Thyroid', 'Adrenal'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'Which is the smallest gland in the human body?',
          options: ['Pineal gland', 'Pituitary gland', 'Thyroid gland', 'Adrenal gland'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'Which is the largest part of the brain?',
          options: ['Cerebrum', 'Cerebellum', 'Brainstem', 'Medulla'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'Which is the smallest part of the brain?',
          options: ['Pineal gland', 'Pituitary gland', 'Hypothalamus', 'Thalamus'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'Which is the largest part of the eye?',
          options: ['Sclera', 'Cornea', 'Iris', 'Retina'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'Which is the smallest part of the eye?',
          options: ['Fovea', 'Macula', 'Optic disc', 'Blind spot'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'Which is the largest part of the ear?',
          options: ['Pinna', 'Eardrum', 'Cochlea', 'Semicircular canals'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'Which is the smallest part of the ear?',
          options: ['Stapes', 'Incus', 'Malleus', 'Cochlea'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'Which is the largest part of the nose?',
          options: ['Nasal cavity', 'Nasal septum', 'Turbinates', 'Olfactory bulb'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'Which is the smallest part of the nose?',
          options: ['Olfactory receptors', 'Nasal hairs', 'Mucus glands', 'Blood vessels'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'Which is the largest part of the tongue?',
          options: ['Body', 'Tip', 'Root', 'Dorsum'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'Which is the smallest part of the tongue?',
          options: ['Taste buds', 'Papillae', 'Frenulum', 'Lingual tonsils'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'Which is the largest part of the heart?',
          options: ['Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'Which is the smallest part of the heart?',
          options: ['Atria', 'Ventricles', 'Valves', 'Septum'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'Which is the largest part of the lungs?',
          options: ['Alveoli', 'Bronchi', 'Bronchioles', 'Trachea'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'Which is the smallest part of the lungs?',
          options: ['Alveoli', 'Bronchi', 'Bronchioles', 'Trachea'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'Which is the largest part of the stomach?',
          options: ['Body', 'Fundus', 'Pylorus', 'Cardia'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'Which is the smallest part of the stomach?',
          options: ['Pylorus', 'Fundus', 'Body', 'Cardia'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'Which is the largest part of the intestines?',
          options: ['Small intestine', 'Large intestine', 'Duodenum', 'Colon'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'Which is the smallest part of the intestines?',
          options: ['Duodenum', 'Jejunum', 'Ileum', 'Colon'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'Which is the largest part of the kidney?',
          options: ['Cortex', 'Medulla', 'Pelvis', 'Nephron'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'Which is the smallest part of the kidney?',
          options: ['Nephron', 'Glomerulus', 'Tubule', 'Collecting duct'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'Which is the largest part of the liver?',
          options: ['Right lobe', 'Left lobe', 'Caudate lobe', 'Quadrate lobe'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'Which is the smallest part of the liver?',
          options: ['Hepatocytes', 'Kupffer cells', 'Bile ducts', 'Blood vessels'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'Which is the largest part of the pancreas?',
          options: ['Head', 'Body', 'Tail', 'Duct'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'Which is the smallest part of the pancreas?',
          options: ['Islets of Langerhans', 'Acinar cells', 'Duct cells', 'Blood vessels'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'Which is the largest part of the spleen?',
          options: ['Red pulp', 'White pulp', 'Capsule', 'Trabeculae'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'Which is the smallest part of the spleen?',
          options: ['Lymphocytes', 'Macrophages', 'Red blood cells', 'Platelets'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'Which is the largest part of the lymph nodes?',
          options: ['Cortex', 'Medulla', 'Capsule', 'Trabeculae'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'Which is the smallest part of the lymph nodes?',
          options: ['Lymphocytes', 'Macrophages', 'Dendritic cells', 'Plasma cells'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'Which is the largest part of the bone marrow?',
          options: ['Red marrow', 'Yellow marrow', 'Stem cells', 'Blood cells'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'Which is the smallest part of the bone marrow?',
          options: ['Stem cells', 'Blood cells', 'Fat cells', 'Bone cells'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'Which is the largest part of the skin?',
          options: ['Dermis', 'Epidermis', 'Hypodermis', 'Stratum corneum'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'Which is the smallest part of the skin?',
          options: ['Melanocytes', 'Keratinocytes', 'Langerhans cells', 'Merkel cells'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'Which is the largest part of the hair?',
          options: ['Shaft', 'Root', 'Follicle', 'Bulb'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'Which is the smallest part of the hair?',
          options: ['Cuticle', 'Cortex', 'Medulla', 'Root'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'Which is the largest part of the nail?',
          options: ['Nail plate', 'Nail bed', 'Cuticle', 'Matrix'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'Which is the smallest part of the nail?',
          options: ['Lunula', 'Cuticle', 'Matrix', 'Bed'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'Which is the largest part of the tooth?',
          options: ['Crown', 'Root', 'Enamel', 'Dentin'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'Which is the smallest part of the tooth?',
          options: ['Pulp', 'Enamel', 'Dentin', 'Cementum'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'Which is the largest part of the blood?',
          options: ['Plasma', 'Red blood cells', 'White blood cells', 'Platelets'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'Which is the smallest part of the blood?',
          options: ['Platelets', 'Red blood cells', 'White blood cells', 'Plasma'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'Which is the largest part of the cell?',
          options: ['Cytoplasm', 'Nucleus', 'Mitochondria', 'Endoplasmic reticulum'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'Which is the smallest part of the cell?',
          options: ['Ribosomes', 'Mitochondria', 'Nucleus', 'Golgi apparatus'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'Which is the largest organelle?',
          options: ['Nucleus', 'Mitochondria', 'Endoplasmic reticulum', 'Golgi apparatus'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'Which is the smallest organelle?',
          options: ['Ribosomes', 'Mitochondria', 'Lysosomes', 'Peroxisomes'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'Which is the largest molecule in the cell?',
          options: ['DNA', 'RNA', 'Protein', 'Lipid'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'Which is the smallest molecule in the cell?',
          options: ['Water', 'Oxygen', 'Carbon dioxide', 'Hydrogen'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'Which is the largest atom in the cell?',
          options: ['Carbon', 'Oxygen', 'Nitrogen', 'Hydrogen'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'Which is the smallest atom in the cell?',
          options: ['Hydrogen', 'Carbon', 'Oxygen', 'Nitrogen'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'Which is the largest element in the human body?',
          options: ['Oxygen', 'Carbon', 'Hydrogen', 'Nitrogen'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'Which is the smallest element in the human body?',
          options: ['Hydrogen', 'Carbon', 'Oxygen', 'Nitrogen'],
          correctAnswer: 0
        }
      ],
      '13': [ // Defense NDA questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'NDA is located in:',
          options: ['Pune', 'Dehradun', 'Khadakwasla', 'Wellington'],
          correctAnswer: 2
        },
        {
          id: 'q2',
          question: 'NDA was established in:',
          options: ['1948', '1954', '1960', '1965'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'The motto of NDA is:',
          options: ['Service Before Self', 'Truth and Duty', 'Service and Sacrifice', 'Courage and Honor'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'NDA cadets are trained for:',
          options: ['Army only', 'Navy only', 'Air Force only', 'All three services'],
          correctAnswer: 3
        },
        {
          id: 'q5',
          question: 'The duration of training at NDA is:',
          options: ['2 years', '3 years', '4 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'Which is the highest gallantry award in India?',
          options: ['Param Vir Chakra', 'Ashoka Chakra', 'Maha Vir Chakra', 'Vir Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'The Chief of Defence Staff is:',
          options: ['Highest ranking military officer', 'Defense Minister', 'Prime Minister', 'President'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'NDA entrance exam is conducted by:',
          options: ['UPSC', 'NDA', 'Army HQ', 'Defense Ministry'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'The minimum age to join NDA is:',
          options: ['16 years', '16.5 years', '17 years', '18 years'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'Which battle is considered the turning point of 1971 war?',
          options: ['Battle of Longewala', 'Battle of Basantar', 'Battle of Hilli', 'Battle of Garibpur'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'NDA is located in:',
          options: ['Pune', 'Dehradun', 'Khadakwasla', 'Wellington'],
          correctAnswer: 2
        },
        {
          id: 'q12',
          question: 'NDA was established in:',
          options: ['1948', '1954', '1960', '1965'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'The motto of NDA is:',
          options: ['Service Before Self', 'Truth and Duty', 'Service and Sacrifice', 'Courage and Honor'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'NDA cadets are trained for:',
          options: ['Army only', 'Navy only', 'Air Force only', 'All three services'],
          correctAnswer: 3
        },
        {
          id: 'q15',
          question: 'The duration of training at NDA is:',
          options: ['2 years', '3 years', '4 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Which is the highest gallantry award in India?',
          options: ['Param Vir Chakra', 'Ashoka Chakra', 'Maha Vir Chakra', 'Vir Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'The Chief of Defence Staff is:',
          options: ['Highest ranking military officer', 'Defense Minister', 'Prime Minister', 'President'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'NDA entrance exam is conducted by:',
          options: ['UPSC', 'NDA', 'Army HQ', 'Defense Ministry'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'The minimum age to join NDA is:',
          options: ['16 years', '16.5 years', '17 years', '18 years'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which is the highest peacetime gallantry award?',
          options: ['Param Vir Chakra', 'Ashoka Chakra', 'Maha Vir Chakra', 'Kirti Chakra'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the full form of NDA?',
          options: ['National Defence Academy', 'National Defense Academy', 'National Defence Authority', 'National Defense Authority'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Where is the National Defence Academy located?',
          options: ['Dehradun', 'Khadakwasla', 'Wellington', 'Hyderabad'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'What is the minimum age to join NDA?',
          options: ['16-17 years', '16.5-19 years', '17-19 years', '18-21 years'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'Which is the highest wartime gallantry award?',
          options: ['Param Vir Chakra', 'Ashoka Chakra', 'Maha Vir Chakra', 'Kirti Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'What is the duration of NDA training?',
          options: ['2 years', '3 years', '4 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which is the motto of Indian Army?',
          options: ['Service Before Self', 'Touch the Sky with Glory', 'Always Ready', 'Victory is Ours'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'What is the full form of IMA?',
          options: ['Indian Military Academy', 'Indian Military Authority', 'Indian Military Association', 'Indian Military Administration'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Where is the Indian Military Academy located?',
          options: ['Dehradun', 'Khadakwasla', 'Wellington', 'Hyderabad'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'Which is the motto of Indian Air Force?',
          options: ['Service Before Self', 'Touch the Sky with Glory', 'Always Ready', 'Victory is Ours'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'What is the full form of INA?',
          options: ['Indian Naval Academy', 'Indian Naval Authority', 'Indian Naval Association', 'Indian Naval Administration'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'Where is the Indian Naval Academy located?',
          options: ['Mumbai', 'Kochi', 'Vishakhapatnam', 'Ezhimala'],
          correctAnswer: 3
        },
        {
          id: 'q32',
          question: 'Which is the motto of Indian Navy?',
          options: ['Service Before Self', 'Touch the Sky with Glory', 'Sham No Varunah', 'Victory is Ours'],
          correctAnswer: 2
        },
        {
          id: 'q33',
          question: 'What is the minimum height requirement for NDA?',
          options: ['157 cm', '162 cm', '167 cm', '172 cm'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which is the first Param Vir Chakra recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'What is the full form of CDS?',
          options: ['Chief of Defence Staff', 'Chief of Defence Services', 'Chief of Defence System', 'Chief of Defence Security'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which is the highest rank in Indian Army?',
          options: ['General', 'Field Marshal', 'Lieutenant General', 'Major General'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'What is the full form of RAW?',
          options: ['Research and Analysis Wing', 'Research and Analysis Works', 'Research and Analysis World', 'Research and Analysis War'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Which is the highest rank in Indian Air Force?',
          options: ['Air Marshal', 'Air Chief Marshal', 'Marshal of the Air Force', 'Air Vice Marshal'],
          correctAnswer: 2
        },
        {
          id: 'q39',
          question: 'What is the full form of NSG?',
          options: ['National Security Guard', 'National Security Group', 'National Security Government', 'National Security General'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Which is the highest rank in Indian Navy?',
          options: ['Admiral', 'Admiral of the Fleet', 'Vice Admiral', 'Rear Admiral'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is the full form of NDA?',
          options: ['National Defence Academy', 'National Defense Academy', 'National Defence Authority', 'National Defense Authority'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Where is the National Defence Academy located?',
          options: ['Dehradun', 'Khadakwasla', 'Wellington', 'Hyderabad'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'What is the minimum age to join NDA?',
          options: ['16-17 years', '16.5-19 years', '17-19 years', '18-21 years'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which is the highest wartime gallantry award?',
          options: ['Param Vir Chakra', 'Ashoka Chakra', 'Maha Vir Chakra', 'Kirti Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What is the duration of NDA training?',
          options: ['2 years', '3 years', '4 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'Which is the motto of Indian Army?',
          options: ['Service Before Self', 'Touch the Sky with Glory', 'Always Ready', 'Victory is Ours'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'What is the full form of IMA?',
          options: ['Indian Military Academy', 'Indian Military Authority', 'Indian Military Association', 'Indian Military Administration'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Where is the Indian Military Academy located?',
          options: ['Dehradun', 'Khadakwasla', 'Wellington', 'Hyderabad'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'Which is the motto of Indian Air Force?',
          options: ['Service Before Self', 'Touch the Sky with Glory', 'Always Ready', 'Victory is Ours'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'What is the full form of INA?',
          options: ['Indian Naval Academy', 'Indian Naval Authority', 'Indian Naval Association', 'Indian Naval Administration'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'Where is the Indian Naval Academy located?',
          options: ['Mumbai', 'Kochi', 'Vishakhapatnam', 'Ezhimala'],
          correctAnswer: 3
        },
        {
          id: 'q52',
          question: 'Which is the motto of Indian Navy?',
          options: ['Service Before Self', 'Touch the Sky with Glory', 'Sham No Varunah', 'Victory is Ours'],
          correctAnswer: 2
        },
        {
          id: 'q53',
          question: 'What is the minimum height requirement for NDA?',
          options: ['157 cm', '162 cm', '167 cm', '172 cm'],
          correctAnswer: 1
        },
        {
          id: 'q54',
          question: 'Which is the first Param Vir Chakra recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'What is the full form of CDS?',
          options: ['Chief of Defence Staff', 'Chief of Defence Services', 'Chief of Defence System', 'Chief of Defence Security'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'Which is the highest rank in Indian Army?',
          options: ['General', 'Field Marshal', 'Lieutenant General', 'Major General'],
          correctAnswer: 1
        },
        {
          id: 'q57',
          question: 'What is the full form of RAW?',
          options: ['Research and Analysis Wing', 'Research and Analysis Works', 'Research and Analysis World', 'Research and Analysis War'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'Which is the highest rank in Indian Air Force?',
          options: ['Air Marshal', 'Air Chief Marshal', 'Marshal of the Air Force', 'Air Vice Marshal'],
          correctAnswer: 2
        },
        {
          id: 'q59',
          question: 'What is the full form of NSG?',
          options: ['National Security Guard', 'National Security Group', 'National Security Government', 'National Security General'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'Which is the highest rank in Indian Navy?',
          options: ['Admiral', 'Admiral of the Fleet', 'Vice Admiral', 'Rear Admiral'],
          correctAnswer: 1
        },
        {
          id: 'q61',
          question: 'What is the full form of BSF?',
          options: ['Border Security Force', 'Border Security Force', 'Border Security Force', 'Border Security Force'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'Which is the first Field Marshal of India?',
          options: ['Sam Manekshaw', 'K.M. Cariappa', 'Kodandera M. Cariappa', 'No Field Marshal yet'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'What is the full form of CRPF?',
          options: ['Central Reserve Police Force', 'Central Reserve Police Force', 'Central Reserve Police Force', 'Central Reserve Police Force'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'Which is the first Marshal of the Air Force?',
          options: ['Arjan Singh', 'P.C. Lal', 'Hari Chand Dewan', 'No Marshal yet'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'What is the full form of CISF?',
          options: ['Central Industrial Security Force', 'Central Industrial Security Force', 'Central Industrial Security Force', 'Central Industrial Security Force'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'Which is the first Admiral of the Fleet?',
          options: ['S.M. Nanda', 'R.D. Katari', 'No Admiral of the Fleet yet', 'Admiral R. Hari Kumar'],
          correctAnswer: 2
        },
        {
          id: 'q67',
          question: 'What is the full form of ITBP?',
          options: ['Indo-Tibetan Border Police', 'Indo-Tibetan Border Police', 'Indo-Tibetan Border Police', 'Indo-Tibetan Border Police'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'Which is the first Chief of Defence Staff?',
          options: ['Bipin Rawat', 'Manoj Mukund Naravane', 'Rakesh Kumar Singh Bhadauria', 'Karambir Singh'],
          correctAnswer: 0
        },
        {
          id: 'q69',
          question: 'What is the full form of SSB?',
          options: ['Services Selection Board', 'Services Selection Board', 'Services Selection Board', 'Services Selection Board'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'Which is the first woman to join NDA?',
          options: ['No woman has joined yet', 'First batch in 2022', 'First batch in 2023', 'First batch in 2024'],
          correctAnswer: 0
        },
        {
          id: 'q71',
          question: 'What is the full form of AFT?',
          options: ['Armed Forces Tribunal', 'Armed Forces Tribunal', 'Armed Forces Tribunal', 'Armed Forces Tribunal'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'Which is the first Param Vir Chakra awarded posthumously?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What is the full form of DRDO?',
          options: ['Defence Research and Development Organisation', 'Defence Research and Development Organisation', 'Defence Research and Development Organisation', 'Defence Research and Development Organisation'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'Which is the first Ashoka Chakra recipient?',
          options: ['Havildar Bachittar Singh', 'Lance Naik Karam Singh', 'Major Somnath Sharma', 'Captain Vikram Batra'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the full form of HAL?',
          options: ['Hindustan Aeronautics Limited', 'Hindustan Aeronautics Limited', 'Hindustan Aeronautics Limited', 'Hindustan Aeronautics Limited'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'Which is the first Maha Vir Chakra recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'What is the full form of BEL?',
          options: ['Bharat Electronics Limited', 'Bharat Electronics Limited', 'Bharat Electronics Limited', 'Bharat Electronics Limited'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'Which is the first Kirti Chakra recipient?',
          options: ['Havildar Bachittar Singh', 'Lance Naik Karam Singh', 'Major Somnath Sharma', 'Captain Vikram Batra'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'What is the full form of OFB?',
          options: ['Ordnance Factory Board', 'Ordnance Factory Board', 'Ordnance Factory Board', 'Ordnance Factory Board'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'Which is the first Shaurya Chakra recipient?',
          options: ['Havildar Bachittar Singh', 'Lance Naik Karam Singh', 'Major Somnath Sharma', 'Captain Vikram Batra'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'What is the full form of MDL?',
          options: ['Mazagon Dock Limited', 'Mazagon Dock Limited', 'Mazagon Dock Limited', 'Mazagon Dock Limited'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'Which is the first Vir Chakra recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What is the full form of GRSE?',
          options: ['Garden Reach Shipbuilders and Engineers', 'Garden Reach Shipbuilders and Engineers', 'Garden Reach Shipbuilders and Engineers', 'Garden Reach Shipbuilders and Engineers'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'Which is the first Sena Medal recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the full form of GSL?',
          options: ['Goa Shipyard Limited', 'Goa Shipyard Limited', 'Goa Shipyard Limited', 'Goa Shipyard Limited'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'Which is the first Nao Sena Medal recipient?',
          options: ['Admiral S.M. Nanda', 'Admiral R.D. Katari', 'Admiral R. Hari Kumar', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q87',
          question: 'What is the full form of HSL?',
          options: ['Hindustan Shipyard Limited', 'Hindustan Shipyard Limited', 'Hindustan Shipyard Limited', 'Hindustan Shipyard Limited'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'Which is the first Vayu Sena Medal recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q89',
          question: 'What is the full form of BDL?',
          options: ['Bharat Dynamics Limited', 'Bharat Dynamics Limited', 'Bharat Dynamics Limited', 'Bharat Dynamics Limited'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'Which is the first Yudh Seva Medal recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'Which is the highest military decoration in India?',
          options: ['Param Vir Chakra', 'Maha Vir Chakra', 'Vir Chakra', 'Ashoka Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'Which is the second highest military decoration in India?',
          options: ['Maha Vir Chakra', 'Param Vir Chakra', 'Vir Chakra', 'Ashoka Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'Which is the third highest military decoration in India?',
          options: ['Vir Chakra', 'Param Vir Chakra', 'Maha Vir Chakra', 'Ashoka Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'Which is the highest peacetime military decoration in India?',
          options: ['Ashoka Chakra', 'Kirti Chakra', 'Shaurya Chakra', 'Param Vir Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'Which is the second highest peacetime military decoration in India?',
          options: ['Kirti Chakra', 'Ashoka Chakra', 'Shaurya Chakra', 'Maha Vir Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'Which is the third highest peacetime military decoration in India?',
          options: ['Shaurya Chakra', 'Ashoka Chakra', 'Kirti Chakra', 'Vir Chakra'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'Which is the first Param Vir Chakra recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'Which is the first Maha Vir Chakra recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'Which is the first Vir Chakra recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'Which is the first Ashoka Chakra recipient?',
          options: ['Major Dhan Singh Thapa', 'Naik Narbahadur Thapa', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'Which is the first Kirti Chakra recipient?',
          options: ['Major Dhan Singh Thapa', 'Naik Narbahadur Thapa', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'Which is the first Shaurya Chakra recipient?',
          options: ['Major Dhan Singh Thapa', 'Naik Narbahadur Thapa', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'Which is the first Sena Medal recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'Which is the first Nao Sena Medal recipient?',
          options: ['Commander Kasargod Patnashetti Gopalakrishna', 'Lieutenant Commander Rustomji', 'Lieutenant Commander K. P. Gopalakrishnan', 'Lieutenant Commander R. K. Gopalakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'Which is the first Vayu Sena Medal recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q106',
          question: 'Which is the first Bar to Sena Medal recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'Which is the first Bar to Nao Sena Medal recipient?',
          options: ['Commander Kasargod Patnashetti Gopalakrishna', 'Lieutenant Commander Rustomji', 'Lieutenant Commander K. P. Gopalakrishnan', 'Lieutenant Commander R. K. Gopalakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'Which is the first Bar to Vayu Sena Medal recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q109',
          question: 'Which is the first Mention in Despatches recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'Which is the first Chief of Army Staff Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'Which is the first Chief of Naval Staff Commendation Card recipient?',
          options: ['Commander Kasargod Patnashetti Gopalakrishna', 'Lieutenant Commander Rustomji', 'Lieutenant Commander K. P. Gopalakrishnan', 'Lieutenant Commander R. K. Gopalakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'Which is the first Chief of Air Staff Commendation Card recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q113',
          question: 'Which is the first Army Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'Which is the first Naval Commander Commendation Card recipient?',
          options: ['Commander Kasargod Patnashetti Gopalakrishna', 'Lieutenant Commander Rustomji', 'Lieutenant Commander K. P. Gopalakrishnan', 'Lieutenant Commander R. K. Gopalakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'Which is the first Air Officer Commanding Commendation Card recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q116',
          question: 'Which is the first General Officer Commanding Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'Which is the first Flag Officer Commanding Commendation Card recipient?',
          options: ['Commander Kasargod Patnashetti Gopalakrishna', 'Lieutenant Commander Rustomji', 'Lieutenant Commander K. P. Gopalakrishnan', 'Lieutenant Commander R. K. Gopalakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'Which is the first Air Officer Commanding-in-Chief Commendation Card recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q119',
          question: 'Which is the first Divisional Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'Which is the first Brigade Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'Which is the first Battalion Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'Which is the first Company Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'Which is the first Platoon Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'Which is the first Section Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'Which is the first Squad Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'Which is the first Unit Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'Which is the first Formation Commander Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'Which is the first Commanding Officer Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'Which is the first Second-in-Command Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'Which is the first Adjutant Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'Which is the first Quartermaster Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'Which is the first Regimental Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'Which is the first Company Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'Which is the first Platoon Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'Which is the first Section Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'Which is the first Squad Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'Which is the first Unit Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'Which is the first Formation Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'Which is the first Command Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'Which is the first Army Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'Which is the first Naval Sergeant Major Commendation Card recipient?',
          options: ['Commander Kasargod Patnashetti Gopalakrishna', 'Lieutenant Commander Rustomji', 'Lieutenant Commander K. P. Gopalakrishnan', 'Lieutenant Commander R. K. Gopalakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'Which is the first Air Force Sergeant Major Commendation Card recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        },
        {
          id: 'q143',
          question: 'Which is the first Joint Services Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'Which is the first Integrated Defence Staff Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'Which is the first Defence Services Staff College Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'Which is the first National Defence Academy Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'Which is the first Indian Military Academy Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'Which is the first Officers Training Academy Sergeant Major Commendation Card recipient?',
          options: ['Major Somnath Sharma', 'Captain Vikram Batra', 'Lance Naik Karam Singh', 'Subedar Major Bana Singh'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'Which is the first Naval Academy Sergeant Major Commendation Card recipient?',
          options: ['Commander Kasargod Patnashetti Gopalakrishna', 'Lieutenant Commander Rustomji', 'Lieutenant Commander K. P. Gopalakrishnan', 'Lieutenant Commander R. K. Gopalakrishnan'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'Which is the first Air Force Academy Sergeant Major Commendation Card recipient?',
          options: ['Air Marshal Arjan Singh', 'Air Marshal P.C. Lal', 'Air Marshal Hari Chand Dewan', 'First recipient unknown'],
          correctAnswer: 3
        }
      ],
      '14': [ // TRB PG Assistant questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is the full form of TRB?',
          options: ['Teachers Recruitment Board', 'Teachers Registration Board', 'Teachers Research Board', 'Teachers Review Board'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'TRB conducts recruitment for:',
          options: ['School teachers only', 'College teachers only', 'Both school and college teachers', 'University professors only'],
          correctAnswer: 2
        },
        {
          id: 'q3',
          question: 'The minimum qualification for PG Assistant is:',
          options: ['B.Ed', 'M.A/M.Sc', 'M.A/M.Sc with B.Ed', 'Ph.D'],
          correctAnswer: 2
        },
        {
          id: 'q4',
          question: 'TRB is a:',
          options: ['Central Government body', 'State Government body', 'Private organization', 'Autonomous body'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'The age limit for TRB recruitment is typically:',
          options: ['18-30 years', '18-35 years', '18-40 years', 'No age limit'],
          correctAnswer: 2
        },
        {
          id: 'q6',
          question: 'Which subject is NOT typically covered in TRB exam?',
          options: ['Pedagogy', 'Subject Knowledge', 'General Knowledge', 'Physical Education'],
          correctAnswer: 3
        },
        {
          id: 'q7',
          question: 'TRB exam is conducted in:',
          options: ['English only', 'Tamil only', 'Both English and Tamil', 'Multiple languages'],
          correctAnswer: 2
        },
        {
          id: 'q8',
          question: 'The selection process for TRB includes:',
          options: ['Written test only', 'Written test and interview', 'Interview only', 'Merit basis only'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'TRB recruitment is for:',
          options: ['Permanent posts', 'Temporary posts', 'Contract posts', 'Both permanent and temporary'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'The reservation policy in TRB follows:',
          options: ['Central Government rules', 'State Government rules', 'No reservation', 'International standards'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'What is the full form of TRB?',
          options: ['Teachers Recruitment Board', 'Teachers Registration Board', 'Teachers Research Board', 'Teachers Review Board'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'TRB conducts recruitment for:',
          options: ['School teachers only', 'College teachers only', 'Both school and college teachers', 'University professors only'],
          correctAnswer: 2
        },
        {
          id: 'q13',
          question: 'The minimum qualification for PG Assistant is:',
          options: ['B.Ed', 'M.A/M.Sc', 'M.A/M.Sc with B.Ed', 'Ph.D'],
          correctAnswer: 2
        },
        {
          id: 'q14',
          question: 'TRB is a:',
          options: ['Central Government body', 'State Government body', 'Private organization', 'Autonomous body'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'The age limit for TRB recruitment is typically:',
          options: ['18-30 years', '18-35 years', '18-40 years', 'No age limit'],
          correctAnswer: 2
        },
        {
          id: 'q16',
          question: 'Which subject is NOT typically covered in TRB exam?',
          options: ['Pedagogy', 'Subject Knowledge', 'General Knowledge', 'Physical Education'],
          correctAnswer: 3
        },
        {
          id: 'q17',
          question: 'TRB exam is conducted in:',
          options: ['English only', 'Tamil only', 'Both English and Tamil', 'Multiple languages'],
          correctAnswer: 2
        },
        {
          id: 'q18',
          question: 'The selection process for TRB includes:',
          options: ['Written test only', 'Written test and interview', 'Interview only', 'Merit basis only'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'TRB recruitment is for:',
          options: ['Permanent posts', 'Temporary posts', 'Contract posts', 'Both permanent and temporary'],
          correctAnswer: 0
        },
        {
          id: 'q20',
          question: 'The minimum marks required to pass TRB exam is typically:',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the full form of TRB?',
          options: ['Teachers Recruitment Board', 'Teachers Registration Board', 'Teachers Research Board', 'Teachers Review Board'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'TRB conducts recruitment for which level of teachers?',
          options: ['Primary', 'Secondary', 'Higher Secondary', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q23',
          question: 'What is the minimum qualification for TRB PG Assistant?',
          options: ['B.Ed', 'M.Ed', 'M.A/M.Sc with B.Ed', 'Ph.D'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'TRB is under which department?',
          options: ['Ministry of Education', 'State Education Department', 'UGC', 'NCERT'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'What is the age limit for TRB PG Assistant?',
          options: ['18-30 years', '18-35 years', '18-40 years', 'No limit'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'TRB exam is conducted in which language?',
          options: ['English only', 'Tamil only', 'English and Tamil', 'English, Tamil and Hindi'],
          correctAnswer: 2
        },
        {
          id: 'q27',
          question: 'What is the selection process for TRB PG Assistant?',
          options: ['Written exam only', 'Written exam + Interview', 'Interview only', 'Merit basis'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'TRB PG Assistant exam consists of how many papers?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'What is the duration of TRB PG Assistant exam?',
          options: ['2 hours', '3 hours', '4 hours', '5 hours'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'TRB PG Assistant exam is of which type?',
          options: ['Objective', 'Subjective', 'Both', 'Practical'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'What is the syllabus for TRB PG Assistant exam?',
          options: ['Subject knowledge only', 'Subject knowledge + Pedagogy', 'General knowledge only', 'All of the above'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'TRB PG Assistant exam has how many questions?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'What is the marking scheme for TRB PG Assistant exam?',
          options: ['+1 for correct, -0.25 for wrong', '+1 for correct, -0.5 for wrong', '+1 for correct, no negative', '+2 for correct, -1 for wrong'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'TRB PG Assistant exam is conducted how many times a year?',
          options: ['Once', 'Twice', 'Thrice', 'As per requirement'],
          correctAnswer: 3
        },
        {
          id: 'q35',
          question: 'What is the reservation policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No reservation', '50% reservation', '75% reservation'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'TRB PG Assistant exam is conducted in which mode?',
          options: ['Online', 'Offline', 'Both', 'Hybrid'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'What is the application fee for TRB PG Assistant exam?',
          options: ['Rs. 500', 'Rs. 750', 'Rs. 1000', 'Varies'],
          correctAnswer: 3
        },
        {
          id: 'q38',
          question: 'TRB PG Assistant exam result is declared within how many days?',
          options: ['30 days', '45 days', '60 days', '90 days'],
          correctAnswer: 2
        },
        {
          id: 'q39',
          question: 'What is the validity of TRB PG Assistant exam result?',
          options: ['1 year', '2 years', '3 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'TRB PG Assistant exam is conducted by which authority?',
          options: ['State Government', 'Central Government', 'UGC', 'NCERT'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'What is the full form of TRB?',
          options: ['Teachers Recruitment Board', 'Teachers Registration Board', 'Teachers Research Board', 'Teachers Review Board'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'TRB conducts recruitment for which level of teachers?',
          options: ['Primary', 'Secondary', 'Higher Secondary', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q43',
          question: 'What is the minimum qualification for TRB PG Assistant?',
          options: ['B.Ed', 'M.Ed', 'M.A/M.Sc with B.Ed', 'Ph.D'],
          correctAnswer: 2
        },
        {
          id: 'q44',
          question: 'TRB is under which department?',
          options: ['Ministry of Education', 'State Education Department', 'UGC', 'NCERT'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'What is the age limit for TRB PG Assistant?',
          options: ['18-30 years', '18-35 years', '18-40 years', 'No limit'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'TRB exam is conducted in which language?',
          options: ['English only', 'Tamil only', 'English and Tamil', 'English, Tamil and Hindi'],
          correctAnswer: 2
        },
        {
          id: 'q47',
          question: 'What is the selection process for TRB PG Assistant?',
          options: ['Written exam only', 'Written exam + Interview', 'Interview only', 'Merit basis'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'TRB PG Assistant exam consists of how many papers?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'What is the duration of TRB PG Assistant exam?',
          options: ['2 hours', '3 hours', '4 hours', '5 hours'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'TRB PG Assistant exam is of which type?',
          options: ['Objective', 'Subjective', 'Both', 'Practical'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'What is the syllabus for TRB PG Assistant exam?',
          options: ['Subject knowledge only', 'Subject knowledge + Pedagogy', 'General knowledge only', 'All of the above'],
          correctAnswer: 1
        },
        {
          id: 'q52',
          question: 'TRB PG Assistant exam has how many questions?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 1
        },
        {
          id: 'q53',
          question: 'What is the marking scheme for TRB PG Assistant exam?',
          options: ['+1 for correct, -0.25 for wrong', '+1 for correct, -0.5 for wrong', '+1 for correct, no negative', '+2 for correct, -1 for wrong'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'TRB PG Assistant exam is conducted how many times a year?',
          options: ['Once', 'Twice', 'Thrice', 'As per requirement'],
          correctAnswer: 3
        },
        {
          id: 'q55',
          question: 'What is the reservation policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No reservation', '50% reservation', '75% reservation'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'TRB PG Assistant exam is conducted in which mode?',
          options: ['Online', 'Offline', 'Both', 'Hybrid'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'What is the application fee for TRB PG Assistant exam?',
          options: ['Rs. 500', 'Rs. 750', 'Rs. 1000', 'Varies'],
          correctAnswer: 3
        },
        {
          id: 'q58',
          question: 'TRB PG Assistant exam result is declared within how many days?',
          options: ['30 days', '45 days', '60 days', '90 days'],
          correctAnswer: 2
        },
        {
          id: 'q59',
          question: 'What is the validity of TRB PG Assistant exam result?',
          options: ['1 year', '2 years', '3 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q60',
          question: 'TRB PG Assistant exam is conducted by which authority?',
          options: ['State Government', 'Central Government', 'UGC', 'NCERT'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the minimum marks required to pass TRB PG Assistant exam?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q62',
          question: 'TRB PG Assistant exam has how many sections?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q63',
          question: 'What is the weightage of subject knowledge in TRB PG Assistant exam?',
          options: ['50%', '60%', '70%', '80%'],
          correctAnswer: 2
        },
        {
          id: 'q64',
          question: 'TRB PG Assistant exam has how many optional subjects?',
          options: ['5', '10', '15', '20'],
          correctAnswer: 2
        },
        {
          id: 'q65',
          question: 'What is the weightage of pedagogy in TRB PG Assistant exam?',
          options: ['20%', '30%', '40%', '50%'],
          correctAnswer: 1
        },
        {
          id: 'q66',
          question: 'TRB PG Assistant exam has how many general knowledge questions?',
          options: ['10', '20', '30', '40'],
          correctAnswer: 1
        },
        {
          id: 'q67',
          question: 'What is the minimum percentage required for interview in TRB PG Assistant?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q68',
          question: 'TRB PG Assistant exam has how many subject-specific questions?',
          options: ['100', '120', '130', '140'],
          correctAnswer: 2
        },
        {
          id: 'q69',
          question: 'What is the minimum percentage required for final selection in TRB PG Assistant?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q70',
          question: 'TRB PG Assistant exam has how many pedagogy questions?',
          options: ['10', '20', '30', '40'],
          correctAnswer: 1
        },
        {
          id: 'q71',
          question: 'What is the minimum experience required for TRB PG Assistant?',
          options: ['No experience', '1 year', '2 years', '3 years'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'TRB PG Assistant exam has how many total marks?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 1
        },
        {
          id: 'q73',
          question: 'What is the minimum percentage required for written exam in TRB PG Assistant?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q74',
          question: 'TRB PG Assistant exam has how many negative marking questions?',
          options: ['All questions', 'No negative marking', 'Only wrong answers', 'Varies'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the minimum percentage required for interview call in TRB PG Assistant?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q76',
          question: 'TRB PG Assistant exam has how many cut-off marks?',
          options: ['Category-wise', 'Subject-wise', 'Both', 'No cut-off'],
          correctAnswer: 2
        },
        {
          id: 'q77',
          question: 'What is the minimum percentage required for merit list in TRB PG Assistant?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q78',
          question: 'TRB PG Assistant exam has how many answer keys?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q79',
          question: 'What is the minimum percentage required for document verification in TRB PG Assistant?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q80',
          question: 'TRB PG Assistant exam has how many stages?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q81',
          question: 'What is the minimum percentage required for medical examination in TRB PG Assistant?',
          options: ['No minimum', '40%', '50%', '60%'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'TRB PG Assistant exam has how many provisional answer keys?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What is the minimum percentage required for final merit in TRB PG Assistant?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q84',
          question: 'TRB PG Assistant exam has how many final answer keys?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the minimum percentage required for appointment in TRB PG Assistant?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q86',
          question: 'TRB PG Assistant exam has how many objection windows?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What is the minimum percentage required for joining in TRB PG Assistant?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q88',
          question: 'TRB PG Assistant exam has how many result announcements?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q89',
          question: 'What is the minimum percentage required for confirmation in TRB PG Assistant?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q90',
          question: 'TRB PG Assistant exam has how many selection lists?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q91',
          question: 'What is the minimum qualification for TRB PG Assistant?',
          options: ['Post Graduate', 'Graduate', 'Diploma', '10+2'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'What is the age limit for TRB PG Assistant?',
          options: ['18-30 years', '18-35 years', '18-40 years', '18-45 years'],
          correctAnswer: 1
        },
        {
          id: 'q93',
          question: 'What is the application fee for TRB PG Assistant?',
          options: ['Rs. 500', 'Rs. 750', 'Rs. 1000', 'Rs. 1500'],
          correctAnswer: 1
        },
        {
          id: 'q94',
          question: 'What is the exam pattern for TRB PG Assistant?',
          options: ['Objective', 'Subjective', 'Both', 'Practical'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'What is the duration of TRB PG Assistant exam?',
          options: ['2 hours', '3 hours', '4 hours', '5 hours'],
          correctAnswer: 1
        },
        {
          id: 'q96',
          question: 'What is the total marks for TRB PG Assistant exam?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 1
        },
        {
          id: 'q97',
          question: 'What is the marking scheme for TRB PG Assistant exam?',
          options: ['+1 for correct, -0.25 for wrong', '+1 for correct, -0.5 for wrong', '+1 for correct, no negative', '+2 for correct, -1 for wrong'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'What is the syllabus for TRB PG Assistant exam?',
          options: ['Subject knowledge only', 'Subject knowledge + General knowledge', 'General knowledge only', 'Aptitude only'],
          correctAnswer: 1
        },
        {
          id: 'q99',
          question: 'What is the selection process for TRB PG Assistant?',
          options: ['Written exam only', 'Written exam + Interview', 'Interview only', 'Practical test only'],
          correctAnswer: 1
        },
        {
          id: 'q100',
          question: 'What is the weightage of written exam in TRB PG Assistant?',
          options: ['70%', '80%', '90%', '100%'],
          correctAnswer: 1
        },
        {
          id: 'q101',
          question: 'What is the weightage of interview in TRB PG Assistant?',
          options: ['10%', '20%', '30%', '40%'],
          correctAnswer: 1
        },
        {
          id: 'q102',
          question: 'What is the minimum marks required to pass TRB PG Assistant written exam?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q103',
          question: 'What is the minimum marks required to pass TRB PG Assistant interview?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q104',
          question: 'What is the reservation policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No reservation', '50% reservation', '75% reservation'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'What is the exam mode for TRB PG Assistant?',
          options: ['Online', 'Offline', 'Both', 'Hybrid'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is the exam language for TRB PG Assistant?',
          options: ['English only', 'Tamil only', 'English and Tamil', 'English, Tamil and Hindi'],
          correctAnswer: 2
        },
        {
          id: 'q107',
          question: 'What is the exam frequency for TRB PG Assistant?',
          options: ['Once a year', 'Twice a year', 'Thrice a year', 'As per requirement'],
          correctAnswer: 3
        },
        {
          id: 'q108',
          question: 'What is the validity of TRB PG Assistant exam result?',
          options: ['1 year', '2 years', '3 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q109',
          question: 'What is the number of attempts allowed for TRB PG Assistant?',
          options: ['3', '5', 'Unlimited', 'As per age limit'],
          correctAnswer: 3
        },
        {
          id: 'q110',
          question: 'What is the exam center allocation for TRB PG Assistant?',
          options: ['Based on preference', 'Based on availability', 'Based on distance', 'Random'],
          correctAnswer: 1
        },
        {
          id: 'q111',
          question: 'What is the admit card release date for TRB PG Assistant?',
          options: ['1 week before exam', '2 weeks before exam', '3 weeks before exam', '1 month before exam'],
          correctAnswer: 1
        },
        {
          id: 'q112',
          question: 'What is the result declaration date for TRB PG Assistant?',
          options: ['1 month after exam', '2 months after exam', '3 months after exam', '6 months after exam'],
          correctAnswer: 1
        },
        {
          id: 'q113',
          question: 'What is the cut-off marks for TRB PG Assistant?',
          options: ['Category-wise', 'General only', 'No cut-off', 'As per vacancies'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'What is the merit list preparation for TRB PG Assistant?',
          options: ['Based on written exam + interview', 'Based on written exam only', 'Based on interview only', 'Based on practical test'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'What is the document verification for TRB PG Assistant?',
          options: ['After written exam', 'After interview', 'After final selection', 'Before exam'],
          correctAnswer: 1
        },
        {
          id: 'q116',
          question: 'What is the medical examination for TRB PG Assistant?',
          options: ['Required', 'Not required', 'Optional', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'What is the training period for TRB PG Assistant?',
          options: ['6 months', '1 year', '2 years', 'No training'],
          correctAnswer: 1
        },
        {
          id: 'q118',
          question: 'What is the probation period for TRB PG Assistant?',
          options: ['1 year', '2 years', '3 years', 'No probation'],
          correctAnswer: 1
        },
        {
          id: 'q119',
          question: 'What is the salary for TRB PG Assistant?',
          options: ['As per 7th Pay Commission', 'As per 6th Pay Commission', 'Fixed salary', 'Variable salary'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'What is the promotion policy for TRB PG Assistant?',
          options: ['Based on seniority', 'Based on performance', 'Based on exam', 'Based on interview'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'What is the transfer policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No transfer', 'Voluntary transfer', 'Compulsory transfer'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'What is the leave policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No leave', 'Limited leave', 'Unlimited leave'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'What is the retirement age for TRB PG Assistant?',
          options: ['58 years', '60 years', '62 years', '65 years'],
          correctAnswer: 1
        },
        {
          id: 'q124',
          question: 'What is the pension policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No pension', 'Limited pension', 'Full pension'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'What is the gratuity policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No gratuity', 'Limited gratuity', 'Full gratuity'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'What is the provident fund policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No provident fund', 'Limited provident fund', 'Full provident fund'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'What is the insurance policy for TRB PG Assistant?',
          options: ['As per state government rules', 'No insurance', 'Limited insurance', 'Full insurance'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'What is the medical benefit for TRB PG Assistant?',
          options: ['As per state government rules', 'No medical benefit', 'Limited medical benefit', 'Full medical benefit'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'What is the housing benefit for TRB PG Assistant?',
          options: ['As per state government rules', 'No housing benefit', 'Limited housing benefit', 'Full housing benefit'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'What is the transport benefit for TRB PG Assistant?',
          options: ['As per state government rules', 'No transport benefit', 'Limited transport benefit', 'Full transport benefit'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'What is the education benefit for TRB PG Assistant?',
          options: ['As per state government rules', 'No education benefit', 'Limited education benefit', 'Full education benefit'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'What is the training benefit for TRB PG Assistant?',
          options: ['As per state government rules', 'No training benefit', 'Limited training benefit', 'Full training benefit'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'What is the career advancement for TRB PG Assistant?',
          options: ['As per state government rules', 'No career advancement', 'Limited career advancement', 'Full career advancement'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'What is the job security for TRB PG Assistant?',
          options: ['Permanent', 'Temporary', 'Contract', 'Part-time'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'What is the work location for TRB PG Assistant?',
          options: ['Schools', 'Colleges', 'Universities', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q136',
          question: 'What is the work schedule for TRB PG Assistant?',
          options: ['Full-time', 'Part-time', 'Flexible', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'What is the work load for TRB PG Assistant?',
          options: ['As per state government rules', 'No work load', 'Limited work load', 'Full work load'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'What is the performance evaluation for TRB PG Assistant?',
          options: ['Annual', 'Bi-annual', 'Quarterly', 'Monthly'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'What is the disciplinary action for TRB PG Assistant?',
          options: ['As per state government rules', 'No disciplinary action', 'Limited disciplinary action', 'Full disciplinary action'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'What is the grievance redressal for TRB PG Assistant?',
          options: ['As per state government rules', 'No grievance redressal', 'Limited grievance redressal', 'Full grievance redressal'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'What is the union representation for TRB PG Assistant?',
          options: ['Allowed', 'Not allowed', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'What is the strike policy for TRB PG Assistant?',
          options: ['As per state government rules', 'Not allowed', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'What is the association membership for TRB PG Assistant?',
          options: ['Allowed', 'Not allowed', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'What is the professional development for TRB PG Assistant?',
          options: ['Encouraged', 'Not encouraged', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'What is the research opportunity for TRB PG Assistant?',
          options: ['Available', 'Not available', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'What is the publication opportunity for TRB PG Assistant?',
          options: ['Available', 'Not available', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'What is the conference participation for TRB PG Assistant?',
          options: ['Encouraged', 'Not encouraged', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'What is the workshop participation for TRB PG Assistant?',
          options: ['Encouraged', 'Not encouraged', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'What is the seminar participation for TRB PG Assistant?',
          options: ['Encouraged', 'Not encouraged', 'Limited', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'What is the overall job satisfaction for TRB PG Assistant?',
          options: ['High', 'Medium', 'Low', 'Variable'],
          correctAnswer: 0
        }
      ],
      '15': [ // TNUSRB SI/PC questions - 90 questions (expanding to 150)
        {
          id: 'q1',
          question: 'What is the full form of TNUSRB?',
          options: ['Tamil Nadu Uniformed Services Recruitment Board', 'Tamil Nadu Union Services Recruitment Board', 'Tamil Nadu United Services Recruitment Board', 'Tamil Nadu Universal Services Recruitment Board'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'The minimum height requirement for male candidates in TNUSRB is:',
          options: ['165 cm', '170 cm', '175 cm', '180 cm'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'The minimum height requirement for female candidates in TNUSRB is:',
          options: ['155 cm', '160 cm', '165 cm', '170 cm'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'The age limit for SI post is typically:',
          options: ['18-25 years', '20-28 years', '21-30 years', '22-32 years'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'The physical efficiency test includes:',
          options: ['Running only', 'Running and long jump', 'Running, long jump, and shot put', 'Multiple physical tests'],
          correctAnswer: 3
        },
        {
          id: 'q6',
          question: 'The written exam for TNUSRB consists of:',
          options: ['General Knowledge only', 'General Knowledge and Aptitude', 'General Knowledge, Aptitude, and Tamil', 'Multiple subjects'],
          correctAnswer: 2
        },
        {
          id: 'q7',
          question: 'The selection process includes:',
          options: ['Written test only', 'Written test and physical test', 'Written test, physical test, and interview', 'Physical test and interview only'],
          correctAnswer: 2
        },
        {
          id: 'q8',
          question: 'The minimum educational qualification for SI is:',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 2
        },
        {
          id: 'q9',
          question: 'TNUSRB conducts recruitment for:',
          options: ['Police only', 'Fire Service only', 'Prison Service only', 'All uniformed services'],
          correctAnswer: 3
        },
        {
          id: 'q10',
          question: 'The headquarters of TNUSRB is located in:',
          options: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'What is the full form of TNUSRB?',
          options: ['Tamil Nadu Uniformed Services Recruitment Board', 'Tamil Nadu Union Services Recruitment Board', 'Tamil Nadu United Services Recruitment Board', 'Tamil Nadu Universal Services Recruitment Board'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'The minimum height requirement for male candidates in TNUSRB is:',
          options: ['165 cm', '170 cm', '175 cm', '180 cm'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'The minimum height requirement for female candidates in TNUSRB is:',
          options: ['155 cm', '160 cm', '165 cm', '170 cm'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'The age limit for SI post is typically:',
          options: ['18-25 years', '20-28 years', '21-30 years', '22-32 years'],
          correctAnswer: 2
        },
        {
          id: 'q15',
          question: 'The physical efficiency test includes:',
          options: ['Running only', 'Running and long jump', 'Running, long jump, and shot put', 'Multiple physical tests'],
          correctAnswer: 3
        },
        {
          id: 'q16',
          question: 'The written exam for TNUSRB consists of:',
          options: ['General Knowledge only', 'General Knowledge and Aptitude', 'General Knowledge, Aptitude, and Tamil', 'Multiple subjects'],
          correctAnswer: 2
        },
        {
          id: 'q17',
          question: 'The selection process includes:',
          options: ['Written test only', 'Written test and physical test', 'Written test, physical test, and interview', 'Physical test and interview only'],
          correctAnswer: 2
        },
        {
          id: 'q18',
          question: 'The minimum educational qualification for SI is:',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 2
        },
        {
          id: 'q19',
          question: 'TNUSRB conducts recruitment for:',
          options: ['Police only', 'Fire Service only', 'Prison Service only', 'All uniformed services'],
          correctAnswer: 3
        },
        {
          id: 'q20',
          question: 'The age limit for PC (Police Constable) post is typically:',
          options: ['18-25 years', '18-28 years', '20-30 years', '21-32 years'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'What is the full form of TNUSRB?',
          options: ['Tamil Nadu Uniformed Services Recruitment Board', 'Tamil Nadu Uniformed Services Registration Board', 'Tamil Nadu Uniformed Services Research Board', 'Tamil Nadu Uniformed Services Review Board'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'TNUSRB conducts recruitment for which posts?',
          options: ['SI only', 'PC only', 'SI and PC', 'All police posts'],
          correctAnswer: 2
        },
        {
          id: 'q23',
          question: 'What is the minimum qualification for SI post?',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'What is the minimum qualification for PC post?',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'What is the age limit for SI post?',
          options: ['18-25 years', '18-28 years', '20-30 years', '21-32 years'],
          correctAnswer: 2
        },
        {
          id: 'q26',
          question: 'TNUSRB exam is conducted in which language?',
          options: ['English only', 'Tamil only', 'English and Tamil', 'English, Tamil and Hindi'],
          correctAnswer: 2
        },
        {
          id: 'q27',
          question: 'What is the selection process for TNUSRB?',
          options: ['Written exam only', 'Written exam + Physical test', 'Physical test only', 'Interview only'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'TNUSRB exam consists of how many papers?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'What is the duration of TNUSRB exam?',
          options: ['2 hours', '3 hours', '4 hours', '5 hours'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'TNUSRB exam is of which type?',
          options: ['Objective', 'Subjective', 'Both', 'Practical'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'What is the syllabus for TNUSRB exam?',
          options: ['General knowledge only', 'General knowledge + Aptitude', 'Subject knowledge only', 'All of the above'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'TNUSRB exam has how many questions?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'What is the marking scheme for TNUSRB exam?',
          options: ['+1 for correct, -0.25 for wrong', '+1 for correct, -0.5 for wrong', '+1 for correct, no negative', '+2 for correct, -1 for wrong'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'TNUSRB exam is conducted how many times a year?',
          options: ['Once', 'Twice', 'Thrice', 'As per requirement'],
          correctAnswer: 3
        },
        {
          id: 'q35',
          question: 'What is the reservation policy for TNUSRB?',
          options: ['As per state government rules', 'No reservation', '50% reservation', '75% reservation'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'TNUSRB exam is conducted in which mode?',
          options: ['Online', 'Offline', 'Both', 'Hybrid'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'What is the application fee for TNUSRB exam?',
          options: ['Rs. 500', 'Rs. 750', 'Rs. 1000', 'Varies'],
          correctAnswer: 3
        },
        {
          id: 'q38',
          question: 'TNUSRB exam result is declared within how many days?',
          options: ['30 days', '45 days', '60 days', '90 days'],
          correctAnswer: 2
        },
        {
          id: 'q39',
          question: 'What is the validity of TNUSRB exam result?',
          options: ['1 year', '2 years', '3 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'TNUSRB exam is conducted by which authority?',
          options: ['State Government', 'Central Government', 'UGC', 'NCERT'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'What is the full form of TNUSRB?',
          options: ['Tamil Nadu Uniformed Services Recruitment Board', 'Tamil Nadu Uniformed Services Registration Board', 'Tamil Nadu Uniformed Services Research Board', 'Tamil Nadu Uniformed Services Review Board'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'TNUSRB conducts recruitment for which posts?',
          options: ['SI only', 'PC only', 'SI and PC', 'All police posts'],
          correctAnswer: 2
        },
        {
          id: 'q43',
          question: 'What is the minimum qualification for SI post?',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 2
        },
        {
          id: 'q44',
          question: 'What is the minimum qualification for PC post?',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'What is the age limit for SI post?',
          options: ['18-25 years', '18-28 years', '20-30 years', '21-32 years'],
          correctAnswer: 2
        },
        {
          id: 'q46',
          question: 'TNUSRB exam is conducted in which language?',
          options: ['English only', 'Tamil only', 'English and Tamil', 'English, Tamil and Hindi'],
          correctAnswer: 2
        },
        {
          id: 'q47',
          question: 'What is the selection process for TNUSRB?',
          options: ['Written exam only', 'Written exam + Physical test', 'Physical test only', 'Interview only'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'TNUSRB exam consists of how many papers?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What is the duration of TNUSRB exam?',
          options: ['2 hours', '3 hours', '4 hours', '5 hours'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'TNUSRB exam is of which type?',
          options: ['Objective', 'Subjective', 'Both', 'Practical'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'What is the syllabus for TNUSRB exam?',
          options: ['General knowledge only', 'General knowledge + Aptitude', 'Subject knowledge only', 'All of the above'],
          correctAnswer: 1
        },
        {
          id: 'q52',
          question: 'TNUSRB exam has how many questions?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'What is the marking scheme for TNUSRB exam?',
          options: ['+1 for correct, -0.25 for wrong', '+1 for correct, -0.5 for wrong', '+1 for correct, no negative', '+2 for correct, -1 for wrong'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'TNUSRB exam is conducted how many times a year?',
          options: ['Once', 'Twice', 'Thrice', 'As per requirement'],
          correctAnswer: 3
        },
        {
          id: 'q55',
          question: 'What is the reservation policy for TNUSRB?',
          options: ['As per state government rules', 'No reservation', '50% reservation', '75% reservation'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'TNUSRB exam is conducted in which mode?',
          options: ['Online', 'Offline', 'Both', 'Hybrid'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'What is the application fee for TNUSRB exam?',
          options: ['Rs. 500', 'Rs. 750', 'Rs. 1000', 'Varies'],
          correctAnswer: 3
        },
        {
          id: 'q58',
          question: 'TNUSRB exam result is declared within how many days?',
          options: ['30 days', '45 days', '60 days', '90 days'],
          correctAnswer: 2
        },
        {
          id: 'q59',
          question: 'What is the validity of TNUSRB exam result?',
          options: ['1 year', '2 years', '3 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q60',
          question: 'TNUSRB exam is conducted by which authority?',
          options: ['State Government', 'Central Government', 'UGC', 'NCERT'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the minimum marks required to pass TNUSRB exam?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q62',
          question: 'TNUSRB exam has how many sections?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q63',
          question: 'What is the weightage of general knowledge in TNUSRB exam?',
          options: ['50%', '60%', '70%', '80%'],
          correctAnswer: 1
        },
        {
          id: 'q64',
          question: 'TNUSRB exam has how many aptitude questions?',
          options: ['20', '30', '40', '50'],
          correctAnswer: 1
        },
        {
          id: 'q65',
          question: 'What is the weightage of aptitude in TNUSRB exam?',
          options: ['20%', '30%', '40%', '50%'],
          correctAnswer: 1
        },
        {
          id: 'q66',
          question: 'TNUSRB exam has how many Tamil language questions?',
          options: ['10', '20', '30', '40'],
          correctAnswer: 1
        },
        {
          id: 'q67',
          question: 'What is the minimum percentage required for physical test in TNUSRB?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q68',
          question: 'TNUSRB exam has how many general knowledge questions?',
          options: ['50', '60', '70', '80'],
          correctAnswer: 1
        },
        {
          id: 'q69',
          question: 'What is the minimum percentage required for final selection in TNUSRB?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q70',
          question: 'TNUSRB exam has how many physical efficiency test events?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 2
        },
        {
          id: 'q71',
          question: 'What is the minimum experience required for TNUSRB?',
          options: ['No experience', '1 year', '2 years', '3 years'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'TNUSRB exam has how many total marks?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What is the minimum percentage required for written exam in TNUSRB?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q74',
          question: 'TNUSRB exam has how many negative marking questions?',
          options: ['All questions', 'No negative marking', 'Only wrong answers', 'Varies'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the minimum percentage required for physical test call in TNUSRB?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q76',
          question: 'TNUSRB exam has how many cut-off marks?',
          options: ['Category-wise', 'Post-wise', 'Both', 'No cut-off'],
          correctAnswer: 2
        },
        {
          id: 'q77',
          question: 'What is the minimum percentage required for merit list in TNUSRB?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q78',
          question: 'TNUSRB exam has how many answer keys?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q79',
          question: 'What is the minimum percentage required for document verification in TNUSRB?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q80',
          question: 'TNUSRB exam has how many stages?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 2
        },
        {
          id: 'q81',
          question: 'What is the minimum percentage required for medical examination in TNUSRB?',
          options: ['No minimum', '40%', '50%', '60%'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'TNUSRB exam has how many provisional answer keys?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What is the minimum percentage required for final merit in TNUSRB?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q84',
          question: 'TNUSRB exam has how many final answer keys?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the minimum percentage required for appointment in TNUSRB?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q86',
          question: 'TNUSRB exam has how many objection windows?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What is the minimum percentage required for joining in TNUSRB?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q88',
          question: 'TNUSRB exam has how many result announcements?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q89',
          question: 'What is the minimum percentage required for confirmation in TNUSRB?',
          options: ['50%', '55%', '60%', '65%'],
          correctAnswer: 1
        },
        {
          id: 'q90',
          question: 'TNUSRB exam has how many selection lists?',
          options: ['1', '2', '3', '4'],
          correctAnswer: 1
        },
        {
          id: 'q91',
          question: 'What is the minimum qualification for TNUSRB SI?',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 2
        },
        {
          id: 'q92',
          question: 'What is the minimum qualification for TNUSRB PC?',
          options: ['10th pass', '12th pass', 'Graduate', 'Post Graduate'],
          correctAnswer: 1
        },
        {
          id: 'q93',
          question: 'What is the age limit for TNUSRB SI?',
          options: ['18-25 years', '18-28 years', '20-30 years', '21-32 years'],
          correctAnswer: 2
        },
        {
          id: 'q94',
          question: 'What is the age limit for TNUSRB PC?',
          options: ['18-25 years', '18-28 years', '20-30 years', '21-32 years'],
          correctAnswer: 1
        },
        {
          id: 'q95',
          question: 'What is the application fee for TNUSRB exam?',
          options: ['Rs. 500', 'Rs. 750', 'Rs. 1000', 'Varies'],
          correctAnswer: 3
        },
        {
          id: 'q96',
          question: 'What is the exam pattern for TNUSRB?',
          options: ['Objective', 'Subjective', 'Both', 'Practical'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'What is the duration of TNUSRB exam?',
          options: ['2 hours', '3 hours', '4 hours', '5 hours'],
          correctAnswer: 1
        },
        {
          id: 'q98',
          question: 'What is the total marks for TNUSRB exam?',
          options: ['100', '150', '200', '250'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'What is the marking scheme for TNUSRB exam?',
          options: ['+1 for correct, -0.25 for wrong', '+1 for correct, -0.5 for wrong', '+1 for correct, no negative', '+2 for correct, -1 for wrong'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'What is the syllabus for TNUSRB exam?',
          options: ['General knowledge only', 'General knowledge + Aptitude', 'Subject knowledge only', 'All of the above'],
          correctAnswer: 1
        },
        {
          id: 'q101',
          question: 'What is the selection process for TNUSRB?',
          options: ['Written exam only', 'Written exam + Physical test', 'Physical test only', 'Interview only'],
          correctAnswer: 1
        },
        {
          id: 'q102',
          question: 'What is the weightage of written exam in TNUSRB?',
          options: ['70%', '80%', '90%', '100%'],
          correctAnswer: 1
        },
        {
          id: 'q103',
          question: 'What is the weightage of physical test in TNUSRB?',
          options: ['10%', '20%', '30%', '40%'],
          correctAnswer: 1
        },
        {
          id: 'q104',
          question: 'What is the minimum marks required to pass TNUSRB written exam?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q105',
          question: 'What is the minimum marks required to pass TNUSRB physical test?',
          options: ['40%', '50%', '60%', '70%'],
          correctAnswer: 1
        },
        {
          id: 'q106',
          question: 'What is the reservation policy for TNUSRB?',
          options: ['As per state government rules', 'No reservation', '50% reservation', '75% reservation'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'What is the exam mode for TNUSRB?',
          options: ['Online', 'Offline', 'Both', 'Hybrid'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is the exam language for TNUSRB?',
          options: ['English only', 'Tamil only', 'English and Tamil', 'English, Tamil and Hindi'],
          correctAnswer: 2
        },
        {
          id: 'q109',
          question: 'What is the exam frequency for TNUSRB?',
          options: ['Once a year', 'Twice a year', 'Thrice a year', 'As per requirement'],
          correctAnswer: 3
        },
        {
          id: 'q110',
          question: 'What is the validity of TNUSRB exam result?',
          options: ['1 year', '2 years', '3 years', '5 years'],
          correctAnswer: 1
        },
        {
          id: 'q111',
          question: 'What is the number of attempts allowed for TNUSRB?',
          options: ['3', '5', 'Unlimited', 'As per age limit'],
          correctAnswer: 3
        },
        {
          id: 'q112',
          question: 'What is the exam center allocation for TNUSRB?',
          options: ['Based on preference', 'Based on availability', 'Based on distance', 'Random'],
          correctAnswer: 1
        },
        {
          id: 'q113',
          question: 'What is the admit card release date for TNUSRB?',
          options: ['1 week before exam', '2 weeks before exam', '3 weeks before exam', '1 month before exam'],
          correctAnswer: 1
        },
        {
          id: 'q114',
          question: 'What is the result declaration date for TNUSRB?',
          options: ['30 days', '45 days', '60 days', '90 days'],
          correctAnswer: 2
        },
        {
          id: 'q115',
          question: 'What is the cut-off marks for TNUSRB?',
          options: ['Category-wise', 'General only', 'No cut-off', 'As per vacancies'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'What is the merit list preparation for TNUSRB?',
          options: ['Based on written exam + physical test', 'Based on written exam only', 'Based on physical test only', 'Based on interview'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'What is the document verification for TNUSRB?',
          options: ['After written exam', 'After physical test', 'After final selection', 'Before exam'],
          correctAnswer: 1
        },
        {
          id: 'q118',
          question: 'What is the medical examination for TNUSRB?',
          options: ['Required', 'Not required', 'Optional', 'As per requirement'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'What is the training period for TNUSRB SI?',
          options: ['6 months', '1 year', '2 years', 'No training'],
          correctAnswer: 1
        },
        {
          id: 'q120',
          question: 'What is the training period for TNUSRB PC?',
          options: ['6 months', '1 year', '2 years', 'No training'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'What is the probation period for TNUSRB SI?',
          options: ['1 year', '2 years', '3 years', 'No probation'],
          correctAnswer: 1
        },
        {
          id: 'q122',
          question: 'What is the probation period for TNUSRB PC?',
          options: ['1 year', '2 years', '3 years', 'No probation'],
          correctAnswer: 1
        },
        {
          id: 'q123',
          question: 'What is the salary for TNUSRB SI?',
          options: ['As per 7th Pay Commission', 'As per 6th Pay Commission', 'Fixed salary', 'Variable salary'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'What is the salary for TNUSRB PC?',
          options: ['As per 7th Pay Commission', 'As per 6th Pay Commission', 'Fixed salary', 'Variable salary'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'What is the promotion policy for TNUSRB SI?',
          options: ['Based on seniority', 'Based on performance', 'Based on exam', 'Based on interview'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'What is the promotion policy for TNUSRB PC?',
          options: ['Based on seniority', 'Based on performance', 'Based on exam', 'Based on interview'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'What is the transfer policy for TNUSRB SI?',
          options: ['As per state government rules', 'No transfer', 'Voluntary transfer', 'Compulsory transfer'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'What is the transfer policy for TNUSRB PC?',
          options: ['As per state government rules', 'No transfer', 'Voluntary transfer', 'Compulsory transfer'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'What is the leave policy for TNUSRB SI?',
          options: ['As per state government rules', 'No leave', 'Limited leave', 'Unlimited leave'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'What is the leave policy for TNUSRB PC?',
          options: ['As per state government rules', 'No leave', 'Limited leave', 'Unlimited leave'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'What is the retirement age for TNUSRB SI?',
          options: ['55 years', '58 years', '60 years', '62 years'],
          correctAnswer: 1
        },
        {
          id: 'q132',
          question: 'What is the retirement age for TNUSRB PC?',
          options: ['55 years', '58 years', '60 years', '62 years'],
          correctAnswer: 1
        },
        {
          id: 'q133',
          question: 'What is the pension policy for TNUSRB SI?',
          options: ['As per state government rules', 'No pension', 'Limited pension', 'Full pension'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'What is the pension policy for TNUSRB PC?',
          options: ['As per state government rules', 'No pension', 'Limited pension', 'Full pension'],
          correctAnswer: 0
        },
        {
          id: 'q135',
          question: 'What is the gratuity policy for TNUSRB SI?',
          options: ['As per state government rules', 'No gratuity', 'Limited gratuity', 'Full gratuity'],
          correctAnswer: 0
        },
        {
          id: 'q136',
          question: 'What is the gratuity policy for TNUSRB PC?',
          options: ['As per state government rules', 'No gratuity', 'Limited gratuity', 'Full gratuity'],
          correctAnswer: 0
        },
        {
          id: 'q137',
          question: 'What is the provident fund policy for TNUSRB SI?',
          options: ['As per state government rules', 'No provident fund', 'Limited provident fund', 'Full provident fund'],
          correctAnswer: 0
        },
        {
          id: 'q138',
          question: 'What is the provident fund policy for TNUSRB PC?',
          options: ['As per state government rules', 'No provident fund', 'Limited provident fund', 'Full provident fund'],
          correctAnswer: 0
        },
        {
          id: 'q139',
          question: 'What is the insurance policy for TNUSRB SI?',
          options: ['As per state government rules', 'No insurance', 'Limited insurance', 'Full insurance'],
          correctAnswer: 0
        },
        {
          id: 'q140',
          question: 'What is the insurance policy for TNUSRB PC?',
          options: ['As per state government rules', 'No insurance', 'Limited insurance', 'Full insurance'],
          correctAnswer: 0
        },
        {
          id: 'q141',
          question: 'What is the medical benefit for TNUSRB SI?',
          options: ['As per state government rules', 'No medical benefit', 'Limited medical benefit', 'Full medical benefit'],
          correctAnswer: 0
        },
        {
          id: 'q142',
          question: 'What is the medical benefit for TNUSRB PC?',
          options: ['As per state government rules', 'No medical benefit', 'Limited medical benefit', 'Full medical benefit'],
          correctAnswer: 0
        },
        {
          id: 'q143',
          question: 'What is the housing benefit for TNUSRB SI?',
          options: ['As per state government rules', 'No housing benefit', 'Limited housing benefit', 'Full housing benefit'],
          correctAnswer: 0
        },
        {
          id: 'q144',
          question: 'What is the housing benefit for TNUSRB PC?',
          options: ['As per state government rules', 'No housing benefit', 'Limited housing benefit', 'Full housing benefit'],
          correctAnswer: 0
        },
        {
          id: 'q145',
          question: 'What is the transport benefit for TNUSRB SI?',
          options: ['As per state government rules', 'No transport benefit', 'Limited transport benefit', 'Full transport benefit'],
          correctAnswer: 0
        },
        {
          id: 'q146',
          question: 'What is the transport benefit for TNUSRB PC?',
          options: ['As per state government rules', 'No transport benefit', 'Limited transport benefit', 'Full transport benefit'],
          correctAnswer: 0
        },
        {
          id: 'q147',
          question: 'What is the education benefit for TNUSRB SI?',
          options: ['As per state government rules', 'No education benefit', 'Limited education benefit', 'Full education benefit'],
          correctAnswer: 0
        },
        {
          id: 'q148',
          question: 'What is the education benefit for TNUSRB PC?',
          options: ['As per state government rules', 'No education benefit', 'Limited education benefit', 'Full education benefit'],
          correctAnswer: 0
        },
        {
          id: 'q149',
          question: 'What is the job security for TNUSRB SI?',
          options: ['Permanent', 'Temporary', 'Contract', 'Part-time'],
          correctAnswer: 0
        },
        {
          id: 'q150',
          question: 'What is the job security for TNUSRB PC?',
          options: ['Permanent', 'Temporary', 'Contract', 'Part-time'],
          correctAnswer: 0
        }
      ],
      python: [ // Python Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'Which keyword is used to define a function in Python?',
          options: ['func', 'define', 'def', 'lambda'],
          correctAnswer: 2
        },
        {
          id: 'q2',
          question: 'What is the output of print(type([])) in Python?',
          options: ['<class \"tuple\">', '<class \"list\">', '<class \"set\">', '<class \"dict\">'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'Which of the following is an immutable data type in Python?',
          options: ['list', 'set', 'dict', 'tuple'],
          correctAnswer: 3
        },
        {
          id: 'q4',
          question: 'What is the correct file extension for a Python file?',
          options: ['.python', '.pt', '.py', '.p'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'Which built-in function is used to get the length of a list in Python?',
          options: ['count()', 'size()', 'len()', 'length()'],
          correctAnswer: 2
        },
        {
          id: 'q6',
          question: 'What is the output of print(3 // 2) in Python?',
          options: ['1.5', '1', '2', '0'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'Which of the following is used to handle exceptions in Python?',
          options: ['try/except', 'throw/catch', 'begin/rescue', 'error/handle'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'Which keyword is used to create a class in Python?',
          options: ['struct', 'class', 'object', 'type'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'Which of the following is the correct way to import the math module?',
          options: ['include math', 'import math', 'using math', 'require math'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'What does the len(\"Python\") function return?',
          options: ['4', '5', '6', '7'],
          correctAnswer: 2
        },
        {
          id: 'q11',
          question: 'Which method is used to add an element at the end of a list?',
          options: ['add()', 'append()', 'insert()', 'push()'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'What is the output of print(\"Python\"[0])?',
          options: ['P', 'y', 'n', 'Error'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'Which operator is used for string concatenation in Python?',
          options: ['&', '+', '.', '::'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'Which of the following creates a dictionary in Python?',
          options: ['[]', '()', '{}', '<>'],
          correctAnswer: 2
        },
        {
          id: 'q15',
          question: 'What is the result of bool(0) in Python?',
          options: ['True', 'False', '0', '1'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Which keyword is used to exit a loop prematurely?',
          options: ['exit', 'stop', 'break', 'end'],
          correctAnswer: 2
        },
        {
          id: 'q17',
          question: 'Which of the following is the correct syntax for a list comprehension?',
          options: ['[x for x in list]', '(x for x in list)', '{x for x in list}', '<x for x in list>'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'Which function is used to iterate over both index and value of a list?',
          options: ['items()', 'keys()', 'enumerate()', 'range()'],
          correctAnswer: 2
        },
        {
          id: 'q19',
          question: 'Which keyword is used to define an anonymous function in Python?',
          options: ['def', 'lambda', 'anon', 'func'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'What is the output of type({1, 2, 3})?',
          options: ['<class \"list\">', '<class \"tuple\">', '<class \"set\">', '<class \"dict\">'],
          correctAnswer: 2
        },
        {
          id: 'q21',
          question: 'Which of the following is used to open a file for reading in Python?',
          options: ['open(\"file.txt\", \"r\")', 'open(\"file.txt\", \"w\")', 'open(\"file.txt\", \"a\")', 'open(\"file.txt\", \"x\")'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Which method is used to read all lines of a file into a list?',
          options: ['read()', 'readline()', 'readlines()', 'readall()'],
          correctAnswer: 2
        },
        {
          id: 'q23',
          question: 'What is the output of 2 ** 3 in Python?',
          options: ['5', '6', '7', '8'],
          correctAnswer: 3
        },
        {
          id: 'q24',
          question: 'Which module in Python is used for regular expressions?',
          options: ['regex', 're', 'pattern', 'match'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'Which of the following is not a valid Python data type?',
          options: ['int', 'float', 'real', 'complex'],
          correctAnswer: 2
        },
        {
          id: 'q26',
          question: 'Which of the following is used to install external Python packages?',
          options: ['npm', 'pip', 'apt', 'brew'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'What will list(range(3)) return?',
          options: ['[0, 1, 2]', '[1, 2, 3]', '[0, 1, 2, 3]', '[1, 2]'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Which keyword is used to inherit a class in Python?',
          options: ['inherits', 'extends', 'super', 'class Child(Parent):'],
          correctAnswer: 3
        },
        {
          id: 'q29',
          question: 'What is the output of print(\"a\" * 3)?',
          options: ['aaa', 'a3', 'Error', 'aa'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'Which function converts a string to an integer in Python?',
          options: ['str()', 'int()', 'float()', 'chr()'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'What is the correct way to check if key \"x\" exists in dictionary d?',
          options: ['\"x\" in d', 'd.has(\"x\")', 'd.contains(\"x\")', 'd.exist(\"x\")'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'Which of the following is a correct way to create a set?',
          options: ['set([1, 2, 3])', '[1, 2, 3]', '(1, 2, 3)', '{\"a\": 1}'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'Which built-in function returns the maximum value from a list?',
          options: ['largest()', 'max()', 'top()', 'high()'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which of the following is true about Python indentation?',
          options: ['It is optional', 'It is used only for comments', 'It defines code blocks', 'It is ignored by the interpreter'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'Which keyword is used to define a module-level constant by convention?',
          options: ['const', 'let', 'UPPERCASE_NAME', 'final'],
          correctAnswer: 2
        },
        {
          id: 'q36',
          question: 'Which of the following is a Python boolean value?',
          options: ['true', 'True', 'yes', '1'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'Which built-in function is used to get user input from the console?',
          options: ['scan()', 'input()', 'read()', 'prompt()'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which of the following is the correct way to start a virtual environment in Python (on most systems)?',
          options: ['python -m venv env', 'python create env', 'pip venv env', 'py new env'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Which of the following types is returned by the expression 3 / 2 in Python 3?',
          options: ['int', 'float', 'complex', 'decimal'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'Which keyword is used to continue to the next iteration of a loop?',
          options: ['pass', 'skip', 'continue', 'next'],
          correctAnswer: 2
        },
        {
          id: 'q41',
          question: 'Which of the following is used to define a generator function?',
          options: ['yield', 'return', 'generate', 'iter'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'What is the output of bool(\"\") in Python?',
          options: ['True', 'False', '0', '1'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'Which of the following is a correct way to install the requests library?',
          options: ['pip install requests', 'pip get requests', 'python install requests', 'pip add requests'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'Which of the following methods converts a list to a tuple?',
          options: ['list()', 'tuple()', 'set()', 'dict()'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Which of the following is used to create a virtual environment in modern Python?',
          options: ['virtualenv', 'venv', 'env', 'pyenv'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'Which of the following is used to check the version of Python installed?',
          options: ['python --version', 'python -v', 'py -v', 'python version'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'Which of the following statements correctly imports only the sqrt function from the math module?',
          options: ['import math.sqrt', 'from math import sqrt', 'using math.sqrt', 'include math.sqrt'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'Which of the following is used to iterate over a dictionary keys and values?',
          options: ['d.items()', 'd.keys()', 'd.values()', 'd.iter()'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'Which of the following statements is true about Python lists?',
          options: ['They are fixed-size', 'They are immutable', 'They can contain mixed data types', 'They cannot be nested'],
          correctAnswer: 2
        },
        {
          id: 'q50',
          question: 'Which of the following is the correct way to write a single-line comment in Python?',
          options: ['// comment', '# comment', '/* comment */', '<!-- comment -->'],
          correctAnswer: 1
        }
      ],
      sql: [ // SQL Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'What does SQL stand for?',
          options: ['Structured Query Language', 'Simple Query Language', 'Sequential Query Language', 'Standard Question Language'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'Which SQL statement is used to retrieve data from a database?',
          options: ['GET', 'SELECT', 'SHOW', 'FETCH'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'Which SQL clause is used to filter the result set?',
          options: ['WHERE', 'GROUP BY', 'ORDER BY', 'HAVING'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'Which SQL command is used to insert new data into a table?',
          options: ['ADD', 'INSERT INTO', 'UPDATE', 'APPEND'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'Which SQL command is used to modify existing data in a table?',
          options: ['ALTER', 'CHANGE', 'UPDATE', 'MODIFY'],
          correctAnswer: 2
        },
        {
          id: 'q6',
          question: 'Which SQL command is used to remove a table and its data?',
          options: ['DELETE TABLE', 'REMOVE TABLE', 'DROP TABLE', 'CLEAR TABLE'],
          correctAnswer: 2
        },
        {
          id: 'q7',
          question: 'Which SQL command is used to remove only the data from a table but keep the structure?',
          options: ['DELETE', 'DROP', 'TRUNCATE', 'REMOVE'],
          correctAnswer: 2
        },
        {
          id: 'q8',
          question: 'Which SQL keyword is used to sort the result set?',
          options: ['SORT BY', 'ORDER BY', 'GROUP BY', 'FILTER BY'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'Which SQL function is used to count the number of rows?',
          options: ['SUM()', 'COUNT()', 'TOTAL()', 'ROWS()'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'Which SQL function returns the largest value of a column?',
          options: ['MAX()', 'LARGE()', 'BIG()', 'TOP()'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'Which SQL clause is used to group rows that have the same values?',
          options: ['WHERE', 'GROUP BY', 'ORDER BY', 'HAVING'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Which clause is used to filter groups in SQL?',
          options: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'],
          correctAnswer: 2
        },
        {
          id: 'q13',
          question: 'Which of the following is a valid SQL aggregate function?',
          options: ['COUNT()', 'LENGTH()', 'ROUND()', 'SUBSTR()'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'Which SQL statement is used to create a new table?',
          options: ['MAKE TABLE', 'CREATE TABLE', 'NEW TABLE', 'ADD TABLE'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'Which keyword is used to ensure all values in a column are unique?',
          options: ['UNIQUE', 'DISTINCT', 'PRIMARY', 'CHECK'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'Which keyword is used to remove duplicate rows from the result set?',
          options: ['UNIQUE', 'DISTINCT', 'ONLY', 'NO DUPLICATE'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'Which SQL constraint uniquely identifies each record in a table?',
          options: ['FOREIGN KEY', 'PRIMARY KEY', 'UNIQUE KEY', 'CHECK'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'Which SQL constraint enforces a relationship between two tables?',
          options: ['PRIMARY KEY', 'FOREIGN KEY', 'UNIQUE', 'CHECK'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'Which SQL keyword is used to join two tables on a matching column?',
          options: ['COMBINE', 'MERGE', 'JOIN', 'LINK'],
          correctAnswer: 2
        },
        {
          id: 'q20',
          question: 'Which type of JOIN returns all records when there is a match in either left or right table?',
          options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
          correctAnswer: 3
        },
        {
          id: 'q21',
          question: 'Which type of JOIN returns only matching rows from both tables?',
          options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Which operator is used in SQL for pattern matching?',
          options: ['LIKE', 'MATCHES', 'PATTERN', 'SEARCH'],
          correctAnswer: 0
        },
        {
          id: 'q23',
          question: 'Which wildcard character in SQL matches any sequence of characters?',
          options: ['_', '%', '*', '?'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'Which wildcard character in SQL matches exactly one character?',
          options: ['_', '%', '*', '?'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'Which SQL function returns the smallest value of a column?',
          options: ['LOW()', 'SMALL()', 'MIN()', 'BOTTOM()'],
          correctAnswer: 2
        },
        {
          id: 'q26',
          question: 'Which SQL command is used to add a new column to an existing table?',
          options: ['ALTER TABLE ... ADD', 'MODIFY TABLE ... ADD', 'UPDATE TABLE ... NEW', 'CHANGE TABLE ... ADD'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'Which SQL command is used to delete specific rows from a table?',
          options: ['DROP', 'TRUNCATE', 'DELETE', 'REMOVE'],
          correctAnswer: 2
        },
        {
          id: 'q28',
          question: 'Which SQL clause limits the number of rows returned?',
          options: ['TOP', 'LIMIT or TOP', 'FIRST', 'ROWCOUNT'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'Which SQL keyword is used to rename a table?',
          options: ['CHANGE', 'RENAME', 'ALTER TABLE ... RENAME', 'MODIFY TABLE'],
          correctAnswer: 2
        },
        {
          id: 'q30',
          question: 'Which SQL function is used to compute the average of a numeric column?',
          options: ['MEAN()', 'AVG()', 'AVERAGE()', 'MID()'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'Which SQL statement is used to remove a database?',
          options: ['DELETE DATABASE', 'DROP DATABASE', 'REMOVE DATABASE', 'TRUNCATE DATABASE'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'Which of the following is a valid SQL data type?',
          options: ['NUMBER', 'INT', 'DIGIT', 'FIGURE'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'Which clause is used with SELECT to specify a condition?',
          options: ['WHERE', 'GROUP BY', 'ORDER BY', 'HAVING'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'Which SQL statement is used to change the definition of an existing table?',
          options: ['ALTER TABLE', 'MODIFY TABLE', 'CHANGE TABLE', 'UPDATE TABLE'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'Which SQL keyword is used to remove a constraint from a table?',
          options: ['DROP CONSTRAINT', 'REMOVE CONSTRAINT', 'DELETE CONSTRAINT', 'ALTER CONSTRAINT'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which SQL statement is used to grant privileges to a user?',
          options: ['GIVE', 'ALLOW', 'GRANT', 'PERMIT'],
          correctAnswer: 2
        },
        {
          id: 'q37',
          question: 'Which SQL statement is used to remove privileges from a user?',
          options: ['TAKE', 'REVOKE', 'DENY', 'REMOVE'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which of the following is true about a PRIMARY KEY?',
          options: ['Can have NULL values', 'Must be unique and not NULL', 'Can be duplicated', 'Optional in every table'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'Which clause is used to specify multiple conditions in a WHERE clause?',
          options: ['AND/OR', 'IF/ELSE', 'CASE', 'WHEN'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Which SQL keyword is used to create an index?',
          options: ['MAKE INDEX', 'CREATE INDEX', 'NEW INDEX', 'ADD INDEX'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'Which SQL keyword is used to remove an index?',
          options: ['DROP INDEX', 'DELETE INDEX', 'REMOVE INDEX', 'TRUNCATE INDEX'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Which SQL operator is used to test for NULL values?',
          options: ['= NULL', 'IS NULL', '== NULL', 'EQUAL NULL'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'Which SQL constraint is used to check a condition on a column?',
          options: ['CHECK', 'VERIFY', 'ASSERT', 'TEST'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'Which SQL predicate is used to test whether a value is in a list?',
          options: ['HAS', 'IN', 'BETWEEN', 'LIKE'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Which SQL operator is used to combine the result set of two queries and remove duplicates?',
          options: ['UNION', 'UNION ALL', 'INTERSECT', 'JOIN'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'Which SQL operator is used to combine the result set of two queries and keep duplicates?',
          options: ['UNION', 'UNION ALL', 'INTERSECT', 'JOIN'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'Which SQL keyword is used to create a view?',
          options: ['MAKE VIEW', 'CREATE VIEW', 'NEW VIEW', 'ADD VIEW'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'Which of the following is true about a view?',
          options: ['Stores data physically', 'Is a virtual table', 'Cannot be queried', 'Cannot use joins'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'Which SQL statement is used to update data using a condition?',
          options: ['UPDATE ... WHERE', 'MODIFY ... ON', 'CHANGE ... IF', 'ALTER ... WHEN'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'Which of the following is true about SQL?',
          options: ['It is a programming language', 'It is a query language', 'It is a markup language', 'It is an operating system'],
          correctAnswer: 1
        }
      ],
      'ai-ml': [ // AI and ML Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'What does AI stand for?',
          options: ['Automated Input', 'Artificial Intelligence', 'Advanced Integration', 'Applied Information'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'What does ML stand for?',
          options: ['Main Learning', 'Machine Learning', 'Model Learning', 'Meta Learning'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'Which of the following is a type of Machine Learning?',
          options: ['Supervised', 'Unsupervised', 'Reinforcement', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q4',
          question: 'In supervised learning, the training data consists of:',
          options: ['Only inputs', 'Only outputs', 'Input-output pairs', 'Random values'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'Which of the following is an example of a supervised learning algorithm?',
          options: ['K-means', 'Linear Regression', 'PCA', 'Apriori'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'Which of the following is an example of an unsupervised learning algorithm?',
          options: ['Logistic Regression', 'Decision Tree', 'K-means Clustering', 'Naive Bayes'],
          correctAnswer: 2
        },
        {
          id: 'q7',
          question: 'Which of the following is an example of reinforcement learning?',
          options: ['Spam detection', 'Chess playing agent', 'Image classification', 'House price prediction'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'Which metric is commonly used for classification problems?',
          options: ['Mean Squared Error', 'Accuracy', 'R-squared', 'RMSE'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'Which metric is commonly used for regression problems?',
          options: ['Accuracy', 'Precision', 'Mean Squared Error', 'F1-score'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'Overfitting in a model means:',
          options: ['Performs well on training and test data', 'Performs poorly on training data', 'Performs well on training but poorly on test data', 'Performs poorly on both training and test data'],
          correctAnswer: 2
        },
        {
          id: 'q11',
          question: 'Underfitting in a model means:',
          options: ['Model is too simple', 'Model is too complex', 'Model memorises data', 'Model uses regularization'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'Which of the following helps to reduce overfitting?',
          options: ['More complex model', 'Less data', 'Regularization', 'Ignoring validation set'],
          correctAnswer: 2
        },
        {
          id: 'q13',
          question: 'Which of the following is a dimensionality reduction technique?',
          options: ['KNN', 'PCA', 'SVM', 'Naive Bayes'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'Which activation function is commonly used in hidden layers of neural networks?',
          options: ['ReLU', 'Softmax', 'Sigmoid only', 'Linear only'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'Which activation function is commonly used in the output layer for multi-class classification?',
          options: ['ReLU', 'Softmax', 'Tanh', 'Linear'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Gradient Descent is used to:',
          options: ['Maximize loss', 'Minimize loss', 'Normalize data', 'Shuffle data'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'Which of the following is a hyperparameter?',
          options: ['Weights', 'Biases', 'Learning rate', 'Predictions'],
          correctAnswer: 2
        },
        {
          id: 'q18',
          question: 'Which of the following libraries is commonly used for ML in Python?',
          options: ['NumPy', 'Pandas', 'scikit-learn', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q19',
          question: 'Which library is primarily used for deep learning in Python?',
          options: ['Matplotlib', 'TensorFlow', 'Requests', 'Flask'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which of the following is true about a confusion matrix?',
          options: ['Used for regression', 'Shows TP, FP, TN, FN', 'Shows loss values', 'Shows feature importance'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'Precision is defined as:',
          options: ['TP / (TP + FP)', 'TP / (TP + FN)', '(TP + TN) / Total', 'FP / (FP + TN)'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Recall is defined as:',
          options: ['TP / (TP + FP)', 'TP / (TP + FN)', '(TP + TN) / Total', 'FP / (FP + TN)'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'F1-score is the:',
          options: ['Sum of precision and recall', 'Difference of precision and recall', 'Product of precision and recall', 'Harmonic mean of precision and recall'],
          correctAnswer: 3
        },
        {
          id: 'q24',
          question: 'Which of the following is a popular algorithm for classification?',
          options: ['Linear Regression', 'Logistic Regression', 'K-means', 'PCA'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'Which of the following is a tree-based ensemble method?',
          options: ['Random Forest', 'KNN', 'Naive Bayes', 'PCA'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'In KNN, K represents:',
          options: ['Number of features', 'Number of neighbours', 'Number of layers', 'Number of classes'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'Which distance metric is commonly used in KNN?',
          options: ['Euclidean', 'Cosine only', 'Hamming only', 'No distance is used'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Which of the following describes bias in a model?',
          options: ['Error due to noise', 'Error due to model assumptions', 'Random error', 'Hardware error'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'Which of the following describes variance in a model?',
          options: ['Error due to model assumptions', 'Error due to noise in data', 'Error due to too few features', 'Hardware error'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Regularization is used to:',
          options: ['Increase model complexity', 'Reduce model complexity', 'Ignore outliers', 'Increase dataset size'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'L1 regularization is also known as:',
          options: ['Ridge', 'Lasso', 'Elastic Net', 'Dropout'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'L2 regularization is also known as:',
          options: ['Ridge', 'Lasso', 'Elastic Net', 'Dropout'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'Dropout is a technique used in:',
          options: ['Decision Trees', 'Neural Networks', 'KNN', 'Naive Bayes'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which of the following is a loss function for binary classification?',
          options: ['Mean Squared Error', 'Cross-Entropy', 'Huber Loss', 'Hinge Loss only'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'Which of the following is a common technique for handling missing data?',
          options: ['Ignoring data always', 'Imputation', 'Deleting entire dataset', 'Random guessing'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'Which of the following is a feature scaling technique?',
          options: ['One-hot encoding', 'Standardization', 'Label encoding', 'Bagging'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'One-hot encoding is used for:',
          options: ['Numerical features only', 'Categorical features', 'Missing values', 'Scaling data'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which of the following techniques is used to combine multiple models?',
          options: ['Ensemble Learning', 'Feature Scaling', 'Dimensionality Reduction', 'Regularization'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Bagging in ensemble learning stands for:',
          options: ['Bootstrap Aggregating', 'Binary Aggregating', 'Best Aggregation', 'Bounded Aggregation'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Boosting in ensemble learning focuses on:',
          options: ['Independent weak learners', 'Sequentially improving weak learners', 'Random subsets of data only', 'Dimensionality reduction'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'Which of the following is a popular boosting algorithm?',
          options: ['Random Forest', 'AdaBoost', 'K-means', 'PCA'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'Which of the following is an evaluation technique for ML models?',
          options: ['Train-test split', 'Data shuffling only', 'Manual inspection only', 'Ignoring data'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'Cross-validation is used to:',
          options: ['Increase training time only', 'Better estimate model performance', 'Always reduce variance to zero', 'Avoid using test data'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which of the following describes the ROC curve?',
          options: ['Plot of Recall vs Precision', 'Plot of TPR vs FPR', 'Plot of Accuracy vs Loss', 'Plot of TP vs TN'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Which area under the ROC curve (AUC) indicates a perfect classifier?',
          options: ['0.0', '0.5', '0.8', '1.0'],
          correctAnswer: 3
        },
        {
          id: 'q46',
          question: 'Which of the following is a type of neural network used for image data?',
          options: ['CNN', 'RNN', 'LSTM', 'GAN only'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'Which of the following neural networks is commonly used for sequence data?',
          options: ['CNN', 'RNN', 'GAN', 'Autoencoder'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'GAN stands for:',
          options: ['General Adversarial Network', 'Generative Adversarial Network', 'Gradient Approximation Network', 'Graph Attention Network'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'Which of the following is a common application of AI?',
          options: ['Image recognition', 'Speech recognition', 'Recommendation systems', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q50',
          question: 'Which of the following best describes Machine Learning?',
          options: ['Explicit programming of rules', 'Systems that learn from data', 'Only neural networks', 'Only decision trees'],
          correctAnswer: 1
        }
      ],
      'data-analyst': [ // Data Analyst Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'Which of the following best describes the role of a Data Analyst?',
          options: ['Designs data pipelines', 'Builds predictive models only', 'Analyzes data to generate insights and reports', 'Manages cloud infrastructure'],
          correctAnswer: 2
        },
        {
          id: 'q2',
          question: 'Which tool is most commonly used for spreadsheet-based analysis?',
          options: ['Excel', 'Docker', 'Kubernetes', 'Jenkins'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'Which of the following is NOT a typical responsibility of a Data Analyst?',
          options: ['Creating dashboards', 'Writing complex SQL queries', 'Tuning low-level network routers', 'Cleaning and transforming data'],
          correctAnswer: 2
        },
        {
          id: 'q4',
          question: 'In a relational database, which language is primarily used by Data Analysts to query data?',
          options: ['HTML', 'Python', 'SQL', 'CSS'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'Which type of chart is BEST suited for showing the distribution of a continuous variable?',
          options: ['Bar chart', 'Histogram', 'Pie chart', 'Line chart'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'Which metric is most appropriate to measure the central tendency of skewed data with outliers?',
          options: ['Mean', 'Median', 'Mode', 'Range'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What does ETL stand for in data processing?',
          options: ['Extract, Transform, Load', 'Export, Transfer, Link', 'Encrypt, Transfer, Load', 'Extend, Transform, Log'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'Which of the following is a common data visualization tool?',
          options: ['Tableau', 'Nginx', 'Ansible', 'Terraform'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'Which SQL clause is used to aggregate rows by one or more columns?',
          options: ['WHERE', 'GROUP BY', 'ORDER BY', 'LIMIT'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'What is data cleaning (data wrangling)?',
          options: ['Adding new servers to a cluster', 'Transforming raw data into a usable format by handling errors and inconsistencies', 'Encrypting data at rest', 'Compressing data for backups'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'Which measure indicates how spread out the data is from the mean?',
          options: ['Mean', 'Median', 'Standard deviation', 'Mode'],
          correctAnswer: 2
        },
        {
          id: 'q12',
          question: 'A/B testing is primarily used to:',
          options: ['Secure a network', 'Compare two versions of something to determine which performs better', 'Design cloud architectures', 'Train deep learning models'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'Which of the following is an example of categorical data?',
          options: ['Height in cm', 'Temperature in °C', 'Product category', 'Monthly revenue'],
          correctAnswer: 2
        },
        {
          id: 'q14',
          question: 'Which function in Excel or Google Sheets is used to compute the average?',
          options: ['SUM()', 'MEAN()', 'AVG()', 'AVERAGE()'],
          correctAnswer: 3
        },
        {
          id: 'q15',
          question: 'A dashboard that always shows the latest KPIs from live data sources is called:',
          options: ['Static dashboard', 'Real-time dashboard', 'Manual report', 'Offline dashboard'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Which of the following charts is BEST for showing parts of a whole?',
          options: ['Pie chart', 'Scatter plot', 'Histogram', 'Box plot'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'Correlation between two variables measures:',
          options: ['Causation', 'Direction and strength of linear relationship', 'Data volume', 'Data quality'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'Which value of Pearson correlation coefficient indicates the strongest negative linear relationship?',
          options: ['0.2', '-0.9', '0', '0.7'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'A Data Analyst wants to remove duplicate rows from a dataset in SQL. Which keyword is used?',
          options: ['UNIQUE', 'DISTINCT', 'GROUP', 'FILTER'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which of the following best defines a KPI?',
          options: ['Key Performance Indicator', 'Key Processing Interval', 'Knowledge Performance Index', 'Kernel Performance Input'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'Which of the following is an example of a time-series dataset?',
          options: ['Customer names list', 'Daily sales data over a year', 'Product categories', 'List of countries'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'Outliers in a dataset can:',
          options: ['Always be ignored', 'Sometimes distort analysis and summary statistics', 'Never affect results', 'Automatically improve model accuracy'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'Which visual is BEST for identifying outliers in numeric data?',
          options: ['Box plot', 'Pie chart', 'Stacked bar chart', 'Area chart'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'Data Analysts often use joins to:',
          options: ['Encrypt databases', 'Combine related data from multiple tables', 'Deploy web apps', 'Configure load balancers'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'What does the term “data granularity” refer to?',
          options: ['Database storage size', 'Level of detail represented in the data', 'Network bandwidth', 'Number of dashboards'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which of the following is a common BI (Business Intelligence) tool?',
          options: ['Power BI', 'Git', 'NPM', 'Docker'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'A Data Analyst uses a “LEFT JOIN” in SQL to:',
          options: ['Return only matching rows', 'Return all rows from the left table and matching rows from the right table', 'Return all rows from both tables', 'Delete records from both tables'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'Which of the following is a common file format for exchanging tabular data?',
          options: ['.csv', '.exe', '.png', '.mp3'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'Null values in a dataset typically represent:',
          options: ['Zero values', 'Missing or unknown data', 'Negative values', 'Duplicate data'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which method can a Data Analyst use to handle missing values?',
          options: ['Imputation', 'Random deletion always', 'Ignoring all rows', 'Encrypting the dataset'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'Which statement is TRUE about data normalization?',
          options: ['Always removes outliers', 'Scales numerical features to a similar range', 'Converts text to numbers', 'Compresses files'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'Which of the following is considered qualitative feedback data?',
          options: ['Star rating out of 5', 'Customer comment text', 'Order count', 'Revenue amount'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'A stakeholder asks for a “story” with data. What should the Data Analyst focus on?',
          options: ['Complex equations only', 'Clear visuals and insights tied to business context', 'Source code of all scripts', 'Raw database schemas'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which technique is commonly used to reduce the number of features while keeping most of the information?',
          options: ['Oversampling', 'Principal Component Analysis', 'Shuffling', 'One-hot encoding'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'In a dashboard, slicers or filters are primarily used to:',
          options: ['Delete data', 'Interactively narrow down the displayed data', 'Export databases', 'Encrypt reports'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'Which of the following is an example of a descriptive analytics question?',
          options: ['Why did our revenue drop?', 'What was our total revenue last quarter?', 'What will revenue be next quarter?', 'What is the optimal price?'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'Which sampling method ensures every element of the population has an equal chance of selection?',
          options: ['Convenience sampling', 'Random sampling', 'Judgment sampling', 'Snowball sampling'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which of the following is MOST important when presenting results to non-technical stakeholders?',
          options: ['Complex statistical notation', 'Business impact and clear visuals', 'Source code explanations', 'Database schema diagrams'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'Which KPI would be MOST relevant for an e-commerce analyst?',
          options: ['CPU utilization', 'Conversion rate', 'Number of servers', 'Disk I/O'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'What is a “data dictionary”?',
          options: ['A physical book about data', 'A document describing data fields, types, and meanings', 'A backup of databases', 'A list of user passwords'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'Which concept describes the practice of checking that data values make sense and are within expected ranges?',
          options: ['Data encryption', 'Data validation', 'Data sharding', 'Data replication'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'When a Data Analyst segments customers based on similar purchasing behavior, this is called:',
          options: ['Indexing', 'Clustering', 'Sharding', 'Replication'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'Which of the following should a Data Analyst do FIRST when receiving a new business question?',
          options: ['Immediately write SQL queries', 'Clarify the objective and success criteria with stakeholders', 'Build dashboards', 'Schedule server maintenance'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which of the following is a key soft skill for Data Analysts?',
          options: ['Soldering hardware', 'Effective communication', 'Driving forklifts', 'Network cabling'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Which property of data refers to its correctness and reliability?',
          options: ['Volume', 'Velocity', 'Variety', 'Veracity'],
          correctAnswer: 3
        },
        {
          id: 'q46',
          question: 'Which of the following charts is BEST for visualizing correlation between two continuous variables?',
          options: ['Pie chart', 'Scatter plot', 'Stacked bar chart', 'Tree map'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'When a dataset is heavily imbalanced between classes, which metric is often more informative than accuracy?',
          options: ['Precision/Recall', 'Mean', 'Median', 'Range'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Which of the following is a typical deliverable from a Data Analyst?',
          options: ['Firmware update', 'Interactive dashboard', 'Router configuration file', 'Mobile app binary'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'Which of the following best describes “data storytelling”?',
          options: ['Narrating fiction with charts', 'Combining data, visuals, and narrative to communicate insights', 'Reading database logs aloud', 'Automating code deployment'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'Which of the following is a common pitfall Data Analysts should avoid?',
          options: ['Documenting assumptions', 'Overfitting explanations to one stakeholder', 'Validating data sources', 'Reproducible analysis'],
          correctAnswer: 1
        }
      ],
      'data-engineer': [ // Data Engineer Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'Which of the following best describes the role of a Data Engineer?',
          options: ['Builds and maintains data pipelines and infrastructure', 'Designs UI components', 'Manages HR records', 'Creates marketing campaigns'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'ETL pipelines are primarily used to:',
          options: ['Encrypt data in transit', 'Extract, Transform, and Load data', 'Export, Transfer, and Log data', 'Extend, Test, and Launch services'],
          correctAnswer: 1
        },
        {
          id: 'q3',
          question: 'Which of the following is a distributed processing framework commonly used by Data Engineers?',
          options: ['Hadoop', 'Photoshop', 'WordPress', 'Figma'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'Apache Spark is best described as:',
          options: ['A NoSQL database', 'A distributed data processing engine', 'A message queue', 'A load balancer'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'Which storage system is typically used for big data lake implementations?',
          options: ['Local text files', 'Object storage (e.g., S3, Azure Blob)', 'BI dashboards', 'Email servers'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'Which of the following is a columnar storage format commonly used in data lakes?',
          options: ['JSON', 'CSV', 'Parquet', 'TXT'],
          correctAnswer: 2
        },
        {
          id: 'q7',
          question: 'A Data Engineer chooses Kafka primarily for:',
          options: ['Static reporting', 'Real-time event streaming', 'Image editing', 'Email notifications only'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'Which of the following best describes a data warehouse?',
          options: ['System for transactional processing only', 'Centralized repository optimized for analytical queries', 'Local Excel files', 'Code version control system'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'OLTP systems are optimized for:',
          options: ['Complex analytical queries', 'Transaction processing with many small updates', 'Batch processing only', 'Image processing'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'OLAP systems are optimized for:',
          options: ['Analytical queries and aggregations', 'High-frequency trades', 'Image rendering', 'Network routing'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'In a star schema, fact tables primarily store:',
          options: ['Raw text logs', 'Aggregated metrics and foreign keys to dimensions', 'UI configurations', 'Network settings'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Which of the following is a common orchestration tool for data workflows?',
          options: ['Apache Airflow', 'MS Paint', 'Slack', 'Figma'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'Which database is an example of a NoSQL document store?',
          options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
          correctAnswer: 2
        },
        {
          id: 'q14',
          question: 'Idempotent data pipeline steps are important because they:',
          options: ['Always change data randomly', 'Can be retried safely without side effects', 'Block concurrency', 'Encrypt all data'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'Partitioning a large table by date primarily helps to:',
          options: ['Increase data redundancy', 'Speed up time-based queries and manage data lifecycle', 'Hide data from users', 'Avoid backups'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Which of the following is a common cloud-based data warehouse?',
          options: ['Snowflake', 'Photoshop', 'Jira', 'Outlook'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'Data Engineers use infrastructure-as-code tools like Terraform to:',
          options: ['Draw diagrams', 'Provision and manage infrastructure declaratively', 'Write user manuals', 'Encrypt passwords manually'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'Which storage pattern separates compute and storage to improve scalability?',
          options: ['Monolithic architecture', 'Shared-nothing architecture', 'Client-server only', 'Two-tier storage'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'Which of the following is a best practice for securing data pipelines?',
          options: ['Hard-code credentials in scripts', 'Use secrets management and least privilege', 'Share admin passwords over email', 'Disable encryption everywhere'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Schema evolution in data lakes refers to:',
          options: ['Changing UI layout', 'Handling changes in data structure over time', 'Network updates', 'Operating system patches'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'A Data Engineer sets up CDC (Change Data Capture) to:',
          options: ['Capture schema diagrams', 'Stream only changes from source databases', 'Encrypt log files', 'Backup servers'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'Which of the following is a primary benefit of using message queues in data architectures?',
          options: ['Tight coupling of services', 'Decoupled and resilient communication', 'Increased latency always', 'No retries possible'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'Data Engineers often use containerization (Docker) to:',
          options: ['Run code in isolated, reproducible environments', 'Edit images', 'Write SQL faster', 'Monitor HR systems'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'What is data lineage?',
          options: ['History of server reboots', 'Trace of data origin, transformations, and destinations', 'Version of source code', 'Network latency history'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'Which of the following BEST helps ensure data quality in pipelines?',
          options: ['Ignoring errors', 'Automated data validation checks', 'Manual edits only', 'Disabling logs'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which of the following describes batch processing?',
          options: ['Processing one event at a time as it arrives', 'Processing large volumes of data at scheduled intervals', 'Only running queries manually', 'Updating UI in real time'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'Streaming data processing is most appropriate when:',
          options: ['Reports are generated once a year', 'Real-time insights are required from continuous data', 'Servers are offline', 'Backups are running'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'Which of the following is a common distributed file system?',
          options: ['HDFS', 'NTFS', 'FAT32', 'exFAT'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'Which database property set is summarized by the acronym ACID?',
          options: ['Accuracy, Consistency, Isolation, Durability', 'Atomicity, Consistency, Isolation, Durability', 'Atomicity, Concurrency, Integrity, Durability', 'Availability, Consistency, Isolation, Durability'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Denormalization is sometimes used in data warehouses to:',
          options: ['Slow down queries', 'Simplify queries and improve read performance', 'Increase schema complexity', 'Reduce storage costs always'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'Which of the following is a typical metric for monitoring data pipelines?',
          options: ['Pipeline latency and error rate', 'Number of UI clicks', 'Screen resolution', 'Printer status'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'Backfilling a data pipeline means:',
          options: ['Deleting old records', 'Reprocessing historical data for a past period', 'Compressing logs', 'Changing schema manually'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'A Data Engineer chooses a schema-on-read approach mainly because:',
          options: ['Data is small and simple', 'Data is semi-structured and flexible', 'They dislike schemas', 'It disables validation'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which of the following is a key benefit of using cloud-based data platforms?',
          options: ['Manual scaling only', 'Elastic scalability and managed services', 'No security controls', 'Fixed capacity'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'Data sharding primarily refers to:',
          options: ['Encrypting data', 'Horizontally partitioning data across multiple machines', 'Compressing tables', 'Indexing data'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'A Data Engineer uses a job scheduler like cron or Airflow to:',
          options: ['Run data workflows at specified times', 'Design dashboards', 'Manage HR leaves', 'Compile code manually'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'Which of the following is MOST important when designing fault-tolerant data pipelines?',
          options: ['Single point of failure', 'Retries, checkpoints, and idempotent operations', 'Manual restarts only', 'Disabling logs'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which log level is typically used to record unexpected problems in production?',
          options: ['DEBUG', 'INFO', 'WARN', 'ERROR'],
          correctAnswer: 3
        },
        {
          id: 'q39',
          question: 'Using a schema registry with Kafka helps to:',
          options: ['Store dashboards', 'Manage and validate message schemas over time', 'Send emails', 'Deploy containers'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'Which of the following is a reason to compress data files in a data lake?',
          options: ['Increase read latency always', 'Reduce storage and improve I/O performance', 'Break schemas', 'Disable backups'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is an “idempotent consumer” in a streaming system?',
          options: ['Consumes messages only once in theory', 'Processes duplicate messages safely without side effects', 'Never commits offsets', 'Ignores all messages'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'Which of the following describes “data drift”?',
          options: ['Change in server hardware', 'Change in data distribution over time', 'Network failure', 'Code syntax errors'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'Role-based access control (RBAC) in data platforms is used to:',
          options: ['Control UI colors', 'Limit permissions based on user roles', 'Increase latency', 'Disable encryption'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which of the following helps reduce storage and improve query performance in analytical databases?',
          options: ['Row-oriented storage only', 'Columnar storage and compression', 'Storing everything as plain text', 'Disabling indexes'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Data Engineers often work closely with:',
          options: ['Graphic designers only', 'Data Scientists and Analysts', 'Catering teams', 'Building maintenance staff'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'Which of the following is a key non-technical skill for Data Engineers?',
          options: ['Painting', 'Collaboration and communication', 'Carpentry', 'Driving'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'Which of the following is MOST important when designing schemas for long-term analytics?',
          options: ['Only current requirements', 'Evolvability and clarity', 'Minimal documentation', 'Using cryptic column names'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'A Data Engineer choosing between batch and streaming should FIRST consider:',
          options: ['Team logo colors', 'Business latency requirements and data volume', 'Office location', 'Keyboard brand'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'Which of the following best describes “data observability”?',
          options: ['Monitoring only CPU', 'Understanding data health and pipeline behavior through metrics, logs, and traces', 'Tracking UI clicks', 'Managing HR processes'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'Which practice helps ensure that pipeline code changes do not break existing functionality?',
          options: ['Skipping tests', 'Automated testing and CI/CD', 'Manual deployments only', 'Editing in production'],
          correctAnswer: 1
        }
      ],
      'data-scientist': [ // Data Scientist Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'Which of the following best describes the role of a Data Scientist?',
          options: ['Maintains network switches', 'Builds models to extract insights and make predictions from data', 'Designs mechanical parts', 'Writes legal contracts'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'Which language is MOST commonly used by Data Scientists?',
          options: ['Python', 'C', 'HTML', 'Bash only'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'Which library is widely used for data manipulation in Python?',
          options: ['Flask', 'Pandas', 'Requests', 'Django'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'Which library is widely used for numerical computing in Python?',
          options: ['NumPy', 'BeautifulSoup', 'Celery', 'Gunicorn'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'Which of the following is a supervised learning task?',
          options: ['Clustering users', 'Dimensionality reduction', 'Classifying emails as spam or not spam', 'Topic modeling'],
          correctAnswer: 2
        },
        {
          id: 'q6',
          question: 'Which of the following is an unsupervised learning task?',
          options: ['Linear regression', 'Logistic regression', 'K-means clustering', 'Decision trees'],
          correctAnswer: 2
        },
        {
          id: 'q7',
          question: 'Which step usually comes FIRST in a typical data science workflow?',
          options: ['Model deployment', 'Problem definition and data understanding', 'Hyperparameter tuning', 'A/B testing'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'Which technique is used to avoid overfitting by evaluating a model on multiple folds of data?',
          options: ['Batch normalization', 'Cross-validation', 'Gradient clipping', 'Batching'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'In a binary classification problem, which metric is MOST appropriate when classes are highly imbalanced?',
          options: ['Accuracy', 'Precision/Recall or F1-score', 'Mean Squared Error', 'R-squared'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'The ROC curve plots:',
          options: ['Precision vs Recall', 'True Positive Rate vs False Positive Rate', 'Loss vs Epoch', 'Accuracy vs Time'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'Which of the following describes regularization?',
          options: ['Technique to increase model size', 'Technique to reduce overfitting by penalizing large weights', 'Method for feature selection only', 'Way to normalize labels'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Which algorithm is typically used for linear regression?',
          options: ['Gradient Descent', 'Apriori', 'K-means', 'DBSCAN'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'Which of the following is a tree-based ensemble method?',
          options: ['Random Forest', 'KNN', 'Naive Bayes', 'PCA'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'Which of the following techniques can be used for feature selection?',
          options: ['L1 regularization', 'Dropout only', 'Batch normalization only', 'Data augmentation only'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'Which of the following is a dimensionality reduction method?',
          options: ['PCA', 'SVM', 'KNN', 'XGBoost'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'Which distribution is commonly assumed for errors in linear regression?',
          options: ['Poisson', 'Normal (Gaussian)', 'Uniform', 'Exponential'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'Multicollinearity refers to:',
          options: ['High correlation between independent variables', 'High correlation between dependent and independent variables', 'High variance in target', 'Noise in labels'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'Which of the following is a technique to handle multicollinearity?',
          options: ['Add more features', 'Remove or combine correlated features', 'Increase learning rate', 'Ignore validation'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'Which of the following is TRUE about bias-variance tradeoff?',
          options: ['High bias and high variance is ideal', 'Low bias and low variance is ideal', 'Bias and variance do not affect error', 'Only bias matters'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which of the following is a common activation function in deep neural networks?',
          options: ['ReLU', 'Step only', 'Linear only', 'None'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'Which of the following libraries is widely used for deep learning in Python?',
          options: ['TensorFlow or PyTorch', 'Matplotlib only', 'Pandas only', 'BeautifulSoup'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Which of the following best describes a confusion matrix?',
          options: ['Matrix of feature correlations', 'Table showing TP, FP, TN, FN counts', 'Matrix of distances', 'Matrix of feature importances'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'Regularization term in L2-regularized logistic regression typically adds:',
          options: ['Sum of absolute weights', 'Sum of squared weights', 'Sum of weights cubed', 'No extra term'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'Which of the following is commonly used to interpret model predictions?',
          options: ['SHAP or LIME', 'Ping', 'Traceroute', 'Telnet'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'In k-fold cross-validation, k refers to:',
          options: ['Number of hyperparameters', 'Number of splits of the dataset', 'Number of features', 'Number of labels'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which approach is common for hyperparameter tuning?',
          options: ['Random or grid search', 'Manual guessing only', 'Ignoring hyperparameters', 'Always using defaults'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'Which of the following is an example of a classification algorithm?',
          options: ['Linear Regression', 'Logistic Regression', 'K-means', 'PCA'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'Which of the following best describes overfitting?',
          options: ['Model generalizes well', 'Model learns noise in training data and performs poorly on new data', 'Model underuses features', 'Model has no training error'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'Data augmentation is commonly used in:',
          options: ['Text editors', 'Computer vision to increase dataset variety', 'Database indexing', 'Network routing'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which metric is MOST appropriate for regression evaluation?',
          options: ['Accuracy', 'Mean Squared Error', 'Precision', 'Recall'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'Which of the following is an assumption of linear regression?',
          options: ['Non-linearity of relationships', 'Homoscedasticity of errors', 'Errors follow any distribution', 'No relation between variables'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'Which technique can be used to reduce overfitting in deep networks?',
          options: ['Dropout', 'Increase learning rate drastically', 'Remove validation set', 'Increase batch size to full dataset'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'Which algorithm is suitable for anomaly detection?',
          options: ['Isolation Forest', 'K-means only', 'Logistic Regression only', 'Linear Regression only'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'Which loss function is commonly used for binary classification?',
          options: ['Binary cross-entropy', 'Mean absolute error only', 'Hinge loss only', 'No loss is needed'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'Which of the following is a typical step AFTER model training but BEFORE deployment?',
          options: ['Model evaluation and validation on unseen data', 'Deleting the model', 'Ignoring test data', 'Editing production servers manually'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which of the following is an example of a generative model?',
          options: ['GAN', 'Logistic Regression', 'Linear Regression', 'KNN'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'Feature scaling is important because:',
          options: ['Many algorithms are sensitive to feature scales', 'It encrypts data', 'It reduces columns', 'It changes labels'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Which of the following is a typical deliverable from a Data Scientist?',
          options: ['Predictive model and business recommendations', 'Network hardware diagram', 'UI wireframe', 'Payroll report only'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Drift in production models refers to:',
          options: ['Hardware failures', 'Change in data distribution or relationships over time', 'UI changes', 'Network latency only'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'A Data Scientist should communicate results to stakeholders by:',
          options: ['Using clear visuals and non-technical language', 'Only sharing raw code', 'Sending confusion matrix only', 'Showing logs'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'Which of the following is important when selecting evaluation metrics?',
          options: ['Business objective and cost of different errors', 'Model training time only', 'Programming language used', 'Team size'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Which of the following is a common pitfall in data science projects?',
          options: ['Clear documentation', 'Data leakage from test to train set', 'Proper validation', 'Stakeholder alignment'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'In NLP, TF-IDF is used to:',
          options: ['Tokenize sentences', 'Weight terms based on frequency and uniqueness', 'Translate languages', 'Compress images'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which of the following is an ethical consideration in data science?',
          options: ['Ignoring bias in data', 'Ensuring fairness and transparency of models', 'Using private data without consent', 'Hiding assumptions'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Which of the following BEST describes MLOps?',
          options: ['Office management', 'Practices for deploying, monitoring, and maintaining ML models in production', 'Accounting process', 'Manual testing'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'Ensemble methods like stacking combine:',
          options: ['Multiple models to improve performance', 'Multiple databases only', 'Multiple dashboards', 'Multiple UI themes'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'A/B testing is used in data science to:',
          options: ['Deploy models', 'Compare two variants and measure impact', 'Encrypt data', 'Build dashboards'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'One key soft skill for a Data Scientist is:',
          options: ['Storytelling with data', 'Manual soldering', 'Driving forklifts', 'Office painting'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'Which of the following is a good practice when working with stakeholders?',
          options: ['Avoid clarifying requirements', 'Align on success metrics early', 'Share raw logs only', 'Hide limitations'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'Which of the following is MOST important for reproducible data science?',
          options: ['Random manual changes', 'Version-controlled code and environments', 'Editing code in production only', 'Ignoring seeds'],
          correctAnswer: 1
        }
      ],
      cloud: [ // Cloud Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'Which of the following best describes cloud computing?',
          options: ['Local-only computing', 'On-demand delivery of computing services over the internet', 'Manual server installation only', 'Offline data storage only'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'Which of the following is a major cloud provider?',
          options: ['AWS', 'Photoshop', 'Excel', 'Outlook'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'IaaS stands for:',
          options: ['Infrastructure as a Service', 'Information as a Service', 'Integration as a Service', 'Instance as a Service'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'PaaS stands for:',
          options: ['Platform as a Service', 'Program as a Service', 'Process as a Service', 'Proxy as a Service'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'SaaS stands for:',
          options: ['Server as a Service', 'Software as a Service', 'Storage as a Service', 'System as a Service'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'Which deployment model describes services offered over the public internet and shared across organizations?',
          options: ['Private cloud', 'Public cloud', 'On-prem only', 'Cannot be shared'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'Which cloud deployment model combines on-premises infrastructure with public cloud?',
          options: ['Hybrid cloud', 'Public cloud', 'Private cloud only', 'Edge only'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'Which of the following is an object storage service?',
          options: ['Amazon S3', 'Amazon EC2', 'Amazon RDS', 'Amazon VPC'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'Which AWS service is primarily used for virtual servers?',
          options: ['S3', 'EC2', 'RDS', 'Lambda'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'Which service model abstracts away servers and infrastructure, allowing code to run on-demand?',
          options: ['Serverless / Functions as a Service', 'IaaS only', 'Bare metal', 'On-prem VMs'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'Which of the following is a benefit of cloud computing?',
          options: ['Fixed capacity only', 'Elastic scalability and pay-as-you-go pricing', 'Manual hardware upgrades', 'Higher upfront capital expenses'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Which of the following is a managed relational database service?',
          options: ['AWS RDS', 'AWS S3', 'AWS CloudFront', 'AWS Route 53'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'In cloud security, the “shared responsibility model” means:',
          options: ['Cloud provider is responsible for everything', 'Customer is responsible for everything', 'Security responsibilities are split between provider and customer', 'No one is responsible'],
          correctAnswer: 2
        },
        {
          id: 'q14',
          question: 'Which of the following is a content delivery network (CDN) service?',
          options: ['CloudFront', 'S3', 'RDS', 'EC2'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'Which best practice helps improve availability in the cloud?',
          options: ['Single availability zone', 'Multi-AZ and multi-region design', 'Single server only', 'No backups'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'Which of the following describes “auto scaling”?',
          options: ['Manual server reboot', 'Automatic adjustment of compute resources based on load', 'Manual capacity planning', 'Static server count'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'In cloud networking, a VPC stands for:',
          options: ['Virtual Private Cloud', 'Virtual Public Cloud', 'Visual Private Console', 'Virtual Proxy Connection'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'Which of the following is true about “infrastructure as code”?',
          options: ['Infrastructure changes are done manually', 'Infrastructure is defined and managed using code templates', 'No version control is needed', 'Only UI is coded'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'Which cloud service is MOST suitable for long-term archival storage at low cost?',
          options: ['Standard object storage', 'Cold/Glacier-type storage', 'Block storage only', 'In-memory cache'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which of the following is a common cloud cost optimization practice?',
          options: ['Over-provision all resources', 'Use right-sizing and reserved instances where appropriate', 'Ignore idle resources', 'Disable monitoring'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'Which monitoring service provides metrics and alarms in AWS?',
          options: ['CloudWatch', 'CloudTrail', 'CloudFront', 'CodeDeploy'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'Serverless architectures typically charge based on:',
          options: ['Number of servers running 24/7', 'Actual execution time and resource usage', 'Number of cables used', 'Flat monthly fee only'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'Which of the following is a managed Kubernetes service?',
          options: ['EKS / AKS / GKE', 'EC2 only', 'Lambda only', 'RDS only'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'High availability in cloud systems is typically achieved by:',
          options: ['Single point of failure', 'Redundancy across zones or regions', 'Disabling backups', 'Manual daily restarts'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'Cloud-native applications are typically designed to:',
          options: ['Run only on bare-metal', 'Leverage containers, microservices, and managed services', 'Avoid automation', 'Require manual scaling'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Which security measure helps protect data in transit in the cloud?',
          options: ['Disk encryption only', 'TLS/HTTPS', 'Physical locks only', 'Backups'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'Which of the following is a key benefit of managed database services?',
          options: ['Manual patching', 'Automated backups, patching, and scaling', 'No monitoring', 'Physical access to disks'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'Multi-tenancy in cloud computing means:',
          options: ['Single user per server', 'Multiple customers sharing the same physical resources logically isolated', 'No sharing of resources', 'Only one application per server'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'Cloud bursting refers to:',
          options: ['Network failure', 'Extending on-prem capacity to the cloud during peak demand', 'Database sharding', 'Server reboot'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which practice improves disaster recovery in cloud?',
          options: ['Keeping data in a single region only', 'Cross-region backups and replication', 'No backups', 'Storing backups on local laptops'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'Which of the following is a common cloud logging service?',
          options: ['CloudWatch Logs / Stackdriver / Cloud Logging', 'MS Word', 'Excel', 'Photoshop'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'Which of the following is typically used to control inbound and outbound traffic at the instance level?',
          options: ['Security groups', 'DNS records', 'E-mail filters', 'Code comments'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'Which of the following best describes “immutable infrastructure”?',
          options: ['Servers are changed in-place', 'Servers are replaced rather than modified', 'No automation is used', 'Only physical servers are used'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Cloud tagging (labels) is MOST useful for:',
          options: ['Coloring servers', 'Organizing resources for billing, ownership, and automation', 'Improving CPU speed', 'Encrypting data'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'Edge computing in a cloud context refers to:',
          options: ['Processing data closer to the source or user', 'Processing only in central data centers', 'Ignoring latency', 'Only using mobile phones'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which of the following is a typical SLA dimension for cloud services?',
          options: ['Availability percentage', 'Desk color', 'Office size', 'Keyboard layout'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'Which of the following helps prevent accidental access to production resources?',
          options: ['Strong IAM policies and separation of environments', 'Single shared account for everyone', 'Hard-coded keys', 'Public dashboards'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'Cloud-native monitoring often includes:',
          options: ['Metrics, logs, and traces', 'Only static docs', 'Paper reports', 'Manual phone calls'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Which billing model charges per-second or per-minute usage?',
          options: ['Subscription only', 'On-demand / Pay-as-you-go', 'Lifetime license', 'Per-device fixed fee only'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'Which of the following is a key non-technical skill for cloud roles?',
          options: ['Storytelling and explaining trade-offs', 'Soldering hardware', 'Driving forklifts', 'Painting walls'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'Vendor lock-in refers to:',
          options: ['Using multiple clouds', 'Difficulty moving workloads away from a specific cloud provider', 'Using open standards', 'Always using containers'],
          correctAnswer: 1
        },
        {
          id: 'q42',
          question: 'Which Kubernetes object is used to expose applications to external traffic?',
          options: ['ConfigMap', 'Service / Ingress', 'Secret', 'Namespace'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'Which of the following is important for securing cloud credentials?',
          options: ['Storing keys in code', 'Using secret managers and rotating keys', 'Sending keys in chat', 'Using the same password everywhere'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which storage type is BEST for low-latency access to data attached to a single VM?',
          options: ['Object storage', 'Block storage', 'Cold archive', 'Tape backup'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Cloud cost anomaly detection is used to:',
          options: ['Ignore costs', 'Identify unexpected cost spikes', 'Increase quotas only', 'Disable monitoring'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'Multi-region active-active deployment is used to:',
          options: ['Decrease availability', 'Increase resilience and reduce latency globally', 'Increase manual work', 'Disable caching'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'Which of the following is commonly deployed using containers in the cloud?',
          options: ['Microservices', 'Physical routers', 'Printers', 'Desktop PCs'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Which cloud practice helps ensure compliance with regulations?',
          options: ['Ignoring logs', 'Using appropriate regions, encryption, and access controls', 'Sharing credentials', 'Disabling audits'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'Blue-green or canary deployments in the cloud are used to:',
          options: ['Test fire alarms', 'Deploy new versions safely with minimal downtime', 'Change office colors', 'Print reports'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'Which of the following is MOST important when designing cloud architectures?',
          options: ['Business requirements and trade-offs across cost, reliability, and performance', 'Laptop color', 'Office location', 'Keyboard brand'],
          correctAnswer: 0
        }
      ],
      'cyber-security': [ // Cyber Security Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'Which of the following best describes cyber security?',
          options: ['Protecting physical buildings only', 'Protecting systems, networks, and data from digital attacks', 'Designing user interfaces', 'Managing HR records'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'CIA triad in security stands for:',
          options: ['Confidentiality, Integrity, Availability', 'Central, Internal, Access', 'Control, Inspect, Audit', 'Code, Input, Access'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'Which of the following is an example of malware?',
          options: ['Firewall', 'Antivirus', 'Ransomware', 'VPN'],
          correctAnswer: 2
        },
        {
          id: 'q4',
          question: 'Phishing is a type of attack that:',
          options: ['Targets physical locks', 'Tricks users into revealing sensitive information', 'Damages hardware only', 'Encrypts disks automatically'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'Which of the following is a strong password practice?',
          options: ['Using “password123”', 'Using long, complex, and unique passwords', 'Using the same password everywhere', 'Sharing passwords over email'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'Multi-factor authentication (MFA) improves security by:',
          options: ['Reducing login attempts', 'Requiring multiple forms of verification', 'Storing passwords in plain text', 'Disabling encryption'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'Encryption primarily provides:',
          options: ['Availability', 'Confidentiality', 'Physical security', 'Backups'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'A firewall is used to:',
          options: ['Filter network traffic based on rules', 'Print documents', 'Monitor CPU temperature', 'Store backups'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'Which of the following best describes “least privilege”?',
          options: ['Giving all users admin rights', 'Granting users only the access they need to do their job', 'Disabling authentication', 'Sharing passwords'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'A VPN is primarily used to:',
          options: ['Increase screen brightness', 'Create an encrypted tunnel over an untrusted network', 'Compress images', 'Format disks'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'Which of the following is an example of a social engineering attack?',
          options: ['SQL injection', 'Phishing email', 'Buffer overflow', 'DDoS'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'DDoS attack stands for:',
          options: ['Distributed Denial of Service', 'Direct Denial of Service', 'Data Denial of Service', 'Digital Denial of Security'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'Which of the following helps protect against SQL injection?',
          options: ['Parameterized queries and input validation', 'Disabling backups', 'Sharing credentials', 'Hard-coding passwords'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'Patch management is important because it:',
          options: ['Adds new hardware', 'Fixes security vulnerabilities and bugs', 'Slows systems', 'Removes encryption'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'An IDS (Intrusion Detection System) is used to:',
          options: ['Print logs', 'Detect suspicious activities', 'Back up data only', 'Encrypt disks'],
          correctAnswer: 1
        },
        {
          id: 'q16',
          question: 'An IPS (Intrusion Prevention System) can:',
          options: ['Only log events', 'Detect and block malicious traffic', 'Replace firewalls completely', 'Manage HR processes'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'Which of the following best describes “zero trust” security?',
          options: ['Trust internal networks by default', 'Never trust, always verify every request', 'Disable authentication', 'Only trust VPN users'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'Which type of attack involves encrypting victim files and demanding payment?',
          options: ['Phishing', 'Ransomware', 'Keylogging', 'Eavesdropping'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'Security awareness training is important because it:',
          options: ['Teaches employees to ignore security', 'Reduces risk from human-related attacks', 'Configures firewalls', 'Replaces encryption'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which standard is commonly used for information security management?',
          options: ['ISO 27001', 'ISO 9001', 'ISO 14001', 'PCI paint'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'Penetration testing is performed to:',
          options: ['Fix printers', 'Identify vulnerabilities by simulating real attacks', 'Monitor CPU usage', 'Backup data'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'Which of the following is a principle of secure coding?',
          options: ['Trust all input', 'Validate and sanitize all input', 'Store passwords in plain text', 'Disable logging'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'In security, “hashing” is used to:',
          options: ['Reverse encrypt data', 'Create a fixed-length representation of data', 'Compress files losslessly', 'Upload data to cloud'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'A strong incident response plan should include:',
          options: ['No communication plan', 'Clear roles, procedures, and communication channels', 'Only backup instructions', 'Disabling logs'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'Which of the following is a common authentication factor?',
          options: ['Something you know', 'Something you ate', 'Something you dream', 'Something you overheard'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'Role-based access control (RBAC) assigns permissions based on:',
          options: ['User hobbies', 'User roles and responsibilities', 'User age', 'User height'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'Which of the following BEST helps detect unusual login behavior?',
          options: ['Captchas', 'Anomaly detection and log analysis', 'Disabling logs', 'Plain text audit files only'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'Which protocol is recommended for secure web communication?',
          options: ['HTTP', 'FTP', 'HTTPS', 'Telnet'],
          correctAnswer: 2
        },
        {
          id: 'q29',
          question: 'Network segmentation helps security by:',
          options: ['Putting all systems on one flat network', 'Limiting attack spread by isolating segments', 'Disabling routers', 'Sharing all resources'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which of the following is a common vulnerability scanning tool?',
          options: ['Nmap or Nessus', 'MS Word', 'Excel', 'Paint'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'Which of the following is an example of “something you are” as an auth factor?',
          options: ['Password', 'Biometric data like fingerprint', 'Security question', 'PIN'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'Which of the following is MOST important for secure software updates?',
          options: ['Unsigned binaries', 'Code signing and integrity checks', 'Random downloads', 'Manual copying from USB'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'Data at rest refers to:',
          options: ['Data in motion', 'Data stored on disks or backups', 'Data in memory only', 'Data printed on paper'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which of the following helps ensure logs cannot be easily altered?',
          options: ['Storing logs on same server only', 'Centralized and tamper-evident logging', 'Deleting logs weekly', 'Plain text local files'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'Which attack exploits users reusing the same password across sites?',
          options: ['Phishing', 'Credential stuffing', 'Port scanning', 'ARP spoofing'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'Security-by-design means:',
          options: ['Adding security at the end', 'Integrating security considerations from the beginning of design', 'Ignoring security for speed', 'Relying only on firewalls'],
          correctAnswer: 1
        },
        {
          id: 'q37',
          question: 'Which of the following roles focuses on testing security by trying to exploit weaknesses?',
          options: ['Blue team', 'Red team', 'HR', 'Finance'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which is a common framework for security controls?',
          options: ['NIST CSF', 'ISO paint', 'HTML CSS', 'TCP/IP only'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Data minimization as a security principle means:',
          options: ['Collect all data possible', 'Collect and store only data that is necessary', 'Delete all data', 'Duplicate data everywhere'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'Security logs should be:',
          options: ['Ignored', 'Regularly monitored and reviewed', 'Deleted daily', 'Shared publicly'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'Which of the following is a key non-technical skill for cyber security professionals?',
          options: ['Effective communication and documentation', 'Carpentry', 'Driving buses', 'Cooking'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Defense in depth means:',
          options: ['Single layer of protection', 'Multiple layers of security controls', 'Relying on passwords only', 'No redundancy'],
          correctAnswer: 1
        },
        {
          id: 'q43',
          question: 'Which type of backup strategy provides the fastest recovery time objective (RTO)?',
          options: ['No backups', 'Full and frequent backups with tested restore plans', 'Monthly manual copies', 'Emailing files'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Insider threats are:',
          options: ['Always hackers outside the org', 'Risks posed by people within the organization', 'Only physical threats', 'Only malware'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'A security policy is:',
          options: ['Optional suggestion', 'Formal set of rules and expectations about security', 'Random notes', 'User manual'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'Security testing in the SDLC should be performed:',
          options: ['Only at the end', 'Throughout the lifecycle (shift-left)', 'Never', 'Only in production'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'Which of the following is an example of data masking?',
          options: ['Showing full credit card number', 'Showing only last 4 digits of a credit card', 'Storing plain text passwords', 'Deleting records'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'Vulnerability management includes:',
          options: ['Identifying, prioritizing, and remediating vulnerabilities', 'Ignoring alerts', 'Deleting scanners', 'Blocking updates'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'Which of the following is MOST important in responding to a detected breach?',
          options: ['Panic', 'Follow incident response plan and contain the incident', 'Delete all logs', 'Announce publicly without details'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'Which of the following best supports continuous improvement in security posture?',
          options: ['Regular assessments, audits, and lessons learned', 'Never reviewing incidents', 'Disabling reports', 'Avoiding metrics'],
          correctAnswer: 0
        }
      ],
      'deep-learning': [ // Deep Learning Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'Which of the following best describes deep learning?',
          options: ['Shallow linear models only', 'Neural networks with multiple layers that learn hierarchical representations', 'Only decision trees', 'Only clustering algorithms'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'Which of the following is a popular deep learning framework?',
          options: ['TensorFlow', 'Excel', 'PowerPoint', 'Word'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'In a neural network, each neuron typically computes:',
          options: ['Weighted sum of inputs followed by an activation function', 'Only a subtraction', 'Only a division', 'Only a random number'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'Backpropagation is used to:',
          options: ['Initialize weights', 'Compute gradients of loss with respect to weights', 'Shuffle data', 'Normalize inputs only'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'Which of the following activation functions helps mitigate vanishing gradients compared to sigmoid?',
          options: ['ReLU', 'Step', 'Linear only', 'None'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'Which of the following is a common loss function for multi-class classification?',
          options: ['Mean Squared Error', 'Categorical Cross-Entropy', 'Huber Loss only', 'Hinge Loss only'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'Which of the following optimizers is an adaptive learning rate method?',
          options: ['SGD with fixed LR', 'Adam', 'Plain gradient ascent', 'Random search'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'Batch normalization is primarily used to:',
          options: ['Normalize inputs only once', 'Stabilize and speed up training by normalizing layer inputs', 'Increase overfitting', 'Shuffle labels'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'Dropout in neural networks is used to:',
          options: ['Increase training error always', 'Reduce overfitting by randomly dropping units during training', 'Disable gradients', 'Increase model size'],
          correctAnswer: 1
        },
        {
          id: 'q10',
          question: 'A convolutional neural network (CNN) is especially effective for:',
          options: ['Tabular time tracking', 'Image and spatial data', 'Log parsing only', 'Text always'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'In CNNs, convolutional layers primarily learn:',
          options: ['Random noise', 'Local patterns such as edges and textures', 'Only global averages', 'Only labels'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Pooling layers in CNNs are used to:',
          options: ['Increase resolution', 'Reduce spatial dimensions and help with translation invariance', 'Add noise', 'Normalize labels'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'Recurrent Neural Networks (RNNs) are typically used for:',
          options: ['Independent tabular rows', 'Sequential data such as text or time series', 'Single images only', 'Static graphs only'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'LSTM networks are designed to:',
          options: ['Handle long-term dependencies better than vanilla RNNs', 'Remove memory from networks', 'Increase gradient vanishing', 'Only classify images'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'The vanishing gradient problem occurs when:',
          options: ['Gradients become extremely small in deep networks', 'Gradients are always zero', 'Gradients explode to infinity', 'There is no gradient'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'Which of the following techniques can help mitigate exploding gradients?',
          options: ['Gradient clipping', 'Removing layers', 'Disabling learning', 'Deleting data'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'Transfer learning in deep learning refers to:',
          options: ['Copying data to another disk', 'Using pre-trained models and fine-tuning them on new tasks', 'Using multiple GPUs only', 'Saving logs'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'GANs (Generative Adversarial Networks) consist of:',
          options: ['A single network', 'A generator and a discriminator trained together', 'Only a discriminator', 'Only a classifier'],
          correctAnswer: 1
        },
        {
          id: 'q19',
          question: 'Attention mechanisms in deep learning are used to:',
          options: ['Ignore important information', 'Focus on relevant parts of the input sequence', 'Reduce model size only', 'Increase overfitting'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Transformers are particularly effective for:',
          options: ['Sequential modeling with attention over entire sequences', 'Only static images', 'Tabular CPU logs', 'Network routing'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'Overfitting in deep networks can often be detected when:',
          options: ['Training and validation loss both decrease', 'Training loss decreases but validation loss increases', 'Both losses increase', 'No loss is observed'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'Early stopping is a regularization technique that:',
          options: ['Stops training when validation performance stops improving', 'Stops training randomly', 'Stops after fixed epochs always', 'Stops training before it starts'],
          correctAnswer: 0
        },
        {
          id: 'q23',
          question: 'Which of the following is a common metric for image classification performance?',
          options: ['Accuracy', 'BLEU score', 'ROUGE score', 'Perplexity'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'Perplexity is a common metric for evaluating:',
          options: ['Image classifiers', 'Language models', 'GANs', 'Clustering'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'Batch size in training refers to:',
          options: ['Number of model parameters', 'Number of samples processed before updating weights', 'Number of layers', 'Number of epochs'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'Learning rate is a hyperparameter that:',
          options: ['Controls step size in gradient updates', 'Controls batch size', 'Controls number of layers', 'Controls input size only'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'Which of the following is a potential consequence of an excessively high learning rate?',
          options: ['Very slow convergence', 'Divergence and oscillation of loss', 'No change in weights', 'Perfect training always'],
          correctAnswer: 1
        },
        {
          id: 'q28',
          question: 'Data augmentation in deep learning is used to:',
          options: ['Add noise to labels', 'Increase effective dataset size and diversity', 'Reduce dataset size', 'Encrypt images'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'Which of the following hardware is commonly used to accelerate deep learning training?',
          options: ['GPUs or TPUs', 'Printers', 'Routers', 'Scanners'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'A deep learning model deployed as an API endpoint is typically used for:',
          options: ['Interactive inference from other services', 'Printing logs', 'Managing HR data', 'Rendering PDFs'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'Hyperparameter tuning in deep learning involves:',
          options: ['Adjusting dataset labels', 'Choosing values like learning rate, batch size, and number of layers', 'Modifying hardware', 'Changing operating system'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'Model checkpointing in deep learning is used to:',
          options: ['Delete old models', 'Save model states during training for recovery or best performance', 'Disable training', 'Encrypt gradients'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'Which of the following describes model quantization?',
          options: ['Increasing precision of weights', 'Reducing precision of weights to speed up inference', 'Changing activation functions', 'Adding more layers'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which regularization technique randomly sets input units to 0 with a certain probability during training?',
          options: ['Batch normalization', 'Dropout', 'Weight decay only', 'Early stopping only'],
          correctAnswer: 1
        },
        {
          id: 'q35',
          question: 'Deep learning models often require large amounts of:',
          options: ['Labeled data and compute resources', 'Paper forms', 'Manual configuration', 'Handwritten rules'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'Which of the following is a challenge when deploying deep learning models?',
          options: ['Model interpretability and resource usage', 'Writing SQL', 'Configuring printers', 'Designing logos'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'Model drift for deep learning systems in production refers to:',
          options: ['Hardware upgrades', 'Performance degradation due to changing data patterns', 'UI color changes', 'Network issues only'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which of the following is an ethical concern with deep learning systems?',
          options: ['Energy efficiency only', 'Bias and fairness in predictions', 'Keyboard layout', 'Monitor size'],
          correctAnswer: 1
        },
        {
          id: 'q39',
          question: 'Explainability methods for deep learning (e.g., saliency maps) aim to:',
          options: ['Hide model decisions', 'Provide insights into which inputs influence predictions', 'Encrypt predictions', 'Reduce accuracy always'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'Sequence-to-sequence models are commonly used for:',
          options: ['Machine translation', 'Image segmentation only', 'Tabular regression only', 'Network routing'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'Over-parameterized deep networks can still generalize well due to:',
          options: ['Optimization dynamics and regularization', 'Ignoring data', 'Random labels', 'Small batch size only'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'Which of the following is a common practice to speed up inference on edge devices?',
          options: ['Model pruning and quantization', 'Using full-precision massive models always', 'Disabling caches', 'Adding more layers'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'Curriculum learning in deep learning refers to:',
          options: ['Random data order', 'Training on easier examples first, then harder ones', 'Only training on hardest samples', 'Ignoring labels'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which of the following best describes a “bottleneck layer” in an autoencoder?',
          options: ['Layer with maximum units', 'Lowest-dimensional latent representation', 'Output layer only', 'Input layer'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'Which of the following deep learning techniques is particularly suited for image segmentation?',
          options: ['U-Net-like architectures', 'Simple linear regression', 'KNN only', 'DBSCAN only'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'In reinforcement learning with deep networks, the agent learns to:',
          options: ['Memorize data', 'Maximize cumulative reward through actions', 'Only classify images', 'Ignore environment feedback'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'Which of the following is a key non-technical skill for deep learning practitioners?',
          options: ['Understanding business context and communicating results', 'Carpentry', 'Driving trucks', 'Cooking'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'Monitoring a deep learning model in production typically includes:',
          options: ['Tracking input data drift and prediction quality', 'Ignoring metrics', 'Only tracking CPU usage', 'Deleting logs'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'Which of the following best describes knowledge distillation?',
          options: ['Teaching staff', 'Transferring knowledge from a large “teacher” model to a smaller “student” model', 'Compressing logs', 'Deleting weights'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'Which of the following is MOST important when choosing a deep learning architecture?',
          options: ['Problem type, data characteristics, and constraints', 'Monitor size', 'Keyboard brand', 'Office color'],
          correctAnswer: 0
        }
      ],
      '10th-cbse': [ // 10th CBSE Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'What is the value of x in the equation 2x + 5 = 15?',
          options: ['5', '10', '7', '8'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'Which of the following is a prime number?',
          options: ['15', '21', '17', '25'],
          correctAnswer: 2
        },
        {
          id: 'q3',
          question: 'What is the chemical formula for water?',
          options: ['H2O', 'CO2', 'O2', 'NaCl'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'Which gas is most abundant in Earth\'s atmosphere?',
          options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'],
          correctAnswer: 1
        },
        {
          id: 'q5',
          question: 'What is the SI unit of force?',
          options: ['Joule', 'Newton', 'Watt', 'Pascal'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'Which organelle is known as the powerhouse of the cell?',
          options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi apparatus'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What is the value of π (pi) approximately?',
          options: ['3.14', '2.71', '1.41', '1.73'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'Which of the following is a renewable source of energy?',
          options: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'],
          correctAnswer: 2
        },
        {
          id: 'q9',
          question: 'What is the chemical symbol for gold?',
          options: ['Go', 'Gd', 'Au', 'Ag'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'Which process do plants use to make their food?',
          options: ['Respiration', 'Photosynthesis', 'Digestion', 'Transpiration'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'What is the speed of light in vacuum?',
          options: ['3 × 10^8 m/s', '3 × 10^6 m/s', '3 × 10^10 m/s', '3 × 10^5 m/s'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'Which of the following is the smallest unit of matter?',
          options: ['Molecule', 'Atom', 'Electron', 'Proton'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'What is the formula for the area of a circle?',
          options: ['2πr', 'πr²', 'πd', '2πr²'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'Which gas do plants absorb from the atmosphere during photosynthesis?',
          options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
          correctAnswer: 2
        },
        {
          id: 'q15',
          question: 'What is the pH value of pure water?',
          options: ['5', '6', '7', '8'],
          correctAnswer: 2
        },
        {
          id: 'q16',
          question: 'Which of the following is a non-metal?',
          options: ['Iron', 'Copper', 'Sulfur', 'Aluminum'],
          correctAnswer: 2
        },
        {
          id: 'q17',
          question: 'What is the sum of angles in a triangle?',
          options: ['90°', '180°', '270°', '360°'],
          correctAnswer: 1
        },
        {
          id: 'q18',
          question: 'Which blood group is known as the universal donor?',
          options: ['A', 'B', 'AB', 'O'],
          correctAnswer: 3
        },
        {
          id: 'q19',
          question: 'What is the chemical formula for table salt?',
          options: ['NaCl', 'CaCl2', 'KCl', 'MgCl2'],
          correctAnswer: 0
        },
        {
          id: 'q20',
          question: 'Which planet is closest to the Sun?',
          options: ['Venus', 'Earth', 'Mercury', 'Mars'],
          correctAnswer: 2
        },
        {
          id: 'q21',
          question: 'What is the formula for calculating speed?',
          options: ['Distance × Time', 'Distance / Time', 'Time / Distance', 'Distance + Time'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'Which of the following is an example of a chemical change?',
          options: ['Melting ice', 'Cutting paper', 'Burning wood', 'Breaking glass'],
          correctAnswer: 2
        },
        {
          id: 'q23',
          question: 'What is the largest planet in our solar system?',
          options: ['Saturn', 'Jupiter', 'Neptune', 'Uranus'],
          correctAnswer: 1
        },
        {
          id: 'q24',
          question: 'Which of the following is a greenhouse gas?',
          options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'],
          correctAnswer: 2
        },
        {
          id: 'q25',
          question: 'What is the value of 5²?',
          options: ['10', '15', '20', '25'],
          correctAnswer: 3
        },
        {
          id: 'q26',
          question: 'Which part of the plant is responsible for water absorption?',
          options: ['Leaves', 'Stem', 'Roots', 'Flowers'],
          correctAnswer: 2
        },
        {
          id: 'q27',
          question: 'What is the chemical symbol for iron?',
          options: ['Ir', 'In', 'Fe', 'Fr'],
          correctAnswer: 2
        },
        {
          id: 'q28',
          question: 'Which of the following is a conductor of electricity?',
          options: ['Rubber', 'Glass', 'Copper', 'Plastic'],
          correctAnswer: 2
        },
        {
          id: 'q29',
          question: 'What is the formula for the volume of a cube?',
          options: ['s²', 's³', '2s', '3s'],
          correctAnswer: 1
        },
        {
          id: 'q30',
          question: 'Which gas is released during respiration?',
          options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
          correctAnswer: 2
        },
        {
          id: 'q31',
          question: 'What is the square root of 144?',
          options: ['10', '11', '12', '13'],
          correctAnswer: 2
        },
        {
          id: 'q32',
          question: 'Which of the following is an acid?',
          options: ['NaOH', 'HCl', 'NaCl', 'Ca(OH)2'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'What is the unit of electric current?',
          options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'Which of the following is a mammal?',
          options: ['Shark', 'Frog', 'Whale', 'Snake'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'What is the formula for the perimeter of a rectangle?',
          options: ['l × w', '2(l + w)', 'l + w', '2lw'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'Which of the following is a base?',
          options: ['H2SO4', 'HNO3', 'NaOH', 'HCl'],
          correctAnswer: 2
        },
        {
          id: 'q37',
          question: 'What is the speed of sound in air at room temperature?',
          options: ['330 m/s', '343 m/s', '300 m/s', '380 m/s'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'Which of the following is a natural fiber?',
          options: ['Nylon', 'Polyester', 'Cotton', 'Rayon'],
          correctAnswer: 2
        },
        {
          id: 'q39',
          question: 'What is the value of 10³?',
          options: ['100', '1000', '10000', '100000'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'Which of the following is a fossil fuel?',
          options: ['Solar energy', 'Wind energy', 'Coal', 'Hydroelectric energy'],
          correctAnswer: 2
        },
        {
          id: 'q41',
          question: 'What is the chemical symbol for sodium?',
          options: ['So', 'Sd', 'Na', 'No'],
          correctAnswer: 2
        },
        {
          id: 'q42',
          question: 'Which of the following is a renewable resource?',
          options: ['Coal', 'Petroleum', 'Natural gas', 'Wind'],
          correctAnswer: 3
        },
        {
          id: 'q43',
          question: 'What is the formula for calculating density?',
          options: ['Mass × Volume', 'Mass / Volume', 'Volume / Mass', 'Mass + Volume'],
          correctAnswer: 1
        },
        {
          id: 'q44',
          question: 'Which of the following is the hardest natural substance?',
          options: ['Gold', 'Iron', 'Diamond', 'Platinum'],
          correctAnswer: 2
        },
        {
          id: 'q45',
          question: 'What is the value of (-5) + 8?',
          options: ['-13', '-3', '3', '13'],
          correctAnswer: 2
        },
        {
          id: 'q46',
          question: 'Which of the following is a metal?',
          options: ['Carbon', 'Sulfur', 'Phosphorus', 'Zinc'],
          correctAnswer: 3
        },
        {
          id: 'q47',
          question: 'What is the unit of power?',
          options: ['Joule', 'Newton', 'Watt', 'Ampere'],
          correctAnswer: 2
        },
        {
          id: 'q48',
          question: 'Which of the following is a decomposer?',
          options: ['Lion', 'Eagle', 'Bacteria', 'Rabbit'],
          correctAnswer: 2
        },
        {
          id: 'q49',
          question: 'What is the formula for the area of a rectangle?',
          options: ['2(l + w)', 'l × w', 'l + w', '2lw'],
          correctAnswer: 1
        },
        {
          id: 'q50',
          question: 'Which of the following is the smallest prime number?',
          options: ['0', '1', '2', '3'],
          correctAnswer: 2
        }
      ],
      '11th-cbse': [ // 11th CBSE Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'What is the derivative of x²?',
          options: ['x', '2x', 'x²', '2x²'],
          correctAnswer: 1
        },
        {
          id: 'q2',
          question: 'Which of the following is a vector quantity?',
          options: ['Mass', 'Speed', 'Velocity', 'Temperature'],
          correctAnswer: 2
        },
        {
          id: 'q3',
          question: 'What is the IUPAC name of CH₄?',
          options: ['Methane', 'Ethane', 'Propane', 'Butane'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'Which of the following is NOT a part of the cell theory?',
          options: ['All living things are composed of cells', 'Cells are the basic unit of life', 'All cells come from pre-existing cells', 'Cells contain DNA in the nucleus'],
          correctAnswer: 3
        },
        {
          id: 'q5',
          question: 'What is the value of sin(90°)?',
          options: ['0', '0.5', '1', '√2/2'],
          correctAnswer: 2
        },
        {
          id: 'q6',
          question: 'According to Newton\'s first law of motion, an object at rest will:',
          options: ['Accelerate', 'Remain at rest unless acted upon by a force', 'Move with constant velocity', 'Decelerate'],
          correctAnswer: 1
        },
        {
          id: 'q7',
          question: 'What is the general formula for alkanes?',
          options: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnH2n+1'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          question: 'Which of the following is a function of the mitochondria?',
          options: ['Protein synthesis', 'ATP production', 'DNA replication', 'Lipid synthesis'],
          correctAnswer: 1
        },
        {
          id: 'q9',
          question: 'What is the limit of (x² - 1)/(x - 1) as x approaches 1?',
          options: ['0', '1', '2', 'Undefined'],
          correctAnswer: 2
        },
        {
          id: 'q10',
          question: 'What is the unit of electric potential difference?',
          options: ['Ampere', 'Volt', 'Ohm', 'Watt'],
          correctAnswer: 1
        },
        {
          id: 'q11',
          question: 'Which of the following is an example of a nucleophilic substitution reaction?',
          options: ['SN1', 'E1', 'E2', 'All of the above'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'What is the process by which plants lose water through their leaves?',
          options: ['Photosynthesis', 'Transpiration', 'Respiration', 'Osmosis'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'What is the integral of 1/x?',
          options: ['x', 'ln(x)', '1/x²', 'x²'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'What is the formula for kinetic energy?',
          options: ['mgh', '½mv²', 'mv', 'Fd'],
          correctAnswer: 1
        },
        {
          id: 'q15',
          question: 'Which of the following is a primary alcohol?',
          options: ['CH₃CH₂OH', '(CH₃)₂CHOH', '(CH₃)₃COH', 'C₆H₅OH'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'What is the function of ribosomes?',
          options: ['Energy production', 'Protein synthesis', 'DNA replication', 'Waste removal'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'What is the value of cos(0°)?',
          options: ['0', '0.5', '1', '√2/2'],
          correctAnswer: 2
        },
        {
          id: 'q18',
          question: 'According to Ohm\'s law, V = ?',
          options: ['IR', 'I/R', 'R/I', 'I²R'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'What is the IUPAC name of CH₃CH₂OH?',
          options: ['Methanol', 'Ethanol', 'Propanol', 'Butanol'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which of the following is a characteristic of living organisms?',
          options: ['Growth', 'Reproduction', 'Response to stimuli', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q21',
          question: 'What is the derivative of sin(x)?',
          options: ['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'What is the work-energy theorem?',
          options: ['W = Fd', 'W = ΔKE', 'W = mgh', 'W = ½mv²'],
          correctAnswer: 1
        },
        {
          id: 'q23',
          question: 'Which of the following is an aromatic compound?',
          options: ['Benzene', 'Ethane', 'Ethene', 'Ethyne'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'What is the process of cell division that produces gametes?',
          options: ['Mitosis', 'Meiosis', 'Binary fission', 'Budding'],
          correctAnswer: 1
        },
        {
          id: 'q25',
          question: 'What is the value of tan(45°)?',
          options: ['0', '1', '√2', '√3'],
          correctAnswer: 1
        },
        {
          id: 'q26',
          question: 'What is the unit of force?',
          options: ['Joule', 'Newton', 'Watt', 'Pascal'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'What is the general formula for alkenes?',
          options: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnH2n+1'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'Which of the following is a function of the nucleus?',
          options: ['Protein synthesis', 'Energy production', 'Storage of genetic material', 'Waste removal'],
          correctAnswer: 2
        },
        {
          id: 'q29',
          question: 'What is the integral of eˣ?',
          options: ['eˣ', 'xeˣ', 'eˣ/x', 'ln(eˣ)'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'What is the formula for gravitational potential energy?',
          options: ['½mv²', 'mgh', 'mv', 'Fd'],
          correctAnswer: 1
        },
        {
          id: 'q31',
          question: 'Which of the following is a secondary alcohol?',
          options: ['CH₃CH₂OH', '(CH₃)₂CHOH', '(CH₃)₃COH', 'C₆H₅OH'],
          correctAnswer: 1
        },
        {
          id: 'q32',
          question: 'What is the process by which plants convert light energy into chemical energy?',
          options: ['Respiration', 'Photosynthesis', 'Transpiration', 'Osmosis'],
          correctAnswer: 1
        },
        {
          id: 'q33',
          question: 'What is the derivative of cos(x)?',
          options: ['sin(x)', '-sin(x)', 'cos(x)', '-cos(x)'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'What is the unit of power?',
          options: ['Joule', 'Newton', 'Watt', 'Ampere'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'What is the IUPAC name of CH₃COOH?',
          options: ['Methanoic acid', 'Ethanoic acid', 'Propanoic acid', 'Butanoic acid'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'Which of the following is a type of cell division that produces identical daughter cells?',
          options: ['Mitosis', 'Meiosis', 'Binary fission', 'Budding'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'What is the value of sin(30°)?',
          options: ['0', '0.5', '√2/2', '√3/2'],
          correctAnswer: 1
        },
        {
          id: 'q38',
          question: 'What is the formula for momentum?',
          options: ['mv', '½mv²', 'mgh', 'Fd'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Which of the following is a functional group in aldehydes?',
          options: ['-OH', '-CHO', '-COOH', '-NH₂'],
          correctAnswer: 1
        },
        {
          id: 'q40',
          question: 'What is the function of chloroplasts?',
          options: ['Protein synthesis', 'Photosynthesis', 'Energy production', 'DNA replication'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is the integral of x²?',
          options: ['x', 'x²', 'x³/3', '2x'],
          correctAnswer: 2
        },
        {
          id: 'q42',
          question: 'What is Newton\'s second law of motion?',
          options: ['F = ma', 'F = mv', 'F = mgh', 'F = ½mv²'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What is the general formula for alkynes?',
          options: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnH2n+1'],
          correctAnswer: 2
        },
        {
          id: 'q44',
          question: 'Which of the following is a function of the Golgi apparatus?',
          options: ['Protein synthesis', 'Modification and packaging of proteins', 'Energy production', 'DNA replication'],
          correctAnswer: 1
        },
        {
          id: 'q45',
          question: 'What is the value of cos(60°)?',
          options: ['0', '0.5', '√2/2', '√3/2'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'What is the unit of electric charge?',
          options: ['Ampere', 'Volt', 'Coulomb', 'Ohm'],
          correctAnswer: 2
        },
        {
          id: 'q47',
          question: 'Which of the following is a ketone?',
          options: ['CH₃CHO', 'CH₃COCH₃', 'CH₃COOH', 'CH₃CH₂OH'],
          correctAnswer: 1
        },
        {
          id: 'q48',
          question: 'What is the process by which cells break down glucose to release energy?',
          options: ['Photosynthesis', 'Respiration', 'Transpiration', 'Osmosis'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'What is the derivative of ln(x)?',
          options: ['1/x', 'x', 'ln(x)', 'eˣ'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'What is the formula for centripetal force?',
          options: ['mv²/r', 'mgh', '½mv²', 'Fd'],
          correctAnswer: 0
        }
      ],
      '12th-cbse': [ // 12th CBSE Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'What is the derivative of eˣ?',
          options: ['eˣ', 'xeˣ', 'eˣ/x', 'ln(eˣ)'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'What is the de Broglie wavelength formula?',
          options: ['λ = h/mv', 'λ = mv/h', 'λ = h/m', 'λ = mv'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'What is the IUPAC name of C₆H₆?',
          options: ['Benzene', 'Toluene', 'Xylene', 'Phenol'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'Which of the following is a function of DNA?',
          options: ['Protein synthesis', 'Energy production', 'Storage of genetic information', 'Waste removal'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'What is the value of ∫₀¹ x dx?',
          options: ['0', '0.5', '1', '2'],
          correctAnswer: 1
        },
        {
          id: 'q6',
          question: 'What is the formula for electric field intensity?',
          options: ['E = F/q', 'E = q/F', 'E = Fq', 'E = F²/q'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'Which of the following is an example of an electrophilic substitution reaction?',
          options: ['SN1', 'SN2', 'EAS', 'E1'],
          correctAnswer: 2
        },
        {
          id: 'q8',
          question: 'What is the process by which DNA is copied?',
          options: ['Transcription', 'Translation', 'Replication', 'Mutation'],
          correctAnswer: 2
        },
        {
          id: 'q9',
          question: 'What is the derivative of ln(x)?',
          options: ['1/x', 'x', 'ln(x)', 'eˣ'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'What is the unit of magnetic field strength?',
          options: ['Tesla', 'Weber', 'Henry', 'Farad'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'What is the IUPAC name of CH₃COCH₃?',
          options: ['Acetaldehyde', 'Acetone', 'Acetic acid', 'Ethanol'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Which of the following is a function of mRNA?',
          options: ['DNA replication', 'Carrying genetic information from DNA to ribosomes', 'Energy production', 'Protein degradation'],
          correctAnswer: 1
        },
        {
          id: 'q13',
          question: 'What is the integral of sin(x)?',
          options: ['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'],
          correctAnswer: 1
        },
        {
          id: 'q14',
          question: 'What is the formula for magnetic force on a moving charge?',
          options: ['F = qvB', 'F = qE', 'F = ma', 'F = mv²/r'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'Which of the following is a Grignard reagent?',
          options: ['RMgX', 'RCOOH', 'RCHO', 'ROH'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'What is the process by which mRNA is synthesized from DNA?',
          options: ['Replication', 'Transcription', 'Translation', 'Mutation'],
          correctAnswer: 1
        },
        {
          id: 'q17',
          question: 'What is the value of ∫ eˣ dx?',
          options: ['eˣ', 'xeˣ', 'eˣ/x', 'ln(eˣ)'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'What is the formula for electric potential energy?',
          options: ['U = qV', 'U = q/V', 'U = V/q', 'U = qV²'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'What is the IUPAC name of CH₃CH₂CHO?',
          options: ['Ethanal', 'Propanal', 'Butanal', 'Methanal'],
          correctAnswer: 1
        },
        {
          id: 'q20',
          question: 'Which of the following is a function of tRNA?',
          options: ['DNA replication', 'Carrying amino acids to ribosomes', 'Energy production', 'Protein degradation'],
          correctAnswer: 1
        },
        {
          id: 'q21',
          question: 'What is the derivative of x³?',
          options: ['x²', '3x²', 'x³', '3x'],
          correctAnswer: 1
        },
        {
          id: 'q22',
          question: 'What is the formula for magnetic flux?',
          options: ['Φ = BA', 'Φ = B/A', 'Φ = A/B', 'Φ = BA²'],
          correctAnswer: 0
        },
        {
          id: 'q23',
          question: 'Which of the following is an example of a nucleophilic addition reaction?',
          options: ['SN1', 'SN2', 'Addition to carbonyl', 'E1'],
          correctAnswer: 2
        },
        {
          id: 'q24',
          question: 'What is the process by which proteins are synthesized from mRNA?',
          options: ['Replication', 'Transcription', 'Translation', 'Mutation'],
          correctAnswer: 2
        },
        {
          id: 'q25',
          question: 'What is the value of ∫₀^π sin(x) dx?',
          options: ['0', '1', '2', 'π'],
          correctAnswer: 2
        },
        {
          id: 'q26',
          question: 'What is the unit of capacitance?',
          options: ['Ohm', 'Farad', 'Henry', 'Tesla'],
          correctAnswer: 1
        },
        {
          id: 'q27',
          question: 'What is the IUPAC name of C₆H₅OH?',
          options: ['Benzene', 'Toluene', 'Phenol', 'Aniline'],
          correctAnswer: 2
        },
        {
          id: 'q28',
          question: 'Which of the following is a function of ribosomes?',
          options: ['DNA replication', 'Protein synthesis', 'Energy production', 'Waste removal'],
          correctAnswer: 1
        },
        {
          id: 'q29',
          question: 'What is the derivative of tan(x)?',
          options: ['sec²(x)', 'tan²(x)', 'cot(x)', 'csc²(x)'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'What is the formula for induced EMF?',
          options: ['ε = -dΦ/dt', 'ε = dΦ/dt', 'ε = Φ/t', 'ε = t/Φ'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'Which of the following is a Williamson ether synthesis?',
          options: ['R-OH + R-X → R-O-R', 'R-X + Na → R-Na', 'R-COOH + R-OH → R-COOR', 'R-CHO + R-OH → R-CH(OR)₂'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'What is the central dogma of molecular biology?',
          options: ['DNA → RNA → Protein', 'RNA → DNA → Protein', 'Protein → RNA → DNA', 'DNA → Protein → RNA'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'What is the integral of 1/(1+x²)?',
          options: ['ln(1+x²)', 'tan⁻¹(x)', 'sin⁻¹(x)', 'cos⁻¹(x)'],
          correctAnswer: 1
        },
        {
          id: 'q34',
          question: 'What is the unit of inductance?',
          options: ['Ohm', 'Farad', 'Henry', 'Tesla'],
          correctAnswer: 2
        },
        {
          id: 'q35',
          question: 'What is the IUPAC name of CH₃CH₂NH₂?',
          options: ['Methanamine', 'Ethanamine', 'Propanamine', 'Butanamine'],
          correctAnswer: 1
        },
        {
          id: 'q36',
          question: 'Which of the following is a stop codon?',
          options: ['AUG', 'UAA', 'UAG', 'Both UAA and UAG'],
          correctAnswer: 3
        },
        {
          id: 'q37',
          question: 'What is the value of ∫ x² dx?',
          options: ['x', 'x²', 'x³/3', '2x'],
          correctAnswer: 2
        },
        {
          id: 'q38',
          question: 'What is the formula for the force between two parallel current-carrying wires?',
          options: ['F = μ₀I₁I₂L/(2πd)', 'F = I₁I₂L/d', 'F = μ₀I₁I₂/d', 'F = I₁I₂/(2πd)'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'Which of the following is a Friedel-Crafts reaction?',
          options: ['Alkylation', 'Acylation', 'Both alkylation and acylation', 'Hydrogenation'],
          correctAnswer: 2
        },
        {
          id: 'q40',
          question: 'What is the function of the promoter region in DNA?',
          options: ['Protein synthesis', 'Initiation of transcription', 'DNA replication', 'Protein degradation'],
          correctAnswer: 1
        },
        {
          id: 'q41',
          question: 'What is the derivative of sec(x)?',
          options: ['sec(x)tan(x)', 'sec²(x)', 'tan(x)', 'csc(x)'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'What is the formula for the energy stored in a capacitor?',
          options: ['U = ½CV²', 'U = CV²', 'U = ½C/V²', 'U = C/V'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What is the IUPAC name of CH₃CONH₂?',
          options: ['Acetamide', 'Acetic acid', 'Acetaldehyde', 'Acetone'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'Which of the following is involved in post-transcriptional modification?',
          options: ['Splicing', 'Replication', 'Translation', 'Mutation'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What is the value of ∫₀^∞ e⁻ˣ dx?',
          options: ['0', '1', '∞', 'e'],
          correctAnswer: 1
        },
        {
          id: 'q46',
          question: 'What is the unit of magnetic flux?',
          options: ['Tesla', 'Weber', 'Henry', 'Farad'],
          correctAnswer: 1
        },
        {
          id: 'q47',
          question: 'Which of the following is a Diels-Alder reaction?',
          options: ['[4+2] cycloaddition', '[2+2] cycloaddition', 'Electrophilic substitution', 'Nucleophilic substitution'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'What is the function of the operator region in an operon?',
          options: ['Protein synthesis', 'Binding site for repressor', 'DNA replication', 'Protein degradation'],
          correctAnswer: 1
        },
        {
          id: 'q49',
          question: 'What is the derivative of arcsin(x)?',
          options: ['1/√(1-x²)', '1/(1+x²)', '1/√(1+x²)', '1/(1-x²)'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'What is the formula for the energy stored in an inductor?',
          options: ['U = ½LI²', 'U = LI²', 'U = ½L/I²', 'U = L/I'],
          correctAnswer: 0
        }
      ],
      'sbi-mmgs-2': [ // SBI MMGS 2 Mock Test 1 - 50 questions
        {
          id: 'q1',
          question: 'What does MMGS stand for in SBI MMGS?',
          options: ['Multi-Modal Group Services', 'Multi-Merchant Group Services', 'Multi-Market Group Services', 'Multi-Method Group Services'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'What is the full form of SBI?',
          options: ['State Bank of India', 'Service Bank of India', 'Savings Bank of India', 'Security Bank of India'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'What is the current repo rate set by RBI? (As of 2024)',
          options: ['6.25%', '6.50%', '6.75%', '7.00%'],
          correctAnswer: 1
        },
        {
          id: 'q4',
          question: 'What is the minimum age requirement for SBI MMGS 2 exam?',
          options: ['18 years', '20 years', '21 years', '25 years'],
          correctAnswer: 2
        },
        {
          id: 'q5',
          question: 'Which of the following is NOT a type of bank account?',
          options: ['Savings Account', 'Current Account', 'Fixed Deposit Account', 'Credit Account'],
          correctAnswer: 3
        },
        {
          id: 'q6',
          question: 'What does KYC stand for in banking?',
          options: ['Know Your Customer', 'Keep Your Cash', 'Key Your Code', 'Know Your Credit'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'What is the maximum deposit insurance coverage provided by DICGC?',
          options: ['₹1 lakh', '₹2 lakh', '₹5 lakh', '₹10 lakh'],
          correctAnswer: 2
        },
        {
          id: 'q8',
          question: 'Which of the following is a digital payment system in India?',
          options: ['UPI', 'ATM', 'NEFT', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q9',
          question: 'What is the full form of NPA?',
          options: ['Non-Performing Asset', 'Non-Payment Account', 'Non-Productive Asset', 'Non-Profitable Account'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'What does RTGS stand for?',
          options: ['Real Time Gross Settlement', 'Real Time Group Settlement', 'Rapid Time Gross Settlement', 'Real Time General Settlement'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'What is the maximum amount that can be transferred through UPI in a single transaction?',
          options: ['₹1 lakh', '₹2 lakh', '₹5 lakh', 'No limit'],
          correctAnswer: 1
        },
        {
          id: 'q12',
          question: 'Which of the following is a type of loan?',
          options: ['Personal Loan', 'Home Loan', 'Education Loan', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q13',
          question: 'What is the full form of CIBIL?',
          options: ['Credit Information Bureau India Limited', 'Credit Information Bank India Limited', 'Credit Information Bureau International Limited', 'Credit Information Bureau India Ltd'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'What does EMI stand for?',
          options: ['Equated Monthly Installment', 'Equal Monthly Installment', 'Equated Monthly Interest', 'Equal Monthly Interest'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'Which of the following is a type of card issued by banks?',
          options: ['Debit Card', 'Credit Card', 'Prepaid Card', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q16',
          question: 'What is the full form of NEFT?',
          options: ['National Electronic Funds Transfer', 'National Electronic Financial Transfer', 'National Electronic Fund Transfer', 'National Electronic Funds Transaction'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'What is the minimum balance required for a basic savings account in SBI?',
          options: ['Zero', '₹500', '₹1000', '₹2000'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'What does FD stand for?',
          options: ['Fixed Deposit', 'Flexible Deposit', 'Future Deposit', 'Financial Deposit'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'Which of the following is a type of interest?',
          options: ['Simple Interest', 'Compound Interest', 'Fixed Interest', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q20',
          question: 'What is the full form of IFSC?',
          options: ['Indian Financial System Code', 'International Financial System Code', 'Indian Financial Service Code', 'International Financial Service Code'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'What does ATM stand for?',
          options: ['Automated Teller Machine', 'Automatic Teller Machine', 'Automated Transaction Machine', 'Automatic Transaction Machine'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'What is the maximum amount that can be withdrawn from an ATM per day?',
          options: ['₹10,000', '₹20,000', '₹50,000', 'Varies by bank'],
          correctAnswer: 3
        },
        {
          id: 'q23',
          question: 'Which of the following is a type of bank?',
          options: ['Public Sector Bank', 'Private Sector Bank', 'Foreign Bank', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q24',
          question: 'What is the full form of RBI?',
          options: ['Reserve Bank of India', 'Regional Bank of India', 'Rural Bank of India', 'Revenue Bank of India'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'What does CASA stand for in banking?',
          options: ['Current Account and Savings Account', 'Credit Account and Savings Account', 'Current Account and Service Account', 'Credit Account and Service Account'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'What is the full form of Aadhaar?',
          options: ['Unique Identification Authority of India', 'Universal Identification Authority of India', 'United Identification Authority of India', 'Unified Identification Authority of India'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'Which of the following is a type of insurance?',
          options: ['Life Insurance', 'Health Insurance', 'Vehicle Insurance', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q28',
          question: 'What is the full form of PAN?',
          options: ['Permanent Account Number', 'Personal Account Number', 'Primary Account Number', 'Permanent Account Name'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'What does GST stand for?',
          options: ['Goods and Services Tax', 'General Sales Tax', 'Government Sales Tax', 'General Services Tax'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'What is the full form of TDS?',
          options: ['Tax Deducted at Source', 'Tax Deduction at Source', 'Tax Deducted at Service', 'Tax Deduction at Service'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'Which of the following is a type of investment?',
          options: ['Mutual Fund', 'Fixed Deposit', 'Recurring Deposit', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q32',
          question: 'What is the full form of PPF?',
          options: ['Public Provident Fund', 'Private Provident Fund', 'Public Pension Fund', 'Private Pension Fund'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'What does SIP stand for?',
          options: ['Systematic Investment Plan', 'Systematic Interest Plan', 'Systematic Investment Program', 'Systematic Interest Program'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'What is the full form of AUM?',
          options: ['Assets Under Management', 'Accounts Under Management', 'Assets Under Maintenance', 'Accounts Under Maintenance'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'Which of the following is a type of tax?',
          options: ['Income Tax', 'GST', 'Property Tax', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q36',
          question: 'What is the full form of SEBI?',
          options: ['Securities and Exchange Board of India', 'Securities and Exchange Bureau of India', 'Securities and Exchange Bank of India', 'Securities and Exchange Board International'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'What does IPO stand for?',
          options: ['Initial Public Offering', 'Initial Public Offer', 'International Public Offering', 'International Public Offer'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'What is the full form of NSE?',
          options: ['National Stock Exchange', 'National Securities Exchange', 'National Stock Exchange of India', 'National Securities Exchange of India'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'What does BSE stand for?',
          options: ['Bombay Stock Exchange', 'Bombay Securities Exchange', 'Bombay Stock Exchange of India', 'Bombay Securities Exchange of India'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'Which of the following is a type of mutual fund?',
          options: ['Equity Fund', 'Debt Fund', 'Hybrid Fund', 'All of the above'],
          correctAnswer: 3
        },
        {
          id: 'q41',
          question: 'What is the full form of NAV?',
          options: ['Net Asset Value', 'Net Account Value', 'Net Asset Valuation', 'Net Account Valuation'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'What does ELSS stand for?',
          options: ['Equity Linked Savings Scheme', 'Equity Linked Savings System', 'Equity Linked Savings Service', 'Equity Linked Savings Scheme'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What is the full form of KCC?',
          options: ['Kisan Credit Card', 'Kisan Credit Code', 'Kisan Credit Certificate', 'Kisan Credit Card'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'What does PMJDY stand for?',
          options: ['Pradhan Mantri Jan Dhan Yojana', 'Prime Minister Jan Dhan Yojana', 'Pradhan Mantri Jan Dhan Yojna', 'Prime Minister Jan Dhan Yojna'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What is the full form of PMSBY?',
          options: ['Pradhan Mantri Suraksha Bima Yojana', 'Prime Minister Suraksha Bima Yojana', 'Pradhan Mantri Suraksha Bima Yojna', 'Prime Minister Suraksha Bima Yojna'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'What does PMJJBY stand for?',
          options: ['Pradhan Mantri Jeevan Jyoti Bima Yojana', 'Prime Minister Jeevan Jyoti Bima Yojana', 'Pradhan Mantri Jeevan Jyoti Bima Yojna', 'Prime Minister Jeevan Jyoti Bima Yojna'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'What is the full form of APY?',
          options: ['Atal Pension Yojana', 'Atal Pension Yojna', 'Atal Pension Year', 'Atal Pension Yield'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'What does MCLR stand for?',
          options: ['Marginal Cost of Funds Based Lending Rate', 'Marginal Cost of Funds Based Loan Rate', 'Marginal Cost of Funds Based Lending Ratio', 'Marginal Cost of Funds Based Loan Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What is the full form of CRR?',
          options: ['Cash Reserve Ratio', 'Credit Reserve Ratio', 'Cash Reserve Rate', 'Credit Reserve Rate'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'What does SLR stand for?',
          options: ['Statutory Liquidity Ratio', 'Statutory Liquidity Rate', 'Statutory Liquidity Reserve', 'Statutory Liquidity Requirement'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'What is the primary responsibility of a Middle Management Grade Scale officer in SBI?',
          options: ['Customer service only', 'Branch operations and team management', 'Only loan processing', 'Only account opening'],
          correctAnswer: 1
        },
        {
          id: 'q52',
          question: 'What does ALM stand for in banking?',
          options: ['Asset Liability Management', 'Asset Loan Management', 'Account Liability Management', 'Asset Liability Monitoring'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'What is the purpose of a Credit Appraisal Report?',
          options: ['To assess customer creditworthiness', 'To open new accounts', 'To process withdrawals', 'To issue debit cards'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'What does CAMELS rating system evaluate in banks?',
          options: ['Capital, Assets, Management, Earnings, Liquidity, Sensitivity', 'Credit, Assets, Management, Earnings, Liquidity, Security', 'Capital, Accounts, Management, Earnings, Liquidity, Service', 'Credit, Accounts, Management, Earnings, Liquidity, Security'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'What is the maximum tenure for a personal loan in SBI?',
          options: ['3 years', '5 years', '7 years', '10 years'],
          correctAnswer: 2
        },
        {
          id: 'q56',
          question: 'What does CRM stand for in banking context?',
          options: ['Customer Relationship Management', 'Credit Risk Management', 'Customer Risk Management', 'Credit Relationship Management'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'What is the minimum educational qualification required for SBI MMGS 2?',
          options: ['Graduation', 'Post Graduation', 'Diploma', '10+2'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'What does Basel III framework primarily focus on?',
          options: ['Bank capital requirements', 'Interest rates', 'Exchange rates', 'Tax rates'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the purpose of Know Your Customer (KYC) norms?',
          options: ['To prevent money laundering and terrorist financing', 'To increase deposits', 'To reduce interest rates', 'To close accounts'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'What does NII stand for in banking?',
          options: ['Net Interest Income', 'Net Investment Income', 'Net Interest Investment', 'Net Investment Interest'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the role of a Credit Officer in SBI?',
          options: ['To evaluate loan applications and assess credit risk', 'To open savings accounts', 'To process ATM cards', 'To handle cash transactions only'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'What does RWA stand for in banking?',
          options: ['Risk Weighted Assets', 'Risk Weighted Accounts', 'Reserve Weighted Assets', 'Reserve Weighted Accounts'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'What is the minimum capital adequacy ratio required under Basel III?',
          options: ['8%', '10.5%', '12%', '15%'],
          correctAnswer: 1
        },
        {
          id: 'q64',
          question: 'What does DSCR stand for in loan evaluation?',
          options: ['Debt Service Coverage Ratio', 'Debt Service Credit Ratio', 'Debt Service Capital Ratio', 'Debt Service Cash Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'What is the primary function of a Branch Manager in SBI?',
          options: ['Overall branch operations, customer service, and team leadership', 'Only cash handling', 'Only loan approval', 'Only account opening'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'What does CIBIL score range from?',
          options: ['300 to 900', '0 to 1000', '100 to 800', '200 to 1000'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'What is the purpose of a Loan-to-Value (LTV) ratio?',
          options: ['To determine the maximum loan amount based on property value', 'To calculate interest rates', 'To determine loan tenure', 'To calculate processing fees'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'What does Operational Risk include?',
          options: ['Losses from inadequate processes, systems, or human errors', 'Only credit losses', 'Only market losses', 'Only interest rate losses'],
          correctAnswer: 0
        },
        {
          id: 'q69',
          question: 'What is the maximum LTV ratio for home loans in SBI?',
          options: ['80%', '85%', '90%', '95%'],
          correctAnswer: 2
        },
        {
          id: 'q70',
          question: 'What does NPA classification mean?',
          options: ['Non-Performing Asset - loan where interest or principal payment is overdue', 'New Performing Asset', 'Non-Payment Account', 'New Payment Account'],
          correctAnswer: 0
        },
        {
          id: 'q71',
          question: 'What is the purpose of a Credit Policy in banks?',
          options: ['To define lending guidelines and risk management framework', 'To set interest rates', 'To open accounts', 'To process transactions'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'What does CAR stand for in banking?',
          options: ['Capital Adequacy Ratio', 'Credit Adequacy Ratio', 'Capital Asset Ratio', 'Credit Asset Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What is the role of a Relationship Manager in SBI?',
          options: ['To manage high-value customer relationships and provide personalized banking services', 'To handle only cash transactions', 'To process only loan applications', 'To manage only branch operations'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'What does Stress Testing in banking assess?',
          options: ['Bank\'s ability to withstand adverse economic conditions', 'Customer satisfaction', 'Employee performance', 'Branch profitability only'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the primary objective of Asset Liability Management (ALM)?',
          options: ['To manage interest rate risk and liquidity risk', 'To increase deposits only', 'To reduce loans only', 'To close branches'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'What does SARFAESI Act stand for?',
          options: ['Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act', 'Security and Reconstruction of Financial Assets and Enforcement of Security Interest Act', 'Securitisation and Recovery of Financial Assets and Enforcement of Security Interest Act', 'Security and Recovery of Financial Assets and Enforcement of Security Interest Act'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'What is the purpose of a Bank Guarantee?',
          options: ['To provide financial security for contractual obligations', 'To open savings accounts', 'To process loans', 'To issue credit cards'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'What does CASA ratio indicate in banking?',
          options: ['Proportion of low-cost deposits (Current and Savings Accounts) to total deposits', 'Total number of accounts', 'Total loan amount', 'Total branch count'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'What is the maximum interest rate that can be charged on loans as per RBI guidelines?',
          options: ['No maximum limit, but must be reasonable', '10%', '15%', '20%'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'What does Priority Sector Lending (PSL) include?',
          options: ['Agriculture, MSME, Education, Housing, and other specified sectors', 'Only large corporate loans', 'Only personal loans', 'Only credit card loans'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'What is the minimum PSL target for domestic banks?',
          options: ['40% of Adjusted Net Bank Credit', '35% of Adjusted Net Bank Credit', '45% of Adjusted Net Bank Credit', '50% of Adjusted Net Bank Credit'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'What does FCNR stand for?',
          options: ['Foreign Currency Non-Resident', 'Foreign Currency Non-Repatriable', 'Foreign Currency Non-Remittable', 'Foreign Currency Non-Refundable'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What is the role of a Credit Committee in banks?',
          options: ['To review and approve credit proposals beyond individual officer limits', 'To open accounts', 'To process transactions', 'To manage cash'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'What does EOD stand for in banking operations?',
          options: ['End of Day', 'End of Deposit', 'End of Debit', 'End of Document'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the purpose of a Loan Review Mechanism?',
          options: ['To monitor and assess the quality of loan portfolio', 'To approve new loans', 'To reject loan applications', 'To close accounts'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'What does SWIFT stand for?',
          options: ['Society for Worldwide Interbank Financial Telecommunication', 'Society for Worldwide International Financial Telecommunication', 'System for Worldwide Interbank Financial Telecommunication', 'System for Worldwide International Financial Telecommunication'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What is the maximum amount that can be remitted abroad under LRS (Liberalised Remittance Scheme)?',
          options: ['USD 250,000 per financial year', 'USD 100,000 per financial year', 'USD 500,000 per financial year', 'USD 1,000,000 per financial year'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'What does AML stand for in banking compliance?',
          options: ['Anti-Money Laundering', 'Anti-Money Lending', 'Anti-Market Laundering', 'Anti-Market Lending'],
          correctAnswer: 0
        },
        {
          id: 'q89',
          question: 'What is the purpose of a Credit Rating?',
          options: ['To assess the creditworthiness of a borrower', 'To open accounts', 'To process withdrawals', 'To issue cards'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'What does NACH stand for?',
          options: ['National Automated Clearing House', 'National Automated Clearing Hub', 'National Automated Clearing House', 'National Automated Clearing System'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'What is the maximum tenure for an education loan in SBI?',
          options: ['15 years', '10 years', '20 years', '25 years'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'What does CBS stand for in banking technology?',
          options: ['Core Banking Solution', 'Central Banking System', 'Core Banking System', 'Central Banking Solution'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'What is the purpose of a Moratorium period in loans?',
          options: ['Temporary suspension of loan repayment during specified period', 'To increase interest rates', 'To reduce loan amount', 'To close the loan'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'What does FEMA stand for?',
          options: ['Foreign Exchange Management Act', 'Foreign Exchange Management Authority', 'Foreign Exchange Monitoring Act', 'Foreign Exchange Monitoring Authority'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'What is the role of a Compliance Officer in banks?',
          options: ['To ensure adherence to regulatory requirements and internal policies', 'To approve loans', 'To open accounts', 'To process transactions'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'What does RTI stand for in the context of banking transparency?',
          options: ['Right to Information', 'Right to Interest', 'Right to Investment', 'Right to Insurance'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'What is the purpose of a Credit Memorandum?',
          options: ['To record credit entries in customer accounts', 'To approve loans', 'To reject applications', 'To close accounts'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'What does ECS stand for?',
          options: ['Electronic Clearing Service', 'Electronic Clearing System', 'Electronic Credit Service', 'Electronic Credit System'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'What is the maximum age limit for applying SBI home loan?',
          options: ['70 years', '65 years', '75 years', '80 years'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'What does BCSBI stand for?',
          options: ['Banking Codes and Standards Board of India', 'Banking Codes and Standards Bureau of India', 'Banking Codes and Standards Board International', 'Banking Codes and Standards Bureau International'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'What is a Recurring Deposit (RD) account?',
          options: ['A deposit account where fixed amounts are deposited monthly for a fixed tenure', 'A savings account with no minimum balance', 'A current account for businesses', 'A fixed deposit with variable interest'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'What is the key feature of a Sweep-in Fixed Deposit?',
          options: ['Automatic transfer of excess funds from savings to FD', 'Manual transfer only', 'No interest on excess funds', 'Only for current accounts'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'What is a Credit Card\'s billing cycle?',
          options: ['Period between two consecutive bill statements', 'Only payment due date', 'Only credit limit', 'Only interest rate'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'What does EMI stand for in banking?',
          options: ['Equated Monthly Installment', 'Equated Monthly Interest', 'Equal Monthly Installment', 'Equated Monthly Investment'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'What is the difference between a Debit Card and Credit Card?',
          options: ['Debit card uses own money, credit card uses borrowed money', 'Both use borrowed money', 'Both use own money', 'No difference'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is a Prepaid Card?',
          options: ['Card loaded with money in advance for transactions', 'Credit card with no limit', 'Debit card with overdraft', 'Savings account card'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'What is the purpose of a Demat Account?',
          options: ['To hold securities in electronic form', 'To hold cash deposits', 'To hold gold', 'To hold property documents'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is a Systematic Investment Plan (SIP)?',
          options: ['Regular investment of fixed amount in mutual funds', 'One-time investment', 'Only in stocks', 'Only in bonds'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'What is a Bank Guarantee?',
          options: ['Bank\'s promise to pay if customer defaults', 'Bank loan', 'Bank deposit', 'Bank insurance'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'What is a Letter of Credit (LC)?',
          options: ['Bank guarantee for international trade transactions', 'Domestic payment method', 'Investment product', 'Savings scheme'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'What is the KYC verification process?',
          options: ['Identity and address verification of customers', 'Only identity check', 'Only address check', 'Only income verification'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'What is the purpose of Core Banking Solution (CBS)?',
          options: ['Centralized banking system for real-time transactions', 'Only for deposits', 'Only for loans', 'Only for reporting'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'What is a NOSTRO account?',
          options: ['Bank\'s account in foreign currency with another bank', 'Customer\'s foreign account', 'Government account', 'Investment account'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'What is a VOSTRO account?',
          options: ['Account maintained by foreign bank in domestic currency', 'Customer\'s domestic account', 'Government account', 'Investment account'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'What is the difference between NEFT and RTGS?',
          options: ['RTGS is real-time, NEFT is batch processing', 'Both are same', 'NEFT is real-time', 'No difference'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'What is the minimum amount for RTGS transaction?',
          options: ['Rs. 2 lakh', 'Rs. 1 lakh', 'Rs. 5 lakh', 'No minimum'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'What is IMPS in banking?',
          options: ['Immediate Payment Service for instant fund transfer', 'Investment service', 'Loan service', 'Deposit service'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'What is the maximum transaction limit for IMPS?',
          options: ['Rs. 5 lakh per transaction', 'Rs. 2 lakh', 'Rs. 10 lakh', 'No limit'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'What is a Current Account?',
          options: ['Account for businesses with unlimited transactions', 'Savings account', 'Fixed deposit', 'Recurring deposit'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'What is the minimum balance requirement for a Savings Account?',
          options: ['Varies by bank, typically Rs. 500-5000', 'No minimum', 'Rs. 10,000', 'Rs. 1,000'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'What is a Term Deposit?',
          options: ['Fixed deposit for a specific period with fixed interest', 'Savings account', 'Current account', 'Recurring deposit'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'What is the minimum tenure for a Fixed Deposit?',
          options: ['7 days', '1 day', '30 days', '90 days'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'What is a Flexi Deposit?',
          options: ['FD with partial withdrawal facility', 'Regular FD', 'Savings account', 'Current account'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'What is a Tax-Saving Fixed Deposit?',
          options: ['FD with tax deduction under Section 80C', 'Regular FD', 'Savings account', 'Current account'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'What is the maximum investment limit for tax-saving FD under 80C?',
          options: ['Rs. 1.5 lakh per year', 'Rs. 2 lakh', 'Rs. 1 lakh', 'No limit'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'What is a Public Provident Fund (PPF) account?',
          options: ['Long-term savings scheme with tax benefits', 'Current account', 'Savings account', 'Fixed deposit'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'What is the minimum annual deposit in PPF?',
          options: ['Rs. 500', 'Rs. 1,000', 'Rs. 5,000', 'Rs. 10,000'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'What is the maximum annual deposit in PPF?',
          options: ['Rs. 1.5 lakh', 'Rs. 2 lakh', 'Rs. 3 lakh', 'No limit'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'What is a Senior Citizen Savings Scheme (SCSS)?',
          options: ['Savings scheme for citizens above 60 years', 'For all ages', 'Only for 50+', 'Only for 70+'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'What is the interest rate on SCSS? (Approximate)',
          options: ['Around 8-8.5% per annum', '5%', '10%', '12%'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'What is a Sukanya Samriddhi Yojana (SSY) account?',
          options: ['Savings scheme for girl child', 'For all children', 'Only for boys', 'For adults'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'What is the maximum age for opening SSY account?',
          options: ['10 years', '5 years', '15 years', '18 years'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'What is a National Savings Certificate (NSC)?',
          options: ['Fixed income investment scheme with tax benefits', 'Savings account', 'Current account', 'Mutual fund'],
          correctAnswer: 0
        },
        {
          id: 'q134',
          question: 'What is the tenure of NSC?',
          options: ['5 years', '3 years', '7 years', '10 years'],
          correctAnswer: 0
        }
      ],
      'sbi-mmgs-ii': [ // SBI MMGS II Mock Test 1 - 100 questions
        {
          id: 'q1',
          question: 'What is the primary role of a Middle Management Grade Scale officer in SBI?',
          options: ['To manage branch operations and customer relationships', 'To handle only cash transactions', 'To process only loan applications', 'To manage only IT systems'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'What does MMGS stand for in SBI?',
          options: ['Middle Management Grade Scale', 'Middle Management Grade System', 'Middle Management Grade Service', 'Middle Management Grade Structure'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'What is the minimum educational qualification for SBI MMGS II?',
          options: ['Graduation in any discipline', 'Post Graduation', 'Diploma', '10th Standard'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'What is the age limit for SBI MMGS II recruitment?',
          options: ['21-30 years', '18-25 years', '25-35 years', '30-40 years'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'What is the selection process for SBI MMGS II?',
          options: ['Online test, Group Discussion, and Interview', 'Only written test', 'Only interview', 'Direct appointment'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'What is the probation period for SBI MMGS II officers?',
          options: ['6 months', '3 months', '12 months', '24 months'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'What is the basic pay for SBI MMGS II officers?',
          options: ['Rs. 36,000 - Rs. 49,000', 'Rs. 30,000 - Rs. 40,000', 'Rs. 50,000 - Rs. 60,000', 'Rs. 25,000 - Rs. 35,000'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'What is the role of a Branch Manager in SBI?',
          options: ['To oversee branch operations, manage staff, and ensure customer satisfaction', 'To handle only cash', 'To process only loans', 'To manage only accounts'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'What does KYC stand for in banking?',
          options: ['Know Your Customer', 'Know Your Client', 'Keep Your Customer', 'Know Your Creditor'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'What is the purpose of KYC in banking?',
          options: ['To verify customer identity and prevent fraud', 'To increase deposits', 'To reduce interest rates', 'To close accounts'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'What does NPA stand for in banking?',
          options: ['Non-Performing Asset', 'Non-Payment Account', 'New Performing Asset', 'Non-Performing Account'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'What is the classification period for an asset to become NPA?',
          options: ['90 days of non-payment', '30 days of non-payment', '60 days of non-payment', '120 days of non-payment'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'What does CASA stand for in banking?',
          options: ['Current Account and Savings Account', 'Credit Account and Savings Account', 'Current Account and Salary Account', 'Credit Account and Salary Account'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'What is the importance of CASA ratio for banks?',
          options: ['It indicates low-cost deposit base', 'It shows total loans', 'It indicates branch count', 'It shows employee count'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'What does RTGS stand for?',
          options: ['Real Time Gross Settlement', 'Real Time Gross System', 'Real Time Gross Service', 'Real Time Gross Structure'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'What is the minimum amount for RTGS transactions?',
          options: ['Rs. 2 lakh', 'Rs. 1 lakh', 'Rs. 5 lakh', 'Rs. 10 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'What does NEFT stand for?',
          options: ['National Electronic Funds Transfer', 'National Electronic Funds Transaction', 'National Electronic Funds Transmission', 'National Electronic Funds Transfer System'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'What is the maximum amount for NEFT transactions?',
          options: ['No limit', 'Rs. 10 lakh', 'Rs. 25 lakh', 'Rs. 50 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'What does IMPS stand for?',
          options: ['Immediate Payment Service', 'Immediate Payment System', 'Instant Payment Service', 'Instant Payment System'],
          correctAnswer: 0
        },
        {
          id: 'q20',
          question: 'What is the maximum transaction limit for IMPS?',
          options: ['Rs. 5 lakh', 'Rs. 2 lakh', 'Rs. 10 lakh', 'Rs. 1 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'What does UPI stand for?',
          options: ['Unified Payments Interface', 'Unified Payment Interface', 'Universal Payments Interface', 'Universal Payment Interface'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'What is the maximum transaction limit per UPI transaction?',
          options: ['Rs. 1 lakh', 'Rs. 50,000', 'Rs. 2 lakh', 'Rs. 5 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q23',
          question: 'What does Aadhaar Enabled Payment System (AEPS) allow?',
          options: ['Banking transactions using Aadhaar authentication', 'Only account opening', 'Only loan processing', 'Only card issuance'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'What is the purpose of Pradhan Mantri Jan Dhan Yojana (PMJDY)?',
          options: ['Financial inclusion by providing banking services to all', 'To increase interest rates', 'To reduce loans', 'To close branches'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'What does PMJDY account provide?',
          options: ['Zero balance account with RuPay debit card and insurance', 'Only savings account', 'Only current account', 'Only fixed deposit'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'What is the insurance coverage under PMJDY?',
          options: ['Rs. 2 lakh accident insurance and Rs. 30,000 life insurance', 'Rs. 1 lakh accident insurance', 'Rs. 5 lakh accident insurance', 'No insurance'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'What does MUDRA stand for?',
          options: ['Micro Units Development and Refinance Agency', 'Micro Units Development and Refinance Authority', 'Micro Units Development and Refinance Association', 'Micro Units Development and Refinance Administration'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'What is the purpose of MUDRA loans?',
          options: ['To provide funding to micro and small enterprises', 'To provide personal loans', 'To provide home loans', 'To provide car loans'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'What are the three categories of MUDRA loans?',
          options: ['Shishu, Kishore, Tarun', 'Small, Medium, Large', 'Basic, Intermediate, Advanced', 'Primary, Secondary, Tertiary'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'What is the maximum loan amount under MUDRA Shishu category?',
          options: ['Rs. 50,000', 'Rs. 25,000', 'Rs. 1 lakh', 'Rs. 2 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'What does PMEGP stand for?',
          options: ['Prime Minister\'s Employment Generation Programme', 'Prime Minister\'s Employment Generation Project', 'Prime Minister\'s Employment Generation Plan', 'Prime Minister\'s Employment Generation Policy'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'What is the purpose of PMEGP?',
          options: ['To generate employment opportunities through setting up micro enterprises', 'To provide only loans', 'To provide only grants', 'To provide only training'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'What does Stand Up India scheme aim to promote?',
          options: ['Entrepreneurship among SC/ST and women', 'Only savings', 'Only investments', 'Only loans'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'What is the loan amount range under Stand Up India scheme?',
          options: ['Rs. 10 lakh to Rs. 1 crore', 'Rs. 5 lakh to Rs. 50 lakh', 'Rs. 1 lakh to Rs. 10 lakh', 'Rs. 25 lakh to Rs. 2 crore'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'What does PSL stand for?',
          options: ['Priority Sector Lending', 'Primary Sector Lending', 'Public Sector Lending', 'Private Sector Lending'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'What is the PSL target for domestic banks?',
          options: ['40% of Adjusted Net Bank Credit', '35% of Adjusted Net Bank Credit', '45% of Adjusted Net Bank Credit', '50% of Adjusted Net Bank Credit'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'What sectors are included in Priority Sector Lending?',
          options: ['Agriculture, MSME, Education, Housing, and others', 'Only agriculture', 'Only MSME', 'Only education'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'What is the PSL target for agriculture?',
          options: ['18% of Adjusted Net Bank Credit', '15% of Adjusted Net Bank Credit', '20% of Adjusted Net Bank Credit', '25% of Adjusted Net Bank Credit'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'What does MSME stand for?',
          options: ['Micro, Small and Medium Enterprises', 'Micro, Small and Medium Establishments', 'Micro, Small and Medium Entities', 'Micro, Small and Medium Enterprises'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'What is the investment limit for Micro Manufacturing Enterprises?',
          options: ['Up to Rs. 1 crore', 'Up to Rs. 50 lakh', 'Up to Rs. 2 crore', 'Up to Rs. 5 crore'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'What is the investment limit for Small Manufacturing Enterprises?',
          options: ['More than Rs. 1 crore and up to Rs. 10 crore', 'More than Rs. 50 lakh and up to Rs. 5 crore', 'More than Rs. 2 crore and up to Rs. 20 crore', 'More than Rs. 5 crore and up to Rs. 50 crore'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'What is the investment limit for Medium Manufacturing Enterprises?',
          options: ['More than Rs. 10 crore and up to Rs. 50 crore', 'More than Rs. 5 crore and up to Rs. 25 crore', 'More than Rs. 20 crore and up to Rs. 100 crore', 'More than Rs. 50 crore and up to Rs. 200 crore'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What does GST stand for?',
          options: ['Goods and Services Tax', 'Goods and Services Transaction', 'Goods and Services Transfer', 'Goods and Services Tariff'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'What is the purpose of GST?',
          options: ['To create a unified tax system across India', 'To increase taxes', 'To reduce taxes', 'To eliminate taxes'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What are the GST tax slabs?',
          options: ['0%, 5%, 12%, 18%, 28%', '0%, 10%, 20%, 30%', '5%, 10%, 15%, 20%', '3%, 6%, 9%, 12%'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'What does TDS stand for?',
          options: ['Tax Deducted at Source', 'Tax Deduction at Source', 'Tax Deducted at System', 'Tax Deduction at System'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'What is the purpose of TDS?',
          options: ['To collect tax at the source of income', 'To increase income', 'To reduce income', 'To eliminate income'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'What does PAN stand for?',
          options: ['Permanent Account Number', 'Permanent Account Name', 'Primary Account Number', 'Primary Account Name'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What is the purpose of PAN?',
          options: ['To track financial transactions and tax payments', 'To open accounts', 'To process loans', 'To issue cards'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'What does Aadhaar serve as?',
          options: ['Unique identification number for Indian residents', 'Bank account number', 'Credit card number', 'Loan account number'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'What is the purpose of linking Aadhaar with bank accounts?',
          options: ['To prevent fraud and ensure financial inclusion', 'To increase deposits', 'To reduce interest rates', 'To close accounts'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'What does NPCI stand for?',
          options: ['National Payments Corporation of India', 'National Payments Corporation International', 'National Payments Council of India', 'National Payments Council International'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'What is the role of NPCI?',
          options: ['To operate retail payment systems in India', 'To regulate banks', 'To set interest rates', 'To manage loans'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'What does RuPay card represent?',
          options: ['India\'s domestic card payment network', 'International card network', 'Credit card only', 'Debit card only'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'What is the benefit of RuPay cards?',
          options: ['Lower transaction fees and promotion of digital payments', 'Higher interest rates', 'Lower interest rates', 'No transaction fees'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'What does BHIM stand for?',
          options: ['Bharat Interface for Money', 'Bharat Interface for Mobile', 'Bharat Interface for Money Transfer', 'Bharat Interface for Mobile Transfer'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'What is BHIM app used for?',
          options: ['UPI-based mobile payment application', 'Only account opening', 'Only loan processing', 'Only card issuance'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'What does FASTag enable?',
          options: ['Electronic toll collection on highways', 'Only account opening', 'Only loan processing', 'Only card issuance'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the purpose of Digital India initiative?',
          options: ['To transform India into a digitally empowered society', 'To increase cash transactions', 'To reduce digital transactions', 'To eliminate digital services'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'What does PM-KISAN stand for?',
          options: ['Pradhan Mantri Kisan Samman Nidhi', 'Pradhan Mantri Kisan Samman Nidhi Yojana', 'Prime Minister Kisan Samman Nidhi', 'Prime Minister Kisan Samman Nidhi Yojana'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the benefit under PM-KISAN?',
          options: ['Rs. 6,000 per year in three installments to farmers', 'Rs. 3,000 per year', 'Rs. 12,000 per year', 'Rs. 24,000 per year'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'What does PMAY stand for?',
          options: ['Pradhan Mantri Awas Yojana', 'Pradhan Mantri Awas Yojana', 'Prime Minister Awas Yojana', 'Prime Minister Awas Yojana'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'What is the objective of PMAY?',
          options: ['To provide affordable housing to all by 2022', 'To provide only loans', 'To provide only grants', 'To provide only land'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'What is the interest subsidy under PMAY?',
          options: ['Up to Rs. 2.67 lakh', 'Up to Rs. 1 lakh', 'Up to Rs. 5 lakh', 'Up to Rs. 10 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'What does PMSBY stand for?',
          options: ['Pradhan Mantri Suraksha Bima Yojana', 'Pradhan Mantri Suraksha Bima Yojana', 'Prime Minister Suraksha Bima Yojana', 'Prime Minister Suraksha Bima Yojana'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'What is the coverage under PMSBY?',
          options: ['Rs. 2 lakh accidental death and disability insurance', 'Rs. 1 lakh accidental death insurance', 'Rs. 5 lakh accidental death insurance', 'Rs. 10 lakh accidental death insurance'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'What is the annual premium for PMSBY?',
          options: ['Rs. 12', 'Rs. 6', 'Rs. 24', 'Rs. 36'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'What does PMJJBY stand for?',
          options: ['Pradhan Mantri Jeevan Jyoti Bima Yojana', 'Pradhan Mantri Jeevan Jyoti Bima Yojana', 'Prime Minister Jeevan Jyoti Bima Yojana', 'Prime Minister Jeevan Jyoti Bima Yojana'],
          correctAnswer: 0
        },
        {
          id: 'q69',
          question: 'What is the coverage under PMJJBY?',
          options: ['Rs. 2 lakh life insurance', 'Rs. 1 lakh life insurance', 'Rs. 5 lakh life insurance', 'Rs. 10 lakh life insurance'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'What is the annual premium for PMJJBY?',
          options: ['Rs. 436', 'Rs. 218', 'Rs. 872', 'Rs. 1,308'],
          correctAnswer: 0
        },
        {
          id: 'q71',
          question: 'What does APY stand for?',
          options: ['Atal Pension Yojana', 'Atal Pension Yojana', 'Aam Pension Yojana', 'Aam Pension Yojana'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'What is the purpose of APY?',
          options: ['To provide pension to unorganized sector workers', 'To provide only savings', 'To provide only investments', 'To provide only loans'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What is the pension range under APY?',
          options: ['Rs. 1,000 to Rs. 5,000 per month', 'Rs. 500 to Rs. 2,500 per month', 'Rs. 2,000 to Rs. 10,000 per month', 'Rs. 5,000 to Rs. 25,000 per month'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'What does PPF stand for?',
          options: ['Public Provident Fund', 'Public Provident Fund', 'Private Provident Fund', 'Private Provident Fund'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the interest rate on PPF?',
          options: ['Set by government quarterly, currently around 7-8%', 'Fixed at 5%', 'Fixed at 10%', 'Fixed at 12%'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'What is the maximum annual contribution to PPF?',
          options: ['Rs. 1.5 lakh', 'Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 3 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'What is the lock-in period for PPF?',
          options: ['15 years', '10 years', '20 years', '5 years'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'What does ELSS stand for?',
          options: ['Equity Linked Savings Scheme', 'Equity Linked Savings System', 'Equity Linked Savings Service', 'Equity Linked Savings Structure'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'What is the lock-in period for ELSS?',
          options: ['3 years', '1 year', '5 years', '10 years'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'What is the tax benefit under Section 80C?',
          options: ['Deduction up to Rs. 1.5 lakh from taxable income', 'Deduction up to Rs. 1 lakh', 'Deduction up to Rs. 2 lakh', 'Deduction up to Rs. 3 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'What does SIP stand for?',
          options: ['Systematic Investment Plan', 'Systematic Investment Programme', 'Systematic Investment Policy', 'Systematic Investment Process'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'What is the benefit of SIP?',
          options: ['Rupee cost averaging and disciplined investing', 'Higher returns guaranteed', 'No risk', 'Fixed returns'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What does FD stand for?',
          options: ['Fixed Deposit', 'Fixed Deposit', 'Flexible Deposit', 'Flexible Deposit'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'What is the minimum tenure for FD?',
          options: ['7 days', '1 day', '30 days', '90 days'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What does RD stand for?',
          options: ['Recurring Deposit', 'Recurring Deposit', 'Regular Deposit', 'Regular Deposit'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'What is the minimum tenure for RD?',
          options: ['6 months', '3 months', '12 months', '24 months'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What does NSC stand for?',
          options: ['National Savings Certificate', 'National Savings Certificate', 'National Savings Card', 'National Savings Card'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'What is the lock-in period for NSC?',
          options: ['5 years', '3 years', '10 years', '15 years'],
          correctAnswer: 0
        },
        {
          id: 'q89',
          question: 'What does SSY stand for?',
          options: ['Sukanya Samriddhi Yojana', 'Sukanya Samriddhi Yojana', 'Sukanya Samriddhi Yojana', 'Sukanya Samriddhi Yojana'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'What is the purpose of SSY?',
          options: ['To provide financial security for girl child', 'To provide only savings', 'To provide only investments', 'To provide only loans'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'What is the maximum annual contribution to SSY?',
          options: ['Rs. 1.5 lakh', 'Rs. 1 lakh', 'Rs. 2 lakh', 'Rs. 3 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'What is the lock-in period for SSY?',
          options: ['Until girl child attains 21 years of age', '10 years', '15 years', '20 years'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'What does SCSS stand for?',
          options: ['Senior Citizens Savings Scheme', 'Senior Citizens Savings Scheme', 'Senior Citizens Savings System', 'Senior Citizens Savings System'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'What is the eligibility age for SCSS?',
          options: ['60 years and above', '55 years and above', '65 years and above', '70 years and above'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'What is the maximum investment limit for SCSS?',
          options: ['Rs. 15 lakh', 'Rs. 10 lakh', 'Rs. 20 lakh', 'Rs. 30 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'What is the lock-in period for SCSS?',
          options: ['5 years', '3 years', '10 years', '15 years'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'What does KVP stand for?',
          options: ['Kisan Vikas Patra', 'Kisan Vikas Patra', 'Kisan Vikas Programme', 'Kisan Vikas Programme'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'What is the doubling period for KVP?',
          options: ['124 months (approximately 10.3 years)', '60 months', '120 months', '180 months'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'What is the minimum investment in KVP?',
          options: ['Rs. 1,000', 'Rs. 500', 'Rs. 2,000', 'Rs. 5,000'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'What is the maximum investment in KVP?',
          options: ['No upper limit', 'Rs. 10 lakh', 'Rs. 15 lakh', 'Rs. 20 lakh'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'What is the process of clearing a cheque?',
          options: ['Verification, processing, and settlement of cheque payment', 'Only verification', 'Only processing', 'Only settlement'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'What is MICR code on a cheque?',
          options: ['Magnetic Ink Character Recognition code for cheque processing', 'Bank code', 'Branch code', 'Account code'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'What is the validity period of a cheque?',
          options: ['3 months from date of issue', '1 month', '6 months', '1 year'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'What is a Demand Draft (DD)?',
          options: ['Prepaid negotiable instrument for payment', 'Postpaid instrument', 'Credit instrument', 'Investment product'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'What is the difference between DD and Cheque?',
          options: ['DD is guaranteed payment, cheque may bounce', 'No difference', 'Cheque is guaranteed', 'Both are same'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is a Banker\'s Cheque?',
          options: ['Cheque issued by bank on itself', 'Customer cheque', 'Demand draft', 'Pay order'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'What is a Pay Order?',
          options: ['Bank\'s own instrument for local payments', 'Customer cheque', 'Demand draft', 'Credit card'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is the SWIFT code used for?',
          options: ['International wire transfers and communication', 'Domestic transfers', 'Only communication', 'Only reporting'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'What is IFSC code?',
          options: ['Indian Financial System Code for electronic fund transfer', 'Bank code', 'Branch code', 'Account code'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'What is the format of IFSC code?',
          options: ['11 characters: 4 letters (bank) + 0 + 6 digits (branch)', '10 characters', '12 characters', '8 characters'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'What is a Foreign Exchange (Forex) transaction?',
          options: ['Exchange of one currency for another', 'Domestic transaction', 'Investment transaction', 'Loan transaction'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'What is the Spot Rate in forex?',
          options: ['Current exchange rate for immediate delivery', 'Future rate', 'Past rate', 'Fixed rate'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'What is a Forward Rate in forex?',
          options: ['Agreed rate for future currency exchange', 'Current rate', 'Past rate', 'Spot rate'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'What is Currency Hedging?',
          options: ['Protection against currency exchange rate fluctuations', 'Currency investment', 'Currency loan', 'Currency deposit'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'What is a Letter of Credit (LC) in international trade?',
          options: ['Bank guarantee for payment in international trade', 'Domestic payment', 'Investment', 'Loan'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'What is a Documentary Collection?',
          options: ['Payment method using shipping documents', 'Cash payment', 'Credit payment', 'Investment method'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'What is Financial Inclusion?',
          options: ['Providing banking services to unbanked population', 'Only loans', 'Only deposits', 'Only investments'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'What is a Basic Savings Bank Deposit Account (BSBDA)?',
          options: ['Zero balance account for financial inclusion', 'Regular savings account', 'Current account', 'Fixed deposit'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'What is Pradhan Mantri Jan Dhan Yojana (PMJDY)?',
          options: ['Financial inclusion scheme for opening bank accounts', 'Loan scheme', 'Investment scheme', 'Insurance scheme'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'What is the purpose of Microfinance?',
          options: ['Providing financial services to low-income individuals', 'Only to high-income', 'Only to businesses', 'Only to government'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'What is a Self-Help Group (SHG)?',
          options: ['Group of people who pool savings and provide loans', 'Bank branch', 'Government agency', 'Investment company'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'What is the role of RBI in financial inclusion?',
          options: ['Regulator promoting banking access to all', 'Only monetary policy', 'Only currency management', 'Only payment systems'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'What is GDP?',
          options: ['Gross Domestic Product - total value of goods and services', 'Government Debt Product', 'Gross Deposit Product', 'Government Deposit Product'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'What is Inflation?',
          options: ['Rise in general price level over time', 'Fall in prices', 'Stable prices', 'Currency devaluation'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'What is the Consumer Price Index (CPI)?',
          options: ['Measure of inflation based on consumer goods prices', 'Measure of GDP', 'Measure of employment', 'Measure of exports'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'What is the Wholesale Price Index (WPI)?',
          options: ['Measure of inflation based on wholesale prices', 'Measure of retail prices', 'Measure of GDP', 'Measure of employment'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'What is Monetary Policy?',
          options: ['RBI\'s policy to control money supply and interest rates', 'Government fiscal policy', 'Trade policy', 'Foreign policy'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'What is Fiscal Policy?',
          options: ['Government\'s policy on taxation and spending', 'RBI policy', 'Trade policy', 'Foreign policy'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'What is the Repo Rate?',
          options: ['Rate at which RBI lends to commercial banks', 'Rate at which banks lend', 'Deposit rate', 'Savings rate'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'What is the Reverse Repo Rate?',
          options: ['Rate at which RBI borrows from commercial banks', 'Rate at which banks borrow', 'Lending rate', 'Deposit rate'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'What is CRR (Cash Reserve Ratio)?',
          options: ['Percentage of deposits banks must keep with RBI', 'Percentage of loans', 'Percentage of investments', 'Percentage of capital'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'What is SLR (Statutory Liquidity Ratio)?',
          options: ['Percentage of deposits banks must maintain in liquid assets', 'Percentage of loans', 'Percentage of capital', 'Percentage of reserves'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'What is the current CRR requirement? (Approximate)',
          options: ['Around 4.5%', '2%', '6%', '8%'],
          correctAnswer: 0
        }
      ],
      'sbi-mmgs-two': [ // SBI MMGS two Mock Test 1 - 100 questions
        {
          id: 'q1',
          question: 'What is the primary responsibility of a Middle Management Grade Scale Two officer in SBI?',
          options: ['To manage branch operations, customer service, and business development', 'To handle only administrative tasks', 'To process only transactions', 'To manage only IT infrastructure'],
          correctAnswer: 0
        },
        {
          id: 'q2',
          question: 'What is the career progression path for SBI MMGS Two officers?',
          options: ['MMGS Two → MMGS Three → SMGS Four → SMGS Five', 'Direct to SMGS', 'Only MMGS levels', 'No progression'],
          correctAnswer: 0
        },
        {
          id: 'q3',
          question: 'What is the training period for newly recruited SBI MMGS Two officers?',
          options: ['6 months to 1 year including classroom and on-the-job training', '3 months', '2 years', 'No training'],
          correctAnswer: 0
        },
        {
          id: 'q4',
          question: 'What are the key performance indicators for SBI MMGS Two officers?',
          options: ['Deposit growth, loan disbursement, CASA ratio, customer satisfaction', 'Only deposit growth', 'Only loan disbursement', 'Only customer count'],
          correctAnswer: 0
        },
        {
          id: 'q5',
          question: 'What is the role of a Credit Officer in SBI?',
          options: ['To evaluate loan applications, assess creditworthiness, and manage loan portfolio', 'To only approve loans', 'To only reject loans', 'To only process applications'],
          correctAnswer: 0
        },
        {
          id: 'q6',
          question: 'What does Credit Appraisal involve?',
          options: ['Assessment of borrower\'s repayment capacity, credit history, and collateral', 'Only credit history check', 'Only collateral evaluation', 'Only income verification'],
          correctAnswer: 0
        },
        {
          id: 'q7',
          question: 'What is the 5C framework in credit analysis?',
          options: ['Character, Capacity, Capital, Collateral, Conditions', 'Credit, Cash, Capital, Collateral, Conditions', 'Character, Cash, Capital, Collateral, Credit', 'Credit, Capacity, Capital, Collateral, Character'],
          correctAnswer: 0
        },
        {
          id: 'q8',
          question: 'What does DSCR stand for?',
          options: ['Debt Service Coverage Ratio', 'Debt Service Credit Ratio', 'Debt Service Capital Ratio', 'Debt Service Cash Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q9',
          question: 'What is the minimum DSCR required for project loans?',
          options: ['1.25:1', '1:1', '1.5:1', '2:1'],
          correctAnswer: 0
        },
        {
          id: 'q10',
          question: 'What does FOIR stand for?',
          options: ['Fixed Obligation to Income Ratio', 'Fixed Obligation to Interest Ratio', 'Fixed Obligation to Investment Ratio', 'Fixed Obligation to Income Rate'],
          correctAnswer: 0
        },
        {
          id: 'q11',
          question: 'What is the maximum FOIR for salaried individuals?',
          options: ['50-60%', '40-50%', '60-70%', '70-80%'],
          correctAnswer: 0
        },
        {
          id: 'q12',
          question: 'What does LTV stand for?',
          options: ['Loan to Value', 'Loan to Valuation', 'Lending to Value', 'Lending to Valuation'],
          correctAnswer: 0
        },
        {
          id: 'q13',
          question: 'What is the maximum LTV for home loans?',
          options: ['90%', '80%', '95%', '100%'],
          correctAnswer: 0
        },
        {
          id: 'q14',
          question: 'What is the maximum LTV for car loans?',
          options: ['85%', '75%', '90%', '100%'],
          correctAnswer: 0
        },
        {
          id: 'q15',
          question: 'What does EMI stand for?',
          options: ['Equated Monthly Installment', 'Equated Monthly Interest', 'Equated Monthly Investment', 'Equated Monthly Income'],
          correctAnswer: 0
        },
        {
          id: 'q16',
          question: 'What factors determine EMI amount?',
          options: ['Principal amount, interest rate, and loan tenure', 'Only principal amount', 'Only interest rate', 'Only loan tenure'],
          correctAnswer: 0
        },
        {
          id: 'q17',
          question: 'What is the formula for calculating EMI?',
          options: ['[P x R x (1+R)^N] / [(1+R)^N - 1]', '[P x R x N] / [N - 1]', '[P + R + N] / 3', '[P x R] / N'],
          correctAnswer: 0
        },
        {
          id: 'q18',
          question: 'What does Pre-EMI mean?',
          options: ['Interest payment before full disbursement in construction loans', 'Principal payment before interest', 'Full payment before EMI starts', 'No payment before EMI'],
          correctAnswer: 0
        },
        {
          id: 'q19',
          question: 'What is the purpose of a Loan Agreement?',
          options: ['To define terms, conditions, and obligations of both borrower and lender', 'To only approve loan', 'To only reject loan', 'To only process loan'],
          correctAnswer: 0
        },
        {
          id: 'q20',
          question: 'What does Moratorium period in loans mean?',
          options: ['Temporary suspension of EMI payment during specified period', 'Permanent suspension of EMI', 'Increase in EMI amount', 'Decrease in loan amount'],
          correctAnswer: 0
        },
        {
          id: 'q21',
          question: 'What is the maximum moratorium period typically allowed?',
          options: ['6-12 months', '3 months', '24 months', '36 months'],
          correctAnswer: 0
        },
        {
          id: 'q22',
          question: 'What does Prepayment mean?',
          options: ['Paying loan amount before scheduled maturity', 'Paying only interest', 'Paying only principal', 'Not paying loan'],
          correctAnswer: 0
        },
        {
          id: 'q23',
          question: 'What is the prepayment penalty for floating rate home loans?',
          options: ['No penalty', '2% of outstanding amount', '3% of outstanding amount', '5% of outstanding amount'],
          correctAnswer: 0
        },
        {
          id: 'q24',
          question: 'What does Foreclosure mean?',
          options: ['Complete repayment of loan before maturity', 'Partial repayment of loan', 'Extension of loan tenure', 'Increase in loan amount'],
          correctAnswer: 0
        },
        {
          id: 'q25',
          question: 'What is the foreclosure penalty for fixed rate home loans?',
          options: ['2-4% of outstanding principal', 'No penalty', '1% of outstanding principal', '5% of outstanding principal'],
          correctAnswer: 0
        },
        {
          id: 'q26',
          question: 'What does Loan Restructuring involve?',
          options: ['Modification of loan terms to help borrower in financial difficulty', 'Cancellation of loan', 'Increase in interest rate', 'Decrease in loan amount'],
          correctAnswer: 0
        },
        {
          id: 'q27',
          question: 'What is the purpose of One Time Settlement (OTS)?',
          options: ['To settle NPA accounts by accepting reduced amount', 'To increase loan amount', 'To decrease interest rate', 'To extend loan tenure'],
          correctAnswer: 0
        },
        {
          id: 'q28',
          question: 'What does SARFAESI Act enable banks to do?',
          options: ['To recover secured loans without court intervention', 'To only file cases', 'To only negotiate', 'To only write off'],
          correctAnswer: 0
        },
        {
          id: 'q29',
          question: 'What is the notice period under SARFAESI Act?',
          options: ['60 days', '30 days', '90 days', '120 days'],
          correctAnswer: 0
        },
        {
          id: 'q30',
          question: 'What does DRT stand for?',
          options: ['Debt Recovery Tribunal', 'Debt Recovery Tribunal', 'Debt Recovery Tribunal', 'Debt Recovery Tribunal'],
          correctAnswer: 0
        },
        {
          id: 'q31',
          question: 'What is the purpose of DRT?',
          options: ['To expedite recovery of debts from banks and financial institutions', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q32',
          question: 'What does IBC stand for?',
          options: ['Insolvency and Bankruptcy Code', 'Insolvency and Bankruptcy Code', 'Insolvency and Bankruptcy Code', 'Insolvency and Bankruptcy Code'],
          correctAnswer: 0
        },
        {
          id: 'q33',
          question: 'What is the purpose of IBC?',
          options: ['To provide time-bound resolution of insolvency and bankruptcy', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q34',
          question: 'What is the resolution time frame under IBC?',
          options: ['180 days extendable to 270 days', '90 days', '365 days', 'No time limit'],
          correctAnswer: 0
        },
        {
          id: 'q35',
          question: 'What does NCLT stand for?',
          options: ['National Company Law Tribunal', 'National Company Law Tribunal', 'National Company Law Tribunal', 'National Company Law Tribunal'],
          correctAnswer: 0
        },
        {
          id: 'q36',
          question: 'What is the role of NCLT in IBC process?',
          options: ['To adjudicate insolvency and bankruptcy cases', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q37',
          question: 'What does CIRP stand for?',
          options: ['Corporate Insolvency Resolution Process', 'Corporate Insolvency Resolution Process', 'Corporate Insolvency Resolution Process', 'Corporate Insolvency Resolution Process'],
          correctAnswer: 0
        },
        {
          id: 'q38',
          question: 'What is the role of Resolution Professional in CIRP?',
          options: ['To manage company operations and facilitate resolution plan', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q39',
          question: 'What does Liquidation mean in IBC?',
          options: ['Sale of company assets to repay creditors', 'Extension of loan tenure', 'Increase in loan amount', 'Decrease in interest rate'],
          correctAnswer: 0
        },
        {
          id: 'q40',
          question: 'What is the order of priority in liquidation under IBC?',
          options: ['Insolvency resolution costs, secured creditors, unsecured creditors, shareholders', 'Shareholders first', 'Unsecured creditors first', 'No priority'],
          correctAnswer: 0
        },
        {
          id: 'q41',
          question: 'What does OTS stand for?',
          options: ['One Time Settlement', 'One Time Settlement', 'One Time Settlement', 'One Time Settlement'],
          correctAnswer: 0
        },
        {
          id: 'q42',
          question: 'What is the purpose of OTS?',
          options: ['To settle NPA accounts by accepting reduced payment', 'To increase loan amount', 'To decrease interest rate', 'To extend loan tenure'],
          correctAnswer: 0
        },
        {
          id: 'q43',
          question: 'What does Asset Reconstruction Company (ARC) do?',
          options: ['To acquire and resolve NPAs from banks', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q44',
          question: 'What is the purpose of Securitization?',
          options: ['To convert illiquid assets into marketable securities', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q45',
          question: 'What does CDR stand for?',
          options: ['Corporate Debt Restructuring', 'Corporate Debt Restructuring', 'Corporate Debt Recovery', 'Corporate Debt Recovery'],
          correctAnswer: 0
        },
        {
          id: 'q46',
          question: 'What is the purpose of CDR?',
          options: ['To restructure debt of viable companies facing temporary difficulties', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q47',
          question: 'What does SDR stand for?',
          options: ['Strategic Debt Restructuring', 'Strategic Debt Restructuring', 'Strategic Debt Recovery', 'Strategic Debt Recovery'],
          correctAnswer: 0
        },
        {
          id: 'q48',
          question: 'What is the purpose of SDR?',
          options: ['To convert debt into equity for stressed companies', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q49',
          question: 'What does S4A stand for?',
          options: ['Scheme for Sustainable Structuring of Stressed Assets', 'Scheme for Sustainable Structuring of Stressed Assets', 'Scheme for Sustainable Structuring of Stressed Assets', 'Scheme for Sustainable Structuring of Stressed Assets'],
          correctAnswer: 0
        },
        {
          id: 'q50',
          question: 'What is the purpose of S4A?',
          options: ['To bifurcate debt into sustainable and unsustainable portions', 'To only approve loans', 'To only reject loans', 'To only process loans'],
          correctAnswer: 0
        },
        {
          id: 'q51',
          question: 'What does PCA stand for?',
          options: ['Prompt Corrective Action', 'Prompt Corrective Action', 'Prompt Corrective Action', 'Prompt Corrective Action'],
          correctAnswer: 0
        },
        {
          id: 'q52',
          question: 'What triggers PCA framework?',
          options: ['Breach of regulatory thresholds for capital, asset quality, or profitability', 'Only capital breach', 'Only asset quality breach', 'Only profitability breach'],
          correctAnswer: 0
        },
        {
          id: 'q53',
          question: 'What are the risk thresholds under PCA?',
          options: ['Risk Threshold 1, 2, and 3 based on capital adequacy and other parameters', 'Only Risk Threshold 1', 'Only Risk Threshold 2', 'Only Risk Threshold 3'],
          correctAnswer: 0
        },
        {
          id: 'q54',
          question: 'What restrictions are imposed under PCA?',
          options: ['Dividend distribution, branch expansion, and management compensation', 'Only dividend distribution', 'Only branch expansion', 'Only management compensation'],
          correctAnswer: 0
        },
        {
          id: 'q55',
          question: 'What does CRAR stand for?',
          options: ['Capital to Risk-weighted Assets Ratio', 'Capital to Risk-weighted Assets Ratio', 'Credit to Risk-weighted Assets Ratio', 'Credit to Risk-weighted Assets Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q56',
          question: 'What is the minimum CRAR requirement for banks?',
          options: ['9%', '8%', '10%', '12%'],
          correctAnswer: 0
        },
        {
          id: 'q57',
          question: 'What does Tier 1 Capital include?',
          options: ['Common equity and retained earnings', 'Only common equity', 'Only retained earnings', 'Only debt'],
          correctAnswer: 0
        },
        {
          id: 'q58',
          question: 'What does Tier 2 Capital include?',
          options: ['Subordinated debt and revaluation reserves', 'Only subordinated debt', 'Only revaluation reserves', 'Only common equity'],
          correctAnswer: 0
        },
        {
          id: 'q59',
          question: 'What is the minimum Tier 1 Capital requirement?',
          options: ['7%', '6%', '8%', '9%'],
          correctAnswer: 0
        },
        {
          id: 'q60',
          question: 'What does CET1 stand for?',
          options: ['Common Equity Tier 1', 'Common Equity Tier 1', 'Common Equity Tier 2', 'Common Equity Tier 2'],
          correctAnswer: 0
        },
        {
          id: 'q61',
          question: 'What is the minimum CET1 requirement?',
          options: ['5.5%', '5%', '6%', '7%'],
          correctAnswer: 0
        },
        {
          id: 'q62',
          question: 'What does CCB stand for?',
          options: ['Capital Conservation Buffer', 'Capital Conservation Buffer', 'Capital Conservation Buffer', 'Capital Conservation Buffer'],
          correctAnswer: 0
        },
        {
          id: 'q63',
          question: 'What is the CCB requirement?',
          options: ['2.5%', '2%', '3%', '4%'],
          correctAnswer: 0
        },
        {
          id: 'q64',
          question: 'What does D-SIB stand for?',
          options: ['Domestically Systemically Important Bank', 'Domestically Systemically Important Bank', 'Domestically Systemically Important Bank', 'Domestically Systemically Important Bank'],
          correctAnswer: 0
        },
        {
          id: 'q65',
          question: 'What is the additional capital requirement for D-SIBs?',
          options: ['0.6% to 1% of risk-weighted assets', '0.3% to 0.5%', '1% to 1.5%', '1.5% to 2%'],
          correctAnswer: 0
        },
        {
          id: 'q66',
          question: 'What does LCR stand for?',
          options: ['Liquidity Coverage Ratio', 'Liquidity Coverage Ratio', 'Liquidity Capital Ratio', 'Liquidity Capital Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q67',
          question: 'What is the minimum LCR requirement?',
          options: ['100%', '90%', '110%', '120%'],
          correctAnswer: 0
        },
        {
          id: 'q68',
          question: 'What does NSFR stand for?',
          options: ['Net Stable Funding Ratio', 'Net Stable Funding Ratio', 'Net Stable Funding Rate', 'Net Stable Funding Rate'],
          correctAnswer: 0
        },
        {
          id: 'q69',
          question: 'What is the minimum NSFR requirement?',
          options: ['100%', '90%', '110%', '120%'],
          correctAnswer: 0
        },
        {
          id: 'q70',
          question: 'What does ALM stand for?',
          options: ['Asset Liability Management', 'Asset Liability Management', 'Asset Liability Management', 'Asset Liability Management'],
          correctAnswer: 0
        },
        {
          id: 'q71',
          question: 'What is the purpose of ALM?',
          options: ['To manage interest rate risk and liquidity risk', 'To only manage interest rate risk', 'To only manage liquidity risk', 'To only manage credit risk'],
          correctAnswer: 0
        },
        {
          id: 'q72',
          question: 'What does Gap Analysis in ALM measure?',
          options: ['Mismatch between rate-sensitive assets and liabilities', 'Only assets', 'Only liabilities', 'Only equity'],
          correctAnswer: 0
        },
        {
          id: 'q73',
          question: 'What does Duration Analysis in ALM measure?',
          options: ['Sensitivity of assets and liabilities to interest rate changes', 'Only asset sensitivity', 'Only liability sensitivity', 'Only equity sensitivity'],
          correctAnswer: 0
        },
        {
          id: 'q74',
          question: 'What does VaR stand for?',
          options: ['Value at Risk', 'Value at Risk', 'Value at Risk', 'Value at Risk'],
          correctAnswer: 0
        },
        {
          id: 'q75',
          question: 'What is the purpose of VaR?',
          options: ['To estimate potential loss over a specified time period', 'To only estimate gains', 'To only estimate returns', 'To only estimate costs'],
          correctAnswer: 0
        },
        {
          id: 'q76',
          question: 'What does Stress Testing assess?',
          options: ['Bank\'s ability to withstand adverse economic conditions', 'Only normal conditions', 'Only favorable conditions', 'Only market conditions'],
          correctAnswer: 0
        },
        {
          id: 'q77',
          question: 'What are the types of Stress Testing?',
          options: ['Sensitivity analysis, scenario analysis, and reverse stress testing', 'Only sensitivity analysis', 'Only scenario analysis', 'Only reverse stress testing'],
          correctAnswer: 0
        },
        {
          id: 'q78',
          question: 'What does ICAAP stand for?',
          options: ['Internal Capital Adequacy Assessment Process', 'Internal Capital Adequacy Assessment Process', 'Internal Capital Adequacy Assessment Process', 'Internal Capital Adequacy Assessment Process'],
          correctAnswer: 0
        },
        {
          id: 'q79',
          question: 'What is the purpose of ICAAP?',
          options: ['To assess capital adequacy beyond regulatory minimums', 'To only assess regulatory minimums', 'To only assess assets', 'To only assess liabilities'],
          correctAnswer: 0
        },
        {
          id: 'q80',
          question: 'What does ORSA stand for?',
          options: ['Own Risk and Solvency Assessment', 'Own Risk and Solvency Assessment', 'Own Risk and Solvency Assessment', 'Own Risk and Solvency Assessment'],
          correctAnswer: 0
        },
        {
          id: 'q81',
          question: 'What is the purpose of ORSA?',
          options: ['To assess risk profile and capital needs', 'To only assess risk profile', 'To only assess capital needs', 'To only assess assets'],
          correctAnswer: 0
        },
        {
          id: 'q82',
          question: 'What does RAROC stand for?',
          options: ['Risk Adjusted Return on Capital', 'Risk Adjusted Return on Capital', 'Risk Adjusted Return on Credit', 'Risk Adjusted Return on Credit'],
          correctAnswer: 0
        },
        {
          id: 'q83',
          question: 'What is the purpose of RAROC?',
          options: ['To measure risk-adjusted profitability', 'To only measure profitability', 'To only measure risk', 'To only measure capital'],
          correctAnswer: 0
        },
        {
          id: 'q84',
          question: 'What does EVA stand for?',
          options: ['Economic Value Added', 'Economic Value Added', 'Economic Value Assessment', 'Economic Value Assessment'],
          correctAnswer: 0
        },
        {
          id: 'q85',
          question: 'What is the purpose of EVA?',
          options: ['To measure value creation above cost of capital', 'To only measure value', 'To only measure cost', 'To only measure capital'],
          correctAnswer: 0
        },
        {
          id: 'q86',
          question: 'What does ROE stand for?',
          options: ['Return on Equity', 'Return on Equity', 'Return on Earnings', 'Return on Earnings'],
          correctAnswer: 0
        },
        {
          id: 'q87',
          question: 'What does ROA stand for?',
          options: ['Return on Assets', 'Return on Assets', 'Return on Advances', 'Return on Advances'],
          correctAnswer: 0
        },
        {
          id: 'q88',
          question: 'What does NIM stand for?',
          options: ['Net Interest Margin', 'Net Interest Margin', 'Net Interest Margin', 'Net Interest Margin'],
          correctAnswer: 0
        },
        {
          id: 'q89',
          question: 'What is the formula for NIM?',
          options: ['(Interest Income - Interest Expense) / Average Earning Assets', '(Interest Income + Interest Expense) / Average Earning Assets', '(Interest Income - Interest Expense) / Total Assets', '(Interest Income + Interest Expense) / Total Assets'],
          correctAnswer: 0
        },
        {
          id: 'q90',
          question: 'What does Cost of Funds represent?',
          options: ['Average interest rate paid on deposits and borrowings', 'Only deposit rate', 'Only borrowing rate', 'Only lending rate'],
          correctAnswer: 0
        },
        {
          id: 'q91',
          question: 'What does Yield on Advances represent?',
          options: ['Average interest rate earned on loans', 'Only deposit rate', 'Only borrowing rate', 'Only investment rate'],
          correctAnswer: 0
        },
        {
          id: 'q92',
          question: 'What does Spread represent?',
          options: ['Difference between lending rate and cost of funds', 'Sum of lending rate and cost of funds', 'Product of lending rate and cost of funds', 'Ratio of lending rate to cost of funds'],
          correctAnswer: 0
        },
        {
          id: 'q93',
          question: 'What does Cost to Income Ratio measure?',
          options: ['Operating expenses as percentage of total income', 'Only operating expenses', 'Only total income', 'Only net income'],
          correctAnswer: 0
        },
        {
          id: 'q94',
          question: 'What is a good Cost to Income Ratio for banks?',
          options: ['Below 50%', 'Below 40%', 'Below 60%', 'Below 70%'],
          correctAnswer: 0
        },
        {
          id: 'q95',
          question: 'What does Operating Profit represent?',
          options: ['Profit before provisions and taxes', 'Profit after provisions and taxes', 'Profit before provisions only', 'Profit after taxes only'],
          correctAnswer: 0
        },
        {
          id: 'q96',
          question: 'What does Net Profit represent?',
          options: ['Profit after all expenses, provisions, and taxes', 'Profit before expenses', 'Profit before provisions', 'Profit before taxes'],
          correctAnswer: 0
        },
        {
          id: 'q97',
          question: 'What does Provision Coverage Ratio measure?',
          options: ['Provisions as percentage of gross NPAs', 'Provisions as percentage of net NPAs', 'Provisions as percentage of total assets', 'Provisions as percentage of total loans'],
          correctAnswer: 0
        },
        {
          id: 'q98',
          question: 'What is a good Provision Coverage Ratio?',
          options: ['Above 70%', 'Above 60%', 'Above 80%', 'Above 90%'],
          correctAnswer: 0
        },
        {
          id: 'q99',
          question: 'What does PCR stand for?',
          options: ['Provision Coverage Ratio', 'Provision Coverage Ratio', 'Provision Capital Ratio', 'Provision Capital Ratio'],
          correctAnswer: 0
        },
        {
          id: 'q100',
          question: 'What does GNPA stand for?',
          options: ['Gross Non-Performing Assets', 'Gross Non-Performing Assets', 'Gross Non-Performing Assets', 'Gross Non-Performing Assets'],
          correctAnswer: 0
        },
        {
          id: 'q101',
          question: 'What is the current SLR requirement? (Approximate)',
          options: ['Around 18%', '12%', '22%', '25%'],
          correctAnswer: 0
        },
        {
          id: 'q102',
          question: 'What is the Bank Rate?',
          options: ['Rate at which RBI lends long-term to banks', 'Short-term rate', 'Deposit rate', 'Savings rate'],
          correctAnswer: 0
        },
        {
          id: 'q103',
          question: 'What is the Marginal Standing Facility (MSF)?',
          options: ['Window for banks to borrow overnight from RBI', 'Long-term borrowing', 'Deposit facility', 'Investment facility'],
          correctAnswer: 0
        },
        {
          id: 'q104',
          question: 'What is the MSF rate typically?',
          options: ['Repo rate + 0.25%', 'Repo rate - 0.25%', 'Same as repo rate', 'Reverse repo rate'],
          correctAnswer: 0
        },
        {
          id: 'q105',
          question: 'What is the Base Rate?',
          options: ['Minimum lending rate below which banks cannot lend', 'Maximum rate', 'Average rate', 'Fixed rate'],
          correctAnswer: 0
        },
        {
          id: 'q106',
          question: 'What is MCLR (Marginal Cost of Funds Based Lending Rate)?',
          options: ['Lending rate based on marginal cost of funds', 'Fixed rate', 'Maximum rate', 'Average rate'],
          correctAnswer: 0
        },
        {
          id: 'q107',
          question: 'What is the External Benchmark Lending Rate?',
          options: ['Lending rate linked to external benchmark like repo rate', 'Fixed rate', 'Internal rate', 'Average rate'],
          correctAnswer: 0
        },
        {
          id: 'q108',
          question: 'What is the Prime Lending Rate (PLR)?',
          options: ['Rate offered to most creditworthy customers', 'Rate for all customers', 'Maximum rate', 'Minimum rate'],
          correctAnswer: 0
        },
        {
          id: 'q109',
          question: 'What is a Non-Performing Asset (NPA)?',
          options: ['Loan where interest or principal payment is overdue for 90 days', 'Performing loan', 'New loan', 'Approved loan'],
          correctAnswer: 0
        },
        {
          id: 'q110',
          question: 'What is a Substandard Asset?',
          options: ['NPA for less than 12 months', 'NPA for more than 12 months', 'Performing asset', 'Standard asset'],
          correctAnswer: 0
        },
        {
          id: 'q111',
          question: 'What is a Doubtful Asset?',
          options: ['NPA for more than 12 months', 'NPA for less than 12 months', 'Performing asset', 'Standard asset'],
          correctAnswer: 0
        },
        {
          id: 'q112',
          question: 'What is a Loss Asset?',
          options: ['Asset considered uncollectible by bank', 'Performing asset', 'Standard asset', 'Substandard asset'],
          correctAnswer: 0
        },
        {
          id: 'q113',
          question: 'What is Provisioning in banking?',
          options: ['Setting aside funds for potential loan losses', 'Loan approval', 'Loan disbursement', 'Loan recovery'],
          correctAnswer: 0
        },
        {
          id: 'q114',
          question: 'What is the provisioning requirement for Substandard Assets?',
          options: ['15% of outstanding amount', '10%', '20%', '25%'],
          correctAnswer: 0
        },
        {
          id: 'q115',
          question: 'What is the provisioning requirement for Doubtful Assets?',
          options: ['25% to 100% depending on period', '15%', '50%', '75%'],
          correctAnswer: 0
        },
        {
          id: 'q116',
          question: 'What is the provisioning requirement for Loss Assets?',
          options: ['100% of outstanding amount', '50%', '75%', '25%'],
          correctAnswer: 0
        },
        {
          id: 'q117',
          question: 'What is a Securitization?',
          options: ['Converting loans into marketable securities', 'Loan approval', 'Loan disbursement', 'Loan recovery'],
          correctAnswer: 0
        },
        {
          id: 'q118',
          question: 'What is an Asset Reconstruction Company (ARC)?',
          options: ['Company that acquires NPAs from banks', 'Bank branch', 'Government agency', 'Investment company'],
          correctAnswer: 0
        },
        {
          id: 'q119',
          question: 'What is the Insolvency and Bankruptcy Code (IBC)?',
          options: ['Legal framework for resolution of insolvency', 'Banking regulation', 'Tax law', 'Company law'],
          correctAnswer: 0
        },
        {
          id: 'q120',
          question: 'What is the purpose of Credit Information Companies (CIC)?',
          options: ['Maintain credit history and scores of borrowers', 'Provide loans', 'Collect deposits', 'Manage investments'],
          correctAnswer: 0
        },
        {
          id: 'q121',
          question: 'What is CIBIL?',
          options: ['Credit Information Bureau India Limited', 'Bank', 'Government agency', 'Investment company'],
          correctAnswer: 0
        },
        {
          id: 'q122',
          question: 'What is a Credit Score?',
          options: ['Numerical representation of creditworthiness', 'Loan amount', 'Interest rate', 'Deposit amount'],
          correctAnswer: 0
        },
        {
          id: 'q123',
          question: 'What is the range of CIBIL credit score?',
          options: ['300 to 900', '0 to 100', '100 to 500', '500 to 1000'],
          correctAnswer: 0
        },
        {
          id: 'q124',
          question: 'What is considered a good credit score?',
          options: ['Above 750', 'Above 500', 'Above 600', 'Above 800'],
          correctAnswer: 0
        },
        {
          id: 'q125',
          question: 'What is the Digital India initiative?',
          options: ['Government program to transform India into digitally empowered society', 'Banking program', 'Education program', 'Healthcare program'],
          correctAnswer: 0
        },
        {
          id: 'q126',
          question: 'What is the Unified Payments Interface (UPI)?',
          options: ['Real-time payment system for instant fund transfers', 'Investment system', 'Loan system', 'Deposit system'],
          correctAnswer: 0
        },
        {
          id: 'q127',
          question: 'What is Bharat Bill Payment System (BBPS)?',
          options: ['Integrated bill payment system', 'Loan payment system', 'Investment system', 'Deposit system'],
          correctAnswer: 0
        },
        {
          id: 'q128',
          question: 'What is the National Electronic Funds Transfer (NEFT)?',
          options: ['Electronic fund transfer system operating in batches', 'Real-time system', 'Manual system', 'Paper-based system'],
          correctAnswer: 0
        },
        {
          id: 'q129',
          question: 'What is the Real Time Gross Settlement (RTGS)?',
          options: ['Real-time fund transfer system for large amounts', 'Batch system', 'Manual system', 'Paper-based system'],
          correctAnswer: 0
        },
        {
          id: 'q130',
          question: 'What is the National Automated Clearing House (NACH)?',
          options: ['Electronic clearing system for bulk transactions', 'Manual clearing', 'Paper clearing', 'Cash clearing'],
          correctAnswer: 0
        },
        {
          id: 'q131',
          question: 'What is the Aadhaar Enabled Payment System (AEPS)?',
          options: ['Payment system using Aadhaar authentication', 'Credit card system', 'Debit card system', 'Cheque system'],
          correctAnswer: 0
        },
        {
          id: 'q132',
          question: 'What is the Bharat Interface for Money (BHIM) app?',
          options: ['Mobile app for UPI payments', 'Investment app', 'Loan app', 'Deposit app'],
          correctAnswer: 0
        },
        {
          id: 'q133',
          question: 'What is the Pradhan Mantri Mudra Yojana (PMMY)?',
          options: ['Scheme for providing loans to micro enterprises', 'Deposit scheme', 'Investment scheme', 'Insurance scheme'],
          correctAnswer: 0
        }
      ]
    }
    
    // Return questions for the test, ensuring uniqueness and variety
    // Use examId to get the correct question pool (examId is the exam ID, not test ID)
    const questionPoolKey = String(examId || '1')
    
    // Debug logging
    if (!sampleQuestions[questionPoolKey]) {
      console.warn(`Question pool not found for examId: ${examId}, questionPoolKey: ${questionPoolKey}`)
      console.log('Available question pool keys:', Object.keys(sampleQuestions))
    }
    
    if (sampleQuestions[questionPoolKey]) {
      let availableQuestions = sampleQuestions[questionPoolKey]
      
      // Filter out recently used questions if we have enough questions
      if (availableQuestions.length > count * 2 && usedQuestionTexts.length > 0) {
        availableQuestions = availableQuestions.filter(q => {
          const questionText = q.question.toLowerCase().trim()
          return !usedQuestionTexts.includes(questionText)
        })
        
        // If we filtered too many, add some back to ensure we have enough
        if (availableQuestions.length < count) {
          availableQuestions = sampleQuestions[questionPoolKey]
        }
      }
      
      // Create a copy with unique IDs based on timestamp for each attempt
      const questionsCopy = availableQuestions.map((q, idx) => ({
        ...q,
        id: `q${questionPoolKey}-${timestamp}-${idx}-${Math.random().toString(36).substr(2, 9)}`
      }))
      
      // Enhanced randomization using multiple techniques
      // 1. Timestamp-based seed
      const seed1 = (timestamp % 1000000) + Math.random() * 1000
      // 2. Exam ID based seed (fallback to 0 for non‑numeric IDs)
      const examIdNumeric = Number.isNaN(Number(questionPoolKey)) ? 0 : Number(questionPoolKey)
      const seed2 = (examIdNumeric * 1000) + Math.random() * 100
      // 3. Combined seed
      const combinedSeed = (seed1 + seed2) % 1000000
      
      // Linear congruential generator for deterministic but varied randomness
      let rng = Math.floor(combinedSeed)
      const lcgRandom = () => {
        rng = (rng * 1664525 + 1013904223) % Math.pow(2, 32)
        return rng / Math.pow(2, 32)
      }
      
      // First shuffle pass with LCG
      for (let i = questionsCopy.length - 1; i > 0; i--) {
        const j = Math.floor(lcgRandom() * (i + 1));
        [questionsCopy[i], questionsCopy[j]] = [questionsCopy[j], questionsCopy[i]]
      }
      
      // Second shuffle pass with Math.random for additional randomness
      for (let i = questionsCopy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questionsCopy[i], questionsCopy[j]] = [questionsCopy[j], questionsCopy[i]]
      }
      
      // Third shuffle pass - reverse direction
      for (let i = 0; i < questionsCopy.length; i++) {
        const j = Math.floor((lcgRandom() + Math.random()) / 2 * questionsCopy.length);
        [questionsCopy[i], questionsCopy[j]] = [questionsCopy[j], questionsCopy[i]]
      }
      
      // Return only the requested count, ensuring no duplicates
      const selectedCount = Math.min(count, questionsCopy.length)
      const selected = questionsCopy.slice(0, selectedCount)
      
      // Final check: ensure all question IDs are unique and questions are unique
      const uniqueQuestions = []
      const seenIds = new Set()
      const seenQuestions = new Set()
      
      for (const q of selected) {
        if (!q || !q.question) {
          console.warn('Invalid question found:', q)
          continue
        }
        const questionKey = q.question.toLowerCase().trim()
        if (!seenIds.has(q.id) && !seenQuestions.has(questionKey)) {
          seenIds.add(q.id)
          seenQuestions.add(questionKey)
          uniqueQuestions.push(q)
        }
      }
      
      // If we don't have enough unique questions, fill from remaining pool
      if (uniqueQuestions.length < selectedCount && questionsCopy.length > uniqueQuestions.length) {
        const remaining = questionsCopy.filter(q => {
          const questionKey = q.question.toLowerCase().trim()
          return !seenQuestions.has(questionKey)
        })
        
        // Shuffle remaining questions
        for (let i = remaining.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [remaining[i], remaining[j]] = [remaining[j], remaining[i]]
        }
        
        for (let i = uniqueQuestions.length; i < selectedCount && remaining.length > 0; i++) {
          const randomIdx = Math.floor(Math.random() * remaining.length)
          const q = remaining.splice(randomIdx, 1)[0]
          const questionKey = q.question.toLowerCase().trim()
          const uniqueId = `q${questionPoolKey}-${timestamp}-${i}-${Math.random().toString(36).substr(2, 9)}`
          uniqueQuestions.push({
            ...q,
            id: uniqueId
          })
          seenQuestions.add(questionKey)
          seenIds.add(uniqueId)
        }
      }
      
      // Store used questions in session storage (keep last 50)
      if (uniqueQuestions.length > 0) {
        const newUsedQuestions = uniqueQuestions.map(q => q.question.toLowerCase().trim())
        const allUsed = [...usedQuestionTexts, ...newUsedQuestions]
        // Keep only last 50 to avoid memory issues
        const trimmedUsed = allUsed.slice(-50)
        try {
          sessionStorage.setItem(usedQuestionsKey, JSON.stringify(trimmedUsed))
        } catch (e) {
          // Ignore storage errors
        }
      }
      
      // Ensure we return at least some questions
      if (uniqueQuestions.length > 0) {
        return uniqueQuestions
      } else {
        // If filtering removed all questions, return from original pool
        console.warn(`No unique questions found after filtering for examId: ${examId}, returning from original pool`)
        const fallbackQuestions = sampleQuestions[questionPoolKey].slice(0, Math.min(count, sampleQuestions[questionPoolKey].length))
        return fallbackQuestions.map((q, idx) => ({
          ...q,
          id: `q${questionPoolKey}-${timestamp}-${idx}-${Math.random().toString(36).substr(2, 9)}`
        }))
      }
    }
    
    // If question pool not found, try to use a default pool or generate generic questions
    console.warn(`Question pool not found for examId: ${examId}, using generic questions`)
    
    // Generate unique generic questions if test not found
    const genericQuestions = [
      {
        question: 'What is the capital of India?',
        options: ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'],
        correctAnswer: 1
      },
      {
        question: 'Which planet is known as the Red Planet?',
        options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correctAnswer: 1
      },
      {
        question: 'What is the largest ocean on Earth?',
        options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
        correctAnswer: 3
      },
      {
        question: 'Who wrote "Romeo and Juliet"?',
        options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
        correctAnswer: 1
      },
      {
        question: 'What is the chemical symbol for gold?',
        options: ['Go', 'Gd', 'Au', 'Ag'],
        correctAnswer: 2
      },
      {
        question: 'Which is the smallest prime number?',
        options: ['0', '1', '2', '3'],
        correctAnswer: 2
      },
      {
        question: 'What is the square of 9?',
        options: ['72', '81', '90', '99'],
        correctAnswer: 1
      },
      {
        question: 'How many continents are there?',
        options: ['5', '6', '7', '8'],
        correctAnswer: 2
      },
      {
        question: 'What is the speed of light?',
        options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '600,000 km/s'],
        correctAnswer: 0
      },
      {
        question: 'Which gas do plants absorb from the atmosphere?',
        options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
        correctAnswer: 2
      }
    ]
    
    // Create copies with unique IDs and shuffle
    const questionsCopy = genericQuestions.map((q, idx) => ({
      ...q,
      id: `q${questionPoolKey}-generic-${timestamp}-${idx + 1}`
    }))
    
    // Fisher-Yates shuffle algorithm for better randomness
    for (let i = questionsCopy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questionsCopy[i], questionsCopy[j]] = [questionsCopy[j], questionsCopy[i]]
    }
    
    // Return only the requested count, ensuring no duplicates
    const selectedCount = Math.min(count, questionsCopy.length)
    const selected = questionsCopy.slice(0, selectedCount)
    
    // Final check: ensure all question IDs are unique
    const uniqueQuestions = []
    const seenIds = new Set()
    for (const q of selected) {
      if (!seenIds.has(q.id)) {
        seenIds.add(q.id)
        uniqueQuestions.push(q)
      }
    }
    
    return uniqueQuestions
  }

  const value = {
    exams,
    coachingCenters,
    mockTests,
    preparationMaterials,
    currentAffairs,
    addExam,
    updateExam,
    deleteExam,
    addCoachingCenter,
    updateCoachingCenter,
    deleteCoachingCenter,
    addMockTest,
    updateMockTest,
    deleteMockTest,
    addPreparationMaterial,
    updatePreparationMaterial,
    deletePreparationMaterial,
    addCurrentAffair,
    updateCurrentAffair,
    deleteCurrentAffair,
    generateSampleQuestions
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

