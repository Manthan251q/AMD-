import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Apple, CheckCircle } from 'lucide-react';

export default function FoodLog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [logs, setLogs] = useState([
    { id: 1, name: 'Eggs (2 large)', cal: 140, p: 12, c: 1, f: 10, time: 'Breakfast' }
  ]);
  
  const searchResults = [
    { id: 101, name: 'Avocado Toast', cal: 250, p: 6, c: 24, f: 15 },
    { id: 102, name: 'Greek Yogurt', cal: 120, p: 15, c: 8, f: 0 },
    { id: 103, name: 'Grilled Chicken Breast', cal: 165, p: 31, c: 0, f: 3.6 },
  ];

  const handleAdd = (food) => {
    setLogs([{ ...food, id: Date.now(), time: 'Snack' }, ...logs]);
    setSearchTerm('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Log Food</h1>
        <p className="text-gray-600 dark:text-gray-400">Search and log your meals for today.</p>
      </header>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for a food..."
          className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl py-4 pl-12 pr-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm transition-all"
        />
      </div>

      {/* Search Results */}
      {searchTerm && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl shadow-gray-200/40 dark:shadow-black/40 border border-gray-100 dark:border-gray-800 overflow-hidden"
        >
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
             <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Results</h3>
          </div>
          <ul className="divide-y divide-gray-100 dark:divide-gray-800">
            {searchResults.map((item) => (
              <li key={item.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/80 transition-colors flex justify-between items-center group">
                 <div>
                   <p className="font-semibold text-gray-900 dark:text-white">{item.name}</p>
                   <p className="text-sm text-gray-500">{item.cal} kcal • P: {item.p}g • C: {item.c}g • F: {item.f}g</p>
                 </div>
                 <button 
                  onClick={() => handleAdd(item)}
                  className="bg-primary-100 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400 p-2 rounded-xl group-hover:bg-primary-500 group-hover:text-white transition-colors"
                 >
                   <Plus size={20} />
                 </button>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Today's Log */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <CheckCircle className="text-emerald-500" /> Today's Entries
        </h2>
        
        <div className="space-y-4">
          <AnimatePresence>
            {logs.map((log) => (
              <motion.div 
                key={log.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-orange-50 dark:bg-orange-900/30 text-orange-500 p-3 rounded-xl">
                    <Apple size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{log.name}</h3>
                    <p className="text-sm text-gray-500">{log.time}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right flex-1 sm:flex-none">
                     <p className="font-bold text-gray-900 dark:text-white text-lg">{log.cal} kcal</p>
                     <p className="text-xs text-gray-500 dark:text-gray-400 flex gap-2 justify-end">
                       <span>P: {log.p}g</span>
                       <span>C: {log.c}g</span>
                       <span>F: {log.f}g</span>
                     </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

    </motion.div>
  );
}
