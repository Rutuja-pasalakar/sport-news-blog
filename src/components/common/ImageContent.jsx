import React from "react";
import { motion } from "framer-motion";

const ImageContent = ({
  image,
  title,
  content,
  date,
  subcontent,
  text,
  width = "w-full",
  roundedMainDiv = "rounded-xl",
}) => {
  return (
    <div className="overflow-hidden"> {/* <-- Add this wrapper */}
      <motion.div
        className={`relative ${roundedMainDiv} shadow-md min-h-[16rem] sm:min-h-[20rem] md:min-h-[24rem] lg:min-h-[28rem]`}
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-2 md:p-6 lg:p-6">
          <div className={width}>
            <div className="absolute top-2 md:top-5 left-2 md:left-5 text-gray-300 px-4 py-1 rounded-sm text-lg border border-gray-300 font-normal">
              {title}
            </div>
            <p className="text-primary-50 text-sm mb-1">
              {text} – {date}
            </p>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-extrabold text-white text-primary-50">
              {content}
            </h3>
            <h3 className="text-xs sm:text-xs md:text-xl lg:text-2xl font-medium text-primary-50 mt-3">
              {subcontent}
            </h3>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ImageContent;
