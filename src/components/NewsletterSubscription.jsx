import { motion } from "framer-motion";
import playerImg from "../assets/american-football-player-posing-with-ball-white.png";
import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";
import instagram from "../assets/instagram.png";
import Pagination from "./common/Pagination";

const NewsletterSubscription = () => {
  return (
    <div className="w-full flex flex-col items-center py-10">
      <motion.div
        className="w-full flex flex-col md:flex-row items-center justify-between rounded-2xl bg-gray-300 shadow-md overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5, boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="w-full md:w-1/2 p-6 md:p-10">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1] bg-gradient-header bg-clip-text text-transparent"
          >
            NEWSLETTER
            <br />
            SUBSCRIPTION
          </motion.h2>

          <motion.div
            className="flex w-full max-w-md mt-4 md:mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.input
              type="email"
              placeholder="Enter your email"
              whileFocus={{ scale: 1.02, borderColor: "#0ea5e9" }}
              className="flex-1 px-4 py-3 rounded-l-lg border border-gray-800 focus:outline-none transition-all duration-300"
            />
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#1f2937" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-800 text-white px-5 rounded-r-lg flex items-center justify-center transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 transform"
                style={{ transform: "rotate(320deg)" }}
              >
                <path
                  fillRule="evenodd"
                  d="M4.5 12a.75.75 0 0 1 .75-.75h11.69l-3.72-3.72a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 
        1.06l-5 5a.75.75 0 1 1-1.06-1.06l3.72-3.72H5.25A.75.75 0 0 1 4.5 12z"
                  clipRule="evenodd"
                />
              </svg>
            </motion.button>
          </motion.div>
        </div>

        <motion.img
          src={playerImg}
          alt="Player"
          className="w-3/4 sm:w-2/3 md:w-1/2 lg:w-1/3"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
      </motion.div>

      <motion.div
        className="flex flex-col md:flex-row justify-between items-center w-full mt-8 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="flex space-x-4">
          {[facebook, instagram, twitter].map((icon, idx) => (
            <motion.a
              key={idx}
              href="#"
              whileHover={{ scale: 1.2, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-gray-800 text-white rounded-lg transition-all duration-300"
            >
              <img src={icon} className="w-8 h-8 sm:w-10 sm:h-10" />
            </motion.a>
          ))}
        </div>

        <div className="w-full md:w-auto flex justify-center md:justify-end">
          <Pagination />
        </div>
      </motion.div>
    </div>
  );
};

export default NewsletterSubscription;
