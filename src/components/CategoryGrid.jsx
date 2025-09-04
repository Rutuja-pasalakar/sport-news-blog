import { motion } from "framer-motion";
import soccer from "../assets/soccer-ball-green-grass-soccer-field.png";
import carSport from "../assets/sport-car-is-drifting-track-with-smoke-around-it.png";
import pingPong from "../assets/red-ping-pong-racket-sports-equipment 1.png";
import basketBall from "../assets/close-up-basketball-outdoors.png";

const categories = [
  { name: "FOOTBALL", img: soccer },
  { name: "BASKET BALL", img: basketBall },
  { name: "CAR SPORT", img: carSport },
  { name: "TABLE TENNIS", img: pingPong },
];

const itemVariants = (direction) => ({
  hidden: { opacity: 0, x: direction },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 40,
      damping: 20,
      mass: 0.5,
    },
  },
});

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const CategoryFlexRows = () => {
  return (
    <section className="bg-gray-50 py-5">
      <h2 className="text-2xl font-normal text-gray-800 mb-6">Category</h2>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {categories.map((cat, i) => {
          const fromDirection = i < 2 ? -100 : 100;

          return (
            <div key={i} className="overflow-hidden w-full"> {/* <-- wrapper fixes mobile space */}
              <motion.div
                className="flex flex-col items-center"
                variants={itemVariants(fromDirection)}
                whileHover={{ scale: 1.05 }}
              >
                {i % 2 === 0 && (
                  <div className="bg-[#EBEEF3] rounded-lg w-full mb-6">
                    <h2 className="p-5 font-extrabold bg-gradient-header bg-clip-text text-transparent text-center text-xl md:text-2xl lg:text-3xl">
                      {cat.name}
                    </h2>
                  </div>
                )}

                <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {i % 2 !== 0 && (
                  <div className="bg-[#EBEEF3] rounded-lg w-full mt-6">
                    <h2 className="p-5 font-extrabold bg-gradient-header bg-clip-text text-transparent text-center text-xl md:text-2xl lg:text-3xl">
                      {cat.name}
                    </h2>
                  </div>
                )}
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default CategoryFlexRows;
