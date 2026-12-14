import auditoriumSelfieImg from '../assets/AuditoriumSelfie.jpg'
import eatingImg from '../assets/Eating.jpg'
import meAndHerImg from '../assets/MeAndHer.jpg'
import personaPlushieImg from '../assets/PersonaPlushie.jpg'
import photoboothImg from '../assets/Photobooth.png'
import socitWeekImg from '../assets/SOCIT_Week.jpg'

export const profileData = {
  fullName: 'Elijah Roman F. Mercado',
  shortName: 'Elijah Mercado',
  role: 'BSIT Student (IT252) & Beginner Learner',
  school: 'Asia Pacific College (APC)',
  section: 'IT252',
  githubUsername: 'Fieryyyyyyy',
  repoUrl: 'https://github.com/Fieryyyyyyy/mercado-midterm-webprog',
  schoolEmail: 'efmercado@student.apc.edu.ph',
  phone: '+639932019341',
  location: 'Metro Manila, Philippines',
  heroSummary:
    'I am a 2nd-year BSIT student at Asia Pacific College (IT252) building my foundation in Python, web development, relational databases, and Linux while learning step by step.',
  aboutSummary:
    'Currently focused on growing my skills in Python and web development rather than rushing into professional developer roles. I enjoy hands-on practice, building small projects, and keeping track of what I learn along the way.',
  goal: 'Master Python and Web Development within a year',
}

export const skillCategories = [
  {
    title: 'Programming & Scripting',
    items: [
      { name: 'Python', level: 'Basics' },
      { name: 'JavaScript (ES6+)', level: 'Beginner' },
      { name: 'Power Automate (RPA)', level: 'Basics' },
    ],
  },
  {
    title: 'Web & Databases',
    items: [
      { name: 'HTML & CSS', level: 'Mid' },
      { name: 'React & Vite', level: 'Beginner' },
      { name: 'Tailwind CSS', level: 'Beginner' },
      { name: 'MySQL & Relational Databases', level: 'Mid' },
    ],
  },
  {
    title: 'Systems, Cloud & Tools',
    items: [
      { name: 'Linux & CLI Basics', level: 'Beginner' },
      { name: 'Git & GitHub', level: 'Beginner' },
      { name: 'Azure Student Portal Basics', level: 'Beginner' },
      { name: 'VS Code', level: 'Mid' },
    ],
  },
]

export const projectsData = [
  {
    id: 'subj-1',
    title: 'SideQuest (USERDES and WEBPROG Versions)',
    category: 'Subject Project',
    course: 'USERDES & WEBPROG',
    files: 'SideQuest.html, SideQuest (1).html, SideQuest Bootstrap.html',
    description:
      'Habit, task, and focus companion web app built in two versions: a standalone HTML, CSS, and JavaScript version for USERDES, and a Bootstrap version for WEBPROG, featuring daily habits, project deliverables, a Pomodoro timer, XP and Quest Coins rewards, a Self-Care Shop, task modals, and settings.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'subj-2',
    title: 'Daily Expense Tracker',
    category: 'Subject Project',
    course: 'WEBPROG',
    files: 'daily-expense-tracker/index.html, daily-expense-tracker/script.js',
    description:
      'WEBPROG web project used to record and organize everyday spending entries.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'subj-3',
    title: "Mercado's BLOG",
    category: 'Subject Project',
    course: 'WEBPROG',
    files: 'home.html, articles.html, about.html, style.css',
    description:
      'WEBPROG web project built with a CSS Grid and mobile-friendly layout across home, articles, and about views for publishing posts and personal updates.',
    tech: ['HTML', 'CSS'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'subj-4',
    title: 'MOBPROG React App (IT252)',
    category: 'Subject Project',
    course: 'MOBPROG (IT252)',
    files: 'MOBPROG-IT252-react-w3schools-main.zip',
    description:
      'React web project built for MOBPROG (IT252) featuring pages, reusable components, a gallery, a contact form, modal views, theme context, and stylesheets.',
    tech: ['React', 'CSS', 'SCSS'],
    repoUrl: 'https://github.com/APC-elijahmercado/MOBPROG-IT252-react-w3schools/tree/main',
    demoUrl: '',
  },
  {
    id: 'subj-5',
    title: 'Study Session Tracker (DASTRUC Final Project)',
    category: 'Subject Project',
    course: 'DASTRUC',
    files: 'finals.py',
    description:
      'Python terminal program built for DASTRUC that logs study sessions, tracks total study minutes per subject, and sorts subject summaries using bubble sort.',
    tech: ['Python'],
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'pers-1',
    title: 'Terminal Calculator and Temperature Converter',
    category: 'Personal Project',
    course: 'Personal Python Script',
    files: 'calculatorAndTempConverter.py',
    description:
      'Personal Python terminal script that runs a loop for addition, subtraction, multiplication, and division (including division-by-zero handling), plus Celsius and Fahrenheit temperature conversion.',
    tech: ['Python'],
    repoUrl: '',
    demoUrl: '',
  },
]

export const certificatesData = [
  {
    id: 'cert-1',
    title: 'Excel Essential Training (Microsoft 365)',
    issuer: 'LinkedIn Learning',
    date: 'Sep 02, 2025',
    category: 'IT & Productivity',
    credentialId: 'beffd1bdd5878ec3571d8d42bb0a45a52230d2bebdc052c81563e29bc607ec11',
    file: './assets/CertificateOfCompletion_Excel Essential Training Microsoft 365.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Microsoft Excel.',
  },
  {
    id: 'cert-2',
    title: 'Python for Non-Programmers',
    issuer: 'LinkedIn Learning',
    date: 'Oct 06, 2025',
    category: 'Python & Coding',
    credentialId: '87c5f1018bae135db63578843d24f52321a51c053f51c0052fe5b9a2e8ac1d23',
    file: './assets/CertificateOfCompletion_Python for NonProgrammers.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Python (Programming Language).',
  },
  {
    id: 'cert-3',
    title: 'Learning Python',
    issuer: 'LinkedIn Learning',
    date: 'Oct 16, 2025',
    category: 'Python & Coding',
    credentialId: '200991df6ddelc3400949e15e01b415648f51e3bcd4f6cbcc51bfaa80e060cad',
    file: './assets/CertificateOfCompletion_Learning Python.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Python (Programming Language).',
  },
  {
    id: 'cert-4',
    title: 'Introduction to Linux (LFS101)',
    issuer: 'The Linux Foundation',
    date: 'Dec 15, 2025',
    category: 'IT & Productivity',
    credentialId: 'LF-k4mp2yhfgx',
    file: './assets/elijah-roman-mercado-5df37855-d6da-42c3-b4ec-8c95cc67437f-certificate.pdf',
    notes: 'Completed by Elijah Roman Mercado.',
  },
  {
    id: 'cert-5',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    date: '19 Mar 2026',
    category: 'IT & Productivity',
    credentialId: '',
    file: './assets/Certificate 1.pdf',
    notes: 'Awarded to Elijah Mercado.',
  },
  {
    id: 'cert-6',
    title: 'Exploring Networking with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    date: '20 Mar 2026',
    category: 'IT & Productivity',
    credentialId: '',
    file: './assets/Certificate 2.pdf',
    notes: 'Awarded to Elijah Mercado.',
  },
  {
    id: 'cert-7',
    title: 'Get Ready for Your Coding Interview',
    issuer: 'LinkedIn Learning',
    date: 'Apr 12, 2026',
    category: 'Python & Coding',
    credentialId: '203f19700aebca06ce2dd99fb17effcb05ead1524cc47086a6b57b4f3d57aa84',
    file: './assets/CertificateOfCompletion_Get Ready for Your Coding Interview.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Interview Preparation, Career Management, Tech Career Skills.',
  },
  {
    id: 'cert-8',
    title: 'Python Data Structures: Linked Lists',
    issuer: 'LinkedIn Learning',
    date: 'Apr 19, 2026',
    category: 'Python & Coding',
    credentialId: 'bc481c42901deb465b65193d07300d57e3a4059669b2ce27e265ae4c99fc03f6',
    file: './assets/CertificateOfCompletion_Python Data Structures Linked Lists.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Data Structures, Python (Programming Language).',
  },
  {
    id: 'cert-9',
    title: 'Python Data Structures: Stacks, Deques, and Queues',
    issuer: 'LinkedIn Learning',
    date: 'Apr 29, 2026',
    category: 'Python & Coding',
    credentialId: '7e85d2ae4a488fb38c784dfb1087152c69l1ee3519fb3e9ebf17c3d8e5d33e8al',
    file: './assets/CertificateOfCompletion_Python Data Structures Stacks Deques and Queues.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Data Structures, Python (Programming Language).',
  },
  {
    id: 'cert-10',
    title: 'Python: Recursion',
    issuer: 'LinkedIn Learning',
    date: 'May 10, 2026',
    category: 'Python & Coding',
    credentialId: '9539b67756eef3b34ce2074a6451265a36d814076915a0e09d8alddb40d4a732',
    file: './assets/CertificateOfCompletion_Python Recursion.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Programming, Python (Programming Language).',
  },
  {
    id: 'cert-11',
    title: 'Python Data Structures: Trees',
    issuer: 'LinkedIn Learning',
    date: 'May 13, 2026',
    category: 'Python & Coding',
    credentialId: 'bdd7d6854fa10fe97a3e83ddabd3b6829cd6636f6640dba8c07eladadbe3af35',
    file: './assets/CertificateOfCompletion_Python Data Structures  Trees.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Data Structures, Python (Programming Language).',
  },
  {
    id: 'cert-12',
    title: 'HTML, CSS, and JavaScript: Building the Web',
    issuer: 'LinkedIn Learning',
    date: 'Nov 15, 2026',
    category: 'Web & Cloud',
    credentialId: '0aff6de1653999dd9659275f766a28b99f8f0bd27b92d818731996b2c8ccd057',
    file: './assets/CertificateOfCompletion_HTML CSS and JavaScript Building the Web.pdf',
    notes: 'Completed by Elijah Roman Mercado. Top skills: Web Development, Cascading Style Sheets (CSS), HTML.',
  },
  {
    id: 'cert-13',
    title: 'Introduction to Python',
    issuer: 'DataCamp',
    date: '2026',
    category: 'Python & Coding',
    credentialId: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/d42b9fb2f380dd44f2a97fcabc9ca5ec277881dc',
    file: '',
    notes: 'Completed by Elijah Mercado (4 hr, 3,900 XP) on DataCamp.',
  },
  {
    id: 'cert-14',
    title: 'Introduction to Java',
    issuer: 'DataCamp',
    date: '2026',
    category: 'Python & Coding',
    credentialId: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/dede6d216902c49eb1fef63b9a97c4ef620ea7a7',
    file: '',
    notes: 'Completed by Elijah Mercado on DataCamp.',
  },
  {
    id: 'cert-15',
    title: 'Introduction to Python for Developers',
    issuer: 'DataCamp',
    date: '2026',
    category: 'Python & Coding',
    credentialId: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/54e5b7fda7d26d4014f1db88b97aa2b87fd90b29',
    file: '',
    notes: 'Completed by Elijah Mercado on DataCamp.',
  },
]

export const galleryData = [
  {
    id: 'gal-1',
    title: 'Me and Friends 1',
    image: auditoriumSelfieImg,
  },
  {
    id: 'gal-2',
    title: 'Me and Friends 2',
    image: socitWeekImg,
  },
  {
    id: 'gal-3',
    title: 'Me eating food',
    image: eatingImg,
  },
  {
    id: 'gal-4',
    title: 'Me and Strong Woman',
    image: meAndHerImg,
  },
  {
    id: 'gal-5',
    title: 'Persona Plushies',
    image: personaPlushieImg,
  },
  {
    id: 'gal-6',
    title: 'Photobooth of Me and Strong Woman',
    image: photoboothImg,
  },
]