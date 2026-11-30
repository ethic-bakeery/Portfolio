"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import {
  CodeBracketIcon,
  AcademicCapIcon,
  BriefcaseIcon,
} from "@heroicons/react/24/outline";
import Navbar from "@/components/Navbar";

export default function AboutPage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mx-auto max-w-4xl"
        >
          <motion.div variants={item} className="mb-12">
            <div className="inline-block rounded-lg bg-editor-background px-3 py-1 font-mono text-sm text-editor-text">
              <span className="text-[#569CD6]">class</span>{" "}
              <span className="text-[#4EC9B0]">About</span>{" "}
              <span className="text-[#D4D4D4]">{ }</span>
            </div>
          </motion.div>

          <div className="mb-12 flex flex-col items-center md:flex-row md:items-start md:space-x-8">
            <motion.div variants={item} className="mb-8 md:mb-0 md:w-1/3">
              <div className="relative h-64 w-64 overflow-hidden rounded-full">
                <Image
                  src="/profile.jpg"
                  alt="Abubakar Usman"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

            <div className="md:w-2/3">
              <motion.h1
                variants={item}
                className="mb-8 font-mono text-4xl font-bold tracking-tight"
              >
                About Me
              </motion.h1>

              <motion.div
                variants={item}
                className="prose prose-lg dark:prose-invert"
              >
                <p>
                  I'm Abubakar Usman, a SOC Analyst focused on protecting digital environments. I monitor alerts, investigate suspicious activity, escalate real incidents, and document my findings clearly.
                </p>
                <p>
                  I also hunt for threats and improve detection rules to cut false alarms and speed up response. I write detections in Sigma, YARA, and Suricata, work with AWS, Azure, and Google Cloud, and build Python tools that automate repetitive work.
                </p>
                <p>
                  I’m moving toward security engineering, building the detections and automation that help security teams scale. I graduated with a B.Tech in Computer Science and Engineering (cybersecurity specialization) from SRM Institute of Science and Technology, and I also hold a diploma in IT.
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            variants={item}
            className="my-8 grid gap-6 md:grid-cols-3"
          >
            <div className="rounded-lg border border-border bg-card p-6">
              <CodeBracketIcon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">Technical Expertise</h3>
              <p className="text-sm text-muted-foreground">
                Detection rules (Sigma, YARA, Suricata), SIEM, Threat Hunting, Incident Response, Digital Forensics, AWS, Azure and Google Cloud, Python Automation
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <AcademicCapIcon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">Education</h3>
              <p className="text-sm text-muted-foreground">
                B.Tech in CSE with Cybersecurity specialization – SRM Institute (2026)<br />
                Diploma in Information Technology – Modibbo Adama University
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <BriefcaseIcon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">Experience</h3>
              <p className="text-sm text-muted-foreground">
                SOC Analyst, Threat Hunter, Automation Developer, and Bug Bounty Hunter
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="prose prose-lg dark:prose-invert"
          >
            <h2 className="mb-4 text-2xl font-bold">What I Do</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Monitor alerts, investigate suspicious activity, and escalate confirmed incidents</li>
              <li>Hunt for threats and anomalies using MITRE ATT&CK, Sigma, and YARA</li>
              <li>Write and tune detection rules to cut false alarms and speed up response</li>
              <li>Automate incident triage, phishing analysis, and reporting workflows</li>
              <li>Analyze memory dumps and disk images to trace malware behavior</li>
              <li>Build security tools like audit scripts, network monitors, and analyzers</li>
              <li>Look for vulnerabilities through bug bounty programs</li>
            </ul>

            <h2 className="mb-4 mt-8 text-2xl font-bold">Core Values</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Threat-driven defense and proactive hunting</li>
              <li>Clean code, repeatable workflows, and well-documented solutions</li>
              <li>Knowledge sharing through blogs, writeups, and open source</li>
              <li>Resilience, curiosity, and always learning something new</li>
            </ul>
          </motion.div>

          <motion.div variants={item} className="mt-12">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Let's Work Together
            </a>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
