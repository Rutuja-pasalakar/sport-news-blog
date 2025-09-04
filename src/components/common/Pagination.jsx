import React, { useState } from "react";
import { motion } from "framer-motion";

const buttonVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.1,
    y: -2,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  },
  tap: {
    scale: 0.95,
    transition: { duration: 0.1 }
  },
  disabled: {
    scale: 0.9,
    opacity: 0.5
  }
};

const pageButtonVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.2,
    y: -3,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  },
  active: {
    scale: 1.1,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)"
  }
};
const Pagination = ({ totalPages = 4 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <motion.div 
      className="flex items-center justify-center space-x-2 p-4"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1
          }
        }
      }}
    >
      <motion.button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-5 py-1 rounded-sm transition text-3xl ${
          currentPage === 1
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-gray-800 text-white hover:bg-gray-700"
        }`}
        variants={buttonVariants}
        whileHover={currentPage === 1 ? "disabled" : "hover"}
        whileTap={currentPage === 1 ? {} : "tap"}
      >
        ←
      </motion.button>

      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        return (
          <motion.button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`w-10 h-10 rounded-full transition text-lg ${
              currentPage === page
                ? "bg-gray-800 text-gray-300"
                : "text-gray-100 hover:bg-gray-200"
            }`}
            variants={pageButtonVariants}
            whileHover="hover"
            whileTap="tap"
            animate={currentPage === page ? "active" : "visible"}
          >
            {page}
          </motion.button>
        );
      })}

      <motion.button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-5 py-1 rounded-sm transition text-3xl ${
          currentPage === totalPages
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-gray-800 text-white hover:bg-gray-700"
        }`}
        variants={buttonVariants}
        whileHover={currentPage === totalPages ? "disabled" : "hover"}
        whileTap={currentPage === totalPages ? {} : "tap"}
      >
        →
      </motion.button>
    </motion.div>
  );
};

export default Pagination;
