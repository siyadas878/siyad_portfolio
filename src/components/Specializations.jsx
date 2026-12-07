"use client"
import { motion } from "framer-motion";
import styles from "./Specializations.module.css";
import { Smartphone, Server, Globe, Plug, Layers, Database, Wrench, Users } from "lucide-react";

const skillsData = [
  {
    icon: <Smartphone size={32} />,
    title: "Programming & Mobile",
    skills: ["Dart & Flutter", "Kotlin", "Android & iOS", "Platform Channels"],
    color: "rgba(0, 255, 204, 0.4)"
  },
  {
    icon: <Server size={32} />,
    title: "Backend & APIs",
    skills: ["Python", "Django & FastAPI", "Node.js", "REST API Development", "WebSocket"],
    color: "rgba(153, 51, 255, 0.4)"
  },
  {
    icon: <Globe size={32} />,
    title: "Web Development",
    skills: ["Next.js", "React", "JavaScript", "Responsive Web Apps", "Admin Dashboards"],
    color: "rgba(255, 140, 0, 0.4)"
  },
  {
    icon: <Plug size={32} />,
    title: "Integrations & Streaming",
    skills: ["Odoo ERP", "Payment Gateways (N-Genius, Razorpay)", "OAuth 2.0 & Google Sign-In", "AI / LLM & Chatbots", "WebRTC, HLS/RTSP, MQTT"],
    color: "rgba(255, 51, 102, 0.4)"
  },
  {
    icon: <Layers size={32} />,
    title: "Architecture & Engineering",
    skills: ["Clean Architecture", "SOLID Principles", "MVVM", "BLoC, Provider, GetX", "Modular Architecture"],
    color: "rgba(255, 204, 0, 0.4)"
  },
  {
    icon: <Database size={32} />,
    title: "Databases & Cloud",
    skills: ["PostgreSQL & MongoDB", "SQLite & Hive", "Firebase & Supabase", "AWS (EC2, S3)"],
    color: "rgba(0, 204, 255, 0.4)"
  },
  {
    icon: <Wrench size={32} />,
    title: "DevOps & Tools",
    skills: ["Git, GitHub & Docker", "CI/CD (Codemagic, GitHub Actions)", "Nginx, Gunicorn & PM2", "Playwright"],
    color: "rgba(51, 255, 51, 0.4)"
  },
  {
    icon: <Users size={32} />,
    title: "Delivery & Collaboration",
    skills: ["Agile, Scrum & Kanban", "SDLC", "Jira, Asana & Trello", "Confluence & Technical Docs"],
    color: "rgba(255, 102, 204, 0.4)"
  }
];

export default function Specializations() {
  return (
    <section id="skills" className={styles.section}>
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={styles.header}
      >
        <h2 className={styles.title}>Specialisations</h2>
        <p className={styles.subtitle}>Technical expertise across mobile, web, backend and cloud</p>
      </motion.div>

      <div className={styles.grid}>
        {skillsData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`glass-card ${styles.card}`}
            style={{ '--hover-color': item.color }}
          >
            <div className={styles.iconWrapper} style={{ color: item.color.replace('0.4', '1') }}>
              {item.icon}
            </div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <ul className={styles.skillList}>
              {item.skills.map((skill, sIndex) => (
                <li key={sIndex} className={styles.skillItem}>{skill}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
