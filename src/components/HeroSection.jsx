import { motion } from 'framer-motion';
import BasketballPlayer from '../assets/basketball-player.png';
import BasketballSport from '../assets/basketball-sport.png';

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      staggerChildren: 0.3
    }
  }
};

const textVariants = {
  hidden: { opacity: 0, x: -60, rotateY: -15 },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: {
      duration: 1.2,
      ease: "easeOut"
    }
  }
};

const imageVariants = {
  hidden: { scale: 0.8, opacity: 0, rotate: -5 },
  visible: {
    scale: 1,
    opacity: 1,
    rotate: 0,
    transition: {
      duration: 1.5,
      ease: "easeOut",
      type: "spring",
      stiffness: 100
    }
  }
};

const buttonVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.05,
    y: -3,
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 }
  }
};
const HeroSection = () => {
  return (
    <motion.section 
  className="bg-gray-50 flex items-start relative overflow-hidden"
  variants={heroVariants}
  initial="hidden"
  animate="visible"
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-1 py-2 lg:py-12 w-full">

    <div className="relative flex items-start justify-start">

      <div className="relative inline-block">
        <motion.div
          className="absolute inset-0 bg-no-repeat bg-center bg-contain"
          style={{
            backgroundImage: `url(${BasketballSport})`,
            backgroundSize: '100%',
            willChange: 'opacity, transform',
            backfaceVisibility: 'hidden'
          }}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        <motion.h2
          className="relative text-3xl lg:text-[85px] mb-0 font-black leading-[1] z-10 
           bg-gradient-header bg-clip-text text-transparent"
          variants={textVariants}
          whileHover={{
            scale: 1.02,
            transition: { duration: 0.3 }
          }}
          style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
        >
          TOP <br />
          SCORER TO <br />
          THE FINAL <br />
          MATCH
        </motion.h2>

      </div>

      <motion.img
        src={BasketballPlayer}
        alt="Basketball player in action"
        className="absolute left-[11%] lg:left-[17%] w-[300px] lg:w-[750px] z-20"
        variants={imageVariants}
        whileHover={{ 
          scale: 1.03,
          rotate: 2,
          transition: { duration: 0.3 }
        }}
        drag
        dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
        dragElastic={0.1}
        style={{ willChange: 'transform, opacity', backfaceVisibility: 'hidden' }}
      />
    </div>

    <div className="flex justify-center">
      <motion.p
        className="relative z-30 max-w-sm text-start text-gray-800 font-normal text-base sm:text-base md:text-lg leading-relaxed mt-32 sm:mt-52 md:mt-20 lg:mt-36 ml-0 lg:ml-80"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        style={{ willChange: 'transform, opacity' }}
      >
        The EuroLeague Finals Top Scorer is the individual award for the player that gained the highest points in the EuroLeague Finals
      </motion.p>
    </div>

    <div className="flex justify-center mt-6 ml-0 lg:ml-44">
      <motion.button
        className="bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold text-lg tracking-wide hover:bg-gray-800 transition-colors duration-200"
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        initial="hidden"
        animate="visible"
        style={{ willChange: 'transform, opacity' }}
      >
        CONTINUE READING
      </motion.button>
    </div>
  </div>
</motion.section>

  );
};

export default HeroSection;
