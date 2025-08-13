import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Dashboard from '../components/Dashboard';
import LiveSalesAnalytics from '../components/LiveSalesAnalytics';
import QuickActions from '../components/QuickActions';

const DashboardPage: React.FC = () => {
  useEffect(() => {
    // Assurer que la page commence en haut lors du chargement
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.3
      }
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gray-100 flex flex-col"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
    >
      <Header />
      
      <main className="flex-grow container mx-auto py-6 px-4 md:px-6 lg:px-8">
        <Dashboard />
        <QuickActions />
        <LiveSalesAnalytics />
      </main>
      
      <Footer />
    </motion.div>
  );
};

export default DashboardPage;
