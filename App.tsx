import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BottomNavigation } from './components/BottomNavigation';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { CourseDetailScreen } from './components/screens/CourseDetailScreen';
import { LessonScreen } from './components/screens/LessonScreen';
import { AchievementsScreen } from './components/screens/AchievementsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { Course, Lesson } from './types/index';

type Screen = 'dashboard' | 'courses' | 'achievements' | 'profile' | 'courseDetail' | 'lesson';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleTabChange = (tab: string) => {
    setActiveScreen(tab as Screen);
    setSelectedCourse(null);
    setSelectedLesson(null);
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setActiveScreen('courseDetail');
  };

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setActiveScreen('lesson');
  };

  const handleBack = () => {
    if (activeScreen === 'lesson') {
      setActiveScreen('courseDetail');
      setSelectedLesson(null);
    } else if (activeScreen === 'courseDetail') {
      setActiveScreen('dashboard');
      setSelectedCourse(null);
    }
  };

  const handleLessonComplete = () => {
    if (selectedLesson) {
      // Mark lesson as completed (in a real app, this would update the backend)
      selectedLesson.isCompleted = true;
      setActiveScreen('courseDetail');
      setSelectedLesson(null);
    }
  };

  const getScreenKey = () => {
    if (activeScreen === 'courseDetail' && selectedCourse) {
      return `courseDetail-${selectedCourse.id}`;
    }
    if (activeScreen === 'lesson' && selectedLesson) {
      return `lesson-${selectedLesson.id}`;
    }
    return activeScreen;
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={getScreenKey()}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ 
            type: 'spring', 
            stiffness: 300, 
            damping: 30,
            duration: 0.3 
          }}
          className="w-full"
        >
          {activeScreen === 'dashboard' && (
            <DashboardScreen onCourseSelect={handleCourseSelect} />
          )}
          
          {activeScreen === 'courses' && (
            <DashboardScreen onCourseSelect={handleCourseSelect} />
          )}
          
          {activeScreen === 'achievements' && (
            <AchievementsScreen />
          )}
          
          {activeScreen === 'profile' && (
            <ProfileScreen />
          )}
          
          {activeScreen === 'courseDetail' && selectedCourse && (
            <CourseDetailScreen
              course={selectedCourse}
              onBack={handleBack}
              onLessonSelect={handleLessonSelect}
            />
          )}
          
          {activeScreen === 'lesson' && selectedLesson && (
            <LessonScreen
              lesson={selectedLesson}
              onBack={handleBack}
              onComplete={handleLessonComplete}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Only show bottom navigation for main screens */}
      {!['courseDetail', 'lesson'].includes(activeScreen) && (
        <BottomNavigation 
          activeTab={activeScreen} 
          onTabChange={handleTabChange} 
        />
      )}
    </div>
  );
}