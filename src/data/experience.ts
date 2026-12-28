import type { ExperienceItem } from '../types/profile'

const experience: ExperienceItem[] = [
  {
    title: 'Fullstack Developer',
    company: 'DEVTECH - group.one',
    period: 'Jun 2024 – present',
    description:
      'I work at Devtech on the group.one hosting customer portal. group.one sells hosting and related services to customers across Europe.',
    details:
      'The portal covers shared hosting, VPS, and one-click app installs.',
    responsibilities:
      'I work with Plesk, DirectAdmin, and cPanel, plus domains, email, and the CRM.',
    technologies: 'Vue, PHP, Inertia.js, Kubernetes, Grafana, MySQL, Plesk, DirectAdmin, cPanel, CRM systems',
  },
  {
    title: 'React Developer - Real Estate Experience Software',
    company: 'Levi9 | HQO',
    period: 'Dec 2023 – May 2024',
    description:
      'I led frontend work on a smart home app that talks to Ecobee thermostats and Lutron devices.',
    responsibilities:
      'I built the React UI and wrote Jest tests.',
    technologies: 'React, Jest, Microservices, Ecobee API, Lutron API, Smart Home Integration',
  },
  {
    title: 'React / Next.js Developer',
    company: 'Levi9 | Talpa Publishing',
    period: 'Jan 2023 – Oct 2023',
    description:
      'I worked on Kijk.nl as a React and Next.js developer.',
    details:
      'I added features, wrote Jest tests, and updated the React and Next.js stack.',
    technologies: 'React, Next.js, Jest, End-to-end Testing, Modern JavaScript, AWS',
  },
  {
    title: 'PHP Software Developer - GetOfficeApp',
    company: 'Levi9 | HQO',
    period: 'Sep 2021 – Dec 2022',
    description:
      'I worked on GetOfficeApp for office booking.',
    details:
      'I integrated Google Workspace, Topdesk, and Microsoft Exchange.',
    responsibilities: 'I managed the AWS environment, handled deployments, and kept ISO 27001 requirements.',
    technologies: 'PHP, Laravel, AWS, Google Workspace API, Microsoft Exchange, MySQL, Redis, Docker',
  },
  {
    title: 'PHP Software Developer',
    company: 'Orange Hill Development',
    period: 'Sep 2020 – Sep 2021',
    description:
      "I built sites on the company's PhotonCMS.",
    responsibilities:
      'I wrote APIs for mobile apps.',
    projects:
      'Projects included mtel.at, sportske.net, and mtel.global, plus work on PhotonCMS.',
    technologies:
      'PHP, MySQL, Vue, jQuery, Git, CloudFlare, Laravel, Laravel Forge, HTML, CSS, JS, Bootstrap, PhotonCMS',
  },
  {
    title: 'PHP Software Developer',
    company: 'MediaWorks d.o.o',
    period: 'Apr 2016 – Sep 2020',
    description:
      'I developed the MediaWorks platform used by clients such as Radio Television of Serbia.',
    achievements:
      'One change made the system 90% faster. The new system added modular design and instant app updates.',
    projects:
      'Android and iOS apps, news sites, and a paper news reader for Radio Televizija Srbije, Hanza Media, Politika, Insajder.net, SAT Plus, LKL Basketball, Cork City FC, and SEHA League.',
    technologies:
      'HTML, CSS, JS, Bootstrap, jQuery, PHP, MySQL, Nginx, Apache, Redis, Ubuntu server, Git, Firebase, Android, iOS',
  },
]

export default experience
