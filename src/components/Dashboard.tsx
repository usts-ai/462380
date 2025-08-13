import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';

// Données mockées pour les graphiques
const salesData = [
  { name: 'Lun', ventes: 4000, commandes: 24 },
  { name: 'Mar', ventes: 3000, commandes: 18 },
  { name: 'Mer', ventes: 5000, commandes: 30 },
  { name: 'Jeu', ventes: 2780, commandes: 16 },
  { name: 'Ven', ventes: 8900, commandes: 53 },
  { name: 'Sam', ventes: 9800, commandes: 58 },
  { name: 'Dim', ventes: 7000, commandes: 41 },
];

const productData = [
  { name: 'Robes', value: 35 },
  { name: 'Accessoires', value: 25 },
  { name: 'Chaussures', value: 20 },
  { name: 'Sacs', value: 15 },
  { name: 'Autres', value: 5 },
];

const COLORS = ['#E60023', '#FF6F00', '#4CAF50', '#00AEEF', '#FFC0CB'];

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

const Dashboard: React.FC = () => {
  // Simuler le chargement des données
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      className="pt-24 pb-16 px-4 md:px-8 bg-gray-100 min-h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 
        className="text-3xl md:text-4xl font-bold mb-8 text-center md:text-left text-gray-800"
        variants={itemVariants}
      >
        Tableau de Bord - Ventes LIVE TikTok
      </motion.h1>

      {/* Cartes des KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          { title: 'Ventes totales', value: 157890, prefix: '€', color: 'from-red-500 to-pink-600', icon: '💰' },
          { title: 'Commandes', value: 732, color: 'from-orange-500 to-amber-600', icon: '📦' },
          { title: 'Taux de conversion', value: 24.7, suffix: '%', color: 'from-green-500 to-emerald-600', icon: '📈' },
          { title: 'Clients actifs', value: 3486, color: 'from-blue-500 to-cyan-600', icon: '👥' }
        ].map((kpi, index) => (
          <motion.div
            key={index}
            className={`bg-white rounded-xl shadow-lg p-6 bg-gradient-to-br ${kpi.color} text-white`}
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">{kpi.title}</h3>
              <span className="text-3xl">{kpi.icon}</span>
            </div>
            <div className="text-3xl font-bold">
              {kpi.prefix}
              <CountUp end={kpi.value} duration={2.5} separator=" " decimal="," decimals={kpi.suffix === '%' ? 1 : 0} />
              {kpi.suffix}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Graphiques de ventes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <motion.div 
          className="bg-white p-6 rounded-xl shadow-lg"
          variants={itemVariants}
        >
          <h3 className="text-xl font-bold mb-4 text-gray-800">Ventes Journalières</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={salesData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E60023" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#E60023" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fill: '#666' }} />
                <YAxis tick={{ fill: '#666' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: 'none', 
                    borderRadius: '8px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                  }}
                  formatter={(value) => [`${value} €`, 'Ventes']}
                  labelStyle={{ color: '#333', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="ventes" 
                  stroke="#E60023" 
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          className="bg-white p-6 rounded-xl shadow-lg"
          variants={itemVariants}
        >
          <h3 className="text-xl font-bold mb-4 text-gray-800">Performance par Catégorie</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <div className="flex flex-col md:flex-row h-full w-full">
                <div className="w-full md:w-1/2 h-full">
                  <PieChart width={300} height={300}>
                    <Pie
                      data={productData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      innerRadius={50}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                      animationDuration={1500}
                      animationBegin={200}
                      label={({name, percent}) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                      labelLine={false}
                    >
                      {productData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Part des ventes']} />
                  </PieChart>
                </div>
                <div className="w-full md:w-1/2 h-full flex items-center">
                  <ul className="space-y-2 w-full">
                    {productData.map((item, index) => (
                      <li key={index} className="flex items-center">
                        <span 
                          className="w-4 h-4 rounded-full inline-block mr-2" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></span>
                        <span className="text-gray-700">{item.name}: {item.value}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Statistiques commandes */}
      <motion.div 
        className="bg-white p-6 rounded-xl shadow-lg mb-8"
        variants={itemVariants}
      >
        <h3 className="text-xl font-bold mb-4 text-gray-800">Commandes Quotidiennes</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={salesData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fill: '#666' }} />
              <YAxis tick={{ fill: '#666' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: 'none', 
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />
              <Bar 
                dataKey="commandes" 
                name="Nombre de commandes" 
                fill="#FF6F00" 
                radius={[4, 4, 0, 0]}
                animationDuration={2000}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Commandes récentes et Inventaire */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          className="bg-white p-6 rounded-xl shadow-lg"
          variants={itemVariants}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Commandes Récentes</h3>
            <motion.button 
              className="text-[#E60023] font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir tout
            </motion.button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { id: '#2489', client: 'Marie Dupont', total: '89,90 €', status: 'Livré', statusColor: 'bg-green-100 text-green-800' },
                  { id: '#2488', client: 'Thomas Martin', total: '124,50 €', status: 'En cours', statusColor: 'bg-blue-100 text-blue-800' },
                  { id: '#2487', client: 'Julie Lefebvre', total: '67,20 €', status: 'En cours', statusColor: 'bg-blue-100 text-blue-800' },
                  { id: '#2486', client: 'Pierre Moreau', total: '145,70 €', status: 'Préparation', statusColor: 'bg-yellow-100 text-yellow-800' },
                  { id: '#2485', client: 'Sophie Petit', total: '38,50 €', status: 'Livré', statusColor: 'bg-green-100 text-green-800' },
                ].map((order, index) => (
                  <motion.tr 
                    key={index}
                    className="hover:bg-gray-50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-700">{order.client}</td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-700">{order.total}</td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${order.statusColor}`}>
                        {order.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div 
          className="bg-white p-6 rounded-xl shadow-lg"
          variants={itemVariants}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Produits Populaires</h3>
            <motion.button 
              className="text-[#E60023] font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Gérer l'inventaire
            </motion.button>
          </div>
          <ul className="space-y-4">
            {[
              { name: 'Robe d\'été fleurie', price: '39,90 €', stock: 24, image: 'https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg?auto=compress&cs=tinysrgb&w=150' },
              { name: 'Sac à main tendance', price: '59,99 €', stock: 8, image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=150' },
              { name: 'Chaussures décontractées', price: '49,50 €', stock: 15, image: 'https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&cs=tinysrgb&w=150' },
              { name: 'Bijoux fantaisie', price: '19,90 €', stock: 32, image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=150' }
            ].map((product, index) => (
              <motion.li 
                key={index}
                className="flex items-center p-2 hover:bg-gray-50 rounded-lg transition-colors"
                whileHover={{ x: 5 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded-md mr-4"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{product.name}</h4>
                  <div className="flex justify-between mt-1">
                    <span className="text-[#E60023] font-semibold">{product.price}</span>
                    <span className="text-gray-500 text-sm">Stock: {product.stock}</span>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
