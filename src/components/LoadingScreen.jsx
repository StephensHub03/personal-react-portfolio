import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/95"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ pointerEvents: "auto" }}
        >
          <motion.div
            className="font-display text-[2.8rem] md:text-[5.2rem] lg:text-[7rem] font-extrabold 
                      bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-600 
                      bg-clip-text text-transparent animate-gradient-x drop-shadow-xl 
                      tracking-wider uppercase leading-[1.05] select-none"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1, opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            STEPHEN
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
