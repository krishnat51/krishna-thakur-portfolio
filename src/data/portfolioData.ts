import { ExperienceItem, ReelItem, ToolItem } from '../types';

export const PORTFOLIO_INFO = {
  name: 'Krishna Thakur',
  role: 'Influencer Marketing Executive',
  specialty: 'Creator Partnerships, Outreach & Campaign Execution',
  location: 'New Delhi, IN',
  email: 'krishnathakur22k@gmail.com',
  linkedin: 'https://www.linkedin.com/in/krishna-thakur-2b9976303',
  instagram: 'https://www.instagram.com/krishnat_5151',
  bio: "I’m an Influencer Marketing Executive with 6 months of hands-on experience, specializing in creator outreach, strategic collaborations, and campaign execution. I’ve contributed to 75+ creator collaborations, from scouting and negotiation to successful delivery.",
  edition: 'Personal Portfolio Edition',
  statsSummary: {
    collaborations: '75+',
    contentViews: '4.5M+',
    campaignsExecuted: '30+',
    totalRoas: '4.8x',
    managedBudget: '$3.5M+'
  }
};

export const REELS_DATA: ReelItem[] = [
  {
    id: 'reel-1',
    brand: 'Popcorn & Co.',
    campaign: 'Raksha Bandhan ft. Popcorn & Co.',
    description: 'A festive Raksha Bandhan treat, reimagined with Popcorn & Co. caramel popcorn, a creator-led cheesecake moment made for her brother.',
    reelUrl: 'https://www.instagram.com/p/Dbih7__SVR6/',
    videoUrl: '/reels/pnc-1.mp4',
    posterUrl: 'https://i.ibb.co/WvpP1h0W/pnc-1.jpg',
    views: '3.4K+',
    category: 'Festive Campaigns'
  },
  {
    id: 'reel-2',
    brand: 'Popcorn & Co.',
    campaign: 'Comfort Food, Reimagined',
    description: 'A playful food integration featuring Popcorn & Co. popcorn as the unexpected finishing touch to a creamy, indulgent mac & cheese.',
    reelUrl: 'https://www.instagram.com/p/Da7YrFouP3L/',
    videoUrl: '/reels/pnc-2.mp4',
    posterUrl: 'https://i.ibb.co/rG5sRMtq/maaya.jpg',
    views: '353K+',
    category: 'Food Styling'
  },
  {
    id: 'reel-3',
    brand: 'Amani Mart',
    campaign: 'Power, On the Go!',
    description: 'A creator-led product review spotlighting Amani Mart’s power bank through an authentic, everyday-use perspective.',
    reelUrl: 'https://www.instagram.com/p/DZ-DVv0g6_A/',
    videoUrl: '/reels/pnc-3.mp4',
    posterUrl: 'https://i.ibb.co/hFhZGrdK/amani.jpg',
    views: '134K+',
    category: 'Tech & Lifestyle'
  },
  {
    id: 'reel-4',
    brand: 'Popcorn & Co.',
    campaign: 'The Matcha Edit',
    description: 'A lifestyle-led product integration featuring Popcorn & Co. alongside a visually curated matcha moment, blending product presence with an elevated everyday aesthetic.',
    reelUrl: 'https://www.instagram.com/p/DbTCQVss2v-/',
    videoUrl: '/reels/reel-4.mp4',
    posterUrl: 'https://i.ibb.co/CK6sc0YC/glowsette.jpg',
    views: '1.2M+',
    category: 'Lifestyle & Food'
  },
  {
    id: 'reel-5',
    brand: 'The Design Cart',
    campaign: 'Pinterest-Inspo Outfit Showcase',
    description: 'Curated DIY fashion & custom dressmaking lookbook videos filmed with authentic creator styling.',
    reelUrl: 'https://www.instagram.com/reel/DaFvV4zJ2cE/',
    videoUrl: '/reels/tdc-reel-1.mp4',
    posterUrl: 'https://i.ibb.co/nq9TQ5Dk/td2.jpg',
    views: '750K+',
    category: 'Fashion & Apparel'
  },
  {
    id: 'reel-6',
    brand: 'The Design Cart',
    campaign: 'Pinteresty Co-ord Set Collection',
    description: 'Experiential creator styling drive showcasing custom printed pure cotton fabrics and flared palazzo co-ord sets.',
    reelUrl: 'https://www.instagram.com/reel/DX_zXEUyuQK/',
    videoUrl: '/reels/tdc-reel-2.mp4',
    posterUrl: 'https://i.ibb.co/wrxTvDYd/td.jpg',
    views: '560K+',
    category: 'Fashion & Apparel'
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: 'March 2026 — PRESENT',
    role: 'Influencer Marketing Intern',
    company: 'The Design Alt',
    location: 'New Delhi, IN',
    type: 'Internship',
    highlights: [
      'Managed 75+ creator collaborations across multiple brands and campaigns.',
      'Managed end-to-end influencer marketing campaigns for Shark Tank India-featured brands The Design Cart and Popcorn & Co., along with Desi Local Co. (USA) and Amani Mart.',
      'Coordinated barter and paid collaborations, including negotiations, product coordination, and deliverable follow-ups.',
      'Managed daily social media operations for 8 brands, including content scheduling, caption writing, and maintaining consistent brand communication across platforms.'
    ],
    skills: [
      'Influencer Outreach & Creator Scouting',
      'Creator Relationship Management',
      'Rate Negotiation & Collaboration',
      'Campaign Coordination & Execution',
      'Content Briefing & Performance Tracking'
    ],
    metrics: [
      { label: 'CREATOR COLLABORATIONS', value: '75+' },
      { label: 'Industry Experience', value: '6 MOS' },
      { label: 'OUTREACH RESPONSE RATE', value: '72%' }
    ],
    description: 'Supporting influencer marketing campaigns through creator research, outreach, collaboration coordination, and campaign execution.'
  }
];

export const TOOLS_DATA: ToolItem[] = [
  { name: 'Modash', category: 'Creator Discovery', proficiency: 95, iconName: 'Search', logoUrl: '/logos/modash.png', useCase: 'Audience Authenticity & Demographic Insights', color: '#1B2438' },
  { name: 'CapCut', category: 'Video Editing', proficiency: 96, iconName: 'Video', logoUrl: '/logos/capcut.svg', useCase: 'Rapid Hook Iteration & UGC Cutdowns', color: '#000000' },
  { name: 'Canva', category: 'Design & Decks', proficiency: 94, iconName: 'Layout', logoUrl: '/logos/canva.svg', useCase: 'Creative Briefs & Campaign Decks', color: '#00C4CC' },
  { name: 'Notion', category: 'Campaign Wiki', proficiency: 99, iconName: 'FileText', logoUrl: '/logos/notion.svg', useCase: 'Creator Status Tracking', color: '#000000' },
  { name: 'Google Sheets', category: 'Data & Benchmarks', proficiency: 98, iconName: 'Table', logoUrl: '/logos/google-sheets.svg', useCase: 'Creator Database Management & Detailed Tracking', color: '#0F9D58' },
  { name: 'ChatGPT', category: 'AI Workflow', proficiency: 95, iconName: 'Bot', logoUrl: '/logos/chatgpt.svg', useCase: 'Influencer Scriptwriting & Content Ideation', color: '#10A37F' }
];
