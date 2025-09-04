import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import bascketBall from "../assets/basketball-equipment.png";
import hockey from "../assets/hockey-players.png";
import shuttlecocks from "../assets/three-white-shuttlecocks-badminton-racquet.png";
import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";

const articles = [
  {
    id: 1,
    category: "Basketball",
    image: bascketBall,
    author: {
      name: "Jake Will.",
      avatar: avatar1,
    },
    date: "04 June 2023",
    title: "5 Exercises Basketball Players Should Be Using To Develop Strength",
    description:
      "This article was written by Jake Willhoite from Healthlisted.com Strength in basketball isn’t all about a massive body mass or ripped muscles.",
  },
  {
    id: 2,
    category: "Hockey",
    image: hockey,
    author: {
      name: "Foxi.zacon",
      avatar: avatar2,
    },
    date: "03 June 2023",
    title:
      "Golden Knights out to fulfill owner's quest to win Stanley Cup in 6th year",
    description:
      "The Vegas Golden Knights will play the Florida Panthers in the Stanley Cup Final beginning Saturday.",
  },
  {
    id: 3,
    category: "Badminton",
    image: shuttlecocks,
    author: {
      name: "Bong Lozada",
      avatar: avatar3,
    },
    date: "01 June 2023",
    title: "‘Outdoor’ Badminton Gets Support From Local Federation",
    description:
      "The Badminton World Federation is developing Air Badminton and the country’s governing body, Philippine Badminton Association.",
  },
  {
    id: 4,
    category: "Football",
    image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Chris Jordan",
      avatar: "https://randomuser.me/api/portraits/men/36.jpg",
    },
    date: "30 May 2023",
    title: "How Football Builds Teamwork and Discipline",
    description:
      "Football is more than a game. It teaches teamwork, leadership, and resilience on and off the field.",
  },
  {
    id: 5,
    category: "Tennis",
    image: shuttlecocks,
    author: {
      name: "Serena Lee",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    date: "29 May 2023",
    title: "The Rise of Young Tennis Stars in 2023",
    description:
      "A closer look at how the new generation of tennis stars is changing the game with energy and style.",
  },
  {
    id: 6,
    category: "Cricket",
    image: hockey,
    author: {
      name: "Ravi Kumar",
      avatar: "https://randomuser.me/api/portraits/men/77.jpg",
    },
    date: "28 May 2023",
    title: "Cricket World Cup: What to Expect This Year",
    description:
      "Cricket lovers around the globe are waiting for the big event of the year. Here’s what to expect.",
  },
];

const Articles = () => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 3;

  const startIndex = page * itemsPerPage;
  const currentArticles = articles.slice(startIndex, startIndex + itemsPerPage);

  const handlePrev = () => {
    if (page > 0) setPage(page - 1);
  };

  const handleNext = () => {
    if ((page + 1) * itemsPerPage < articles.length) setPage(page + 1);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl font-medium mb-6 text-gray-800"
      >
        Sports Article
      </motion.h2>

      {/* Cards with transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8"
        >
          {currentArticles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Section */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-56 object-cover rounded-t-xl"
                />
                <span className="absolute top-3 right-3 text-white bg-gray-800 bg-opacity-70 text-xs px-3 py-1 rounded-md">
                  {article.category}
                </span>
              </motion.div>

              {/* Content */}
              <div className="p-4 mt-4">
                {/* Author */}
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <p className="text-sm text-gray-500 font-medium">
                    {article.author.name}
                  </p>
                </div>

                {/* Date */}
                <p className="text-xs text-gray-400 mb-2">{article.date}</p>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-800 leading-snug mb-2">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600">{article.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Pagination Buttons */}
      <div className="flex justify-start items-center gap-6 mt-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePrev}
          disabled={page === 0}
          className={`px-5 py-1 rounded-md text-3xl transition-all ${
            page === 0
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
        >
          ←
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleNext}
          disabled={(page + 1) * itemsPerPage >= articles.length}
          className={`px-5 py-1 rounded-md text-3xl transition-all ${
            (page + 1) * itemsPerPage >= articles.length
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
        >
          →
        </motion.button>
      </div>
    </div>
  );
};

export default Articles;
