import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'burj-al-arab',
    title: 'Burj Al Arab - Luxury Suites',
    category: 'hotels',
    location: 'Dubai, UAE',
    architect: 'Atkins',
    stoneUsed: ['Carrara White Marble', 'Nero Portoro Marble'],
    quantity: '15,000 m²',
    application: 'Interior Wall Cladding, Flooring, Bathroom Surfaces',
    description: 'Supply of premium Italian marble for the iconic 7-star luxury hotel. Custom slabs and tiles were fabricated to exact specifications for the royal suites and public areas.',
    images: [
      '/images/projects/burj-1.jpg',
      '/images/projects/burj-2.jpg',
      '/images/projects/burj-3.jpg',
    ],
    year: 2020,
  },
  {
    id: 'dubai-opera',
    title: 'Dubai Opera House',
    category: 'commercial',
    location: 'Dubai, UAE',
    architect: 'Atkins',
    stoneUsed: ['Calacatta Gold Marble', 'Black Galaxy Granite'],
    quantity: '8,500 m²',
    application: 'Exterior Facade, Interior Flooring, Stage Surround',
    description: 'Architectural stone supply for the prestigious performing arts center. The project required precise fabrication of large-format panels and custom pieces for the unique geometric design.',
    images: [
      '/images/projects/opera-1.jpg',
      '/images/projects/opera-2.jpg',
      '/images/projects/opera-3.jpg',
    ],
    year: 2019,
  },
  {
    id: 'qatar-museum',
    title: 'National Museum of Qatar',
    category: 'commercial',
    location: 'Doha, Qatar',
    architect: 'Jean Nouvel',
    stoneUsed: ['Jerusalem Gold Limestone', 'Classic Travertine'],
    quantity: '22,000 m²',
    application: 'Exterior Cladding, Interior Flooring, Custom Sculptural Elements',
    description: 'Collaboration with Pritzker Prize-winning architect Jean Nouvel to supply natural stone for this iconic cultural landmark. Custom fabrication of complex geometric forms.',
    images: [
      '/images/projects/museum-1.jpg',
      '/images/projects/museum-2.jpg',
      '/images/projects/museum-3.jpg',
    ],
    year: 2018,
  },
  {
    id: 'four-seasons-kuwait',
    title: 'Four Seasons Hotel Kuwait',
    category: 'hotels',
    location: 'Kuwait City, Kuwait',
    architect: 'SOM',
    stoneUsed: ['Calacatta Gold Marble', 'Noce Travertine', 'Absolute Black Granite'],
    quantity: '12,000 m²',
    application: 'Lobby Flooring, Wall Cladding, Bathroom Surfaces, Bar Countertops',
    description: 'Complete stone package for the luxury 5-star hotel. The project featured custom book-matched marble panels and precision-cut granite elements.',
    images: [
      '/images/projects/four-seasons-1.jpg',
      '/images/projects/four-seasons-2.jpg',
      '/images/projects/four-seasons-3.jpg',
    ],
    year: 2021,
  },
  {
    id: 'saudi-palace',
    title: 'Royal Palace Complex',
    category: 'government',
    location: 'Riyadh, Saudi Arabia',
    architect: 'Royal Court Design Bureau',
    stoneUsed: ['Carrara White Marble', 'Honey Onyx', 'Black Galaxy Granite'],
    quantity: '35,000 m²',
    application: 'Exterior Facade, Interior Flooring, Wall Cladding, Custom Features',
    description: 'Prestigious government project requiring the highest quality materials and craftsmanship. Custom fabrication of large-format slabs and intricate marble patterns.',
    images: [
      '/images/projects/palace-1.jpg',
      '/images/projects/palace-2.jpg',
      '/images/projects/palace-3.jpg',
    ],
    year: 2022,
  },
  {
    id: 'marina-bay-residences',
    title: 'Marina Bay Luxury Residences',
    category: 'residences',
    location: 'Singapore',
    architect: 'BIG - Bjarke Ingels Group',
    stoneUsed: ['Calacatta Gold Marble', 'Nero Portoro Marble', 'Jerusalem Gold Limestone'],
    quantity: '6,500 m²',
    application: 'Kitchen Countertops, Bathroom Surfaces, Flooring, Wall Cladding',
    description: 'High-end residential project featuring custom marble installations in luxury apartments. Precision fabrication of book-matched slabs and waterjet-cut patterns.',
    images: [
      '/images/projects/marina-1.jpg',
      '/images/projects/marina-2.jpg',
      '/images/projects/marina-3.jpg',
    ],
    year: 2023,
  },
  {
    id: 'mosque-oman',
    title: 'Grand Mosque of Oman',
    category: 'religious',
    location: 'Muscat, Oman',
    architect: 'Ministry of Religious Affairs',
    stoneUsed: ['Carrara White Marble', 'Classic Travertine'],
    quantity: '45,000 m²',
    application: 'Exterior Facade, Interior Flooring, Prayer Hall Cladding',
    description: 'Spiritual architecture project requiring traditional craftsmanship and modern precision. Supply of large-format marble panels and custom-carved elements.',
    images: [
      '/images/projects/mosque-1.jpg',
      '/images/projects/mosque-2.jpg',
      '/images/projects/mosque-3.jpg',
    ],
    year: 2017,
  },
  {
    id: 'dubai-mall-expansion',
    title: 'Dubai Mall Expansion',
    category: 'commercial',
    location: 'Dubai, UAE',
    architect: 'DP Architects',
    stoneUsed: ['Black Galaxy Granite', 'Absolute Black Granite', 'Jerusalem Gold Limestone'],
    quantity: '18,000 m²',
    application: 'Exterior Paving, Interior Flooring, Wall Cladding',
    description: 'Large-scale commercial project for the world\'s largest shopping mall expansion. Durable granite and limestone selected for high-traffic areas.',
    images: [
      '/images/projects/mall-1.jpg',
      '/images/projects/mall-2.jpg',
      '/images/projects/mall-3.jpg',
    ],
    year: 2020,
  },
];

export const projectCategories = [
  { id: 'residences', name: 'Luxury Residences', count: projects.filter(p => p.category === 'residences').length },
  { id: 'hotels', name: 'Hotels', count: projects.filter(p => p.category === 'hotels').length },
  { id: 'commercial', name: 'Commercial Buildings', count: projects.filter(p => p.category === 'commercial').length },
  { id: 'government', name: 'Government Projects', count: projects.filter(p => p.category === 'government').length },
  { id: 'religious', name: 'Religious Architecture', count: projects.filter(p => p.category === 'religious').length },
];

export const getProjectsByCategory = (category: string) => {
  return projects.filter(project => project.category === category);
};

export const getFeaturedProjects = () => {
  return projects.slice(0, 4);
};
