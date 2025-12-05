import { ServiceCategory, Project, Activity } from './types';

export const COLORS = {
  primary: '#0B132B', // Deep Space Blue
  secondary: '#5C258D', // Electric Indigo
  accent: '#00FFC2', // Neon Mint
  background: '#F8F9FA', // Ghost White
  text: '#1e293b', // Slate 800
};

export const TRENDING_SERVICES = [
  {
    id: 'video-editing',
    title: 'Video Editing & Motion',
    icon: 'video',
    description: 'Turn raw footage into high-converting assets. From viral TikToks to cinematic commercials.',
    tags: ['Social', 'Commercial']
  },
  {
    id: 'ui-ux',
    title: 'UI/UX & Product Design',
    icon: 'layout',
    description: 'Intuitive, beautiful interfaces for web and mobile apps that users love to interact with.',
    tags: ['App', 'Web']
  },
  {
    id: 'web-dev',
    title: 'Full-Stack Development',
    icon: 'code',
    description: 'Pixel-perfect websites and robust web applications built with React, Next.js, or Webflow.',
    tags: ['Frontend', 'Backend']
  },
   {
    id: 'ai-scaling',
    title: 'AI Content Scaling',
    icon: 'cpu',
    description: 'Multiply your output. We use human-in-the-loop AI workflows to turn 1 long-form video into 15+ viral shorts.',
    tags: ['Automation', 'Growth']
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    icon: 'smartphone',
    description: 'Native and cross-platform (Flutter/React Native) apps deployed to iOS and Android stores.',
    tags: ['iOS', 'Android']
  },
  {
    id: 'social-growth',
    title: 'Social Media Growth',
    icon: 'trending-up',
    description: 'Organic and paid strategies to skyrocket your brand presence across all major platforms.',
    tags: ['Marketing', 'Ads']
  }
];

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "FinFlow Mobile App",
    category: "Mobile App Dev",
    result: "Raised Series A",
    image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=1000",
    size: "large"
  },
  {
    id: 2,
    title: "Neon Energy Drink",
    category: "Social Growth",
    result: "2M+ Views",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000",
    size: "small"
  },
  {
    id: 3,
    title: "Ark Architecture",
    category: "Web Development",
    result: "Awwwards Nominee",
    image: "https://images.unsplash.com/photo-1481487484168-9b930d5b7d9f?auto=format&fit=crop&q=80&w=1000",
    size: "small"
  },
  {
    id: 4,
    title: "TechDaily Channel",
    category: "Video Editing",
    result: "+50k Subs in 3 Mo",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1000",
    size: "large"
  },
  {
    id: 5,
    title: "EcoTrack Dashboard",
    category: "UI/UX Design",
    result: "User Retention +40%",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    size: "small"
  },
  {
    id: 6,
    title: "Luxe Fitness Campaign",
    category: "Video Editing",
    result: "1.5M TikTok Views",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000",
    size: "small"
  },
  {
    id: 7,
    title: "Urban Eats App",
    category: "Mobile App Dev",
    result: "Featured in App Store",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1000",
    size: "large"
  },
  {
    id: 8,
    title: "Crypto Nexus",
    category: "Web Development",
    result: "Fastest Loading Site Award",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000",
    size: "small"
  },
  {
    id: 9,
    title: "Glow Skincare Ads",
    category: "Social Growth",
    result: "ROAS 4.5x",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=1000",
    size: "large"
  },
  {
    id: 10,
    title: "Streamline SaaS",
    category: "UI/UX Design",
    result: "Series B Funding",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1000",
    size: "small"
  },
  {
    id: 11,
    title: "Alpha SEO Growth",
    category: "SEO Optimization",
    result: "+200% Organic Traffic",
    image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&q=80&w=1000",
    size: "large"
  }
];

export const SERVICES: ServiceCategory[] = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    icon: 'video',
    description: 'High-retention video assets for social and ads.',
    packages: [
      {
        id: 'social-shorts',
        name: 'Social Media Shorts',
        price: '$1,500/mo',
        description: 'Viral-style editing for TikTok, Reels, & Shorts.',
        features: ['Scripting & Filming Guidance', 'Professional Editing', 'Motion Graphics & Text', 'Thumbnail Creation', 'Native Uploading'],
      },
      {
        id: 'content-engine',
        name: 'Content Engine',
        price: '$3,000/mo',
        description: 'Complete YouTube & Social management.',
        features: ['2 Long-form Videos/Week', 'Content Optimization', 'Thumbnail Design', 'SEO Audit & Strategy', 'Channel Management'],
        recommended: true,
      },
      {
        id: 'commercial',
        name: 'Commercial Production',
        price: '$5,000+',
        description: 'High-end production for brands.',
        features: ['Concept Development', 'High-End Editing', 'Color Grading', 'Sound Design', 'Brand Integration'],
      },
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    icon: 'code',
    description: 'High-performance websites that convert.',
    packages: [
      {
        id: 'landing-page',
        name: 'Landing Page',
        price: '$1,500',
        description: 'High-converting single page site.',
        features: ['Custom Design', 'React/Next.js or Webflow', 'Speed Optimization', 'SEO Basics', '3-Day Turnaround'],
      },
      {
        id: 'growth-site',
        name: 'Corporate Site',
        price: '$3,500',
        description: 'Multi-page presence for growing businesses.',
        features: ['5-8 Custom Pages', 'CMS Integration', 'Advanced Animations', 'Lead Gen Forms', 'Analytics Setup'],
        recommended: true,
      },
      {
        id: 'web-app',
        name: 'Custom Web App',
        price: '$8,000+',
        description: 'Full-stack SaaS or functional platform.',
        features: ['Authentication', 'Database Design', 'API Integration', 'Admin Dashboard', 'Scalable Architecture'],
      },
    ],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    icon: 'layout',
    description: 'User-centric interfaces for digital products.',
    packages: [
      {
        id: 'design-audit',
        name: 'UX Audit',
        price: '$900',
        description: 'Expert review of your existing product.',
        features: ['Heuristic Evaluation', 'User Journey Map', 'Accessibility Check', 'Conversion Analysis', 'Actionable Report'],
      },
      {
        id: 'product-design',
        name: 'Product Redesign',
        price: '$4,500',
        description: 'Modernize your core product flows.',
        features: ['Visual Identity Update', 'High-Fidelity UI', 'Interactive Prototypes', 'Design System Basics', 'Dev Handoff'],
        recommended: true,
      },
      {
        id: 'mvp-design',
        name: 'Full MVP Design',
        price: '$7,500+',
        description: 'From concept to launch-ready designs.',
        features: ['User Research', 'Wireframing', 'Full App Design', 'Comprehensive Design System', 'User Testing'],
      },
    ],
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Dev',
    icon: 'smartphone',
    description: 'Native experience for iOS and Android.',
    packages: [
      {
        id: 'prototype-build',
        name: 'Clickable Prototype',
        price: '$2,500',
        description: 'Validate your idea before coding.',
        features: ['Figma Prototype', 'User Flow Logic', 'Native UI Patterns', 'Investor Ready', 'No Code'],
      },
      {
        id: 'mvp-build',
        name: 'MVP Build',
        price: '$12,000',
        description: 'Core feature set to launch fast.',
        features: ['Flutter / React Native', 'iOS & Android Deploy', 'Authentication', 'Basic Backend', '3-Month Support'],
        recommended: true,
      },
      {
        id: 'scale-app',
        name: 'Scale Application',
        price: '$25,000+',
        description: 'Feature-rich app for established startups.',
        features: ['Complex Backend', 'Real-time Features', 'Payment Gateways', 'Advanced Analytics', 'Dedicated Team'],
      },
    ],
  },
   {
    id: 'social-growth',
    title: 'Social Growth',
    icon: 'trending-up',
    description: 'Organic and paid strategies to scale.',
    packages: [
      {
        id: 'social-starter',
        name: 'Content Starter',
        price: '$1,200/mo',
        description: 'Consistent presence on key channels.',
        features: ['12 Designed Posts', 'Caption Copywriting', 'Hashtag Strategy', 'Scheduling', 'Monthly Report'],
      },
      {
        id: 'growth-partner',
        name: 'Growth Partner',
        price: '$2,800/mo',
        description: 'Aggressive organic growth strategy.',
        features: ['Daily Content (Reels/Static)', 'Community Engagement', 'Influencer Outreach', 'Story Management', 'Competitor Analysis'],
        recommended: true,
      },
      {
        id: 'paid-ads',
        name: 'Ads & Funnels',
        price: '$2,000 + Spend',
        description: 'Paid acquisition for rapid scaling.',
        features: ['Meta & Google Ads', 'Landing Page Optimization', 'Creative A/B Testing', 'Retargeting Setup', 'Weekly ROI Calls'],
      },
    ],
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    icon: 'search',
    description: 'Drive organic traffic and dominate search results.',
    packages: [
      {
        id: 'seo-audit',
        name: 'Basic SEO Audit',
        price: '$1,200',
        description: 'Deep dive into your site\'s performance.',
        features: ['On-page analysis', 'Keyword research', 'Technical audit'],
      },
      {
        id: 'growth-seo',
        name: 'Growth SEO',
        price: '$3,000/mo',
        description: 'Scale your organic traffic and visibility.',
        features: ['Monthly keyword tracking', 'Content optimization', 'Link building outreach'],
        recommended: true,
      },
      {
        id: 'enterprise-seo',
        name: 'Enterprise SEO Suite',
        price: '$7,000+/mo',
        description: 'Complete market domination and strategy.',
        features: ['Full-funnel strategy', 'Competitor analysis', 'Local SEO', 'Technical SEO', 'Monthly reporting'],
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "CMO at TechFlow",
    content: "Vantage bridged the gap between hiring a freelancer and a big agency. The quality check process is a game changer. We got agency-level video assets for a fraction of the cost.",
    avatar: "https://picsum.photos/100/100?random=1"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Founder, StartUp Inc",
    content: "I was worried about communication, but their project managers are on point. The 'Curated' model meant I didn't have to sift through hundreds of portfolios.",
    avatar: "https://picsum.photos/100/100?random=2"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Director of Brand",
    content: "The speed is incredible. We needed a landing page in 3 days for a launch, and Vantage delivered a polished Figma file with zero friction.",
    avatar: "https://picsum.photos/100/100?random=3"
  }
];

export const SERVICE_FAQS = [
  {
    question: "How does the 'Curated' model work?",
    answer: "We don't just connect you with freelancers. We manage the entire project. You get a dedicated project manager who selects the best specialist for your specific task from our vetted pool, ensuring agency-quality results without the overhead."
  },
  {
    question: "What is the typical turnaround time?",
    answer: "For standard tasks like graphic design or short-form video, we deliver within 24-48 hours. Larger projects like Web Development or UI/UX have specific milestones outlined in the proposal, usually delivered 2x faster than traditional agencies."
  },
  {
    question: "Do you offer white-label services for other agencies?",
    answer: "Yes! Approximately 40% of our clients are other agencies who outsource their fulfillment to us. We work completely behind the scenes, and you get all the credit."
  },
  {
    question: "What if I'm not happy with the result?",
    answer: "We offer unlimited revisions on most design and content packages until you are 100% satisfied. If we can't meet the brief after reasonable attempts, we offer a money-back guarantee."
  },
  {
    question: "Do I own the source files?",
    answer: "Absolutely. Once the project is marked complete, you receive full intellectual property rights and all source files (Figma, PrProj, Code Repos, etc.)."
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p-101',
    name: 'TechFlow Mobile App Redesign',
    service: 'UI/UX Design',
    status: 'In Progress',
    progress: 65,
    dueDate: 'Oct 24, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'p-102',
    name: 'Q3 Marketing Promo Video',
    service: 'Video Editing',
    status: 'Review',
    progress: 90,
    dueDate: 'Oct 15, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1574717432707-c25381f26229?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'p-103',
    name: 'SaaS Landing Page',
    service: 'Web Development',
    status: 'Completed',
    progress: 100,
    dueDate: 'Sep 30, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=200'
  }
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'a-1',
    projectId: 'p-101',
    action: 'New design files uploaded by Project Manager',
    date: '2 hours ago',
    type: 'upload'
  },
  {
    id: 'a-2',
    projectId: 'p-102',
    action: 'Revision requested on Scene 3',
    date: 'Yesterday',
    type: 'comment'
  },
  {
    id: 'a-3',
    projectId: 'p-101',
    action: 'Milestone "Wireframes" completed',
    date: '2 days ago',
    type: 'milestone'
  },
  {
    id: 'a-4',
    projectId: 'p-103',
    action: 'Project marked as completed',
    date: '5 days ago',
    type: 'system'
  }
];
