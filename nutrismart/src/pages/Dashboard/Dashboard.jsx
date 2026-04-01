import { motion } from 'framer-motion';
import { Target, Flame, Droplets, Apple, ArrowUp } from 'lucide-react';

export default function Dashboard() {
  const macros = [
    { name: 'Protein', value: 75, target: 120, unit: 'g', color: 'bg-red-500' },
    { name: 'Carbs', value: 150, target: 200, unit: 'g', color: 'bg-blue-500' },
    { name: 'Fat', value: 45, target: 65, unit: 'g', color: 'bg-yellow-500' },
  ];

  const quickLog = [
    { title: 'Oatmeal & Berries', cal: 320 },
    { title: 'Chicken Salad', cal: 450 },
    { title: 'Protein Shake', cal: 180 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8"
    >
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Good Morning, Alex</h1>
        <p className="text-gray-600 dark:text-gray-400">Here’s a summary of your nutrition for today.</p>
      </header>

      {/* Main Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Calories Card */}
        <div className="md:col-span-1 bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <Flame className="text-orange-500" /> Daily Calories
          </h2>
          
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96" cy="96" r="80"
                stroke="currentColor" strokeWidth="12" fill="transparent"
                className="text-gray-100 dark:text-gray-800"
              />
              <circle
                cx="96" cy="96" r="80"
                stroke="currentColor" strokeWidth="12" fill="transparent"
                strokeDasharray="502" strokeDashoffset="200"
                strokeLinecap="round"
                className="text-primary-500 transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">1,450</span>
              <span className="block text-sm text-gray-500 dark:text-gray-400">/ 2,200 kcal</span>
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-emerald-500 flex items-center gap-1">
            <ArrowUp size={16} /> 750 kcal remaining
          </p>
        </div>

        {/* Macros Breakdown */}
        <div className="md:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-6 flex items-center gap-2">
            <Target className="text-primary-500" /> Macros Breakdown
          </h2>
          
          <div className="space-y-6">
            {macros.map(m => (
              <div key={m.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700 dark:text-gray-200">{m.name}</span>
                  <span className="text-gray-500 dark:text-gray-400">{m.value} / {m.target}{m.unit}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-3">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(m.value/m.target)*100}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-3 rounded-full ${m.color}`} 
                  />
                </div>
              </div>
            ))}
            
            <div className="pt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800 mt-6">
               <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                 <Droplets className="text-blue-400" size={18} /> Water Intake: 4/8 glasses
               </div>
            </div>
          </div>
        </div>

      </div>

      {/* Suggested Meals */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 mt-8">Quick Log</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLog.map((meal) => (
            <div key={meal.title} className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex justify-between items-center group">
               <div className="flex items-center gap-3">
                 <div className="bg-primary-50 dark:bg-primary-900/30 p-2 rounded-xl text-primary-500">
                    <Apple size={20} />
                 </div>
                 <div>
                   <h3 className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{meal.title}</h3>
                   <p className="text-sm text-gray-500 dark:text-gray-400">{meal.cal} kcal</p>
                 </div>
               </div>
               <button className="text-gray-400 hover:text-primary-500">
                  <span className="text-2xl leading-none">+</span>
               </button>
            </div>
          ))}
        </div>
      </div>
      
    </motion.div>
  );
}
