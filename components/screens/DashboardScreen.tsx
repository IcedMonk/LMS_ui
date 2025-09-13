import { motion } from 'framer-motion';
import { BookOpen, Clock, Trophy, Target } from 'lucide-react';
import { DashboardHeader } from '../DashboardHeader';
import { StatsCard } from '../StatsCard';
import { CourseCard } from '../CourseCard';
import { mockUser, mockCourses } from '../../data/mockData';
import { Course } from '../../types/index';

interface DashboardScreenProps {
  onCourseSelect: (course: Course) => void;
}

export function DashboardScreen({ onCourseSelect }: DashboardScreenProps) {
  const enrolledCourses = mockCourses.filter(course => course.isEnrolled);
  
  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader user={mockUser} />
      
      <div className="p-4">
        {/* Welcome Message */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl mb-2">Continue Learning</h2>
          <p className="text-muted-foreground">
            Keep up the great work! You're on a {mockUser.streak} day streak 🔥
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <StatsCard
            title="Courses Completed"
            value={mockUser.coursesCompleted}
            icon={BookOpen}
            color="from-blue-500 to-blue-600"
            delay={0.1}
          />
          <StatsCard
            title="Learning Time"
            value={mockUser.totalLearningTime}
            icon={Clock}
            color="from-purple-500 to-purple-600"
            delay={0.2}
          />
          <StatsCard
            title="Certificates"
            value={mockUser.certificatesEarned}
            icon={Trophy}
            color="from-green-500 to-green-600"
            delay={0.3}
          />
          <StatsCard
            title="Day Streak"
            value={mockUser.streak}
            icon={Target}
            color="from-orange-500 to-orange-600"
            delay={0.4}
          />
        </div>

        {/* Current Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg mb-4">Your Courses</h3>
          <div className="space-y-4">
            {enrolledCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <CourseCard
                  course={course}
                  onClick={() => onCourseSelect(course)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-lg mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              className="p-4 bg-card border border-border rounded-xl flex flex-col items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <BookOpen className="text-primary" size={24} />
              <span className="text-sm">Browse Courses</span>
            </motion.button>
            <motion.button
              className="p-4 bg-card border border-border rounded-xl flex flex-col items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Trophy className="text-primary" size={24} />
              <span className="text-sm">View Progress</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}