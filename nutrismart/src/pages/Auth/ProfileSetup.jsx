import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Activity, CheckCircle } from 'lucide-react';

export default function ProfileSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 dark:bg-gray-950 transition-colors duration-200">
      <div className="max-w-2xl w-full mx-auto">
        <div className="text-center mb-10">
          <motion.h2 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-extrabold text-gray-900 dark:text-white"
          >
            Let's personalize your experience
          </motion.h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Step {step} of 3
          </p>
          
          {/* Progress Bar */}
          <div className="mt-4 w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2.5 max-w-xs mx-auto">
            <motion.div 
              className="bg-primary-500 h-2.5 rounded-full" 
              initial={{ width: `${((step - 1) / 3) * 100}%` }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <motion.div 
          key={step}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-white dark:bg-gray-900 shadow-xl shadow-gray-200/50 dark:shadow-black/50 rounded-2xl p-8 border border-gray-100 dark:border-gray-800"
        >
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Target className="text-primary-500" /> What is your primary goal?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Lose Weight', 'Maintain Weight', 'Gain Muscle', 'Improve Health'].map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      goal === g 
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300' 
                        : 'border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-primary-300'
                    }`}
                  >
                    <span className="font-medium">{g}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Activity className="text-primary-500" /> Your current stats
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Age</label>
                  <input type="number" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-primary-500 focus:border-primary-500 outline-none" placeholder="25" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
                  <select className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-primary-500 focus:border-primary-500 outline-none">
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Height (cm)</label>
                  <input type="number" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-primary-500 focus:border-primary-500 outline-none" placeholder="170" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Weight (kg)</label>
                  <input type="number" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-primary-500 focus:border-primary-500 outline-none" placeholder="65" />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 text-center py-6">
              <div className="flex justify-center mb-4">
                <CheckCircle size={64} className="text-primary-500" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                You're all set!
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We've customized your NutriSmart dashboard based on your goals.
              </p>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleNext}
              disabled={step === 1 && !goal}
              className="py-3 px-8 rounded-xl shadow-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {step === 3 ? 'Go to Dashboard' : 'Continue'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
