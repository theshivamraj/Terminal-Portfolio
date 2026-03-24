import React from 'react';
import { motion } from 'motion/react';
import { CommandResult } from '@/src/types/terminal';

interface TerminalHistoryProps {
  history: CommandResult[];
}

export const TerminalHistory: React.FC<TerminalHistoryProps> = ({ history }) => {
  return (
    <div className="space-y-6">
      {history.map((item, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center text-green mb-2">
            <span className="mr-2">➜</span>
            <span className="text-blue">{item.path || '~'}</span>
            <span className="ml-2 text-text">&gt; {item.command}</span>
          </div>
          {item.content}
        </motion.div>
      ))}
    </div>
  );
};