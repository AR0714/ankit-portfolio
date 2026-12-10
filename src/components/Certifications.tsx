"use client";

import { motion, type Variants } from "framer-motion";
import { certifications } from "@/data/certifications";

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: (index % 2) * 0.1, ease: "easeOut" },
  }),
};

function CertificateIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="9" r="5" />
      <path d="M9.5 13.5L8 22l4-2 4 2-1.5-8.5" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M14 4h6v6M20 4l-8.5 8.5" />
      <path d="M19 14v4.5A1.5 1.5 0 0117.5 20h-12A1.5 1.5 0 014 18.5v-12A1.5 1.5 0 015.5 5H10" />
    </svg>
  );
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-white/5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading — same pattern as Skills and Research & Publications. */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-300"
          >
            Credentials
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Certifications
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl text-white/70 sm:text-lg"
          >
            Courses I have completed on building with AI. Every certificate
            below opens in full.
          </motion.p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {certifications.map((item, index) => (
            <motion.article
              key={item.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex flex-col rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition-colors duration-300 hover:ring-indigo-400/40 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20">
                  <CertificateIcon />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/60">
                    {item.issuer}
                    {item.platform && ` · via ${item.platform}`} · {item.date}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {item.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {item.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-indigo-400/30"
                  >
                    {topic}
                  </li>
                ))}
              </ul>

              {/* mt-auto keeps the buttons on one line across cards of different heights. */}
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <motion.a
                  href={item.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label={`View the ${item.title} certificate`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/15"
                >
                  <ExternalIcon />
                  View certificate
                </motion.a>

                {item.verifyUrl && (
                  <motion.a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    aria-label={`Verify the ${item.title} credential`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-900"
                  >
                    Verify credential
                  </motion.a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
