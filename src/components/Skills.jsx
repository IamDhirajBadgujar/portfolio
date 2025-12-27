import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section className="skills">
      <h2>Skills</h2>
      <motion.div 
        className="skill-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
        }}
      >
        {[
          "Java 8+",
          "Spring Boot",
          "REST APIs",
          "Kafka",
          "Microservices",
          "MySQL",
          "MongoDB",
          "Docker"
        ].map(skill => (
          <motion.div 
            className="skill-card"
            key={skill}
            variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
