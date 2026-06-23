'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Code2, ExternalLink } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'User Authentication System',
    description: 'Secure user authentication and authorization system with role-based access control.',
    image: '/project-1.png',
    tags: ['React', 'Node.js', 'TailwindCSS', 'MongoDB'],
    github: 'https://github.com/KaranSinghBhandari/Secure-Login-App',
    live: 'https://example.com',
  },
  {
    id: 2,
    title: 'Lost And Found Portal',
    description: 'Platform for reporting and locating lost and found items within an organization.',
    image: '/project-2.png',
    tags: ['Next.js', 'EJS', 'SQL', 'HTML/CSS', 'JavaScript'],
    github: 'https://github.com/KaranSinghBhandari/LOSTANDFOUND',
    live: 'https://example.com',
  },
  {
    id: 3,
    title: 'Hostel Leave Management System',
    description: 'System for managing leave applications and approvals for hostel students.',
    image: '/project-3.png',
    tags: ['HTML/CSS', 'PHP', 'SQL', 'JavaScript'],
    github: 'https://github.com/KaranSinghBhandari/Hostel-Leave-Management-System',
    live: 'https://example.com',
  },
]

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center text-4xl font-bold md:text-5xl mb-6">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Projects</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Showcase of my recent work and favorite projects I&apos;ve built using modern technologies.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Code2 className="h-4 w-4" />
                    Code
                  </Link>
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
