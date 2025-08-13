import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Données mockées pour les analyses de ventes en direct
const liveAnalyticsData = [
  { time: '10:00', viewers: 120, sales: 3, engagement: 25 },
  { time: '10:15', viewers: 350, sales: 5, engagement: 40 },
  { time: '10:30', viewers: 580, sales: 12, engagement: 65 },
  { time: '10:45', viewers: 920, sales: 18, engagement: 78 },
  { time: '11:00', viewers: 1250, sales: 24, engagement: 85 },
  { time: '11:15', viewers: 980, sales: 20, engagement: 72 },
  { time: '11:30', viewers: 750, sales: 15, engagement: 60 },
  { time: '11:45', viewers: 600, sales: 10, engagement: 45 },
  { time: '12:00', viewers: 450, sales: 8, engagement: 30 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
} as const;

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100
    }
  }
};

const LiveSalesAnalytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'performances' | 'produits' | 'audience'>('performances');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'performances':
        return (
          <div className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {[
                { title: 'Vues totales', value: '2,850', icon: '👁️', color: 'bg-gradient-to-r from-indigo-500 to-purple-600' },
                { title: 'Taux de conversion', value: '8.3%', icon: '📊', color: 'bg-gradient-to-r from-green-500 to-teal-600' },
                { title: 'Engagement moyen', value: '64%', icon: '🔥', color: 'bg-gradient-to-r from-orange-500 to-amber-600' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className={`${stat.color} p-4 rounded-lg text-white shadow-lg`}
                  variants={itemVariants}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium">{stat.title}</h3>
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold mb-4 text-gray-800">Performance du Live (par 15 min)</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={liveAnalyticsData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="time" tick={{ fill: '#666' }} />
                    <YAxis yAxisId="left" tick={{ fill: '#666' }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: '#666' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: 'none', 
                        borderRadius: '8px',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Legend />
                    <Line 
                      yAxisId="left" 
                      type="monotone" 
                      dataKey="viewers" 
                      name="Spectateurs" 
                      stroke="#8884d8" 
                      activeDot={{ r: 8 }}
                      strokeWidth={2}
                      animationDuration={2000}
                    />
                    <Line 
                      yAxisId="right" 
                      type="monotone" 
                      dataKey="sales" 
                      name="Ventes" 
                      stroke="#E60023"
                      strokeWidth={2} 
                      animationDuration={2000}
                    />
                    <Line 
                      yAxisId="right" 
                      type="monotone" 
                      dataKey="engagement" 
                      name="Engagement (%)" 
                      stroke="#82ca9d" 
                      strokeWidth={2}
                      animationDuration={2000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        );
      case 'produits':
        return (
          <div className="mt-6">
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold mb-4 text-gray-800">Performance des produits en direct</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produit</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vues</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ventes</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Conv.</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { product: 'Robe d\'été fleurie', views: 1250, sales: 48, conversion: '3.8%', revenue: '1,915 €', image: 'https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg?auto=compress&cs=tinysrgb&w=150' },
                      { product: 'Sac à main tendance', views: 980, sales: 35, conversion: '3.6%', revenue: '2,100 €', image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=150' },
                      { product: 'Chaussures décontractées', views: 820, sales: 28, conversion: '3.4%', revenue: '1,386 €', image: 'https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&cs=tinysrgb&w=150' },
                      { product: 'Bijoux fantaisie', views: 650, sales: 42, conversion: '6.5%', revenue: '836 €', image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=150' },
                      { product: 'Chapeau de plage', views: 420, sales: 15, conversion: '3.6%', revenue: '450 €', image: 'https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg?auto=compress&cs=tinysrgb&w=150' }
                    ].map((item, index) => (
                      <motion.tr 
                        key={index}
                        className="hover:bg-gray-50"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <td className="px-4 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <img 
                              src={item.image} 
                              alt={item.product}
                              className="w-10 h-10 rounded-full object-cover mr-3"
                            />
                            <span className="font-medium text-gray-900">{item.product}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{item.views.toLocaleString()}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{item.sales}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{item.conversion}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-[#E60023]">{item.revenue}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        );
      case 'audience':
        return (
          <div className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-lg"
                variants={itemVariants}
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800">Démographie</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">18-24 ans</span>
                      <span className="text-sm font-medium text-gray-700">35%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div 
                        className="bg-[#E60023] h-2.5 rounded-full" 
                        style={{ width: '35%' }}
                        initial={{ width: 0 }}
                        animate={{ width: '35%' }}
                        transition={{ duration: 1, delay: 0.2 }}
                      ></motion.div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">25-34 ans</span>
                      <span className="text-sm font-medium text-gray-700">42%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div 
                        className="bg-[#E60023] h-2.5 rounded-full" 
                        style={{ width: '42%' }}
                        initial={{ width: 0 }}
                        animate={{ width: '42%' }}
                        transition={{ duration: 1, delay: 0.3 }}
                      ></motion.div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">35-44 ans</span>
                      <span className="text-sm font-medium text-gray-700">15%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div 
                        className="bg-[#E60023] h-2.5 rounded-full" 
                        style={{ width: '15%' }}
                        initial={{ width: 0 }}
                        animate={{ width: '15%' }}
                        transition={{ duration: 1, delay: 0.4 }}
                      ></motion.div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">45+ ans</span>
                      <span className="text-sm font-medium text-gray-700">8%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div 
                        className="bg-[#E60023] h-2.5 rounded-full" 
                        style={{ width: '8%' }}
                        initial={{ width: 0 }}
                        animate={{ width: '8%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                      ></motion.div>
                    </div>
                  </div>
                </div>
                
                <h4 className="text-lg font-bold mt-6 mb-4 text-gray-800">Répartition par genre</h4>
                <div className="flex items-center justify-center">
                  <div className="flex space-x-10">
                    <div className="text-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#E60023" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2a9 9 0 0 0-9 9c0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11a9 9 0 0 0-9-9z"></path>
                      </svg>
                      <p className="mt-2 font-bold">75% Femmes</p>
                    </div>
                    <div className="text-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#1DA1F2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="7" r="5"></circle>
                        <path d="M17 14h.01"></path>
                        <path d="M12 16a5 5 0 0 1 5 5v1H7v-1a5 5 0 0 1 5-5z"></path>
                      </svg>
                      <p className="mt-2 font-bold">25% Hommes</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-lg"
                variants={itemVariants}
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800">Localisation</h3>
                <div className="space-y-4">
                  {[
                    { location: 'Paris', percentage: 28 },
                    { location: 'Lyon', percentage: 15 },
                    { location: 'Marseille', percentage: 12 },
                    { location: 'Toulouse', percentage: 10 },
                    { location: 'Bordeaux', percentage: 8 },
                    { location: 'Lille', percentage: 7 },
                    { location: 'Nantes', percentage: 6 },
                    { location: 'Autres', percentage: 14 }
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{item.location}</span>
                        <span className="text-sm font-medium text-gray-700">{item.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <motion.div 
                          className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] h-2.5 rounded-full" 
                          style={{ width: `${item.percentage}%` }}
                          initial={{ width: 0 }}
                          animate={{ width: `${item.percentage}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      className="bg-white p-6 rounded-xl shadow-lg mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 
        className="text-2xl font-bold mb-6 text-gray-800"
        variants={itemVariants}
      >
        Analyse des Ventes en Direct
      </motion.h2>
      
      <motion.div variants={itemVariants} className="border-b border-gray-200">
        <nav className="flex -mb-px space-x-8">
          <button
            onClick={() => setActiveTab('performances')}
            className={`py-4 px-1 inline-flex items-center border-b-2 font-medium text-sm ${
              activeTab === 'performances'
                ? 'border-[#E60023] text-[#E60023]'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Performances
          </button>
          <button
            onClick={() => setActiveTab('produits')}
            className={`py-4 px-1 inline-flex items-center border-b-2 font-medium text-sm ${
              activeTab === 'produits'
                ? 'border-[#E60023] text-[#E60023]'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Produits
          </button>
          <button
            onClick={() => setActiveTab('audience')}
            className={`py-4 px-1 inline-flex items-center border-b-2 font-medium text-sm ${
              activeTab === 'audience'
                ? 'border-[#E60023] text-[#E60023]'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Audience
          </button>
        </nav>
      </motion.div>
      
      {renderTabContent()}
    </motion.div>
  );
};

export default LiveSalesAnalytics;
