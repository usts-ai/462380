import React from 'react';
import { motion } from 'framer-motion';

const QuickActions: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  const quickActions = [
    { 
      title: 'Programmer un Live', 
      description: 'Planifiez votre prochaine session de vente en direct', 
      icon: '📆',
      color: 'bg-gradient-to-br from-purple-500 to-indigo-600'
    },
    { 
      title: 'Ajouter des produits', 
      description: 'Gérez votre catalogue pour vos prochains Lives', 
      icon: '🛍️',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-600'
    },
    { 
      title: 'Gérer les commandes', 
      description: 'Traitement des commandes et expéditions', 
      icon: '📦',
      color: 'bg-gradient-to-br from-green-500 to-teal-600'
    },
    { 
      title: 'Analyser les performances', 
      description: 'Consultez les statistiques détaillées de vos ventes', 
      icon: '📊',
      color: 'bg-gradient-to-br from-orange-500 to-amber-600'
    },
  ];

  return (
    <motion.div 
      className="py-8 px-4 md:px-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 
        className="text-2xl font-bold mb-6 text-gray-800"
        variants={itemVariants}
      >
        Actions Rapides
      </motion.h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <motion.div
            key={index}
            className={`${action.color} rounded-xl shadow-lg overflow-hidden text-white`}
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              transition: { type: "spring", stiffness: 300, damping: 10 }
            }}
          >
            <div className="p-6">
              <div className="text-4xl mb-4">{action.icon}</div>
              <h3 className="text-xl font-bold mb-2">{action.title}</h3>
              <p className="text-white/80 text-sm">{action.description}</p>
              <div className="mt-4">
                <motion.button
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md bg-white text-gray-800 hover:bg-gray-50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Accéder
                  <svg className="ml-2 -mr-0.5 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default QuickActions;
