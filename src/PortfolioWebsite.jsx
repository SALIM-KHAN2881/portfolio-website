import profileImg from "./assets/myphoto.jpg";
import { motion } from "framer-motion";

function IconWrapper({ children, className = "", size = 20 }) {
  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

function MailIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    </IconWrapper>
  );
}

function PhoneIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.19a2 2 0 0 1 2.11-.45c.84.29 1.72.5 2.62.62A2 2 0 0 1 22 16.92z" />
      </svg>
    </IconWrapper>
  );
}

function MapPinIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    </IconWrapper>
  );
}

function ArrowRightIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <path d="M5 12h14" />
        <path d="M13 5l7 7-7 7" />
      </svg>
    </IconWrapper>
  );
}

function BriefcaseIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M2 12h20" />
      </svg>
    </IconWrapper>
  );
}

function CodeIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <path d="M16 18l6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
      </svg>
    </IconWrapper>
  );
}

function UserIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <path d="M20 21a8 8 0 1 0-16 0" />
        <circle cx="12" cy="8" r="4" />
      </svg>
    </IconWrapper>
  );
}

function FolderIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      </svg>
    </IconWrapper>
  );
}

function LinkedinIcon({ size = 20, className = "" }) {
  return (
    <IconWrapper size={size} className={className}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
        <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3A2.03 2.03 0 1 0 5.3 7.06 2.03 2.03 0 0 0 5.25 3zM20.44 12.63c0-3.46-1.85-5.07-4.31-5.07-1.99 0-2.88 1.1-3.38 1.87V8.5H9.38c.04.62 0 11.5 0 11.5h3.37v-6.42c0-.34.02-.68.13-.92.27-.68.9-1.39 1.94-1.39 1.37 0 1.92 1.05 1.92 2.59V20h3.38v-7.37z" />
      </svg>
    </IconWrapper>
  );
}

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Bootstrap",
  "Responsive Design",
  "Git",
  "REST APIs",
  "Java",
  "Python",
  "MySQL",
  "UI Optimization",
];

const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "Developed a fully responsive and animated personal portfolio using React and modern UI design principles. Showcases projects, skills, and experience with smooth animations and clean UI.",
    tech: ["React", "Framer Motion", "JavaScript", "Tailwind CSS"],
    link: "#about",
  },
  {
    title: "QR-Based Attendance System",
    description:
      "Built a full-stack attendance system with authentication, QR generation, and attendance tracking. Focused on clean UI structure, usability, and API integration.",
    tech: ["React", "CSS", "JavaScript", "Spring Boot", "MySQL"],
    link: "#projects",
  },
  {
    title: "BIM Workflow Automation Tools",
    description:
      "Created automation tools and integrations that improved workflow efficiency and connected structured data with external systems and APIs.",
    tech: ["Python", "APIs", "Automation", "Data Integration"],
    link: "#experience",
  },

];

const experience = [
  {
    role: "BIM Automation Engineer",
    company: "Al Khoory Solutions",
    duration: "Jul 2025 – Mar 2026",
    points: [
      "Automated workflows using Python scripts, reducing manual effort by 30%.",
      "Built custom tools and integrations that improved efficiency by 20%.",
      "Worked with APIs, structured data, and cross-functional teams to improve workflow usability.",
    ],
  },
  {
    role: "Java Developer Intern",
    company: "HulkHire Tech",
    duration: "Aug 2024 – Dec 2024",
    points: [
      "Developed and maintained software modules following SDLC practices.",
      "Resolved defects and improved application performance by 15–20%.",
      "Collaborated with team members on scalable and maintainable code.",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 },
  }),
};

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl"
    >
      <h3 className="text-xl font-semibold">{project.title}</h3>
      <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span key={item} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">
            {item}
          </span>
        ))}
      </div>

    </motion.article>
  );
}

function ExperienceCard({ job, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-xl"
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-semibold">{job.role}</h3>
          <p className="text-cyan-300">{job.company}</p>
        </div>
        <p className="text-sm text-slate-400">{job.duration}</p>
      </div>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-slate-300">
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </motion.article>
  );
}

function ContactCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-3 text-cyan-300">
        {icon}
        <span>{title}</span>
      </div>
      <p className="mt-2 text-sm text-slate-300 break-all">{value}</p>
    </div>
  );
}

export default function PortfolioWebsite() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
            <p className="mb-4 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
              Front-End Developer Portfolio
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Hi, I’m <span className="text-cyan-400">Salim Khan</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              I build responsive, modern, and user-focused web interfaces with React, JavaScript, and clean UI design principles.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg transition hover:scale-105"
              >
                View Projects <ArrowRightIcon size={18} />
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-md"
          >
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-6 h-24 w-24 overflow-hidden rounded-full border-2 border-cyan-400 shadow-lg">
            <img src={profileImg} alt="Salim Khan" className="h-full w-full object-cover"/>
            </div>
              <h2 className="text-2xl font-semibold">Front-End Developer</h2>
              <p className="mt-3 text-slate-300 leading-7">
                Passionate about creating intuitive interfaces, improving performance, and building polished web experiences.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-300">
                <div className="flex items-center gap-3"><MapPinIcon size={16} /> Allahabad, India</div>
                <div className="flex items-center gap-3"><MailIcon size={16} /> khansalim2881@gmail.com</div>
                <div className="flex items-center gap-3"><PhoneIcon size={16} /> +91-6307397035</div>
                <div className="flex items-center gap-3"><LinkedinIcon size={16} /> linkedin.com/in/salim-khan-0394b5202</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8" id="about">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="grid gap-6 md:grid-cols-2"
        >
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-xl">
            <div className="mb-4 inline-flex rounded-2xl bg-white/5 p-3 text-cyan-300">
              <UserIcon size={24} />
            </div>
            <h2 className="text-3xl font-bold">About Me</h2>
            <p className="mt-4 leading-8 text-slate-300">
              I am a Computer Science graduate with experience in software development, automation, and web-based projects. I enjoy building clean interfaces, writing maintainable code, and solving real-world problems with practical digital solutions.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-xl">
            <div className="mb-4 inline-flex rounded-2xl bg-white/5 p-3 text-cyan-300">
              <CodeIcon size={24} />
            </div>
            <h2 className="text-3xl font-bold">Skills</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8" id="projects">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-2xl bg-white/5 p-3 text-cyan-300"><FolderIcon size={24} /></div>
            <h2 className="text-3xl font-bold">Projects</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8" id="experience">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-2xl bg-white/5 p-3 text-cyan-300"><BriefcaseIcon size={24} /></div>
            <h2 className="text-3xl font-bold">Experience</h2>
          </div>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <ExperienceCard key={job.role} job={job} index={index} />
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-8 lg:px-8" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[32px] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold">Let’s Connect</h2>
          <p className="mt-4 max-w-2xl leading-8 text-slate-300">
            I’m actively looking for front-end developer opportunities where I can contribute, learn, and build impactful user experiences.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <ContactCard icon={<MailIcon size={18} />} title="Email" value="khansalim2881@gmail.com" />
            <ContactCard icon={<PhoneIcon size={18} />} title="Phone" value="+91-6307397035" />
            <ContactCard icon={<LinkedinIcon size={18} />} title="LinkedIn" value="salim-khan-0394b5202" />
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12 lg:px-8">
        <div className="sr-only">
          <p>Test case: the portfolio should render without any external icon packages.</p>
          <p>Test case: the page should show skills, projects, experience, and contact sections.</p>
          <p>Test case: animated elements should still work through framer-motion.</p>
        </div>
      </section>
    </div>
  );
}
