export const PROFILE = {
  brand: 'SHALEM',
  brandSuffix: '.DEV',
  fullName: 'MARAPAKULA SHALEM RAJU',
  firstPart: 'MARAPAKULA',
  highlightPart: 'SHALEM RAJU',
  role: 'Full Stack Developer',
  taglines: ['Full Stack Developer', 'Web Developer', 'Software Developer'],
  availability: 'AVAILABLE FOR INTERNSHIPS',
  heroDescription:
    'I’m a Computer Science Engineering student passionate about building modern, responsive, and user-friendly full stack web applications with React, JavaScript, Node.js, and MySQL.',
  locationShort: 'Macherla, Andhra Pradesh',
  locationFull: 'Macherla, Narasaraopet, Andhra Pradesh, India',
  email: 'shalemmarapakula96@gmail.com',
  phone: '+91 7816041108',
  phoneHref: '+917816041108',
  linkedinUrl: 'https://www.linkedin.com/in/shalem-marapakula-62150a316',
  // Real GitHub profile URL:
  githubUrl: 'https://github.com/SHALEMMARAPAKULA',
  languagesKnown: ['Telugu', 'English'],
  resumeUrl: '/resume.html',
};

export const HIGHLIGHTS = [
  {
    key: 'education',
    label: 'Education',
    title: 'B.Tech CSE',
    sub: 'CGPA 8.02 • May 2028',
    color: 'icon-purple',
  },
  {
    key: 'interest',
    label: 'Specialization',
    title: 'Full Stack Developer',
    sub: 'React, Node.js & MySQL',
    color: 'icon-violet',
  },
  {
    key: 'goal',
    label: 'Career Goal',
    title: 'Software Development',
    sub: 'Open to Internships',
    color: 'icon-cyan',
  },
];

export const SKILL_CATEGORIES = [
  {
    key: 'languages',
    title: 'Programming Languages',
    items: 'Python • JavaScript • Java • C',
    color: 'icon-purple',
  },
  {
    key: 'frontend',
    title: 'Frontend Development',
    items: 'HTML • CSS • React.js',
    color: 'icon-cyan',
  },
  {
    key: 'backend',
    title: 'Backend Development',
    items: 'Node.js • Express.js',
    color: 'icon-purple',
  },
  {
    key: 'databases',
    title: 'Databases',
    items: 'MySQL',
    color: 'icon-cyan',
  },
  {
    key: 'tools',
    title: 'Tools',
    items: 'Windows • MS Office',
    color: 'icon-purple',
  },
];

export const PROFICIENCY = [
  { label: 'Advanced', level: 'level-adv', skills: ['Python', 'HTML', 'CSS'] },
  { label: 'Intermediate', level: 'level-int', skills: ['JavaScript', 'Java'] },
  { label: 'Basic', level: 'level-basic', skills: ['C'] },
  { label: 'Tools', level: 'level-tools', skills: ['Windows', 'MS Office'] },
];

export const PROJECTS = [
  {
    id: 'anu-pickles',
    title: 'Anu Pickles – Home Foods',
    role: 'Full Stack Developer',
    period: 'Live Project',
    fullPeriod: 'Full Stack E-Commerce',
    badgeClass: 'badge-live',
    image: '/images/project-anu-pickles.jpg',
    alt: 'Preview mockup of Anu Pickles Home Foods e-commerce web application',
    githubUrl: 'https://github.com/SHALEMMARAPAKULA/Anu-Home-Foods',
    liveUrl: 'https://anu-home-foods-p8ud.vercel.app/',
    shortDesc:
      'Full-stack online storefront for authentic homemade Andhra pickles and foods with catalog filtering, cart, wishlist, auth, and checkout.',
    summary:
      'A full-stack e-commerce web application built for browsing and ordering homemade Andhra pickles and foods, pairing a responsive React storefront with a modular Node.js and Express.js REST API.',
    highlights: [
      'Built the customer-facing React.js frontend with product discovery, category filtering, detailed product views, cart, and wishlist flows.',
      'Developed modular Node.js & Express.js REST API routes and controllers for products, orders, and user authentication.',
      'Implemented user login/registration and end-to-end checkout and order management workflows.',
      'Designed an appetizing, responsive storefront tailored for smooth browsing on desktop and mobile devices.',
    ],
    tags: [
      { label: 'React', cls: 'tag-react' },
      { label: 'Node.js', cls: 'tag-node' },
      { label: 'Express.js', cls: 'tag-express' },
      { label: 'JavaScript', cls: 'tag-js' },
    ],
  },
  {
    id: 'resumy',
    title: 'Resumy – Online Resume Builder',
    role: 'Full Stack Developer',
    period: 'Mar – May 2026',
    fullPeriod: 'March 2026 – May 2026',
    badgeClass: '',
    image: '/images/project-resumy.jpg',
    alt: 'Preview mockup of Resumy Online Resume Builder web application',
    shortDesc:
      'Create, edit, and manage professional resumes with a clean, responsive interface and database integration.',
    summary:
      'A full-stack resume-building web application that enables users to create, edit, organize, and manage professional resumes through a clean, responsive interface backed by database integration.',
    highlights: [
      'Worked as a Full Stack Developer using HTML, CSS, JavaScript, Node.js, and database integration.',
      'Designed user-friendly pages for creating, editing, and managing resume details seamlessly.',
      'Built a clean, responsive interface that adapts smoothly across desktop and mobile screens.',
      'Implemented database connectivity to reliably store user information and resume updates.',
    ],
    tags: [
      { label: 'HTML', cls: 'tag-html' },
      { label: 'CSS', cls: 'tag-css' },
      { label: 'JavaScript', cls: 'tag-js' },
      { label: 'Node.js', cls: 'tag-node' },
    ],
  },
  {
    id: 'ridex',
    title: 'RideX – Ride Sharing Website',
    role: 'Front-End Developer',
    period: 'Mar – Apr 2026',
    fullPeriod: 'March 2026 – April 2026',
    badgeClass: '',
    image: '/images/project-ridex.jpg',
    alt: 'Preview mockup of RideX Ride Sharing Website',
    shortDesc:
      'Book rides easily with a simple, intuitive interface crafted for smooth cross-device navigation and UX.',
    summary:
      'An academic web application designed for booking rides effortlessly with a streamlined, intuitive user experience and responsive cross-device layouts.',
    highlights: [
      'Worked as a Front-End Developer for an academic ride-sharing web application project.',
      'Built responsive, user-friendly web pages using HTML, CSS, and JavaScript.',
      'Improved navigation, visual hierarchy, layout clarity, and overall user experience across devices.',
      'Structured modular front-end components for intuitive pickup and ride discovery flows.',
    ],
    tags: [
      { label: 'HTML', cls: 'tag-html' },
      { label: 'CSS', cls: 'tag-css' },
      { label: 'JavaScript', cls: 'tag-js' },
      { label: 'Node.js', cls: 'tag-node' },
    ],
  },
  {
    id: 'hemogo',
    title: 'HemoGo – Smart Emergency Blood Donor Network',
    role: 'Full Stack Developer',
    period: 'In Progress',
    fullPeriod: 'In Progress',
    badgeClass: 'badge-concept',
    image: '/images/project-hemogo.jpg',
    alt: 'Preview mockup of HemoGo Smart Emergency Blood Donor Network',
    shortDesc:
      'Connect patients with nearby verified blood donors quickly during medical emergencies.',
    summary:
      'A full-stack healthcare web platform concept focused on connecting patients and hospitals with nearby available blood donors quickly during critical emergencies.',
    highlights: [
      'Planned full-stack architecture using React.js on the frontend with Node.js/Express APIs and MySQL.',
      'Designed fast blood-group search and location-aware donor matching for urgent requests.',
      'Focused on high-trust, accessible UI patterns so patients can act quickly under stress.',
      'Includes donor availability status and contact request workflows.',
    ],
    tags: [
      { label: 'React', cls: 'tag-react' },
      { label: 'Node.js', cls: 'tag-node' },
      { label: 'MySQL', cls: 'tag-mysql' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech – Vignan’s Lara Institute of Technology & Science',
    branch: 'Computer Science Engineering',
    date: 'Expected: May 2028',
    score: 'CGPA: 8.02',
  },
  {
    degree: 'Diploma – MVR College of Engineering & Technology',
    branch: 'Computer Engineering',
    date: 'Graduated: May 2024',
    score: '85.4%',
  },
];

export const CERTIFICATIONS = [
  {
    key: 'html',
    title: 'HTML5',
    issuer: 'Great Learning',
  },
  {
    key: 'internship',
    title: 'Web Development',
    issuer: 'Internship – CodSoft',
  },
  {
    key: 'fullstack',
    title: 'Full Stack Focus',
    issuer: 'React • Node.js • MySQL',
  },
];
