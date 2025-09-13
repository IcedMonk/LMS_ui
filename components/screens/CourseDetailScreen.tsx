import { motion } from 'motion/react';
import { ArrowLeft, Play, Clock, Users, Star, BookOpen, Award } from 'lucide-react';
import { Course, Lesson } from '../../types/index';
import { mockLessons } from '../../data/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface CourseDetailScreenProps {
  course: Course;
  onBack: () => void;
  onLessonSelect: (lesson: Lesson) => void;
}

export function CourseDetailScreen({ course, onBack, onLessonSelect }: CourseDetailScreenProps) {
  const courseLessons = mockLessons.filter(lesson => lesson.courseId === course.id);
  const completedLessons = courseLessons.filter(lesson => lesson.isCompleted).length;
  
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <motion.div
        className="relative h-64 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <ImageWithFallback
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <motion.button
          className="absolute top-4 left-4 p-2 bg-background/20 backdrop-blur-sm rounded-full text-white"
          onClick={onBack}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ArrowLeft size={20} />
        </motion.button>
        
        <motion.div
          className="absolute bottom-4 left-4 right-4 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-2xl mb-2">{course.title}</h1>
          <p className="text-sm opacity-90">by {course.instructor}</p>
        </motion.div>
      </motion.div>

      <div className="p-4">
        {/* Course Stats */}
        <motion.div
          className="flex items-center gap-6 mb-6 text-sm text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen size={16} />
            <span>{course.lessons} lessons</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={16} />
            <span>{course.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span>{course.rating}</span>
          </div>
        </motion.div>

        {/* Progress Section */}
        {course.isEnrolled && (
          <motion.div
            className="bg-card border border-border rounded-xl p-4 mb-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex justify-between items-center mb-2">
              <h3>Your Progress</h3>
              <Badge variant="secondary">{course.progress}% Complete</Badge>
            </div>
            <Progress value={course.progress} className="mb-2" />
            <p className="text-sm text-muted-foreground">
              {completedLessons} of {courseLessons.length} lessons completed
            </p>
          </motion.div>
        )}

        {/* Description */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="mb-3">About this course</h3>
          <p className="text-muted-foreground leading-relaxed">{course.description}</p>
        </motion.div>

        {/* Lessons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="mb-4">Course Content</h3>
          <div className="space-y-3">
            {courseLessons.map((lesson, index) => (
              <motion.div
                key={lesson.id}
                className={`bg-card border border-border rounded-lg p-4 cursor-pointer transition-colors ${
                  lesson.isCompleted ? 'bg-secondary/50' : ''
                }`}
                onClick={() => onLessonSelect(lesson)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${
                    lesson.isCompleted ? 'bg-green-500 text-white' : 'bg-primary text-primary-foreground'
                  }`}>
                    {lesson.type === 'video' ? <Play size={16} /> : <BookOpen size={16} />}
                  </div>
                  <div className="flex-1">
                    <h4 className={lesson.isCompleted ? 'line-through opacity-70' : ''}>
                      {lesson.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                  </div>
                  {lesson.isCompleted && (
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600">
                      ✓ Complete
                    </Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enroll Button */}
        {!course.isEnrolled && (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <Button className="w-full h-12" size="lg">
              Enroll for ${course.price}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}