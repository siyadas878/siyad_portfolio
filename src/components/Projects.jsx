"use client"
import { motion } from "framer-motion";
import styles from "./Projects.module.css";
import Image from "next/image";
import { ExternalLink, Github, Apple, Smartphone } from "lucide-react";

const projectsData = [
  {
    title: "3S Business",
    company: "3S Group · Dubai",
    description: "All-in-one business services platform for the UAE: company formation, visa processing, licensing and workspace bookings, with real-time service tracking and secure in-app payments.",
    highlights: [
      "Flutter app backed by Django REST APIs integrated with Odoo ERP",
      "N-Genius payment gateway, rewards, loyalty and push notifications",
      "Next.js admin portal, deployed on AWS with Nginx, Gunicorn and PM2"
    ],
    image: "/images/3s_business.jpg",
    tags: ["Flutter", "Django REST", "Odoo ERP", "N-Genius", "Next.js", "AWS"],
    links: {
      web: "https://3sbusinessme.com/",
      ios: "https://apps.apple.com/ae/app/3s-business/id6791961101",
      android: "https://play.google.com/store/apps/details?id=com.my_business.app"
    },
    github: "#"
  },
  {
    title: "BizCity Workspace",
    company: "3S Group · Dubai",
    description: "Coworking and business workspace platform for booking coworking spaces, meeting rooms, offices and conference rooms, with tenant services, café ordering and an AI assistant.",
    highlights: [
      "Workspace booking across multiple BizCity locations and facility types",
      "Tenant management, credit/reward system, café loyalty and promotions",
      "Next.js admin dashboard for locations, spaces, bookings, tenants and pricing"
    ],
    image: "/images/bizcity_workspace.jpg",
    tags: ["Flutter", "Next.js", "Django REST", "Odoo", "Supabase", "Firebase"],
    links: {
      web: "https://bizcitygroup.com/",
      ios: "https://apps.apple.com/ae/app/bizcity-workspace/id6807295684",
      android: "https://play.google.com/store/apps/details?id=com.bizcity.app"
    },
    github: "#"
  },
  {
    title: "ByteFlow",
    company: "DifferentByte Technologies",
    description: "Domain-agnostic Flutter Web framework with an AI-powered Content Studio, cutting client development costs by 35% and user task completion time by 60%.",
    highlights: [
      "Reusable component libraries and modular architecture",
      "Resilient WebSocket sync with sub-100ms latency under load",
      "Multi-domain OAuth2 / Google Sign-In that boosted conversion by 40%"
    ],
    image: "/images/byteflow_image.png",
    tags: ["Flutter Web", "Generative AI", "WebSockets", "OAuth2"],
    links: {
      web: "https://byteflow.bot/"
    },
    github: "#"
  },
  {
    title: "Courseway (Course Connect)",
    description: "Cross-platform app that streamlines the study abroad process, from course discovery to applications, with detailed course, institution and pricing information.",
    image: "/images/courseconnect_image.png",
    tags: ["Flutter", "Web · Android · iOS", "Responsive UI"],
    links: {
      web: "https://www.courseway.ai/",
      ios: "https://apps.apple.com/us/app/courseway/id6757051936",
      android: "https://play.google.com/store/apps/details?id=com.santamonica.courseway"
    },
    github: "#"
  },
  {
    title: "MAOWL (Home Automation)",
    description: "Cross-platform app for controlling smart devices, monitoring sensor data and managing home routines, so users can interact with their home from anywhere in the world.",
    image: "/images/maowl_image.png",
    tags: ["Flutter", "Supabase", "Python", "FastAPI", "Raspberry Pi"],
    links: {},
    github: "#"
  },
  {
    title: "Bytes",
    description: "Food ordering and management app for Android and iOS, with real-time order tracking via Firebase and secure payments via Razorpay.",
    image: "/images/bytes_image.png",
    tags: ["Flutter", "Firebase", "Razorpay", "Real-time"],
    links: {
      ios: "https://apps.apple.com/ae/app/bytes-online-delivery/id1628595159",
      android: "https://play.google.com/store/apps/details?id=com.tapps.delivery"
    },
    github: "#"
  },
  {
    title: "Centre Square Mall",
    description: "Mall loyalty and experience app that enhances shopping with rewards, vouchers, store directories and real-time updates.",
    image: "/images/centre square.png",
    tags: ["Flutter", "Loyalty System", "Rewards"],
    links: {
      ios: "https://apps.apple.com/us/app/centre-square-mall/id6575363880",
      android: "https://play.google.com/store/apps/details?id=com.centresquare.loyalty"
    },
    github: "#"
  },
  {
    title: "The Volt",
    description: "Radar detection app that improves driver safety with real-time alerts for speed cameras, EV charging stations and road hazards.",
    image: "/images/volt.png",
    tags: ["Flutter", "Google Maps", "Real-time Alerts"],
    links: {
      android: "https://play.google.com/store/apps/details?id=com.volt.map"
    },
    github: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={styles.header}
      >
        <h2 className={styles.title}>Major Projects</h2>
        <p className={styles.subtitle}>Live products shipped to the App Store, Google Play and the web</p>
      </motion.div>

      <div className={styles.grid}>
        {projectsData.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: (index % 2) * 0.15 }}
            className={`glass-card ${styles.card}`}
          >
            <div className={styles.imageWrapper}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                className={styles.image}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className={styles.content}>
              {project.company && <span className={styles.company}>{project.company}</span>}
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              {project.highlights && (
                <ul className={styles.highlights}>
                  {project.highlights.map((h, hIndex) => (
                    <li key={hIndex}>{h}</li>
                  ))}
                </ul>
              )}
              <div className={styles.tags}>
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className={styles.tag}>{tag}</span>
                ))}
              </div>

              <div className={styles.cardLinks}>
                {project.github && project.github !== "#" && (
                  <a href={project.github} className={styles.cardLink} target="_blank" rel="noopener noreferrer">
                    <Github size={18} />
                    <span>GitHub</span>
                  </a>
                )}
                {project.links?.web && (
                  <a href={project.links.web} className={styles.cardLink} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={18} />
                    <span>Website</span>
                  </a>
                )}
                {project.links?.ios && (
                  <a href={project.links.ios} className={styles.cardLink} target="_blank" rel="noopener noreferrer">
                    <Apple size={18} />
                    <span>App Store</span>
                  </a>
                )}
                {project.links?.android && (
                  <a href={project.links.android} className={styles.cardLink} target="_blank" rel="noopener noreferrer">
                    <Smartphone size={18} />
                    <span>Play Store</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
