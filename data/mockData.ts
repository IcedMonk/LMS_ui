import { Course, Lesson, User, Achievement } from '../types/index';

export const mockUser: User = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@email.com',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2e20d80?w=150&h=150&fit=crop&crop=face',
  coursesCompleted: 12,
  totalLearningTime: '48h 32m',
  certificatesEarned: 8,
  streak: 15
};

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'React Native Development',
    instructor: 'John Smith',
    description: 'Learn to build mobile apps with React Native from scratch. Master components, navigation, and deployment.',
    thumbnail: 'https://images.unsplash.com/photo-1569693799105-4eb645d89aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NTc0NjY1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    duration: '12 weeks',
    lessons: 48,
    progress: 65,
    rating: 4.8,
    students: 2340,
    price: 199,
    category: 'Programming',
    level: 'Intermediate',
    isEnrolled: true
  },
  {
    id: '2',
    title: 'Digital Marketing Mastery',
    instructor: 'Emma Wilson',
    description: 'Master digital marketing strategies including SEO, social media, and content marketing.',
    thumbnail: 'https://images.unsplash.com/photo-1588912914078-2fe5224fd8b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjb3Vyc2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NTc2NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    duration: '8 weeks',
    lessons: 32,
    progress: 20,
    rating: 4.6,
    students: 1850,
    price: 149,
    category: 'Marketing',
    level: 'Beginner',
    isEnrolled: true
  },
  {
    id: '3',
    title: 'Advanced JavaScript',
    instructor: 'Michael Chen',
    description: 'Deep dive into advanced JavaScript concepts, patterns, and modern ES6+ features.',
    thumbnail: 'https://images.unsplash.com/photo-1659080553051-65a55237f7a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYmxpbmUlMjBsZWFybmluZyUyMHN0dWRlbnR8ZW58MXx8fHwxNzU3NTc2NTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    duration: '10 weeks',
    lessons: 40,
    progress: 0,
    rating: 4.9,
    students: 3200,
    price: 299,
    category: 'Programming',
    level: 'Advanced',
    isEnrolled: false
  }
];

export const mockLessons: Lesson[] = [
  {
    id: '1',
    title: 'Setting up React Native Environment',
    description: 'Learn how to set up your development environment for React Native development.',
    duration: '15 min',
    type: 'video',
    isCompleted: true,
    courseId: '1',
    videoUrl: 'https://example.com/video1'
  },
  {
    id: '2',
    title: 'Understanding Components',
    description: 'Dive into React Native components and how to create your first component.',
    duration: '22 min',
    type: 'video',
    isCompleted: true,
    courseId: '1',
    videoUrl: 'https://example.com/video2'
  },
  {
    id: '3',
    title: 'Navigation Basics',
    description: 'Learn how to implement navigation between screens in your React Native app.',
    duration: '18 min',
    type: 'video',
    isCompleted: false,
    courseId: '1',
    videoUrl: 'https://example.com/video3'
  },
  {
    id: '4',
    title: 'Quiz: Components and Navigation',
    description: 'Test your knowledge of React Native components and navigation.',
    duration: '10 min',
    type: 'quiz',
    isCompleted: false,
    courseId: '1'
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'First Course Complete',
    description: 'Completed your first course',
    icon: '🎓',
    isUnlocked: true,
    unlockedAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Week Streak',
    description: 'Studied for 7 days in a row',
    icon: '🔥',
    isUnlocked: true,
    unlockedAt: '2024-02-01'
  },
  {
    id: '3',
    title: 'Quick Learner',
    description: 'Completed 5 lessons in one day',
    icon: '⚡',
    isUnlocked: false
  },
  {
    id: '4',
    title: 'Programming Expert',
    description: 'Completed 10 programming courses',
    icon: '💻',
    isUnlocked: false
  }
];