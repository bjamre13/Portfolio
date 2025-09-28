export type Project = {
  id: string;
  title: string;
  period?: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
};

/*const projects: Project[] = [
  {
    id: 'entry-mgmt',
    title: 'Automated Entry Management with Suspicious Person Tracking',
    period: 'Dec 2024 - Mar 2025',
    description: 'Facial recognition system using ArcFace and Python to identify authorized and suspicious individuals with real-time alerts and monitoring dashboard.',
    tech: ['AI', 'ArcFace', 'Python'],
    github: 'https://github.com/bjamre13/Automated-Entry-Management-with-Suspicious-Person-Tracking'
  },
  {
    id: 'fraud-detection',
    title: 'Online Transaction Fraud Detection System',
    period: 'Oct 2024 - Dec 2024',
    description: 'Deployed an XGBoost model with Streamlit frontend to flag synthetic fraudulent transactions and improve incident response.',
    tech: ['Python', 'Streamlit', 'XGBoost'],
    github: 'https://github.com/bjamre13/Online-Transaction-Fraud-Detection-System'
  },
  {
    id: 'blog-app',
    title: 'Blog Application',
    period: 'July 2023 - Aug 2023',
    description: 'LocalStorage-based blogging platform supporting post creation, editing and deletion with a responsive UI.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/bjamre13/blog-app'
  }
];*/

export const projects = [
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    period: 'Jan 2025 - Mar 2025',
    description: 'React + TypeScript portfolio showcasing projects, skills, and experience with smooth animations.',
    tech: ['React', 'TypeScript', 'CSS', 'Framer Motion'],
    github: 'https://github.com/bjamre13/portfolio'
  },
  {
    id: 'support-ticket-system',
    title: 'Support Ticket Management System',
    period: 'Apr 2025 - May 2025',
    description: 'Full-stack system with role-based dashboards, ticket management, notifications, and file uploads using Java Spring Boot and React.',
    tech: ['Java', 'Spring Boot', 'React', 'TypeScript', 'SQL'],
    github: 'https://github.com/bjamre13/Customer-Support-Ticket-System'
  },
  {
    id: 'blog-app',
    title: 'Blog Application',
    period: 'July 2023 - Aug 2023',
    description: 'LocalStorage-based blogging platform supporting post creation, editing and deletion with a responsive UI.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/bjamre13/blog-app'
  },
  {
    id: 'weather-forecast-app',
    title: 'Weather Forecast App',
    period: 'May 2024 - June 2024',
    description: 'React app fetching weather data via API, with 7-day forecast and temperature unit toggle.',
    tech: ['React', 'CSS', 'API'],
    github: 'https://github.com/bjamre13/weather-forecast-app'
  },
  {
    id: 'automated-entry-system',
    title: 'Automated Entry Management System',
    period: 'Nov 2024 - Jan 2025',
    description: 'Security system with facial recognition, real-time anomaly detection, and monitoring dashboards using OpenCV, ArcFace, and FastAPI.',
    tech: ['Python', 'OpenCV', 'FastAPI', 'Streamlit'],
    github: 'https://github.com/bjamre13/Automated-Entry-Management-with-Suspicious-Person-Tracking'
  }
];


export default projects;
