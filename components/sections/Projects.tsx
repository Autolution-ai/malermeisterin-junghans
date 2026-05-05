"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/lib/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="referenzen" className="py-24 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <AnimatedSection className="mb-16">
          <SectionHeading
            label="Unsere Arbeit"
            title="Ausgewählte Referenzen"
            subtitle="Jedes Projekt ist einzigartig – wie der Mensch, der darin lebt."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {projects.map((project) => (
            <StaggerItem
              key={project.id}
              className={cn(
                "relative overflow-hidden rounded-xl",
                project.span === "tall" && "row-span-2",
                project.span === "wide" && "col-span-2"
              )}
            >
              <motion.div
                className="relative w-full h-full group cursor-pointer"
                whileHover="hover"
              >
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <motion.div
                  variants={{
                    hover: { opacity: 1 },
                  }}
                  initial={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate/70 flex flex-col items-center justify-center gap-2 transition-opacity duration-300"
                >
                  <p className="font-sans text-xs text-gold tracking-widest uppercase">
                    {project.category}
                  </p>
                  <p className="font-serif text-cream text-lg text-center px-4">
                    {project.title}
                  </p>
                </motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
