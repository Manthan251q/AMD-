import { motion } from 'framer-motion';
import { Lightbulb, Cherry, Fish, Coffee } from 'lucide-react';

export default function Recommendations() {
  const recommendations = [
    {
      id: 1,
      title: "Swap White Bread for Whole Grain",
      desc: "Whole grain bread provides more fiber and keeps you full longer, helping you meet your nutritional goals.",
      icon: <Cherry className="text-pink-500" size={24} />,
      bg: "bg-pink-50 dark:bg-pink-900/30"
    },
    {
      id: 2,
      title: "Increase Omega-3 Intake",
      desc: "Try adding salmon or chia seeds to your diet twice a week for better heart and brain health.",
      icon: <Fish className="text-blue-500" size={24} />,
      bg: "bg-blue-50 dark:bg-blue-900/30"
    },
    {
      id: 3,
      title: "Hydration Check",
      desc: "You're consistently falling short on water. Try keeping a water bottle at your desk as a reminder.",
      icon: <Coffee className="text-amber-500" size={24} />,
      bg: "bg-amber-50 dark:bg-amber-900/30"
    }
  ];

  const mealPrep = [
    {
      title: "Mediterranean Bowl",
      cals: 450,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80",
      tags: ["High Protein", "Low Carb"]
    },
    {
      title: "Avocado Chicken Salad",
      cals: 380,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80",
      tags: ["Keto Friendly", "Quick"]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
          <Lightbulb className="text-primary-500" size={32} /> Smart Insights
        </h1>
        <p className="text-gray-600 dark:text-gray-400">Personalized recommendations to improve your diet.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec, i) => (
          <motion.div 
            key={rec.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-xl shadow-gray-200/40 dark:shadow-black/40 hover:shadow-2xl hover:-translate-y-1 transition-all"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${rec.bg}`}>
              {rec.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{rec.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{rec.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Suggested Meals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mealPrep.map((meal, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-xl shadow-gray-200/40 dark:shadow-black/40 border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                <img src={meal.image} alt={meal.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
              </div>
              <div className="p-6 flex flex-col justify-center sm:w-3/5">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{meal.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">{meal.cals} kcal per serving</p>
                <div className="flex flex-wrap gap-2">
                  {meal.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
