import { motion } from "framer-motion";
import sportsman from "../assets/sportsman-drinking-water-training-stationary-bike.png";
import horseRace from "../assets/race-hose.png";
import arena from "../assets/empty-boxing-arena-waiting-new-round-d-render-illustration.png";
import cyclist from "../assets/cyclist-leads-actionfront-view-man-riding-bicycle-racing-road.png";
import ImageContent from "./common/ImageContent";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const newsItemVariants = {
  hidden: { opacity: 0, x: -40, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  hover: {
    x: 8,
    scale: 1.02,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  }
};

const titleVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};
export default function NewsDashboard() {
  const news = [
    {
      id: 1,
      title: "6-Year-Old Horse Dies at Belmont Park After Race Injury",
      desc: "NEW YORK—A 6-year-old horse died after being injured in a race at Belmont Park ahead of next week's",
      date: "03 June 2023",
      author: "Race98",
      img: horseRace,
    },
    {
      id: 2,
      title: "Savilia Blunk Embraces Longer Season With World Cup",
      desc: "Last year, Savilia Blunk took a more conservative approach to her first season as an Elite Class athlete, skipping some",
      date: "03 June 2023",
      author: "Jony.Ls",
      img: cyclist,
    },
    {
      id: 3,
      title: "Ryan Garcia is fighting again, this time on social media",
      desc: "Boxing star Ryan Garcia and his promoter, Hall of Fame fighter Oscar De La Hoya, reignited their war of words via Twitter on",
      date: "03 June 2023",
      author: "King.F",
      img: arena,
    },
  ];

  return (
    <motion.div 
      className="bg-[#EBEEF3] mt-10 rounded-xl"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
        transition: { duration: 0.3 }
      }}
    >
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="space-y-6 p-2 sm:p-5"
          variants={containerVariants}
        >
          <motion.h2 
            className="text-2xl font-medium text-gray-800"
            variants={titleVariants}
          >
            Trending News
          </motion.h2>
          {news.map((item, index) => (
            <motion.div
              key={item.id}
              className="flex flex-col sm:flex-row items-stretch rounded-md transition overflow-hidden"
              variants={newsItemVariants}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              <motion.img
                src={item.img}
                alt={item.title}
                className="w-full sm:w-[150px] md:w-[200px] lg:w-[250px] h-48 sm:h-auto object-cover"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
              />
              <motion.div
                className={`py-4 flex flex-col justify-between flex-1 ml-5 ${
                  index !== 0 && "border-t border-[#B8C2CE]"
                }`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <motion.p 
                  className="text-[10px] text-gray-400"
                  whileHover={{ color: "#6b7280" }}
                >
                  {item.author} – {item.date}
                </motion.p>
                <motion.h3 
                  className="font-medium text-md text-gray-700 line-clamp-2 flex-grow"
                  whileHover={{
                    color: "#0ea5e9",
                    transition: { duration: 0.2 }
                  }}
                >
                  {item.title}
                </motion.h3>
                <p className="text-xs text-gray-500 font-normal line-clamp-2 mt-1">
                  {item.desc}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        <ImageContent
          image={sportsman}
          title="Cycling"
          content="DISCOVER THE MEMBER BENEFITS OF USA CYCLING!"
          date="03 June 2023"
          text="Debits"
        />
      </motion.div>
    </motion.div>
  );
}
