export const defaultContent = {
  hero: {
    headline: 'Creative Production for Brands That Move',
    subheadline: 'Cinematic content, visual campaigns, and digital stories crafted with precision and impact.',
  },
  about: {
    heading: 'About 14-2 Media',
    paragraph: 'We are a creative powerhouse dedicated to transforming brands through compelling visual storytelling and innovative production.',
  },
  contact: {
    email: 'contact@142media.com',
    phone: '+1 (555) 123-4567',
  },
  socialLinks: {
    instagram: 'https://instagram.com/14-2media',
    twitter: 'https://twitter.com/14-2media',
    linkedin: 'https://linkedin.com/company/14-2media',
    youtube: 'https://youtube.com/@14-2media',
  },
  services: [
    {
      id: '1',
      title: 'Video Production',
      description: 'Cinematic storytelling that captures the essence of your brand with professional cinematography and editing.',
      icon: 'video',
    },
    {
      id: '2',
      title: 'Photography',
      description: 'High-end product and lifestyle photography that elevates your brand visual identity.',
      icon: 'camera',
    },
    {
      id: '3',
      title: 'Motion Graphics',
      description: 'Dynamic animations and motion design that bring your message to life with stunning visual effects.',
      icon: 'sparkles',
    },
    {
      id: '4',
      title: 'Social Media Content',
      description: 'Scroll-stopping content optimized for every platform and audience engagement.',
      icon: 'phone',
    },
    {
      id: '5',
      title: 'Brand Films',
      description: 'Compelling brand narratives that connect emotionally with your target audience.',
      icon: 'film',
    },
    {
      id: '6',
      title: 'Post-Production',
      description: 'Color grading, sound design, and VFX that polish your content to perfection.',
      icon: 'layers',
    },
  ],
  projects: [
    {
      id: '1',
      title: 'Motion Design Series',
      category: 'Motion Graphics',
      description: 'Stunning animated sequences and visual effects',
      imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
      year: '2024',
      featured: true,
    },
    {
      id: '2',
      title: 'Brand Identity Evolution',
      category: 'Branding',
      description: 'Complete visual identity redesign and brand guidelines',
      imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      year: '2024',
      featured: true,
    },
    {
      id: '3',
      title: 'Product Launch Campaign',
      category: 'Video Production',
      description: 'Cinematic launch campaign across multiple platforms',
      imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      year: '2023',
      featured: true,
    },
  ],
  testimonials: [
    {
      id: '1',
      clientName: 'Sarah Johnson',
      company: 'Tech Startup',
      quote: 'Working with 14-2 Media transformed our brand presence. Their creativity and attention to detail are unmatched.',
      imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    {
      id: '2',
      clientName: 'Michael Chen',
      company: 'Fashion Brand',
      quote: 'They brought our vision to life in ways we never imagined. The results exceeded all expectations.',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      id: '3',
      clientName: 'Emma Williams',
      company: 'E-Commerce',
      quote: 'Exceptional creativity paired with professionalism. 14-2 Media is our go-to production partner.',
      imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
  ],
};

export const initializeLocalStorage = () => {
  const existingData = localStorage.getItem('142media_content');
  if (!existingData) {
    localStorage.setItem('142media_content', JSON.stringify(defaultContent));
    return defaultContent;
  }
  return JSON.parse(existingData);
};

export const getStoredContent = () => {
  const data = localStorage.getItem('142media_content');
  return data ? JSON.parse(data) : defaultContent;
};

export const saveContent = (content) => {
  localStorage.setItem('142media_content', JSON.stringify(content));
};
