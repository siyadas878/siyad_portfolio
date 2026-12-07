"use client"
import { motion } from "framer-motion";
import styles from "./Experience.module.css";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experienceData = [
  {
    role: "Software Developer",
    company: "3S Group",
    duration: "03/2026 – Present",
    location: "World Trade Center, Dubai, UAE",
    points: [
      "Develop end-to-end business software spanning Flutter mobile apps, Next.js web platforms, Django backend services and REST APIs.",
      "Build and maintain backend integrations with Odoo ERP for business operations, tenant management, bookings and services.",
      "Implement AI-enabled features, including chatbot and large language model integrations.",
      "Contribute to AWS-based infrastructure and production deployments, covering hosting, configuration and releases.",
      "Deliver secure, scalable features across the full lifecycle, from requirement analysis through testing and deployment."
    ]
  },
  {
    role: "Full Stack Software Developer",
    company: "DifferentByte Technologies",
    duration: "08/2024 – 03/2026",
    location: "Kochi, Kerala",
    points: [
      "Architected 'ByteFlow', a domain-agnostic Flutter Web framework, reducing client development costs by 35% through reusable components and modular architecture.",
      "Engineered an AI-Powered Content Studio using Generative AI APIs, cutting user task completion time by 60%.",
      "Implemented a resilient WebSocket architecture for real-time data sync with sub-100ms latency under high load.",
      "Boosted conversion by 40% with a friction-less, multi-domain authentication system (OAuth2, Google Sign-In).",
      "Bridged client business requirements and scalable technical solutions in a fast-paced startup environment."
    ]
  },
  {
    role: "Software Developer – Mobile & Backend",
    company: "Techjet",
    duration: "07/2023 – 08/2024",
    location: "Bangalore, Karnataka",
    points: [
      "Spearheaded the mobile architecture migration to the BLoC pattern, improving maintainability and testability of complex enterprise apps.",
      "Bridged Flutter with native Android/iOS libraries via Platform Channels for hardware-specific functionality.",
      "Managed CI/CD pipelines with Git and cloud build tools, shortening release cycles and sustaining 99.9% crash-free sessions.",
      "Refactored legacy HTTP implementations to handle complex payloads, improving app response times by 20%."
    ]
  },
  {
    role: "Software Developer – Application Development",
    company: "Bytes",
    duration: "01/2022 – 07/2023",
    location: "Malappuram, Kerala",
    points: [
      "Developed the 'Bytes' food delivery app with real-time order tracking (Firebase) and secure payments (Razorpay).",
      "Designed and shipped complex UI/UX features for 'Building Needs', an e-commerce platform for construction materials, across Android and iOS.",
      "Collaborated with cross-functional teams to define feature specs, delivering 3 major app modules on time."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={styles.header}
      >
        <h2 className={styles.title}>Professional Journey</h2>
        <p className={styles.subtitle}>4+ years building mobile, web and backend products</p>
      </motion.div>

      <div className={styles.timeline}>
        {experienceData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className={styles.timelineItem}
          >
            <div className={styles.timelineDot}>
              <Briefcase size={16} />
            </div>
            <div className={`glass-card ${styles.timelineCard}`}>
              <div className={styles.cardHeader}>
                <h3 className={styles.role}>{item.role}</h3>
                <span className={styles.company}>{item.company}</span>
              </div>
              <div className={styles.meta}>
                <span className={styles.metaItem}><Calendar size={14} /> {item.duration}</span>
                <span className={styles.metaItem}><MapPin size={14} /> {item.location}</span>
              </div>
              <ul className={styles.points}>
                {item.points.map((point, pIndex) => (
                  <li key={pIndex} className={styles.point}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
