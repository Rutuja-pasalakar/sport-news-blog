import { motion } from "framer-motion";

const NewsCard = ({ image, category, date, title, size = "default" }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: { 
      y: -12, 
      scale: 1.03,
      rotateY: 2,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  const textVariants = {
    hover: {
      color: "#0ea5e9",
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.article
      className="rounded-xl overflow-hidden shadow-sm cursor-pointer bg-white"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
    >
      <div className={`relative w-full`}>
        {/* Full width image */}
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-contain"
          variants={imageVariants}
        />

        {/* Bottom gradient for content (white) */}
        <motion.div 
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white to-transparent"
          initial={{ opacity: 0.8 }}
          whileHover={{ opacity: 0.9 }}
        />

        {/* Content inside image */}
        <motion.div 
          className="absolute bottom-0 w-full p-4"
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.div 
            className="flex items-center text-gray-100 space-x-2 text-sm mb-1 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <span className="font-normal">
              {category} - {date}
            </span>
          </motion.div>
          <motion.h5
            className={`font-normal leading-tight text-gray-800 text-sm ${
              size === "large" ? "md:text-xl" : ""
            }`}
            variants={textVariants}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            {title}
          </motion.h5>
        </motion.div>
      </div>
    </motion.article>
  );
};

export default NewsCard;
