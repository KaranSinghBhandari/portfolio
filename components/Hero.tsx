'use client'

import { TypingEffect } from './TypingEffect'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-card/30 pt-20"
    >
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl opacity-20" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/20 blur-3xl opacity-20" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex min-h-[calc(100vh-200px)] flex-col items-center justify-center text-center"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl font-bold md:text-7xl lg:text-8xl">
              Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Karan</span>
            </h1>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-6 text-xl md:text-2xl">
            <p>I&apos;m a <TypingEffect /></p>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8 max-w-2xl">
            <p className="text-lg text-muted-foreground">
              Crafting elegant digital experiences with modern technologies. Passionate about
              clean code, responsive design, and building scalable solutions.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/50 hover:scale-105"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-border px-8 py-3 font-semibold transition-all hover:bg-muted"
            >
              Get in Touch
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="h-6 w-6 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
