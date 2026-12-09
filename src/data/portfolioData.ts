export interface BgTheme {
  id: string;
  name: string;
  mode: 'light' | 'dark';
  bg: string;
  panel: string;
  border: string;
  glowA: string;
  glowB: string;
  swatch: string;
}

export const BG_THEMES: BgTheme[] = [
  {
    id: 'daylight',
    name: 'Azure Daylight',
    mode: 'light',
    bg: '#F4F8FC',
    panel: 'rgba(255, 255, 255, 0.86)',
    border: 'rgba(2, 132, 199, 0.18)',
    glowA: 'rgba(14, 165, 233, 0.14)',
    glowB: 'rgba(16, 185, 129, 0.10)',
    swatch: '#F4F8FC',
  },
  {
    id: 'cloud',
    name: 'Pure Cloud',
    mode: 'light',
    bg: '#FAFBFD',
    panel: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(15, 23, 42, 0.12)',
    glowA: 'rgba(56, 189, 248, 0.12)',
    glowB: 'rgba(99, 102, 241, 0.08)',
    swatch: '#FAFBFD',
  },
  {
    id: 'mint',
    name: 'Mint Telemetry',
    mode: 'light',
    bg: '#F2FBF8',
    panel: 'rgba(255, 255, 255, 0.88)',
    border: 'rgba(16, 185, 129, 0.20)',
    glowA: 'rgba(16, 185, 129, 0.14)',
    glowB: 'rgba(14, 165, 233, 0.10)',
    swatch: '#F2FBF8',
  },
  {
    id: 'indigo',
    name: 'Midnight Indigo',
    mode: 'dark',
    bg: '#0B1026',
    panel: 'rgba(18, 25, 56, 0.72)',
    border: 'rgba(56, 189, 248, 0.20)',
    glowA: 'rgba(14, 165, 233, 0.14)',
    glowB: 'rgba(16, 185, 129, 0.10)',
    swatch: '#0B1026',
  },
  {
    id: 'obsidian',
    name: 'Classic Obsidian',
    mode: 'dark',
    bg: '#060913',
    panel: 'rgba(15, 23, 42, 0.70)',
    border: 'rgba(56, 189, 248, 0.16)',
    glowA: 'rgba(14, 165, 233, 0.12)',
    glowB: 'rgba(16, 185, 129, 0.09)',
    swatch: '#060913',
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  filterKey: 'Cloud' | 'Networking' | 'Linux' | 'ITSM' | 'Remote' | 'Security';
  iconName: 'cloud' | 'network' | 'terminal' | 'layers' | 'monitor' | 'shield';
  accent: string;
  spanClass: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status: 'ACTIVE' | 'COMPLETED';
  tag: string;
  tools: string[];
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  code: string;
  featured: boolean;
  description: string;
}

export interface ToastMessage {
  id: number;
  title: string;
  description: string;
  tone: 'cyan' | 'emerald' | 'amber';
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'SACHIN BHATIA',
    displayName: 'Sachin Bhatia',
    headline: 'Cloud Support | Azure | NOC/L1 Support | Linux Networking Monitoring',
    location: 'Noida, Uttar Pradesh (Open to Relocation)',
    email: 'bhatiasachin964@gmail.com',
    phone: '+91 7988370862',
    linkedin: 'https://linkedin.com/in/sachin-work',
    github: 'https://github.com/bhatiasachin964-dot',
    resumeUrl: '/Sachin-Bhatia-Cloud-L1-Support-Resume.pdf',
    summary:
      'Cloud Support Engineer with 2 years of L1 technical support on an enterprise live-broadcast platform: real-time monitoring, incident triage, DNS/DHCP and network troubleshooting, and clear escalation to L2 engineers. Microsoft Azure Administrator (AZ-104) certified, with working knowledge of Linux, Bash, Python and Git, and a cyber security background. Seeking Cloud Support, NOC / L1 or Azure support roles.',
  },
  roles: [
    'Cloud Support Engineer (L1)',
    'Microsoft Azure Administrator (AZ-104)',
    'NOC & Live-Broadcast Monitoring',
    'Linux Networking & Security Specialist',
  ],
  heroStats: [
    { value: 2, prefix: '', suffix: ' Yrs', label: 'L1 Ops', detail: 'Enterprise NOC' },
    { value: 50, prefix: '', suffix: '+', label: 'Vendors', detail: 'Multi-Site Coord' },
    { value: 104, prefix: 'AZ-', suffix: '', label: 'Certified', detail: 'Microsoft Azure' },
  ],
  marqueeRow1: [
    'Microsoft Azure (AZ-104)',
    'Grafana',
    'Prometheus',
    'Linux CLI',
    'TCP/IP',
    'DNS / DHCP',
    'Packet Capture',
    'VPN & Routing',
  ],
  marqueeRow2: [
    'Python',
    'Bash Scripting',
    'Jira Service Desk',
    'HubSpot ITSM',
    'MITRE ATT&CK',
    'OWASP Top 10',
    'Nmap',
    'Burp Suite',
    'Git & GitHub',
  ],
  skillCategories: [
    {
      id: 'cloud-monitoring',
      title: 'Cloud & Monitoring',
      subtitle: 'Azure administration, real-time telemetry & source control',
      filterKey: 'Cloud',
      iconName: 'cloud',
      accent: '#0EA5E9',
      spanClass: 'lg:col-span-3',
      skills: ['Microsoft Azure (AZ-104)', 'Grafana', 'Prometheus', 'Git', 'GitHub'],
    },
    {
      id: 'networking',
      title: 'Networking',
      subtitle: 'Protocol diagnostics, latency triage & packet-level inspection',
      filterKey: 'Networking',
      iconName: 'network',
      accent: '#38BDF8',
      spanClass: 'lg:col-span-3',
      skills: [
        'TCP/IP',
        'DNS',
        'DHCP',
        'HTTP/HTTPS',
        'Routing & Switching',
        'Packet Capture',
        'VPN',
        'Troubleshooting',
      ],
    },
    {
      id: 'linux-scripting',
      title: 'Linux & Scripting',
      subtitle: 'Enterprise Linux diagnostics, shell workflows & log parsing',
      filterKey: 'Linux',
      iconName: 'terminal',
      accent: '#10B981',
      spanClass: 'lg:col-span-2',
      skills: ['Ubuntu', 'CentOS', 'RHEL', 'Bash', 'Python', 'Linux CLI', 'Log Analysis'],
    },
    {
      id: 'operations-itsm',
      title: 'Operations & ITSM',
      subtitle: 'Structured incident lifecycle, RCA & vendor coordination',
      filterKey: 'ITSM',
      iconName: 'layers',
      accent: '#F59E0B',
      spanClass: 'lg:col-span-2',
      skills: [
        'Incident Management',
        'Root Cause Analysis (RCA)',
        'Escalation Reporting',
        'Jira Service Desk',
        'HubSpot',
        'Vendor Management',
      ],
    },
    {
      id: 'remote-support',
      title: 'Remote Support',
      subtitle: 'Multi-channel L1 resolution across distributed endpoints',
      filterKey: 'Remote',
      iconName: 'monitor',
      accent: '#38BDF8',
      spanClass: 'lg:col-span-2',
      skills: [
        'RDP',
        'TeamViewer',
        'AnyDesk',
        'Quick Assist',
        'SSH',
        'VPN',
        'Teams / Zoom Screen Sharing',
      ],
    },
    {
      id: 'security',
      title: 'Security',
      subtitle: 'Threat detection frameworks, vulnerability review & scanning',
      filterKey: 'Security',
      iconName: 'shield',
      accent: '#EF4444',
      spanClass: 'lg:col-span-6',
      skills: ['OWASP Top 10', 'Vulnerability Assessment', 'MITRE ATT&CK', 'Nmap'],
    },
  ] as SkillCategory[],
  experience: [
    {
      id: 'tvu-networks',
      role: 'Cloud Support Engineer (L1 Technical Support)',
      company: 'TVU Networks',
      location: 'Noida',
      period: 'Sep 2024 – Present',
      status: 'ACTIVE',
      tag: 'LIVE BROADCAST NOC',
      tools: [
        'Grafana',
        'Prometheus',
        'Linux CLI',
        'DNS / DHCP',
        'Packet Capture',
        'Jira Service Desk',
        'HubSpot',
        'RDP / SSH / VPN',
      ],
      highlights: [
        'Monitor live video feeds and platform health with Grafana and Prometheus dashboards; detect issues early and escalate to L2 engineers with written incident reports.',
        'Diagnose packet loss, latency and protocol failures, including DNS and DHCP issues, using Linux CLI tools, packet capture and system logs.',
        'Log, triage and track incidents in Jira Service Desk and HubSpot, with severity tagging and root cause notes.',
        'Provide remote support using RDP, TeamViewer, AnyDesk, SSH and VPN; coordinate with 50+ vendors and manage contracts across multiple sites.',
      ],
    },
    {
      id: 'sherlock-forensics',
      role: 'Cyber Security & Digital Forensics Intern',
      company: 'Sherlock Institute of Forensic Science',
      location: 'Delhi',
      period: 'Apr – May 2024',
      status: 'COMPLETED',
      tag: 'APPSEC & IR SOPs',
      tools: ['OWASP Top 10', 'Web App Assessment', 'Remediation Docs', 'Incident Response SOPs'],
      highlights: [
        'Assessed web applications against the OWASP Top 10; wrote remediation documents and incident response SOPs.',
      ],
    },
    {
      id: 'solitare-infosis',
      role: 'Ethical Hacker Intern',
      company: 'Solitare Infosis',
      location: 'Mohali',
      period: 'Aug 2023',
      status: 'COMPLETED',
      tag: 'NETWORK & WEB AUDIT',
      tools: ['Nmap', 'Burp Suite', 'Network Testing', 'Web App Audit'],
      highlights: [
        'Tested a lab environment, web applications and networks with Nmap and Burp Suite and delivered a findings report.',
      ],
    },
  ] as ExperienceItem[],
  featuredProject: {
    name: 'LogSentinel',
    subtitle: 'Linux SSH Log Monitoring & Threat Detection Tool',
    repoUrl: 'https://github.com/bhatiasachin964-dot/log-sentinel',
    tags: ['Python', 'Linux', 'MITRE ATT&CK', 'T1110', 'T1078', 'iptables'],
    highlights: [
      'Built a Python tool that parses Linux SSH authentication logs to detect brute-force attacks, account compromise, root login attempts and username enumeration.',
      'Implemented sliding-window detection mapped to MITRE ATT&CK (T1110, T1078); generated severity-ranked JSON/CSV incident reports with firewall containment actions for high-risk IPs.',
    ],
  },
  certifications: [
    {
      id: 'az-104',
      title: 'Microsoft Azure Administrator (AZ-104)',
      issuer: 'Microsoft',
      code: 'AZ-104',
      featured: true,
      description:
        'Validated cloud operations across Azure identities, virtual networking, storage, compute monitoring, and governance.',
    },
    {
      id: 'ehe',
      title: 'Ethical Hacking Essentials (EHE)',
      issuer: 'EC-Council',
      code: 'EC-COUNCIL',
      featured: false,
      description:
        'Foundational offensive security methodology, network reconnaissance, threat vectors, and defensive posture.',
    },
    {
      id: 'imarticus',
      title: 'Cyber Security Training Certification',
      issuer: 'Imarticus Learning',
      code: 'CYBERSEC',
      featured: false,
      description:
        'Hands-on training in SOC workflows, network defense, vulnerability analysis, and incident triage.',
    },
  ] as CertificationItem[],
  education: {
    degree: 'B.Tech — Computer Science & Engineering (Cyber Security)',
    institution: 'PIET, Panipat, Haryana',
    period: '2020 – 2024',
    cgpa: 7.1,
    cgpaMax: 10,
  },
};

export const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'project', label: 'LogSentinel' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_FILTERS: Array<{
  id: 'All' | 'Cloud' | 'Networking' | 'Linux' | 'ITSM' | 'Security';
  label: string;
}> = [
  { id: 'All', label: 'All' },
  { id: 'Cloud', label: 'Cloud' },
  { id: 'Networking', label: 'Networking' },
  { id: 'Linux', label: 'Linux' },
  { id: 'ITSM', label: 'ITSM & Remote' },
  { id: 'Security', label: 'Security' },
];

export const BOOT_LINES = [
  '[OK] Mounting Live Telemetry & Prometheus Feeds...',
  '[OK] Microsoft Azure AZ-104 Profile Verified',
  '[OK] Loading NOC Operations Dashboard — Sachin Bhatia',
];
