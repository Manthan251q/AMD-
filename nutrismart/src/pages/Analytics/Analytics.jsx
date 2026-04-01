import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const weightData = [
  { day: 'Mon', weight: 75.5 },
  { day: 'Tue', weight: 75.3 },
  { day: 'Wed', weight: 75.0 },
  { day: 'Thu', weight: 74.8 },
  { day: 'Fri', weight: 74.6 },
  { day: 'Sat', weight: 74.5 },
  { day: 'Sun', weight: 74.2 },
];

const caloriesData = [
  { day: 'Mon', intake: 2100, target: 2000 },
  { day: 'Tue', intake: 1950, target: 2000 },
  { day: 'Wed', intake: 2200, target: 2000 },
  { day: 'Thu', intake: 2000, target: 2000 },
  { day: 'Fri', intake: 1850, target: 2000 },
  { day: 'Sat', intake: 2400, target: 2000 },
  { day: 'Sun', intake: 2150, target: 2000 },
];

export default function Analytics() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8"
    >
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics & Trends</h1>
        <p className="text-gray-600 dark:text-gray-400">Track your progress over the last 7 days.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weight Tracker */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6">Weight Loss Progress</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightData}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} axisLine={false} tickLine={false} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="weight" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Caloric Intake */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6">Caloric Intake vs Goal</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={caloriesData} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="intake" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
