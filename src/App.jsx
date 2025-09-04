import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Sidebar from './components/Sidebar';
import './App.css';
import CategoryGrid from './components/CategoryGrid';
import NewsDashboard from './components/NewsDashboard';
import ImageSection from './components/ImageSection';
import Section from './components/Section';
import Articles from './components/Articles';
import NewsletterSubscription from './components/NewsletterSubscription';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.8
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2
    }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};
function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div 
        className="min-h-screen bg-gray-50"
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        {/* Header */}
        <Header />

        {/* Main Content */}
        <motion.main 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 py-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12"
            variants={fadeInUp}
          >
            
            <div className="lg:col-span-3">
              <HeroSection />
            </div>
            
            <div className="lg:col-span-1">
              <Sidebar />
            </div>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <CategoryGrid/>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <NewsDashboard/>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <ImageSection/>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <Section/>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <Articles/>
          </motion.div>
          
          <motion.div variants={fadeInUp}>
            <NewsletterSubscription/>
          </motion.div>
        </motion.main>
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
