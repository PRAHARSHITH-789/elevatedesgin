"use client";

import { motion, Variants } from "framer-motion";
import { PenTool, Code, Sparkles, TrendingUp } from "lucide-react";

const services = [
  {
    title: "UI/UX Design",
    description: "Intuitive, user-centered designs that drive engagement and tell your brand's unique story.",
    icon: <PenTool className="w-6 h-6 text-primary" />,
    color: "bg-blue-500/10",
  },
  {
    title: "Web Development",
    description: "High-performance, scalable web applications built with modern frameworks and best practices.",
    icon: <Code className="w-6 h-6 text-secondary" />,
    color: "bg-sky-500/10",
  },
  {
    title: "Branding",
    description: "Cohesive brand identities that resonate with your audience and stand out in the market.",
    icon: <Sparkles className="w-6 h-6 text-purple-500" />,
    color: "bg-purple-500/10",
  },
  {
    title: "Digital Marketing",
    description: "Data-driven strategies to increase your visibility, traffic, and conversion rates.",
    icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
    color: "bg-emerald-500/10",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Expertise that drives results</h3>
            <p className="text-lg text-muted-foreground">
              We offer a full suite of digital services designed to help your business grow and thrive in the modern landscape.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
