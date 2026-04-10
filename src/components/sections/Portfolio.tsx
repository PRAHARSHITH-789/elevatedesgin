"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Fintech Dashboard",
    category: "Product Design",
    image: "/image-1.avif",
  },
  {
    id: 2,
    title: "E-Commerce App",
    category: "Mobile App",
    image: "/image-2.avif",
  },
  {
    id: 3,
    title: "Eco-Brand Identity",
    category: "Branding",
    image: "/image-3.avif",
  },
  {
    id: 4,
    title: "AI Healthcare Platform",
    category: "Web Development",
    image: "/image-4.avif",
  },
  {
    id: 5,
    title: "Smart Home Interface",
    category: "UI/UX Design",
    image: "/image-5.avif",
  },
  {
    id: 6,
    title: "Travel Booking Portal",
    category: "Web App",
    image: "/image-6.avif",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Portfolio</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground">Featured Work</h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="#" className="hidden md:inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
              View All Projects <ArrowUpRight className="ml-1" size={20} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4 bg-muted">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="bg-primary/90 text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">View Case Study</span>
                  </div>
                </div>
              </div>
              <div className="px-1">
                <p className="text-sm text-muted-foreground font-medium mb-1">{project.category}</p>
                <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                  {project.title}
                  <ArrowUpRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" size={20} />
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="#" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
            View All Projects <ArrowUpRight className="ml-1" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
