import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <motion.h1 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Dhiraj Badgujar
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Java Backend Developer | Spring Boot | Kafka | Microservices
      </motion.p>

      <motion.div
        className="hero-buttons"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <a href="/resume.pdf" target="_blank">View Resume</a>
        <a href="https://github.com/yourusername" target="_blank">GitHub</a>
      </motion.div>
    </section>
  );
}
