export type Locale = 'fr' | 'en';

export type Experience = {
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string;
  achievements: string[];
  technologies: string[];
  logo?: string;
};

export type EducationItem = {
  period: string;
  degree: string;
  school: string;
  location: string;
  specialty?: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type ProjectItem = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
  image?: string;
};

type PortfolioData = {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  openToWork: boolean;
  profileImage: string;
  technologies: string[];
  shortBio: string;
  overview: string[];
  experiences: Experience[];
  education: EducationItem[];
  skills: SkillGroup[];
  skillPercentages: Record<string, number>;
  languages: Array<{ name: string; level: string }>;
  interests: string[];
  projects: ProjectItem[];
};

const skillPercentages: Record<string, number> = {
  Java: 80,
  Quarkus: 75,
  'Spring Boot': 70,
  'REST APIs': 85,
  SQL: 80,
  'Node.js': 75,
  'Vue.js': 75,
  TypeScript: 80,
  JavaScript: 75,
  HTML: 80,
  CSS: 80,
  Docker: 80,
  'GitLab CI/CD': 75,
  Linux: 70,
  Ansible: 65,
  Kubernetes: 60,
};

import profileImage from '../../profile.png';

const shared = {
  name: 'Abdelkader Benyacoub',
  location: 'Nancy, France',
  email: 'abdelkaderbenyacoub93@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdelkader-benyacoub',
  github: 'https://github.com/abdelkaderben01',
  cvUrl: '/cv/abdelkader-benyacoub-cv.pdf',
  openToWork: true,
  profileImage,
  technologies: ['Java', 'Angular', 'Node.js', 'Vue.js', 'Docker', 'CI/CD', 'Quarkus', 'Spring Boot'],
  skillPercentages,
};

const portfolioFr: PortfolioData = {
  ...shared,
  title: 'Developpeur logiciel / Full Stack & DevOps',
  tagline: 'Conception de solutions logicielles modernes, maintenables et evolutives.',
  shortBio:
    'Futur ingenieur en informatique, etudiant en Master MIAGE en alternance chez Capgemini Engineering, specialise en developpement logiciel full-stack, back-end et automatisation. Experience en conception d’outils de supervision, microservices, CI/CD et scripting. A l’aise dans des environnements techniques exigeants, avec une forte attention a la qualite, a la documentation et a l’industrialisation. Je suis a la recherche d’un CDI a partir d’octobre 2026.',
  overview: [
    'Developpeur full-stack avec de l’experience sur des applications web, des services back-end, la conception d’API, les systemes distribues et la modernisation logicielle.',
    'J’aime construire des solutions fiables et maintenables, avec un interet marque pour l’architecture, le cloud, le CI/CD et les bonnes pratiques de code.'
  ],
  experiences: [
    {
      period: 'mars 2026 – present',
      role: 'Developpeur logiciel – SNMP4J, Quarkus & supervision reseau',
      company: 'Capgemini Engineering',
      location: 'Nancy, Grand Est, France · Hybride',
      logo: '/logos/Capgemini.png',
      description: 'Developpement d’un collecteur de traps SNMP dans un contexte de supervision et d’industrialisation pour le client Orange.',
      achievements: [
        'Developpement de composants back-end avec SNMP4J et Quarkus',
        'Implementation de la gestion des traps SNMPv1 / v2c / v3',
        'Configuration et traitement de la securite SNMPv3 : utilisateurs, engine ID, authentification et confidentialite',
        'Analyse et correction des erreurs liees a la reception des traps et aux mecanismes d’authentification',
        'Mise en place de logs techniques et d’outils de diagnostic pour le debogage',
        'Realisation de tests techniques et fonctionnels en environnement Docker',
        'Validation des echanges reseau entre emetteurs et recepteurs SNMP'
      ],
      technologies: ['Quarkus', 'SNMP4J', 'Docker', 'Kafka', 'gRPC']
    },
    {
      period: 'janv. 2026 – present',
      role: 'Developpeur logiciel – Parser SNMP MIB & migration Quarkus',
      company: 'Capgemini Engineering',
      location: 'Nancy, Grand Est, France',
      logo: '/logos/Capgemini.png',
      description: 'Developpement et evolution d’une solution de parsing de fichiers SNMP MIB dans un contexte d’industrialisation et de supervision pour le client Orange.',
      achievements: [
        'Developpement d’un outil de parsing et d’analyse de fichiers SNMP MIB',
        'Automatisation de la generation de fichiers de configuration DAT, MAP, BAROC et JSON',
        'Contribution a la migration de l’architecture vers Quarkus',
        'Developpement de composants back-end et de scripts d’automatisation',
        'Realisation de tests techniques et validation des traitements',
        'Redaction de documentation technique et suivi des evolutions du projet'
      ],
      technologies: ['Quarkus', 'SNMP', 'Parsing', 'Automation']
    },
    {
      period: 'oct. 2024 – dec. 2025',
      role: 'Developpeur Full-Stack / DevOps Junior',
      company: 'Capgemini Engineering',
      location: 'Nancy, Grand Est, France',
      logo: '/logos/Capgemini.png',
      description: 'Participation au projet CDS Supervision pour le client Orange, autour du developpement, de la maintenance et de l’industrialisation d’outils lies a la chaine de supervision.',
      achievements: [
        'Conception et developpement front-end et back-end d’outils de supervision',
        'Developpement de scripts d’automatisation et d’industrialisation',
        'Mise en place et maintenance de pipelines CI/CD',
        'Realisation de tests unitaires',
        'Redaction de documentation technique',
        'Accompagnement client dans le deploiement et l’utilisation des applications'
      ],
      technologies: ['Java', 'Quarkus', 'CI/CD', 'Docker', 'Frontend']
    },
    {
      period: 'avr. 2024 – aout 2024',
      role: 'Developpeur ERP (stage)',
      company: 'Socomec Group',
      location: 'Benfeld, Grand Est, France',
      logo: '/logos/socomec.png',
      description: 'Stage pour l’equipe ERP visant a ameliorer la detection des anomalies et optimiser la gestion des systemes ERP.',
      achievements: [
        'Redaction du cahier des charges et developpement d’un prototype',
        'Definition et validation de l’architecture de la solution',
        'Developpement en respectant les regles de cybersecurite de SOCOMEC',
        'Fonctionnalites : analyse des performances ERP, visualisation des jobs, suivi des acces utilisateurs, gestion de l’espace disque, etc.'
      ],
      technologies: ['ERP', 'PHP', 'SQL']
    },
    {
      period: 'mai 2022 – juin 2022',
      role: 'Developpeur (stage) — Services de Planification et de Programmation (SPP)',
      company: 'Office Regional de Mise en Valeur Agricole de la Moulouya',
      location: 'Berkane, Oriental, Maroc',
      logo: '/logos/ormvam.png',
      description: 'Conception et realisation d’une application Web pour la gestion des recettes d’eau d’irrigation.',
      achievements: ['Conception et realisation de l’application', 'Travail sur les besoins metiers et la mise en production'],
      technologies: ['PHP', 'PhpMyAdmin']
    },
    {
      period: 'juil. 2021',
      role: 'Stagiaire — Division de la Gouvernance Numerique Integree (DGNI)',
      company: 'Province de Berkane',
      location: 'Berkane, Oriental, Maroc',
      logo: '/logos/berkane.png',
      description: 'Creation d’une base de donnees pour organiser les coordonnees et le suivi des stagiaires.',
      achievements: ['Creation d’une base de donnees', 'Suivi de l’avancement des stagiaires'],
      technologies: ['Microsoft Access']
    }
  ],
  education: [
    {
      period: '2024 – 2026',
      degree: 'Master MIAGE',
      school: 'Institut des sciences du Digital, Management et Cognition (IDMC) — Universite de Lorraine',
      location: 'Nancy, Meurthe-et-Moselle, France',
      specialty: 'Systemes d’Information Distribues (SID)'
    },
    {
      period: '2023 – 2024',
      degree: 'Troisieme annee de licence MIASHS parcours MIAGE',
      school: 'Institut des sciences du Digital, Management et Cognition (IDMC)',
      location: 'Nancy, France'
    },
    {
      period: '2022 – 2023',
      degree: 'Premiere annee cycle d’ingenieur, Informatique de gestion',
      school: 'E.H.E.I - Ecole des Hautes Etudes d’Ingenierie Oujda',
      location: 'Oujda, Oriental, Maroc'
    },
    {
      period: '2020 – 2022',
      degree: 'Diplome universitaire de technologie (DUT), Informatique et Gestion',
      school: 'Ecole Superieure de Technologie d’Oujda',
      location: 'Oujda, Maroc'
    },
    {
      period: '2019 – 2020',
      degree: 'Baccalaureat, Sciences Mathematiques A',
      school: 'Lycee Jaber Ibn Hayane',
      location: 'Berkane, Maroc'
    }
  ],
  skills: [
    { title: 'Back-end', items: ['Java', 'Spring Boot', 'Quarkus', 'REST APIs', 'Node.js'] },
    { title: 'Front-end', items: ['Node.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { title: 'DevOps', items: ['Docker', 'Docker Compose', 'Kubernetes', 'GitLab CI/CD', 'Ansible', 'Linux', 'Git', 'GitLab'] },
    { title: 'Bases de donnees', items: ['PostgreSQL', 'MySQL', 'Oracle', 'SQL Server', 'SQL'] },
    { title: 'Architecture & qualite', items: ['REST API', 'Clean Architecture', 'Microservices', 'Distributed Systems', 'Legacy Modernization', 'Clean Code', 'Automated Testing', 'CI/CD'] }
  ],
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Francais', level: 'Bilingue' },
    { name: 'Anglais', level: 'Professionnel' }
  ],
  interests: ['Architecture logicielle', 'Systemes distribues', 'Cloud et DevOps', 'Developpement web moderne', 'Clean code', 'Veille technique'],
  projects: [
    {
      title: 'TRD — Sports Betting Platform',
      category: 'MICROSERVICES / DEVOPS',
      description: 'Une plateforme moderne de paris sportifs pensee autour de la Coupe du Monde 2026. Le projet met l’accent sur une architecture microservices scalable, la communication inter-services et le deploiement conteneurise.',
      stack: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Docker Compose', 'Kubernetes', 'RabbitMQ', 'Prometheus', 'Grafana'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'OrderLingo — AI Voice Ordering System',
      category: 'INTELLIGENCE ARTIFICIELLE / AUTOMATISATION',
      description: 'Un assistant vocal intelligent pour la restauration, qui automatise la prise de commande telephonique grace a l’IA conversationnelle. Le systeme comprend le langage naturel, gere les conversations et genere des commandes structurees.',
      stack: ['Python', 'FastAPI', 'LLM', 'Twilio', 'Next.js', 'PostgreSQL', 'NLP'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'Bio Graph Project',
      category: 'DATA / BIOINFORMATIQUE',
      description: 'Un projet d’integration de donnees biologiques qui transforme des jeux de donnees scientifiques heterogenes en une representation graphe interactive. La plateforme facilite l’exploration des relations entre proteines, fonctions biologiques et enzymes.',
      stack: ['Neo4j', 'Cypher', 'React', 'NeoVis', 'Data Processing', 'Graph Database'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'Text Classification using TF-IDF',
      category: 'MACHINE LEARNING / NLP',
      description: 'Un projet de machine learning pour la classification automatique de textes, base sur la vectorisation TF-IDF et la similarite cosinus afin de categoriser des documents par theme.',
      stack: ['JavaScript', 'NLP', 'TF-IDF', 'Cosine Similarity', 'Machine Learning'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'Ganache — Ethereum Development Environment',
      category: 'BLOCKCHAIN / SMART CONTRACTS',
      description: 'Un projet de developpement blockchain autour des reseaux Ethereum locaux, des tests de smart contracts et des environnements d’applications decentralisees avec Ganache.',
      stack: ['Ethereum', 'Ganache', 'Blockchain', 'Smart Contracts', 'Truffle'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'SHA-256 Hash Implementation',
      category: 'CYBERSECURITE / CRYPTOGRAPHIE',
      description: 'Un projet d’implementation pour explorer les mecanismes internes de l’algorithme de hachage cryptographique SHA-256, incluant le pretraitement des messages, les tours de compression et la generation du hash final.',
      stack: ['Cryptography', 'SHA-256', 'Algorithms', 'Programming'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    }
  ]
};

const portfolioEn: PortfolioData = {
  ...shared,
  title: 'Software Developer / Full Stack & DevOps',
  tagline: 'Building modern, maintainable and scalable software solutions.',
  shortBio:
    'Future software engineer and MIAGE Master’s student, currently working at Capgemini Engineering through an apprenticeship. Specialized in full-stack development, back-end systems and automation, with hands-on experience in supervision tools, microservices, CI/CD and scripting. Comfortable in demanding technical environments, with strong attention to quality, documentation and industrialization. Seeking a full-time position starting in October 2026.',
  overview: [
    'Full-stack developer with experience across web applications, backend services, API design, distributed systems and software modernization.',
    'I enjoy building maintainable and reliable software, with a strong interest in architecture, cloud infrastructure, CI/CD and clean code practices.'
  ],
  experiences: [
    {
      period: 'Mar 2026 – Present',
      role: 'Software Developer – SNMP4J, Quarkus & network supervision',
      company: 'Capgemini Engineering',
      location: 'Nancy, Grand Est, France · Hybrid',
      logo: '/logos/Capgemini.png',
      description: 'Development of an SNMP trap collector in a supervision and industrialization context for Orange.',
      achievements: [
        'Developed back-end components with SNMP4J and Quarkus',
        'Implemented support for SNMPv1 / v2c / v3 traps',
        'Configured and handled SNMPv3 security: users, engine ID, authentication and privacy',
        'Analyzed and fixed issues related to trap reception and authentication mechanisms',
        'Set up technical logs and diagnostic tooling for debugging',
        'Ran technical and functional tests in Docker environments',
        'Validated network exchanges between SNMP senders and receivers'
      ],
      technologies: ['Quarkus', 'SNMP4J', 'Docker', 'Kafka', 'gRPC']
    },
    {
      period: 'Jan 2026 – Present',
      role: 'Software Developer – SNMP MIB parser & Quarkus migration',
      company: 'Capgemini Engineering',
      location: 'Nancy, Grand Est, France',
      logo: '/logos/Capgemini.png',
      description: 'Development and evolution of an SNMP MIB file parsing solution in an industrialization and supervision context for Orange.',
      achievements: [
        'Built a parsing and analysis tool for SNMP MIB files',
        'Automated generation of DAT, MAP, BAROC and JSON configuration files',
        'Contributed to the migration of the architecture to Quarkus',
        'Developed back-end components and automation scripts',
        'Performed technical testing and validation of processing flows',
        'Wrote technical documentation and tracked project changes'
      ],
      technologies: ['Quarkus', 'SNMP', 'Parsing', 'Automation']
    },
    {
      period: 'Oct 2024 – Dec 2025',
      role: 'Junior Full-Stack / DevOps Developer',
      company: 'Capgemini Engineering',
      location: 'Nancy, Grand Est, France',
      logo: '/logos/Capgemini.png',
      description: 'Worked on the CDS Supervision project for Orange, covering development, maintenance and industrialization of supervision-chain tools.',
      achievements: [
        'Designed and developed front-end and back-end supervision tools',
        'Created automation and industrialization scripts',
        'Set up and maintained CI/CD pipelines',
        'Implemented unit tests',
        'Produced technical documentation',
        'Supported the client with deployment and application usage'
      ],
      technologies: ['Java', 'Quarkus', 'CI/CD', 'Docker', 'Frontend']
    },
    {
      period: 'Apr 2024 – Aug 2024',
      role: 'ERP Developer Intern',
      company: 'Socomec Group',
      location: 'Benfeld, Grand Est, France',
      logo: '/logos/socomec.png',
      description: 'Internship within the ERP team focused on improving anomaly detection and optimizing ERP systems management.',
      achievements: [
        'Wrote the requirements specification and developed a prototype',
        'Defined and validated the solution architecture',
        'Developed the solution under SOCOMEC cybersecurity constraints',
        'Implemented ERP performance analysis, job visualization, user access tracking and disk space monitoring features'
      ],
      technologies: ['ERP', 'PHP', 'SQL']
    },
    {
      period: 'May 2022 – Jun 2022',
      role: 'Developer Intern — Planning and Programming Services (SPP)',
      company: 'Regional Office for Agricultural Development of Moulouya',
      location: 'Berkane, Oriental, Morocco',
      logo: '/logos/ormvam.png',
      description: 'Designed and built a web application for irrigation water revenue management.',
      achievements: ['Designed and developed the application', 'Worked on business requirements and production rollout'],
      technologies: ['PHP', 'PhpMyAdmin']
    },
    {
      period: 'Jul 2021',
      role: 'Intern — Integrated Digital Governance Division (DGNI)',
      company: 'Province of Berkane',
      location: 'Berkane, Oriental, Morocco',
      logo: '/logos/berkane.png',
      description: 'Created a database to organize intern contact information and progress tracking.',
      achievements: ['Created a database structure', 'Tracked intern progress'],
      technologies: ['Microsoft Access']
    }
  ],
  education: [
    {
      period: '2024 – 2026',
      degree: 'MIAGE Master’s Degree',
      school: 'Institute of Digital Sciences, Management and Cognition (IDMC) — University of Lorraine',
      location: 'Nancy, Meurthe-et-Moselle, France',
      specialty: 'Distributed Information Systems (SID)'
    },
    {
      period: '2023 – 2024',
      degree: 'Third year of MIASHS Bachelor’s degree, MIAGE track',
      school: 'Institute of Digital Sciences, Management and Cognition (IDMC)',
      location: 'Nancy, France'
    },
    {
      period: '2022 – 2023',
      degree: 'First year of engineering cycle, Management Information Systems',
      school: 'E.H.E.I - Higher School of Engineering Studies, Oujda',
      location: 'Oujda, Oriental, Morocco'
    },
    {
      period: '2020 – 2022',
      degree: 'University Diploma of Technology (DUT), Computer Science and Management',
      school: 'Higher School of Technology of Oujda',
      location: 'Oujda, Morocco'
    },
    {
      period: '2019 – 2020',
      degree: 'Baccalaureate, Mathematical Sciences A',
      school: 'Jaber Ibn Hayane High School',
      location: 'Berkane, Morocco'
    }
  ],
  skills: [
    { title: 'Backend', items: ['Java', 'Spring Boot', 'Quarkus', 'REST APIs', 'Node.js'] },
    { title: 'Frontend', items: ['Node.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { title: 'DevOps', items: ['Docker', 'Docker Compose', 'Kubernetes', 'GitLab CI/CD', 'Ansible', 'Linux', 'Git', 'GitLab'] },
    { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'Oracle', 'SQL Server', 'SQL'] },
    { title: 'Architecture & Quality', items: ['REST API', 'Clean Architecture', 'Microservices', 'Distributed Systems', 'Legacy Modernization', 'Clean Code', 'Automated Testing', 'CI/CD'] }
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'Bilingual' },
    { name: 'English', level: 'Professional' }
  ],
  interests: ['Software architecture', 'Distributed systems', 'Cloud and DevOps', 'Modern web development', 'Clean code', 'Technical learning'],
  projects: [
    {
      title: 'TRD — Sports Betting Platform',
      category: 'MICROSERVICES / DEVOPS',
      description: 'A modern sports betting platform designed around the 2026 World Cup. The project focuses on a scalable microservices architecture, service communication and containerized deployment.',
      stack: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Docker Compose', 'Kubernetes', 'RabbitMQ', 'Prometheus', 'Grafana'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'OrderLingo — AI Voice Ordering System',
      category: 'ARTIFICIAL INTELLIGENCE / AUTOMATION',
      description: 'An intelligent voice assistant for restaurants that automates phone ordering using conversational AI. The system understands natural language, manages conversations and generates structured orders.',
      stack: ['Python', 'FastAPI', 'LLM', 'Twilio', 'Next.js', 'PostgreSQL', 'NLP'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'Bio Graph Project',
      category: 'DATA / BIOINFORMATICS',
      description: 'A biological data integration project that transforms heterogeneous scientific datasets into an interactive graph representation. The platform enables exploration of relationships between proteins, biological functions and enzymes.',
      stack: ['Neo4j', 'Cypher', 'React', 'NeoVis', 'Data Processing', 'Graph Database'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'Text Classification using TF-IDF',
      category: 'MACHINE LEARNING / NLP',
      description: 'A machine learning project implementing automatic text classification based on TF-IDF vectorization and cosine similarity to categorize documents by topic.',
      stack: ['JavaScript', 'NLP', 'TF-IDF', 'Cosine Similarity', 'Machine Learning'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'Ganache — Ethereum Development Environment',
      category: 'BLOCKCHAIN / SMART CONTRACTS',
      description: 'A blockchain development project exploring Ethereum local networks, smart contract testing and decentralized application environments using Ganache.',
      stack: ['Ethereum', 'Ganache', 'Blockchain', 'Smart Contracts', 'Truffle'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    },
    {
      title: 'SHA-256 Hash Implementation',
      category: 'CYBERSECURITY / CRYPTOGRAPHY',
      description: 'An implementation project exploring the internal mechanisms of the SHA-256 cryptographic hash algorithm, including message preprocessing, compression rounds and hash generation.',
      stack: ['Cryptography', 'SHA-256', 'Algorithms', 'Programming'],
      github: 'https://github.com/abdelkaderben01',
      demo: '#'
    }
  ]
};

export function getPortfolio(locale: Locale): PortfolioData {
  return locale === 'fr' ? portfolioFr : portfolioEn;
}

export const portfolio = portfolioEn;
export { skillPercentages };
