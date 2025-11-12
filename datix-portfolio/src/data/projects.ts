export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'data' | 'marketing';
  color: string;
}

export const projects: Project[] = [
  // Website Creation Zone
  {
    id: 'web-1',
    title: 'E-Commerce Platform Redesign',
    description: 'Custom web development for a retail client, including responsive design and payment integration.',
    category: 'web',
    color: '#3b82f6'
  },
  {
    id: 'web-2',
    title: 'CMS Build for Nonprofit',
    description: 'User-friendly content management system with SEO optimization.',
    category: 'web',
    color: '#3b82f6'
  },
  {
    id: 'web-3',
    title: 'Corporate Website',
    description: 'Modern corporate website with interactive features and analytics integration.',
    category: 'web',
    color: '#3b82f6'
  },
  
  // Data Management Zone
  {
    id: 'data-1',
    title: 'Product Data Entry Automation',
    description: 'Efficient data entry and database management for inventory systems.',
    category: 'data',
    color: '#8b5cf6'
  },
  {
    id: 'data-2',
    title: 'Database Optimization Service',
    description: 'Streamlining data workflows for improved analytics.',
    category: 'data',
    color: '#8b5cf6'
  },
  {
    id: 'data-3',
    title: 'Data Migration Project',
    description: 'Seamless migration of legacy systems to modern cloud infrastructure.',
    category: 'data',
    color: '#8b5cf6'
  },
  
  // Digital Marketing Zone
  {
    id: 'marketing-1',
    title: 'Branding Campaign for Startup',
    description: 'Comprehensive branding and social media strategy.',
    category: 'marketing',
    color: '#10b981'
  },
  {
    id: 'marketing-2',
    title: 'SEO and Content Marketing',
    description: 'Search engine optimization and content creation for lead generation.',
    category: 'marketing',
    color: '#10b981'
  },
  {
    id: 'marketing-3',
    title: 'Social Media Management',
    description: 'Full-service social media management and engagement strategies.',
    category: 'marketing',
    color: '#10b981'
  }
];

export const companyInfo = {
  name: 'Datix',
  mission: 'Empowering businesses through cutting-edge digital solutions',
  email: 'info@datix.com',
  phone: '+1-123-456-7890',
  website: 'www.datix.com'
};
