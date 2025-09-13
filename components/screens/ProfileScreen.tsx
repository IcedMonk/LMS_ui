import { motion } from 'framer-motion';
import { Settings, Edit3, Bell, Shield, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { mockUser } from '../../data/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';

export function ProfileScreen() {
  const menuItems = [
    { icon: Edit3, label: 'Edit Profile', hasToggle: false },
    { icon: Bell, label: 'Notifications', hasToggle: true, enabled: true },
    { icon: Shield, label: 'Privacy Settings', hasToggle: false },
    { icon: HelpCircle, label: 'Help & Support', hasToggle: false },
    { icon: Settings, label: 'App Settings', hasToggle: false },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <motion.div
        className="p-4 bg-card border-b border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl">Profile</h1>
      </motion.div>

      <div className="p-4">
        {/* User Info */}
        <motion.div
          className="bg-card border border-border rounded-xl p-6 mb-6 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="relative inline-block mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <ImageWithFallback
              src={mockUser.avatar}
              alt={mockUser.name}
              className="w-24 h-24 rounded-full object-cover mx-auto"
            />
            <motion.button
              className="absolute bottom-0 right-0 p-2 bg-primary text-primary-foreground rounded-full shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Edit3 size={14} />
            </motion.button>
          </motion.div>
          
          <h2 className="text-xl mb-1">{mockUser.name}</h2>
          <p className="text-muted-foreground mb-4">{mockUser.email}</p>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-lg">{mockUser.coursesCompleted}</p>
              <p className="text-sm text-muted-foreground">Courses</p>
            </div>
            <div>
              <p className="text-lg">{mockUser.certificatesEarned}</p>
              <p className="text-sm text-muted-foreground">Certificates</p>
            </div>
            <div>
              <p className="text-lg">{mockUser.streak}</p>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
          </div>
        </motion.div>

        {/* Learning Stats */}
        <motion.div
          className="bg-card border border-border rounded-xl p-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="mb-4">Learning Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Learning Time</span>
              <span>{mockUser.totalLearningTime}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Average per Day</span>
              <span>2h 15m</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Favorite Subject</span>
              <span>Programming</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Learning Level</span>
              <span>Advanced Learner</span>
            </div>
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div
          className="bg-card border border-border rounded-xl overflow-hidden mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className="flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-secondary/50 cursor-pointer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-muted-foreground" />
                  <span>{item.label}</span>
                </div>
                
                {item.hasToggle ? (
                  <Switch checked={item.enabled} />
                ) : (
                  <ChevronRight size={16} className="text-muted-foreground" />
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Version Info */}
        <motion.div
          className="text-center text-muted-foreground text-sm mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p>TutorLMS Mobile v2.1.0</p>
          <p>Made with ❤️ for learners everywhere</p>
        </motion.div>

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          <Button 
            variant="outline" 
            className="w-full h-12 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            <LogOut className="mr-2" size={18} />
            Sign Out
          </Button>
        </motion.div>
      </div>
    </div>
  );
}