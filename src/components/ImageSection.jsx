import { motion } from "framer-motion";
import ImageContent from "./common/ImageContent";
import sportsmanship from "../assets/two-opposing-players-give-handshake-end-game.png";
import Pagination from "./common/Pagination";

const ImageSection = () => {
  return (
    <motion.div 
      className="mt-10 bg-gray-300"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
        transition: { duration: 0.3 }
      }}
    >
      <ImageContent
        image={sportsmanship}
        title="Football"
        content="Lionel Messi Leaving Ligue 1 Team Paris Saint-Germain, Club Confirms"
        date="04 June 2023"
        text="Agence France-Presse"
        subcontent="The EuroLeague Finals Top Scorer is the individual award for the player that gained the highest points in the EuroLeague Finals"
        width="w-full md:w-3/5"
        roundedMainDiv="rounded-none"
      />
      <motion.div 
        className="flex justify-end"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <Pagination />
      </motion.div>
    </motion.div>
  );
};

export default ImageSection;
