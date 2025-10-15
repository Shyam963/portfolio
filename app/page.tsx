'use client';

import BackgroundParticles from './components/BackgroundParticles';
import { motion, Variants } from "framer-motion";

// --- YOUR PERSONAL CONTENT GOES HERE ---
const yourName = "YOUR NAME";
const yourTitle = "Data Engineer";
const aboutMe = `I specialize in architecting and maintaining scalable data pipelines, transforming complex datasets into actionable business intelligence. My passion lies in leveraging cloud-native technologies to build robust and efficient data systems.`;
const contact = {
  email: "your.email@example.com",
  linkedin: "https://linkedin.com/in/your-username",
  github: "https://github.com/your-username",
};

const skills = [
  "Java", "Python", "SQL", "Apache Spark", "Kafka", "AWS", "Docker", "Kubernetes"
];

const projects = [
  {
    title: "Real-Time Analytics Platform",
    description: "Developed a streaming data pipeline using Kafka and Spark Streaming to process over 1M events per second for live dashboarding.",
    tech: ["Kafka", "Apache Spark", "Scala", "PostgreSQL"]
  },
  {
    title: "Cloud Data Warehouse Migration",
    description: "Led the migration of an on-premise data warehouse to AWS Redshift, resulting in a 40% reduction in query time and improved scalability.",
    tech: ["AWS Glue", "Redshift", "Python", "SQL"]
  },
  {
    title: "Machine Learning Infrastructure",
    description: "Built and automated the infrastructure for deploying ML models using Docker and Kubernetes, reducing deployment time by 80%.",
    tech: ["Kubernetes", "Docker", "Jenkins", "Python"]
  }
];
// -----------------------------------------

// Animation Variants for Framer Motion
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function Home() {
  return (
    <div>
      <BackgroundParticles />
      <main className="relative z-10 mx-auto max-w-4xl px-6 py-24">
        {/* HERO SECTION */}
        <motion.section
          className="text-center mb-24"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
            {yourName}
          </h1>
          <p className="mt-4 text-xl text-slate-300">{yourTitle}</p>
        </motion.section>

        {/* ABOUT ME SECTION */}
        <motion.section
          className="mb-24 p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={cardVariants}
        >
          <h2 className="text-3xl font-bold mb-4 text-slate-100">About Me</h2>
          <p className="text-slate-300 leading-relaxed">{aboutMe}</p>
        </motion.section>

        {/* SKILLS SECTION */}
        <motion.section
          className="mb-24 p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={cardVariants}
        >
          <h2 className="text-3xl font-bold mb-6 text-slate-100">Core Technologies</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map(skill => (
              <span key={skill} className="px-4 py-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </motion.section>

        {/* PROJECTS SECTION */}
        <motion.section
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={cardVariants}
        >
          <h2 className="text-3xl font-bold mb-6 text-slate-100">Featured Projects</h2>
          <div className="space-y-8">
            {projects.map(project => (
              <div key={project.title} className="p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 transition-transform duration-300 hover:scale-105 hover:border-blue-400/50">
                <h3 className="text-xl font-bold text-blue-300">{project.title}</h3>
                <p className="mt-2 text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map(t => <span key={t} className="text-xs px-3 py-1 bg-slate-200/10 text-slate-300 rounded-md">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CONTACT SECTION */}
        <motion.footer
          className="text-center p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={cardVariants}
        >
          <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
          <div className="flex justify-center gap-6 text-slate-300">
            <a href={`mailto:${contact.email}`} className="hover:text-blue-400 transition-colors">Email</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}

