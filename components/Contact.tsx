'use client'

import { motion } from 'framer-motion'
import { ContactForm } from './ContactForm'
import { Code2, MessageSquare, Mail, ExternalLink } from 'lucide-react'
import Link from 'next/link'

const socialLinks = [
  {
    icon: Code2,
    label: 'GitHub',
    url: 'https://github.com/KaranSinghBhandari',
  },
  {
    icon: MessageSquare,
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/karan-singh-bhandari-229b63278/',
  },
  {
    icon: Mail,
    label: 'Email',
    url: 'mailto:karansingh512004@gmail.com',
  },
]

export function Contact() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl opacity-20" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center text-4xl font-bold md:text-5xl mb-6">
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Connect</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
            Feel free to reach out using the form below or connect with me on social media.
          </p>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <ContactForm />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <h3 className="text-2xl font-semibold mb-4">Connect With Me</h3>
              <p className="text-muted-foreground mb-8">
                Reach out through any of these channels. I&apos;m always happy to discuss
                new projects and opportunities.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{link.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {link.label === 'Email' ? 'karansingh512004@gmail.com' : `@karan_singh_bhandari`}
                      </p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  </Link>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
