import { motion } from 'framer-motion';
import { Trophy, Calendar, Target, Clock } from 'lucide-react';
import { mockUser, mockAchievements } from '../../data/mockData';
import { StatsCard } from '../StatsCard';
import { Badge } from '../ui/badge';

export function AchievementsScreen() {
  const unlockedAchievements = mockAchievements.filter(a => a.isUnlocked);
  const lockedAchievements = mockAchievements.filter(a => !a.isUnlocked);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <motion.div
        className="p-4 bg-card border-b border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl mb-2">Your Progress</h1>
        <p className="text-muted-foreground">
          Track your learning journey and celebrate achievements
        </p>
      </motion.div>

      <div className="p-4">
        {/* Stats Overview */}
        <motion.div
          className="grid grid-cols-2 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatsCard
            title="Total XP"
            value="2,450"
            icon={Trophy}
            color="from-yellow-500 to-orange-500"
            delay={0.1}
          />
          <StatsCard
            title="Day Streak"
            value={mockUser.streak}
            icon={Target}
            color="from-red-500 to-pink-500"
            delay={0.2}
          />
          <StatsCard
            title="This Week"
            value="12h 30m"
            icon={Clock}
            color="from-blue-500 to-cyan-500"
            delay={0.3}
          />
          <StatsCard
            title="Rank"
            value="#247"
            icon={Calendar}
            color="from-purple-500 to-indigo-500"
            delay={0.4}
          />
        </motion.div>

        {/* Weekly Progress */}
        <motion.div
          className="bg-card border border-border rounded-xl p-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="mb-4">This Week's Activity</h3>
          <div className="flex justify-between items-end gap-2 h-24">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
              const height = Math.random() * 60 + 20;
              const isToday = index === 3;
              
              return (
                <motion.div
                  key={day}
                  className="flex flex-col items-center gap-2 flex-1"
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <motion.div
                    className={`w-6 rounded-full ${
                      isToday ? 'bg-primary' : 'bg-secondary'
                    }`}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}px` }}
                    transition={{ delay: 0.7 + index * 0.1, type: 'spring' }}
                  />
                  <span className={`text-xs ${
                    isToday ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {day}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Unlocked Achievements */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="mb-4">Achievements Unlocked ({unlockedAchievements.length})</h3>
          <div className="space-y-3">
            {unlockedAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                className="bg-card border border-border rounded-xl p-4 flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {achievement.icon}
                </motion.div>
                <div className="flex-1">
                  <h4>{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                  {achievement.unlockedAt && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <Badge variant="secondary" className="bg-green-500/10 text-green-600">
                  ✓ Unlocked
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Locked Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <h3 className="mb-4">Coming Up Next</h3>
          <div className="space-y-3">
            {lockedAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 opacity-60"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.6, x: 0 }}
                transition={{ delay: 1.3 + index * 0.1 }}
              >
                <div className="text-3xl grayscale">
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <h4>{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
                <Badge variant="outline">
                  🔒 Locked
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}