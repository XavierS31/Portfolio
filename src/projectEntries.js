import knightFinder1 from './projects_images/knightfinder/kf1.jpg'

const projectAssets = import.meta.glob('./assets/Projects/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

const gallery = (title, folder) => Object.entries(projectAssets)
  .filter(([path]) => path.includes(`/Projects/${folder}/`))
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, src], index) => ({
    src,
    alt: `${title} project screenshot ${index + 1}`,
    caption: `${title} // ${path.split('/').pop().replace(/\.[^.]+$/, '')}`,
  }))
export const projects = [
  {
    title: 'POWERTRAIN',
    category: ['EMBEDDED','AI & SYSTEMS'],
    purpose: 'UCF SHPE FALL 2026 COMPETITION — 1ST PLACE POSITION',
    date: 'AUGUST 2025 – NOVEMBER 2025',
    types: ['EMBEDDED', 'HARDWARE','C++','ESP32', 'PYTHON','PYTORCH','PANDAS','SENSORS', 'SOLDERING'],
    color: 'bg-emerald-400',
    pictures: [],
    githubUrl: 'https://github.com/XavierS31/PowerTrain-AI',
    liveUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7401747250278039552/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE_86EEBE4Qm2lxlEZ5YDFsyaVqGS-w7azc',
    details: [
      'Led a cross-functional team of 6 engineering students to develop a ESP32 RC autonomous car while implementing feedback, suggestions, and direct criticism from competition coordinators',
      'Developed C and C++ firmware for real-time multi-sensor data acquisition, interfacing with peripherals and sensors via I2C and SPI to ensure data collection in a RTOS environment.',
      'Engineered a custom Python neural network using PyTorch to categorize autonomous driving behaviors, resulting in reduced battery wear, which extended driving times by 2-3x with 90% accuracy.',
      'Troubleshooted hardwareÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“software integration of our custom schematics, using oscilloscopes and multimeters, resolvingcircuit stability and improving sensor data reading, which were reported to GitHub teamÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢s repository.',
    ],
  },

  {
    title: 'HERMES',
    category: ['AI & SYSTEMS','FULL STACK'],
    purpose: 'HACKUSF 2026 24-HOUR HACKATHON',
    date: 'MARCH 2026',
    types: ['AI','Python','Flask','Gemini LLM','Google ADK', 'React','JavaScript', 'HTML', 'CSS',],
    color: 'bg-purple-300',
    // Add real project screenshots and destinations here as they become available.
    pictures: [],
    githubUrl: 'https://github.com/XavierS31/hermes',
    liveUrl: null,
    details: [
      'Built an hurricane simulation and testing platform for Tampa Bay, FL using React, JavaScript, HTML, CSS to test AI capabilities in evacuation procedures withing a team of 3 people.',
      'Engineered and AI agent to agent orchestration using Gemini LLM through Python, Flask, and Google ADK with the task of saving as many civilians from simulated custom hurricane scenarios.',
      'Developed more than 100+ AI agents to simulate the civilians for the cities, acting with their own behaviors and receiving instructions from agentic orchestration through RESTful APIs.',
    ],
  },

  {
    title: 'SCUDERIA SHPE',
    category: ['EMBEDDED','AI & SYSTEMS'],
    purpose: 'UCF FIRST AI RACER GRAND PRIX 2026',
    date: 'JANUARY 2026 – APRIL 2026',
    types: ['Lidar','Embedded','Hardware','Raspberry Pi','C++','Linux', 'ROS','Ubuntu', 'Python',],
    color: 'bg-purple-300',
    // Add real project screenshots and destinations here as they become available.
    pictures: [],
    githubUrl: null,
    liveUrl: 'https://www.linkedin.com/posts/johan-soto-baron-214230386_ucf-mechanicalengineering-solidworks-ugcPost-7459790785119498240-PfIX/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE_86EEBE4Qm2lxlEZ5YDFsyaVqGS-w7azc',
    details: [
      'Led the development of a Lidar autonomous driving racing car within a cross-functional team, in which we implemented weekly criticism and direction for faster driving from project stakeholders.',
      'Engineered C and C++ Firmware for car motors and Python autonomous driving algorithms with real time Lidar data within a Linux, Ubuntu, and ROS environment for a Raspberry Pi on the vehicle.',
      'Debugged hardware and software issues with oscilloscopes and multimeters, ensuring correct hardware and circuit implementation for car motors, motor controllers, custom PCB, Lidar, and Raspberry Pi.',
      'Managed project budget through MS Office Excel and project development with Git, GitHub, and MS Office Word, resulting in the lowest budget with a complete project execution for the race competition',
    ],
  },

  {
    title: 'SEE ME SAFE',
    category: ['EMBEDDED','AI & SYSTEMS','FULL STACK'],
    purpose: 'HACKABULL 2026 24-HOUR HACKATHON',
    date: 'APRIL 2026',
    types: ['HARDWARE', 'EMBEDDED', 'C++', 'ESP32','PYTHON','FLASK','POSTGRESQL', 'REACT','JAVASCRIPT','HTML','CSS'],
    color: 'bg-rose-400',
    pictures: [],
    githubUrl: 'https://github.com/XavierS31/Hackabull1',
    liveUrl: null,
    details: [
      'Developed a hardware-software environment for elder people using React, TypeScript, Python and embedded C++ with the goal of taking care of disabilities, danger scenarios and overall wellness.',
      'Architected an application video data pipeline using Python Flask RESTful APIs, to store recorded footage on a PostgreSQL database after getting processed by Gemini LLM for more video details.',
      'Developed a hardware-software environment for elderly people using two ESP32 with I2C, UART, and SPI sensors with Embedded C and C++ firmware in an RTOS environment, tracking their disability issues and reporting their behavior',
      'Led the development of a group of 4 students during 24 hours, in which we had coding sprints followed by peer reviewand criticism for improvement and debugging using Git and GitHub.',
    ],
  },
  {
    title: 'KNIGHT LIFE',
    category: 'FULL STACK',
    purpose: 'KNIGHT HACKS SPRING SEMESTER 2026 PROJECT LAUNCH',
    date: 'JANUARY 2026 – APRIL 2026',
    types: ['FULL-STACK', 'REACT', 'TYPESCRIPT', 'SQL','PYTHON','BEAUTIFULSOUP'],
    color: 'bg-cyan-400',
    pictures: [],
    githubUrl: 'https://github.com/SimonOcampo/knightlife',
    liveUrl: 'https://knightlifeucf.vercel.app/',
    details: [
      'Built an ecosystem platform for all Registered Social Organizations (RSO) at UCF using React, TypeScript, HTML, CSS resulting in positive peer student and RSO feedback.',
      'Engineered a daily scraping pipeline for Instagram and Facebook, using Python BeautfulSoup, Saving the RSOÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢s event and information data through RESTful APIs on a SQL Database.',
      'Stored event data in a SQL database and exposed it through REST APIs.',
      'Attended Biweekly tracking sessions with project stakeholders to receive direction and feedback in the process of developing our app, resulting in more efficient team merging code processes',
    ],
  },
  {
    title: 'KNIGHT LAB',
    category: 'FULL STACK',
    purpose: '',
    date: 'MARCH 2026 – APRIL 2026',
    types: ['FULL STACK', 'MOBILE DEV','TYPESCRIPT', 'HTML','CSS','EXPRESS','NoSQL', 'MONGODB'],
    color: 'bg-emerald-400',
    pictures: [],
    githubUrl: 'https://github.com/XavierS31/COP-4331-Large-Project',
    liveUrl: null,
    details: [
      'Develop university research platform and research jobs using TypeScript, HTML, CSS, React for connecting University of Central Florida (UCF) students with Faculty for Research lab opportunities.',
      'Protected platform activities only for UCF Students through Express RESTful APIs saving their profiles and actions on a NoSQL MongoDB for anticipated rapid user growth.',
      'Designed the platform data layer around a NoSQL MongoDB architecture for faculty members postings and jobs and students.',
      'Protected platform activities only for UCF Students through Express RESTful APIs saving their rofiles and actions on a NoSQL MongoDB for anticipated rapid user growth.',
    ],
  },
  {
    title: 'LEARNWORLD',
    category: ['FULL STACK','AI & SYSTEMS'],
    purpose: 'KNIGHTHACKS SUMMER 2026HACKATHON',
    date: 'SUMMER 2026',
    types: ['FULL STACK','GEMINI LLM', 'MYSQL','REACT','NEXT.JS','TYPESCRIPT','HTML','CSS','TAILWIND CSS'],
    color: 'bg-CYAN-400',
    pictures: [],
    githubUrl: 'https://github.com/XavierS31/learnworld',
    liveUrl: 'https://learnworld-ruby.vercel.app/',
    details: [
      'Built a gamified CS learning platform with Next.js, React, TypeScript, and Tailwind, implementing interactive algorithm simulations across a 32-skill curriculum.',
      'Integrated Gemini API for state-aware AI tutoring with server-side authentication, schema validation, and offline fallbacks.',
      'Engineered local-first persistence with IndexedDB and automated testing using Vitest and Playwright for progress, XP, and achievements.',
    ],
  },
  {
    title: 'KNIGHTHAVEN',
    category: ['FULL STACK'],
    purpose: 'KNIGHTHACKS FALL 2025 HACKATHON',
    date: 'OCTOBER 2025',
    types: ['FULL STACK', 'PYTHON', 'SQLite','REACT','TYPESCRIPT','JAVASCRIPT','HTML','CSS','TAILWIND CSS','BeautifulSoup'],
    color: 'bg-ROSE-400',
    pictures: [],
    githubUrl: 'https://github.com/thejoshperez/KnightHaven',
    liveUrl: null,
    details: [
      'Built an Auth0 verified UCF unified student platform using ReactJs and Node.js for 36 hour hackathon within a team of 4.',
      'Engineered daily scraping systems with Python and Beautifulsoup for UCF related events and display to students through the platform with TypeScript.',
      'Implemented RESTful APIs for data retrieving of local UCF places from YELP API to stored them in an SQLite database.',
    ],
  },
  {
    title: 'ODDYSSEY',
    category: ['AI & SYSTEMS', 'FULL STACK'],
    purpose: 'SHELLHACKS 2026 · 2ND PLACE, WAYMO TRACK',
    date: 'SEPTEMBER 2026',
    types: ['PYTHON', 'FASTAPI', 'PYDANTIC', 'NEXT.JS', 'TYPESCRIPT', 'MAPBOX GL'],
    color: 'bg-cyan-400',
    pictures: [
      {
        src: projectAssets['./assets/Projects/Oddyssey/market-rankings.jpg'],
        alt: 'ODDyssey ranks candidate metro areas alongside an interactive U.S. map',
      },
      {
        src: projectAssets['./assets/Projects/Oddyssey/fleet-playback.jpg'],
        alt: 'Three-dimensional map of Providence showing simulated vehicles and routes',
      },
      {
        src: projectAssets['./assets/Projects/Oddyssey/fleet-metrics.jpg'],
        alt: 'Fleet simulation dashboard showing completed trips, wait times, and charging metrics',
      },
    ],
    githubUrl: 'https://github.com/SimonOcampo/ShellHacks2026',
    liveUrl: 'https://odd-scout-web.vercel.app/',
    details: [
      'Built a tool with Simón Ocampo Millán and Carlos Rincon during a 36-hour hackathon to compare 20 U.S. metro areas for autonomous EV fleet expansion.',
      'Helped normalize 15 measures from public Census, NOAA, and Department of Energy datasets into an adjustable ranking model that shows the evidence behind each score.',
      'Built 3D Mapbox playback for a reproducible seven-day fleet simulation in Providence. The dashboard shows vehicle movement and reports metrics such as completed rides, wait times, utilization, and charging.',
    ],
  },
  {
    title: 'LENNY ROASTS',
    category: ['AI & SYSTEMS', 'FULL STACK'],
    purpose: 'KNIGHT HACKS IX · HACKATHON JUDGING SIMULATOR',
    date: 'OCTOBER 2026',
    types: ['REACT', 'TYPESCRIPT', 'THREE.JS', 'PYTHON', 'FASTAPI', 'QWEN3', 'NEON'],
    color: 'bg-amber-400',
    pictures: [
      {
        src: projectAssets['./assets/Projects/LennyRoasts/campus.jpg'],
        alt: 'Project pitch form beside a 3D recreation of the UCF Engineering buildings',
      },
      {
        src: projectAssets['./assets/Projects/LennyRoasts/atrium.jpg'],
        alt: 'UCF Engineering atrium with animated competitors and judging report panels',
      },
      {
        src: projectAssets['./assets/Projects/LennyRoasts/awards.jpg'],
        alt: 'Lenny hosts a simulated award ceremony in the Cape Ballroom',
      },
    ],
    githubUrl: 'https://github.com/XavierS31/LennyRoasts',
    liveUrl: 'https://devpost.com/software/lenny-roasts',
    details: [
      'Built a hackathon practice tool where participants submit a written pitch, choose sponsor tracks, and get rubric scores and concrete suggestions before their demo.',
      'Developed the interactive 3D UCF campus in React, TypeScript, and Three.js, including sponsor classrooms, animated competitors in the Engineering atrium, and simulated award ceremonies.',
      'The FastAPI backend runs three validated Qwen3-32B evaluations per category and compares the resulting scores against a fixed field of 106 practice projects stored in Neon.',
    ],
  },
]


projects.find(project => project.title === 'POWERTRAIN').pictures = gallery('POWERTRAIN', 'PowerTrainAI')
projects.find(project => project.title === 'HERMES').pictures = gallery('HERMES', 'Hermes')
projects.find(project => project.title === 'SCUDERIA SHPE').pictures = gallery('SCUDERIA SHPE', 'ScuderiaSHPE')
projects.find(project => project.title === 'SEE ME SAFE').pictures = gallery('SEE ME SAFE', 'SeeMeSafe')
projects.find(project => project.title === 'KNIGHT LIFE').pictures = gallery('KNIGHT LIFE', 'KnightLife')
projects.find(project => project.title === 'LEARNWORLD').pictures = gallery('LEARNWORLD', 'LearnWorld')
projects.find(project => project.title === 'KNIGHTHAVEN').pictures = gallery('KNIGHTHAVEN', 'KnightHaven')
projects.find(project => project.title === 'KNIGHT LAB').pictures = [{ src: knightFinder1, alt: 'KNIGHT LAB project screenshot 1', caption: 'KNIGHT LAB // SCREEN 01' }]
