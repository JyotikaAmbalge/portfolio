import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section
      id="about"
      className="scroll-mt-24"
    >
      <section className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          variants={{
            hidden: { opacity: 0, y: 28 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          className="rounded-xl"
        >
          <h2 className="font-display text-3xl font-semibold text-gray-400">Experience</h2>

          <div className="mt-10 max-w-4xl">
            <div className="relative border-l-2 border-white/20 pl-8">
              <span className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-primary"></span>

              <div className="glass rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-medium text-white">
                    Associate Software Engineer
                  </h3>
                  <span className="text-m text-subtext text-gray-300">
                    Jan 2025 – Present
                  </span>
                </div>

                <p className="mt-1 mb-3 text-m text-subtext text-gray-300">
                  Talenttrek Technologies
                </p>

                <hr />

                <ul className="mt-4 list-disc space-y-2 pl-5 text-m text-subtext">
                  <li>
                    Worked on end-to-end development of web applications, contributing to both frontend and backend functionality.
                  </li>
                  <li>
                    Built responsive and user-centric interfaces with smooth integration to backend services.
                  </li>
                  <li>
                    Developed and integrated APIs, handled database interactions, and ensured reliable data flow.
                  </li>
                  <li>
                    Collaborated with team members on planning, debugging, and maintaining clean, scalable code.
                  </li>
                  <li>
                    Gained hands-on experience with real-world development workflows and best practices.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </section>
  );
}
