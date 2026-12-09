import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";

const NAME = "Nikhil Pathak";

// A brief branded introduction; the line indicates the intro's duration,
// rather than pretending to measure downloaded assets.
export default function LoadingScreen({ isVisible, duration = 1250 }) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isVisible && (
        <Motion.div
          className="loader"
          initial={false}
          exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.4 } }}
          aria-label="Loading portfolio"
          role="status"
        >
          <Motion.div
            className="loader-inner"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="loader-name">{NAME}<span aria-hidden="true">.</span></p>
            <p className="loader-role">Frontend engineer</p>
            <div className="loader-rule" aria-hidden="true">
              <Motion.i
                initial={{ scaleX: reduceMotion ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0 : duration / 1000, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
