import React, { useState, useEffect } from "react";
import {
  motion,
  useAnimation,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  FileSpreadsheet,
  BarChart3,
  PieChart,
  Database,
  TrendingUp,
  Globe,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Download,
  Send,
  GraduationCap,
  Award,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                 Components                                 */
/* -------------------------------------------------------------------------- */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        scrolled
          ? "py-4 bg-bg-dark/80 backdrop-blur-xl border-b border-white/5"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="container-custom flex justify-center items-center relative">
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-12 list-none justify-center items-center py-2 px-8 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-text-secondary hover:text-accent font-bold transition-all relative group uppercase tracking-[0.2em] text-[10px]"
              >
                {link.name}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden absolute right-6 w-12 h-12 flex items-center justify-center text-accent bg-white/5 rounded-2xl border border-white/10"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 min-h-screen bg-bg-dark/98 backdrop-blur-3xl z-[90] md:hidden flex flex-col items-center justify-center gap-10"
      >
        {navLinks.map((link, i) => (
          <motion.a
            key={link.name}
            href={link.href}
            initial={{ opacity: 0, y: 20 }}
            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setIsOpen(false)}
            className="text-4xl font-black text-white hover:text-accent transition-colors tracking-tighter uppercase"
          >
            {link.name}
          </motion.a>
        ))}
      </motion.div>
    </motion.nav>
  );
};

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [subText, setSubText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const words = [
      "Financial Analyst",
      "Data Analyst",
      "Excel Specialist",
      "MBA Student",
    ];
    const timeout = setTimeout(
      () => {
        const currentWord = words[index];
        if (isDeleting) {
          setSubText(currentWord.substring(0, subText.length - 1));
          if (subText === "") {
            setIsDeleting(false);
            setIndex((index + 1) % words.length);
          }
        } else {
          setSubText(currentWord.substring(0, subText.length + 1));
          if (subText === currentWord) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        }
      },
      isDeleting ? 50 : 150,
    );
    return () => clearTimeout(timeout);
  }, [subText, index, isDeleting]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative pt-20 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-accent/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-accent/5 rounded-full blur-[150px] -z-10"></div>

      <div className="container-custom text-center relative z-10 flex flex-col items-center justify-center min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2 mb-10 rounded-full bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors"
          >
            <div className="w-2 h-2 bg-accent rounded-full animate-ping"></div>
            <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em]">
              Open for Internship & Work
            </span>
          </motion.div>

          <h1 className="text-7xl sm:text-9xl lg:text-[13rem] font-black tracking-tighter leading-[0.85] mb-8 select-none">
            <span className="text-white">PRITHI</span>
            <span className="font-outline-2 mx-[-0.05em]">.</span>
            <span className="gradient-text">A</span>
          </h1>

          <div className="text-2xl sm:text-4xl font-bold text-text-secondary flex items-center justify-center h-16 mb-8 lg:mb-12">
            Aspiring{" "}
            <span className="text-white mx-4 px-5 py-2 bg-white/5 rounded-2xl border border-white/10 shadow-2xl">
              {subText}
            </span>
            <span className="w-1.5 h-12 bg-accent animate-pulse rounded-full"></span>
          </div>

          <p className="max-w-2xl mx-auto text-text-secondary text-lg sm:text-2xl leading-relaxed font-medium opacity-70 mb-12">
            "Merging <span className="text-white">Financial Precision</span>{" "}
            with <span className="text-accent">Data Intelligence</span> to drive
            strategic business growth."
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="btn-primary py-5 px-16 text-xl shadow-[0_20px_50px_rgba(45,212,191,0.2)]"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, bg: "rgba(255, 255, 255, 0.05)" }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="btn-outline py-5 px-16 text-xl flex items-center justify-center gap-3 backdrop-blur-sm"
            >
              <Download size={24} /> Portfolio CV
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 group cursor-pointer"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-text-secondary/40 group-hover:text-accent transition-colors">
          Scroll Down
        </span>
        <div className="w-6 h-10 border-2 border-white/10 rounded-full p-1 group-hover:border-accent/40 transition-colors">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-accent rounded-full mx-auto"
          />
        </div>
      </motion.a>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] right-[10%] opacity-20"
        >
          <div className="p-8 bg-accent/10 rounded-[3rem] border border-accent/20 backdrop-blur-3xl">
            <FileSpreadsheet size={80} className="text-accent" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 40, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[5%] opacity-15"
        >
          <div className="p-10 bg-accent/5 rounded-full border border-accent/10 backdrop-blur-2xl">
            <BarChart3 size={100} className="text-accent" />
          </div>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full shadow-[0_0_15px_rgba(45,212,191,1)]"
        ></motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-accent/50 hidden md:block"
      >
        <ChevronDown size={40} strokeWidth={1} />
      </motion.div>
    </section>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left z-[200]"
      style={{ scaleX }}
    />
  );
};

const Noise = () => (
  <div
    className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] contrast-150 brightness-150"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
    }}
  ></div>
);

const Counter = ({ value, label }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const end = parseInt(value.replace(/[^\d]/g, ""));
      if (isNaN(end)) return;

      let startTime;
      const duration = 2000;

      const animate = (time) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center group">
      <h3 className="text-5xl md:text-6xl font-black text-accent mb-3 tracking-tighter group-hover:scale-110 transition-transform">
        {count}
        {value.replace(/[\d]/g, "")}
      </h3>
      <p className="text-text-secondary text-xs sm:text-sm uppercase tracking-[0.2em] font-black opacity-60">
        {label}
      </p>
    </div>
  );
};

const About = () => (
  <section id="about" className="section-padding">
    <div className="container-custom">
      <h2 className="section-title">About Me</h2>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-xl md:text-2xl text-text-primary mb-8 leading-relaxed font-semibold">
            I am an MBA Finance student passionate about{" "}
            <span className="text-accent">data analytics</span>, financial
            analysis, and business intelligence.
          </p>
          <p className="text-lg text-text-secondary mb-10 leading-relaxed">
            I enjoy working with data to uncover patterns, identify trends, and
            support better business decisions. My goal is to bridge the gap
            between complex numbers and actionable strategies.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Analyzing business datasets",
              "Building interactive Excel dashboards",
              "Performing financial ratio analysis",
              "Creating reports that transform data into insights",
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 text-text-secondary bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-accent/20 transition-colors"
              >
                <div className="w-2.5 h-2.5 bg-accent rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)] shrink-0"></div>
                <span className="text-sm font-medium leading-tight">
                  {item}
                </span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-12 p-6 bg-accent/5 rounded-[2rem] border border-accent/10">
            <p className="text-text-secondary">
              Looking for{" "}
              <strong className="text-accent uppercase tracking-wider ml-1">
                Internship Opportunities
              </strong>{" "}
              as a Data or Financial Analyst.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {[
            { value: "1000+", label: "Records Analyzed" },
            { value: "3", label: "Key Projects" },
            { value: "5+", label: "Financial Ratios" },
            { value: "100%", label: "Commitment" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card flex items-center justify-center min-h-[160px]"
            >
              <Counter value={stat.value} label={stat.label} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const SkillBar = ({ name, level }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="mb-8" ref={ref}>
      <div className="flex justify-between mb-3 items-end">
        <span className="text-lg font-bold tracking-tight">{name}</span>
        <span className="text-accent font-black text-xl">{level}%</span>
      </div>
      <div className="skill-rail">
        <motion.div
          className="skill-progress"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </div>
    </div>
  );
};

const Skills = () => (
  <section id="skills" className="section-padding bg-slate-900/30 relative">
    <div className="container-custom">
      <h2 className="section-title">Technical Expertise</h2>
      <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glass-card"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-accent/10 rounded-2xl text-accent">
              <FileSpreadsheet size={32} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter">
              Data Analysis
            </h3>
          </div>
          <SkillBar name="Microsoft Excel" level={95} />
          <SkillBar name="Pivot Tables & VLOOKUP" level={90} />
          <SkillBar name="Data Cleaning" level={85} />
          <SkillBar name="Dashboard Creation" level={90} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-accent/10 rounded-2xl text-accent">
              <BarChart3 size={32} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter">
              Finance & Viz
            </h3>
          </div>
          <SkillBar name="Financial Analysis" level={85} />
          <SkillBar name="Business Reporting" level={80} />
          <SkillBar name="SQL (Basic)" level={50} />
          <SkillBar name="Power BI" level={60} />
        </motion.div>
      </div>
    </div>
  </section>
);

const ProjectCard = ({ title, tools, description, points, imgUrl, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      className="project-card group"
    >
      <div className="project-img-container">
        <img src={imgUrl} alt={title} className="project-img" />
        <div className="project-shine"></div>
        <div className="project-overlay">
          <div className="w-full">
            <span className="text-accent text-sm font-black tracking-widest uppercase mb-2 block">
              Case Study
            </span>
            <h4 className="text-white text-2xl font-bold leading-tight">
              {title}
            </h4>
          </div>
        </div>
        <div className="absolute top-6 right-6 bg-bg-dark/90 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl text-xs font-bold text-accent z-10 shadow-xl">
          {tools}
        </div>
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-black mb-4 group-hover:text-accent transition-colors tracking-tighter">
          {title}
        </h3>
        <p className="text-text-secondary text-base mb-8 leading-relaxed font-medium">
          {description}
        </p>
        <div className="mt-auto space-y-4">
          {points.map((p, i) => (
            <div key={i} className="flex gap-4 items-start group/item">
              <div className="mt-1.5 p-1 bg-accent/10 rounded-lg text-accent group-hover/item:bg-accent group-hover/item:text-bg-dark transition-all">
                <TrendingUp size={14} />
              </div>
              <span className="text-text-primary/80 text-sm font-semibold leading-snug">
                {p}
              </span>
            </div>
          ))}
        </div>

        <motion.button
          whileHover={{ x: 5 }}
          className="mt-10 text-accent font-bold text-sm flex items-center gap-2 group/btn"
        >
          View Project Details
          <span className="group-hover/btn:translate-x-1 transition-transform">
            →
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
};

const Projects = () => (
  <section id="projects" className="section-padding">
    <div className="container-custom">
      <h2 className="section-title">Featured Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
        <ProjectCard
          index={0}
          title="Sales Data Analysis"
          tools="Excel & Dashboarding"
          description="Analyzed over 1,000 sales records to identify regional performance and revenue patterns."
          points={[
            "Top performing regions identified with accuracy",
            "Interactive visualization for stakeholders",
            "Automated reporting reducing manual work by 40%",
          ]}
          imgUrl="/sales-dashboard.png"
        />
        <ProjectCard
          index={1}
          title="Financial Performance"
          tools="Financial Modeling"
          description="5-year deep-dive analysis of Reliance Industries focusing on profitability and solvency ratios."
          points={[
            "ROE & profit margin comprehensive analysis",
            "Solvency and liquidity risk evaluation",
            "Historical trend mapping for future prediction",
          ]}
          imgUrl="/financial-analysis.png"
        />
        <ProjectCard
          index={2}
          title="Personal Budgeting"
          tools="Excel / Power Query"
          description="Designed a personal finance tracking system with automated calculations and visual summaries."
          points={[
            "Automated multi-source expense tracking",
            "Monthly budget variance & alert system",
            "Savings growth predictor and goal tracking",
          ]}
          imgUrl="/budget-dashboard.png"
        />
      </div>
    </div>
  </section>
);

const TimelineItem = ({ title, company, period, description }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="relative pl-10 pb-12 border-l-2 border-accent/20 last:pb-0"
  >
    <div className="absolute -left-[11px] top-0 w-5 h-5 bg-accent rounded-full shadow-[0_0_20px_rgba(45,212,191,0.4)] border-4 border-bg-dark"></div>
    <span className="text-accent text-sm font-black uppercase tracking-[0.2em]">
      {period}
    </span>
    <h3 className="text-2xl font-black mt-3 tracking-tighter">{title}</h3>
    <h4 className="text-text-secondary font-bold mb-4 opacity-80 uppercase text-xs tracking-widest">
      {company}
    </h4>
    <p className="text-text-secondary text-base leading-relaxed font-medium">
      {description}
    </p>
  </motion.div>
);

const Education = () => (
  <section id="education" className="section-padding bg-slate-900/10">
    <div className="container-custom">
      <h2 className="section-title">Academic Journey</h2>
      <div className="grid lg:grid-cols-5 gap-16 lg:gap-24">
        <div className="lg:col-span-3">
          <h3 className="text-3xl font-black mb-12 flex items-center gap-5 tracking-tighter">
            <div className="p-3 bg-accent/10 rounded-2xl text-accent">
              <GraduationCap size={32} />
            </div>
            Academic Timeline
          </h3>
          <div className="space-y-0">
            <TimelineItem
              title="MBA in Finance"
              company="Mailam Engineering College"
              period="2024 – Present"
              description="Focusing on Advanced Financial Management, Security Analysis, and Portfolio Management. Maintaining strong academic standing with a focus on quantitative analysis."
            />
            <TimelineItem
              title="Bachelor of Commerce (B.Com)"
              company="Idhaya Arts and Science College"
              period="2021 – 2024"
              description="Developed strong foundation in accounting principles, business laws, and organizational behavior. Participated in various commerce-related workshops and seminars."
            />
          </div>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-3xl font-black mb-12 flex items-center gap-5 tracking-tighter text-right justify-end">
            Certifications
            <div className="p-3 bg-accent/10 rounded-2xl text-accent">
              <Award size={32} />
            </div>
          </h3>
          <div className="flex flex-col gap-6">
            {[
              { name: "Excel for Business", issuer: "Coursera" },
              { name: "Financial Analysis Fundamentals", issuer: "CFI" },
              { name: "Data Analysis Basics", issuer: "Google" },
            ].map((cert, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 10, scale: 1.02 }}
                className="glass-card flex items-center gap-6 !p-6 group cursor-default"
              >
                <div className="p-4 bg-accent/10 rounded-2xl text-accent group-hover:bg-accent group-hover:text-bg-dark transition-all duration-300">
                  <Award size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-lg leading-tight mb-1">
                    {cert.name}
                  </h4>
                  <span className="text-xs font-black uppercase tracking-widest text-accent/60">
                    {cert.issuer}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="section-padding relative overflow-hidden">
    <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-accent/5 rounded-full blur-[100px] -z-10"></div>
    <div className="container-custom">
      <h2 className="section-title">Get In Touch</h2>
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl sm:text-6xl font-black mb-8 tracking-tighter leading-tight">
            Let's build <br />
            <span className="text-accent underline decoration-accent/20 underline-offset-8">
              something great
            </span>{" "}
            together.
          </h3>
          <p className="text-text-secondary mb-16 text-xl leading-relaxed font-medium">
            I am always open to discussing{" "}
            <span className="text-white">data analysis projects</span>,
            internships, or financial modeling opportunities. Let's connect and
            see how I can help.
          </p>

          <div className="space-y-8">
            {[
              {
                icon: <Mail size={24} />,
                label: "Email",
                value: "prithi13092003@gmail.com",
                href: "mailto:prithi13092003@gmail.com",
              },
              {
                icon: <Phone size={24} />,
                label: "Phone",
                value: "+91 9345305904",
                href: "tel:+919345305904",
              },
              {
                icon: <Linkedin size={24} />,
                label: "LinkedIn",
                value: "linkedin.com/in/prithi-a",
                href: "https://linkedin.com/in/prithi-a-11b2703b5",
              },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                className="flex items-center gap-8 group"
              >
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-3xl flex justify-center items-center text-accent group-hover:bg-accent group-hover:text-bg-dark transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-xl">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-[0.2em] font-black mb-1 opacity-60">
                    {item.label}
                  </p>
                  <p className="text-lg font-bold group-hover:text-accent transition-colors">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <form className="glass-card flex flex-col gap-6 !p-10 md:!p-12 relative">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-text-secondary ml-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-accent focus:bg-white/10 transition-all font-medium"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase tracking-widest text-text-secondary ml-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="hello@example.com"
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-accent focus:bg-white/10 transition-all font-medium"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-text-secondary ml-1">
                Subject
              </label>
              <input
                type="text"
                placeholder="What is this about?"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-accent focus:bg-white/10 transition-all font-medium"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-text-secondary ml-1">
                Message
              </label>
              <textarea
                placeholder="Your message here..."
                rows="5"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-accent focus:bg-white/10 transition-all font-medium resize-none text-base"
              ></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="btn-primary w-full sm:w-fit flex items-center gap-3 px-12 py-5 mt-4 text-lg"
            >
              Send Message <Send size={20} strokeWidth={2.5} />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-16 border-t border-white/5 px-6">
    <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-8">
      <div>
        <div className="text-accent font-black text-3xl mb-2 tracking-tighter">
          PRITHI.A
        </div>
        <p className="text-text-secondary text-sm font-medium">
          Aspiring Financial & Data Analyst
        </p>
      </div>

      <div className="flex gap-8 text-text-secondary text-sm font-bold uppercase tracking-widest">
        <a href="#about" className="hover:text-accent transition-colors">
          About
        </a>
        <a href="#projects" className="hover:text-accent transition-colors">
          Projects
        </a>
        <a href="#contact" className="hover:text-accent transition-colors">
          Contact
        </a>
      </div>

      <p className="text-text-secondary text-xs font-bold opacity-50 uppercase tracking-[0.2em]">
        © {new Date().getFullYear()} All Rights Reserved
      </p>
    </div>
  </footer>
);

/* -------------------------------------------------------------------------- */
/*                                Main App Component                           */
/* -------------------------------------------------------------------------- */

function App() {
  return (
    <div className="relative bg-bg-dark text-text-primary selection:bg-accent selection:text-bg-dark">
      <Noise />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
