import { motion } from 'framer-motion';
import { Bell, Search } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { User } from '../types/index';

interface DashboardHeaderProps {
  user: User;
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  return (
    <motion.div
      className="flex items-center justify-between p-4 bg-card border-b border-border"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ImageWithFallback
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
        </motion.div>
        <div>
          <h2 className="text-sm">Good morning!</h2>
          <h1 className="text-lg">{user.name}</h1>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <motion.button
          className="p-2 rounded-full bg-secondary text-secondary-foreground"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
        >
          <Search size={18} />
        </motion.button>
        <motion.button
          className="p-2 rounded-full bg-secondary text-secondary-foreground relative"
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
        >
          <Bell size={18} />
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          />
        </motion.button>
      </div>
    </motion.div>
  );
}