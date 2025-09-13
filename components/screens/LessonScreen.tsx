import { motion } from 'framer-motion';
import { ArrowLeft, Play, Pause, SkipForward, CheckCircle, Clock } from 'lucide-react';
import { useState } from 'react';
import { Lesson } from '../../types/index';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

interface LessonScreenProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: () => void;
}

export function LessonScreen({ lesson, onBack, onComplete }: LessonScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(25);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // Simulate progress update
    if (!isPlaying) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between p-4 bg-card border-b border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-secondary"
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div className="flex-1 text-center">
          <h2 className="text-lg">{lesson.title}</h2>
          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
            <Clock size={14} />
            <span>{lesson.duration}</span>
          </div>
        </div>
        <div className="w-10" />
      </motion.div>

      {/* Video Player */}
      <motion.div
        className="relative aspect-video bg-black m-4 rounded-xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button
            className="p-4 bg-white/20 backdrop-blur-sm rounded-full text-white"
            onClick={handlePlayPause}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={isPlaying ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} />}
          </motion.button>
        </div>
        
        {/* Video Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <Progress value={progress} className="mb-2" />
          <div className="flex items-center justify-between text-white text-sm">
            <span>{Math.floor(progress * 0.15)}:00</span>
            <span>15:00</span>
          </div>
        </div>
      </motion.div>

      {/* Lesson Content */}
      <div className="p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl mb-3">{lesson.title}</h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {lesson.description}
          </p>

          {lesson.content && (
            <div className="bg-card border border-border rounded-xl p-4 mb-6">
              <h4 className="mb-3">Lesson Notes</h4>
              <p className="text-muted-foreground leading-relaxed">
                {lesson.content || "In this lesson, you'll learn about the fundamentals of the topic. We'll cover key concepts, practical examples, and best practices that you can apply immediately."}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            {!lesson.isCompleted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button 
                  className="w-full h-12" 
                  onClick={onComplete}
                  disabled={progress < 80}
                >
                  <CheckCircle className="mr-2" size={18} />
                  Mark as Complete
                </Button>
              </motion.div>
            )}
            
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Button variant="outline" className="flex-1">
                Previous Lesson
              </Button>
              <Button variant="outline" className="flex-1">
                <SkipForward className="mr-2" size={16} />
                Next Lesson
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Completion Modal */}
      {lesson.isCompleted && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="bg-card rounded-xl p-6 m-4 text-center max-w-sm w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
            >
              <CheckCircle className="text-white" size={32} />
            </motion.div>
            <h3 className="text-xl mb-2">Lesson Complete!</h3>
            <p className="text-muted-foreground mb-4">
              Great job! You've successfully completed this lesson.
            </p>
            <Button onClick={onBack} className="w-full">
              Continue Learning
            </Button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}