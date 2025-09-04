import React from "react";
import { motion } from "framer-motion";
import karate from "../assets/karate-fighters.png";
import boxer from "../assets/boxer.png";
import golf from "../assets/golf.png";
import ball from "../assets/ball.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 15 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 14 },
  },
};

const Section = () => {
  return (
    <motion.div
      className="py-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side */}
        <motion.div variants={fadeUp}>
          <h2 className="text-2xl font-medium mb-6 text-gray-800">
            Recent News
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Card */}
            <motion.div
              className="relative rounded-2xl shadow-md overflow-hidden"
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <motion.img
                src={karate}
                alt="Taekwondo"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-[#C2B280]/80 to-[#E5AA70]/80 p-4">
                <motion.p
                  className="text-sm text-gray-100"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Day 5 Highlights
                </motion.p>
                <motion.h3
                  className="text-lg font-semibold text-gray-100"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Baku 2023 World Taekwondo Championships
                </motion.h3>
              </div>
            </motion.div>

            {/* Middle News List */}
            <motion.div
              className="rounded-2xl shadow-md p-4 bg-gray-300 flex flex-col justify-between"
              variants={fadeUp}
            >
              <motion.div
                className="space-y-4"
                variants={containerVariants}
              >
                {[
                  {
                    img: boxer,
                    title: "Baku 2023 Taekwondo Championships",
                    tag: "#Pollar. 87 – 12 July 2023",
                  },
                  {
                    img: golf,
                    title: "Open Championship Royal Liverpool Golf",
                    tag: "#Golf. Toni – 20 July 2023",
                  },
                  {
                    img: ball,
                    title: "Ireland Tour of England Test 2023",
                    tag: "#Cricket. Toni – 27 July 2023",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 p-2 rounded-lg cursor-pointer"
                    variants={rowVariants}
                    whileHover={{
                      backgroundColor: "#f3f4f6",
                      x: 5,
                      transition: { duration: 0.3 },
                    }}
                  >
                    <motion.img
                      src={item.img}
                      alt="news"
                      className="w-14 h-14 object-cover rounded-md"
                      whileHover={{ scale: 1.1, rotate: 2 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    />
                    <div>
                      <p className="text-xs text-gray-500">{item.tag}</p>
                      <motion.h4
                        className="text-sm font-medium"
                        whileHover={{ color: "#0ea5e9" }}
                      >
                        {item.title}
                      </motion.h4>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Button */}
              <motion.div
                className="flex justify-center mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  className="px-4 py-1 text-gray-800 rounded-md bg-gray-200 hover:bg-gray-100"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  More →
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side (Table) */}
        <motion.div variants={fadeUp}>
          <h2 className="text-2xl font-medium mb-6 text-gray-800">
            Clubs Ranking
          </h2>
          <motion.div
            className="rounded-2xl shadow-md p-4 bg-gray-300 overflow-x-auto"
            variants={fadeUp}
          >
            <motion.table
              className="w-full text-sm text-left"
              variants={containerVariants}
            >
              <thead className="text-gray-800 border-b">
                <tr>
                  <th className="py-4">Club</th>
                  <th>GP</th>
                  <th>W</th>
                  <th>D</th>
                  <th>L</th>
                  <th>F</th>
                  <th>A</th>
                  <th>GD</th>
                </tr>
              </thead>
              <tbody className="text-gray-800 font-medium">
                {[
                  {
                    name: "Manchester City",
                    logo: "https://logo.clearbit.com/mancity.com",
                    stats: [38, 29, 6, 3, 99, 26, 73],
                  },
                  {
                    name: "Liverpool",
                    logo: "https://logo.clearbit.com/liverpoolfc.com",
                    stats: [38, 28, 8, 2, 94, 26, 68],
                  },
                  {
                    name: "Chelsea",
                    logo: "https://logo.clearbit.com/chelseafc.com",
                    stats: [38, 21, 11, 6, 76, 33, 43],
                  },
                  {
                    name: "Tottenham Hotspur",
                    logo: "https://logo.clearbit.com/tottenhamhotspur.com",
                    stats: [38, 22, 5, 11, 69, 40, 29],
                  },
                  {
                    name: "Arsenal",
                    logo: "https://logo.clearbit.com/arsenal.com",
                    stats: [38, 22, 3, 13, 61, 48, 13],
                  },
                  {
                    name: "Manchester United",
                    logo: "https://logo.clearbit.com/manutd.com",
                    stats: [38, 16, 10, 12, 57, 57, 0],
                  },
                ].map((row, i) => (
                  <motion.tr
                    key={i}
                    className="border-b last:border-0 cursor-pointer"
                    variants={rowVariants}
                    whileHover={{ backgroundColor: "#f9fafb", scale: 1.01 }}
                  >
                    <td className="py-2 flex items-center gap-2">
                      {i + 1}
                      <motion.img
                        src={row.logo}
                        alt={row.name}
                        className="w-6 h-6 rounded-full"
                        whileHover={{ scale: 1.2 }}
                      />
                      {row.name}
                    </td>
                    {row.stats.map((stat, idx) => (
                      <motion.td
                        key={idx}
                        whileHover={{ scale: 1.1, fontWeight: "bold" }}
                      >
                        {stat}
                      </motion.td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Section;
