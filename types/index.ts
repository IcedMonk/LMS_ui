export interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
  duration: string;
  lessons: number;
  progress: number;
  rating: number;
  students: number;
  price: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  isEnrolled: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: 'video' | 'text' | 'quiz' | 'assignment';
  isCompleted: boolean;
  videoUrl?: string;
  content?: string;
  courseId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  coursesCompleted: number;
  totalLearningTime: string;
  certificatesEarned: number;
  streak: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockedAt?: string;
}