export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  techStack: string[];
  link?: string;
  problem: string;
  features: string[];
  screenshots: string[];
  learnings: string[];
}

export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    name: 'E-Commerce Platform',
    shortDescription: 'A full-stack e-commerce solution with real-time inventory management and secure payment processing.',
    fullDescription: 'Built a comprehensive e-commerce platform that handles thousands of products with real-time inventory tracking, user authentication, shopping cart functionality, and integrated payment gateway. The platform features an intuitive admin dashboard for managing products, orders, and customer data.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'],
    link: 'https://github.com/yourusername/ecommerce',
    problem: 'Small businesses needed an affordable, scalable e-commerce solution that could handle complex inventory management while providing a seamless checkout experience.',
    features: [
      'Real-time inventory synchronization across multiple warehouses',
      'Advanced product filtering and search with Elasticsearch',
      'Secure payment processing with Stripe integration',
      'Admin dashboard with analytics and reporting',
      'Automated email notifications for orders and shipping',
      'Mobile-responsive design with PWA capabilities',
      'Multi-currency support',
      'Abandoned cart recovery system'
    ],
    screenshots: [
    ],
    learnings: [
      'Implementing efficient caching strategies with Redis significantly improved page load times',
      'Learned advanced PostgreSQL optimization techniques for handling complex queries',
      'Gained experience with payment gateway integration and PCI compliance',
      'Understood the importance of proper error handling in payment flows',
      'Mastered Docker containerization for consistent deployment environments'
    ]
  },
  {
    id: 'task-management-app',
    name: 'Task Management System',
    shortDescription: 'Collaborative task management tool with real-time updates, team workflows, and productivity analytics.',
    fullDescription: 'Developed a feature-rich task management application that enables teams to collaborate effectively. The system includes Kanban boards, Gantt charts, time tracking, and comprehensive reporting. Built with scalability in mind to support teams of all sizes.',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'WebSockets'],
    link: 'https://github.com/yourusername/taskmanager',
    problem: 'Teams struggled with fragmented communication and lack of visibility into project progress. Needed a unified platform that could adapt to different workflow methodologies.',
    features: [
      'Drag-and-drop Kanban boards with real-time synchronization',
      'Gantt chart view for timeline visualization',
      'Built-in time tracking and productivity metrics',
      'Customizable workflows and task templates',
      'Team collaboration with comments and mentions',
      'File attachments and document management',
      'Advanced filtering and search capabilities',
      'Email and in-app notifications'
    ],
    screenshots: [
    ],
    learnings: [
      'Real-time collaboration requires careful state management and conflict resolution',
      'WebSocket connections need robust reconnection logic for reliability',
      'TypeScript greatly improves code maintainability in large applications',
      'User experience is paramount when designing complex interfaces',
      'Supabase provides an excellent balance of features and ease of use'
    ]
  },
  {
    id: 'fitness-tracker',
    name: 'AI Fitness Tracker',
    shortDescription: 'Mobile-first fitness application with AI-powered workout recommendations and nutrition tracking.',
    fullDescription: 'Created an intelligent fitness tracking application that uses machine learning to provide personalized workout and nutrition recommendations. The app learns from user behavior and adapts plans based on progress and goals.',
    image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React Native', 'Python', 'TensorFlow', 'Firebase', 'Express'],
    link: 'https://github.com/yourusername/fitness',
    problem: 'Fitness enthusiasts needed personalized guidance without expensive personal trainers. Generic workout plans often led to plateaus and lack of motivation.',
    features: [
      'AI-powered workout plan generation based on user goals',
      'Exercise form analysis using computer vision',
      'Nutrition tracking with barcode scanning',
      'Progress tracking with detailed analytics',
      'Social features for community motivation',
      'Integration with popular fitness wearables',
      'Custom workout builder',
      'Achievement system and gamification'
    ],
    screenshots: [
    ],
    learnings: [
      'Machine learning model deployment requires careful optimization for mobile devices',
      'User privacy is critical when handling health data',
      'React Native enables true cross-platform development with native performance',
      'Gamification significantly increases user engagement and retention',
      'Integration with third-party APIs requires robust error handling'
    ]
  }
];
