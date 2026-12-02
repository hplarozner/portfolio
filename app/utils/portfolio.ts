// Edit this file to change everything on the site.
export const profile = {
  name: 'Ralph Renzo B. Babali',
  role: 'Full-stack Web Developer',
  location: 'Makati City, Philippines',
  avatar: '/unnamed.png', // e.g. '/avatar.jpg' (put the file in /public)
  email: 'itsralphdev@gmail.com',
  intro: 'I build web apps end to end, from the database and auth layer to the interface, and I run my own servers.',
  about: [
    "I'm a full-stack web developer working across Vue, Nuxt, Node and MongoDB, building and shipping applications from frontend to deployment.",
    "I also help build and maintain the infrastructure our applications run on: a Proxmox cluster, a segmented pfSense network and public services exposed securely through Cloudflare Tunnel.",
    "I'm continuously exploring new technologies, including AI integration and automation, to find better ways to build, improve, and maintain software."
  ],
  socials: [
    { label: 'GitHub', icon: 'i-lucide-github', to: 'https://github.com/hplarozner' },
    // { label: 'LinkedIn', icon: 'i-lucide-linkedin', to: 'https://linkedin.com/in/your-handle' },
    { label: 'Email', icon: 'i-lucide-mail', to: 'mailto:itsralphdev@gmail.com' }
  ]
}

export const nav = [
  { label: 'About', to: '/', icon: 'i-lucide-user' },
  { label: 'Projects', to: '/projects', icon: 'i-lucide-folder-kanban' },
  // { label: 'Blog', to: '/blog', icon: 'i-lucide-pen-line' },
  { label: 'Certificates', to: '/certificates', icon: 'i-lucide-award' },
  { label: 'Resume', to: '/resume', icon: 'i-lucide-file-text' }
]

export const projects = [
  {
    title: 'Homelab on Proxmox',
    description: 'Self-hosted virtualization setup: VMs, containers, VLAN-based networking and a custom rack build.',
    tags: ['Proxmox', 'Networking', 'Linux'],
    links: {
      // demo: '', source: '#'
    },
    featured: true
  },
  {
    title: 'Mail Service (Email Microservice)',
    description: 'A standalone email microservice that keeps SMTP delivery out of the main backend. Apps send emails through a secured REST API, jobs are queued in Redis, and a separate worker delivers them through any SMTP provider with automatic retries, rate limiting, and idempotency keys to prevent duplicate sends.',
    tags: ['TypeScript', 'Express', 'BullMQ', 'Redis', 'Nodemailer', 'Docker'],
    links: { demo: '#', source: 'https://github.com/hplarozner/mail-service' },
    featured: false
  },
  {
    title: 'URL Shortener',
    description: 'A full-stack link shortener. Paste a long URL, get a short link with one-click copy, and redirects backed by Redis. Supports custom aliases and link expiry through the API.',
    tags: ['Vue', 'Nuxt UI', 'TypeScript', 'Express', 'Redis'],
    links: { demo: '#', source: 'https://github.com/hplarozner/url-shortener' },
    featured: false
  },
  {
    title: 'GitHub User Search',
    description: 'A full-stack app for searching GitHub users by username. A Vue 3 and Vuetify frontend calls an Express API that queries the GitHub Search API through Octokit, with input validation, pagination support, and rate-limit handling.',
    tags: ['Vue', 'Vuetify', 'TypeScript', 'Express', 'Octokit'],
    links: { source: 'https://github.com/hplarozner/github-user-search' },
    featured: false
  },
  // {
  //   title: 'Auth starter',
  //   description: 'A Next.js starter with better-auth and MongoDB for email and social sign-in.',
  //   tags: ['Next.js', 'better-auth', 'MongoDB'],
  //   links: { demo: '', source: '#' },
  //   featured: false
  // }
]

// export const posts = [
//   { title: 'Setting up Proxmox for a small homelab', date: '2026-10-02', summary: 'Hardware choices, storage layout and the first VMs worth creating.' },
//   { title: 'Adding better-auth to a Next.js app', date: '2026-08-14', summary: 'Sessions, providers and MongoDB, step by step.' },
//   { title: 'Lessons from building a thesis project as a web app', date: '2026-06-21', summary: 'What I would scope differently the second time.' }
// ]

export const experience = [
  {
    role: 'Software Developer',
    org: 'Southern Convergence',
    period: '2021 – Present',
    points: [
      'Built and shipped full-stack features across the MERN stack.',
      'Set up and maintain self-hosted servers, including Proxmox.'
    ]
  },
]

export const education = [
  { degree: 'BS in Information Technology', org: 'Samar College', period: '2017 – 2021' }
]

export interface Certificate {
  title: string
  image: string // file in /public/certificates
  issuer?: string // e.g. 'Docker', 'Anthropic'
  date?: string // ISO date, e.g. '2026-06-01'
  credentialId?: string
  url?: string // link to verify the credential
  skills?: string[]
}

// Add issuer, date, url and skills to each entry as you like; only title and image are required.
export const certificates: Certificate[] = [
  { title: 'Claude Code 101', issuer: 'Anthropic', image: '/certificates/claude-code.jpg' },
  { title: 'Claude 101', issuer: 'Anthropic', image: '/certificates/claude101.jpg' },
  { title: 'Learning Docker Compose', issuer: 'LinkedIn Learning', image: '/certificates/docker-compose.jpg' },
  { title: 'Docker Foundations Professional Certificate', issuer: 'LinkedIn Learning', image: '/certificates/docker-prof-cert.jpg' },
  { title: 'Docker: Your First Project', issuer: 'LinkedIn Learning', image: '/certificates/docker.jpg' },
  { title: 'ISC2 Certified in Cybersecurity (CC) Cert Prep', issuer: 'LinkedIn Learning', image: '/certificates/isc2.jpg' },
  { title: 'Learning Docker', issuer: 'LinkedIn Learning', image: '/certificates/learning-docker.jpg' },
  { title: 'Node.js: All You Need to Know with Practical Project', issuer: 'Udemy', image: '/certificates/node-js.jpg' },
  { title: 'Prompt Engineering', image: '/certificates/prompt%20engineering.jpg' },
  { title: 'Proxmox', image: '/certificates/proxmox.jpg' },
  { title: 'Python', issuer: 'Great Learning', image: '/certificates/python.jpg' },
  { title: 'Software Development', image: '/certificates/sofware-developement.jpg' },
]

export const skills = [
  'TypeScript', 'Vue', 'Nuxt', 'Node.js', 'MongoDB', 'Proxmox', 'Docker',
]

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}