import { motion } from 'framer-motion';
import { Clock, Users, Star, Play } from 'lucide-react';
import { Course } from '../types/index';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface CourseCardProps {
  course: Course;
  onClick: () => void;
}

export function CourseCard({ course, onClick }: CourseCardProps) {
  return (
    <motion.div
      className="bg-card rounded-xl border border-border overflow-hidden shadow-sm"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      layout
    >
      <div className="relative">
        <ImageWithFallback
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
            {course.level}
          </Badge>
        </div>
        {course.isEnrolled && course.progress > 0 && (
          <div className="absolute top-3 right-3">
            <motion.div
              className="bg-primary text-primary-foreground rounded-full p-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Play size={16} />
            </motion.div>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="mb-2">
          <h3 className="mb-1 line-clamp-2">{course.title}</h3>
          <p className="text-muted-foreground text-sm">by {course.instructor}</p>
        </div>
        
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={12} />
            <span>{course.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span>{course.rating}</span>
          </div>
        </div>
        
        {course.isEnrolled && course.progress > 0 && (
          <div className="mb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-muted-foreground">Progress</span>
              <span className="text-xs">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2" />
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <span className="text-lg">${course.price}</span>
          <Badge variant={course.isEnrolled ? "default" : "outline"}>
            {course.isEnrolled ? 'Continue' : 'Enroll'}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
}