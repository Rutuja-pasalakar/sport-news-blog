import { motion } from 'framer-motion';
import Today1 from '../assets/beautiful-young-african-woman-sports-clothing-running.png';
import Today2 from '../assets/fastaccelerating-race-car-formula-one-racing-amid-sunset.png'
import NewsCard from './NewsCard';

const sidebarVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      staggerChildren: 0.2
    }
  }
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8, rotateX: -15 },
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.05,
    rotateX: 5,
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  }
};

const newsItemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};
const Sidebar = () => {
  const todayNews = [
    {
      image: Today1,
      category: "Race98",
      date: "03 June 2023",
      title: "Ethiopian runners took the top four spots."
    },
    {
      image: Today2,
      category: "INDYCAR",
      date: "03 June 2023",
      title: "IndyCar Detroit: Dixon quickest in second practice"
    }
  ];

  return (
    <motion.aside 
      className="space-y-8 pt-1 lg:pt-16"
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
    >
      <div>
        <motion.div 
          className="bg-[#E1E8F0] text-gray-200 px-8 py-1 rounded-md inline-block mb-8 font-medium text-lg"
          variants={tagVariants}
          whileHover="hover"
          whileTap={{ scale: 0.95 }}
        >
          Today
        </motion.div>
        
        <motion.div 
          className="space-y-8"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.3
              }
            }
          }}
        >
          {todayNews.map((news, index) => (
            <motion.div
              key={index}
              variants={newsItemVariants}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
            >
              <NewsCard {...news} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;