import { useState, useEffect } from 'react'
import {
  Sparkles,
  Smartphone,
  Globe,
  Megaphone,
  Cpu,
  Layers,
  ShoppingCart,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Sun,
  Moon,
  X,
  Menu,
  CheckCircle2,
  Check,
  Calculator,
  ChevronRight,
  Star,
  Database
} from 'lucide-react'
import './App.css'
import logoImg from './assets/arthSpark.png'
import emailjs from "@emailjs/browser";

interface Service {
  id: string
  title: string
  iconName: 'mobile' | 'website' | 'marketing' | 'ai' | 'software' | 'ecommerce' | 'qa'
  shortDesc: string
  longDesc: string
  techs: string[]
  deliverables: string[]
  baseFactor: number
}

const SERVICES_DATA: Service[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    iconName: 'mobile',
    shortDesc: 'Stunning iOS & Android apps designed for speed, beauty, and engagement.',
    longDesc: 'We craft high-performance, native and cross-platform mobile applications that keep users engaged and deliver seamless business functionality. From concept design to App Store deployment, we handle the entire development lifecycle.',
    techs: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    deliverables: ['Custom UI/UX Prototypes', 'iOS & Android Apps', 'App Store Optimization', 'Admin Control Panels'],
    baseFactor: 1.4
  },
  {
    id: 'website',
    title: 'Website Development',
    iconName: 'website',
    shortDesc: 'Next-gen responsive web applications and portals optimized for SEO and conversion.',
    longDesc: 'Our web solutions are built using cutting-edge frameworks ensuring blazing fast loading speeds, absolute responsiveness across all screens, and user experience optimized to convert visitors into customers.',
    techs: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    deliverables: ['Enterprise Web Apps', 'SaaS Dashboards', 'Headless CMS Integration', 'SEO Audits & Speed Optimization'],
    baseFactor: 1.0
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    iconName: 'marketing',
    shortDesc: 'Result-oriented search engine, social media, and data-driven marketing campaigns.',
    longDesc: 'Grow your organic visibility and high-intent traffic. We use advanced SEO strategies, paid advertisement management, content campaigns, and analytics dashboards to maximize your return on ad spend (ROAS).',
    techs: ['Google Ads', 'Meta Ads Manager', 'SEO Analytics', 'Hubspot', 'Mailchimp', 'Semrush'],
    deliverables: ['Organic SEO Dominance', 'High-Converting PPC Campaigns', 'Social Media Playbooks', 'Funnel Analytics Reports'],
    baseFactor: 0.8
  },
  {
    id: 'ai',
    title: 'AI & ML Integration',
    iconName: 'ai',
    shortDesc: 'Smart workflows, custom LLM agents, and machine learning models for automation.',
    longDesc: 'Empower your operations with intelligence. We integrate state-of-the-art Large Language Models (LLMs), build custom automation pipelines, perform predictive analytics, and design AI assistants tailored to your workflow.',
    techs: ['Python', 'PyTorch', 'OpenAI API', 'LangChain', 'HuggingFace', 'FastAPI'],
    deliverables: ['Custom AI Agents & Chatbots', 'Predictive Analysis Engines', 'Natural Language Workflows', 'Computer Vision Pipelines'],
    baseFactor: 1.6
  },
  {
    id: 'software',
    title: 'Software Development',
    iconName: 'software',
    shortDesc: 'Secure, scalable custom enterprise software and SaaS solutions built for growth.',
    longDesc: 'Replace legacy systems or automate operations. We construct secure cloud-native architectures, enterprise resource portals, custom APIs, and backend architectures designed to scale up alongside your team.',
    techs: ['Java / Spring Boot', 'Python / Django', 'Go', 'AWS / Azure', 'Docker / Kubernetes', 'GraphQL'],
    deliverables: ['Custom SaaS Systems', 'Legacy App Modernization', 'Robust API Services', 'Cloud Architecture Migrations'],
    baseFactor: 1.3
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Solutions',
    iconName: 'ecommerce',
    shortDesc: 'Beautiful storefronts and headless shops built to streamline payments and operations.',
    longDesc: 'Bring your retail store online or scale your brand globally. We build smooth e-commerce shopping carts, secure checkout integrations, inventory controls, order tracking, and customized client administration hubs.',
    techs: ['Shopify Plus', 'WooCommerce', 'Stripe API', 'Next.js Commerce', 'GraphQL', 'Medusa.js'],
    deliverables: ['Optimized Custom Checkout', 'Inventory Integration', 'Multi-currency Support', 'Customer Portal & CRM Connectors'],
    baseFactor: 1.1
  },
  {
    id: 'qa',
    title: 'Quality Assurance & Testing',
    iconName: 'qa',
    shortDesc: 'Rigorous manual and automated test suites to guarantee robust performance and security.',
    longDesc: 'Ship zero-bug code. Our QA team runs extensive unit tests, automated integration testing, accessibility compliance checks, load stress simulations, and pen-testing audits to keep your platform online and protected.',
    techs: ['Cypress', 'Playwright', 'Selenium', 'Postman', 'JMeter', 'OWASP ZAP'],
    deliverables: ['Automated End-to-End Tests', 'Load & Stress Reports', 'Security Vulnerability Audits', 'Compliance Certifications'],
    baseFactor: 0.9
  }
]

const TIMELINES = [
  { id: 'flexible', label: 'Standard (Standard timelines)', factor: 1.0 },
  { id: 'fast', label: 'Expedited (Accelerated delivery)', factor: 1.25 }
]

const PROJECT_SIZES = [
  { id: 'mvp', label: 'MVP / Startup', desc: 'Core features, single platform, quick launch', duration: '2 - 4 weeks', factor: 1.0 },
  { id: 'pro', label: 'Professional / Growth', desc: 'Advanced features, integrations, scalable', duration: '1 - 3 months', factor: 2.2 },
  { id: 'enterprise', label: 'Enterprise / Custom', desc: 'Complex workflows, high security, full scalability', duration: '3 - 6 months', factor: 4.5 }
]

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    return savedTheme || 'dark'
  })
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  // Privacy & Terms Modal states
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false)
  const [termsModalOpen, setTermsModalOpen] = useState(false)

  // 3D tilt animation states for hero visual
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    // Calculate tilt angles based on cursor offset
    const tiltX = -(y / (rect.height / 2)) * 12
    const tiltY = (x / (rect.width / 2)) * 12

    setTilt({ x: tiltX, y: tiltY })
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  // Estimator States
  const [estService, setEstService] = useState<string>(SERVICES_DATA[0].id)
  const [estSize, setEstSize] = useState<string>(PROJECT_SIZES[0].id)
  const [estTimeline, setEstTimeline] = useState<string>(TIMELINES[0].id)

  // Compute estimate on the fly to avoid state-in-effect issues
  const serviceObj = SERVICES_DATA.find((s) => s.id === estService)
  const sizeObj = PROJECT_SIZES.find((s) => s.id === estSize)
  const timelineObj = TIMELINES.find((t) => t.id === estTimeline)

  let estimate = {
    minCostUSD: 0,
    maxCostUSD: 0,
    minCostINR: 0,
    maxCostINR: 0,
    duration: ''
  }

  if (serviceObj && sizeObj && timelineObj) {
    const basePriceUSD = 2500
    const exchangeRate = 83.5 // 1 USD = 83.5 INR approximate

    const minCostUSD = Math.round(basePriceUSD * serviceObj.baseFactor * sizeObj.factor * timelineObj.factor)
    const maxCostUSD = Math.round(minCostUSD * 1.35)

    const minCostINR = Math.round(minCostUSD * exchangeRate)
    const maxCostINR = Math.round(maxCostUSD * exchangeRate)

    estimate = {
      minCostUSD,
      maxCostUSD,
      minCostINR,
      maxCostINR,
      duration: sizeObj.duration
    }
  }

  // Contact Form States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Query',
    message: ''
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Manage Theme (synchronize DOM attribute when state changes)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  // Scroll spy & Sticky Header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      const sections = ['home', 'services', 'estimator', 'workflow', 'about', 'contact']
      const scrollPos = window.scrollY + 100

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Form Validation and Submission
  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!formData.name.trim()) errors.name = 'Name is required'
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email address'
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!/^\+?[0-9]{8,15}$/.test(formData.phone.trim().replace(/[-\s]/g, ''))) {
      errors.phone = 'Invalid phone number format'
    }
    if (!formData.message.trim()) {
      errors.message = 'Message is required'
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // const handleFormSubmit = (e: React.FormEvent) => {
  //   e.preventDefault()
  //   if (!validateForm()) return

  //   setIsSubmitting(true)

  //   // Construct the mailto redirect to get client submissions directly in inbox
  //   const subject = encodeURIComponent(`Project Inquiry: ${formData.service} from ${formData.name}`);
  //   const body = encodeURIComponent(
  //     `Name: ${formData.name}\n` +
  //     `Email: ${formData.email}\n` +
  //     `Phone: ${formData.phone}\n` +
  //     `Service: ${formData.service}\n\n` +
  //     `Message:\n${formData.message}`
  //   );

  //   // Redirect user to standard mail client populated with lead information
  //   window.location.href = `mailto:supportarthspark@gmail.com?subject=${subject}&body=${body}`;

  //   // Simulate API call transition to success checkmark display state
  //   setTimeout(() => {
  //     setIsSubmitting(false)
  //     setIsSubmitted(true)
  //     // Reset form
  //     setFormData({
  //       name: '',
  //       email: '',
  //       phone: '',
  //       service: 'General Query',
  //       message: ''
  //     })
  //   }, 1500)
  // }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleFormSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsSubmitting(true);

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.service,
        message: formData.message,
      },
      publicKey
    );

    setIsSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "General Query",
      message: "",
    });
  } catch (error) {
    console.error("EmailJS Error:", error);
    alert("Failed to send message. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};

  const renderServiceIcon = (iconName: string) => {
    const props = { className: 'w-7 h-7' }
    switch (iconName) {
      case 'mobile':
        return <Smartphone {...props} />
      case 'website':
        return <Globe {...props} />
      case 'marketing':
        return <Megaphone {...props} />
      case 'ai':
        return <Cpu {...props} />
      case 'software':
        return <Layers {...props} />
      case 'ecommerce':
        return <ShoppingCart {...props} />
      case 'qa':
        return <ShieldCheck {...props} />
      default:
        return <Sparkles {...props} />
    }
  }

  const handleEstCTA = () => {
    const serviceObj = SERVICES_DATA.find((s) => s.id === estService)
    setFormData((prev) => ({
      ...prev,
      service: serviceObj ? serviceObj.title : 'General Query',
      message: `Hi, I am interested in ${serviceObj ? serviceObj.title : 'IT services'} (Estimated scope: ${
        PROJECT_SIZES.find((s) => s.id === estSize)?.label || 'Custom'
      } project). Please provide a consultation.`
    }))
    // Scroll to contact section
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const openServiceModal = (service: Service) => {
    setSelectedService(service)
  }

  return (
    <div className={`relative app-container ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      {/* Background Shapes */}
      <div className="glow-bg" style={{ top: '10%', left: '5%' }}></div>
      <div className="glow-bg-orange" style={{ top: '35%', right: '10%' }}></div>
      <div className="glow-bg" style={{ bottom: '20%', left: '20%' }}></div>
      <div className="glow-bg-orange" style={{ bottom: '5%', right: '5%' }}></div>

      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo-container">
          <img src={logoImg} className="logo-img" alt="Arth Spark Logo" />
          <span className="text-gradient-spark">Arth Spark</span>
        </div>

        {/* Desktop Menu */}
        <nav className="nav-menu">
          <a
            href="#home"
            className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </a>
          <a
            href="#services"
            className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </a>
          <a
            href="#estimator"
            className={`nav-link ${activeSection === 'estimator' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Estimator
          </a>
          <a
            href="#workflow"
            className={`nav-link ${activeSection === 'workflow' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Our Process
          </a>
          <a
            href="#about"
            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Why Us
          </a>
          <a
            href="#contact"
            className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact Us
          </a>
          
          {/* Mobile-only Menu CTA */}
          <div className="mobile-drawer-cta">
            <a
              href="#contact"
              className="cta-header-btn mobile-cta-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get In Touch
            </a>
          </div>
        </nav>

        <div className="header-right-actions">
          <div className="nav-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <a href="#contact" className="cta-header-btn">
              Get In Touch
            </a>
          </div>

          {/* Mobile Toggle Button */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        <section id="home" className="hero-section">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="hero-badge">
                <span className="badge-dot"></span>
                <span>Sparking Digital Evolution</span>
              </div>
              <h1 className="hero-title">
                Building Tomorrow&apos;s{' '}
                <span className="text-gradient-spark">Digital Spark</span>, Today.
              </h1>
              <p className="hero-description">
                Arth Spark Pvt Ltd turns ambitious goals into custom software. We deliver cutting-edge web, mobile, AI, and marketing solutions that drive revenue and automate growth.
              </p>
              <div className="hero-ctas">
                <a href="#contact" className="btn-primary">
                  Start Project <ArrowRight className="w-5 h-5" />
                </a>
                <a href="#estimator" className="btn-secondary">
                  Estimate Project Cost <Calculator className="w-5 h-5" />
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">99%</span>
                  <span className="stat-label">Client Retention</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects Delivered</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Support Response</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="float-animation" style={{ position: 'relative' }}>
                {/* Rotating Halos Behind Cube */}
                <div className="hero-spinner-bg">
                  <svg className="w-full h-full spin-slow" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="100" cy="100" r="90" strokeDasharray="6 12" />
                    <circle cx="100" cy="100" r="70" strokeDasharray="2 8" className="spin-reverse" />
                  </svg>
                </div>

                <div 
                  className="hero-cube-container"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    transform: isHovered 
                      ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.05, 1.05, 1.05)` 
                      : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                    transition: isHovered ? 'none' : 'transform 0.5s ease',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div className="cube-header">
                    <div className="cube-dots">
                      <span className="cube-dot"></span>
                      <span className="cube-dot"></span>
                      <span className="cube-dot"></span>
                    </div>
                    <span className="cube-badge">arth-spark-v1.0.ts</span>
                  </div>
                  <div className="cube-body">
                    <div className="code-editor-sim">
                      <div className="code-line-sim"><span className="code-keyword">const</span> <span className="code-func">spark</span> = <span className="code-string">&quot;active&quot;</span>;</div>
                      <div className="code-line-sim"><span className="code-keyword">function</span> <span className="code-func">optimize</span>() &#123;</div>
                      <div className="code-line-sim-indent"><span className="code-keyword">return</span> AI.<span className="code-func">accelerate</span>();</div>
                      <div className="code-line-sim">&#125;</div>
                      <div className="code-line-sim"><span className="code-func">optimize</span>();</div>
                    </div>
                  </div>
                  <div className="cube-footer">
                    <div className="cube-pulse-indicator">
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
                      <span>System Active</span>
                    </div>
                  </div>
                  <div className="floating-card-1">
                    <div className="floating-icon">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <span>AI Engine Live</span>
                  </div>
                  <div className="floating-card-2">
                    <div className="floating-icon">
                      <Globe className="w-4 h-4" />
                    </div>
                    <span>Web App Ready</span>
                  </div>
                  <div className="floating-card-3">
                    <div className="floating-icon">
                      <Database className="w-4 h-4" />
                    </div>
                    <span>Cloud DB Synced</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid Section */}
        <section id="services" className="section">
          <div className="section-container">
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title">Elevating Businesses with Premium Services</h2>
            <p className="section-subtitle">
              We design, build, and scale digital products with absolute technical precision and creative mastery.
            </p>

            <div className="services-grid">
              {SERVICES_DATA.map((service) => (
                <div
                  key={service.id}
                  className="service-card"
                  onClick={() => openServiceModal(service)}
                >
                  <div className="service-icon-wrapper">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-desc">{service.shortDesc}</p>
                  <div className="service-learn-more">
                    <span>Explore Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Cost Estimator Section */}
        <section id="estimator" className="section">
          <div className="section-container">
            <span className="section-tag">Cost Calculator</span>
            <h2 className="section-title">Plan Your Project Budget</h2>
            <p className="section-subtitle">
              Choose your parameters to get a dynamic estimate of the project investment and development timeline immediately.
            </p>

            <div className="estimator-card">
              <div className="estimator-grid">
                <div className="estimator-options">
                  {/* Select Service Type */}
                  <div className="estimator-options-group">
                    <label className="estimator-label">
                      <Cpu className="w-5 h-5 text-purple-500" />
                      <span>Select Service Area</span>
                    </label>
                    <div className="chips-container">
                      {SERVICES_DATA.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`chip-btn ${estService === s.id ? 'active' : ''}`}
                          onClick={() => setEstService(s.id)}
                        >
                          {s.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Size Factor */}
                  <div className="estimator-options-group">
                    <label className="estimator-label">
                      <Layers className="w-5 h-5 text-orange-500" />
                      <span>Project Complexity & Scope</span>
                    </label>
                    <div className="chips-container">
                      {PROJECT_SIZES.map((sz) => (
                        <button
                          key={sz.id}
                          type="button"
                          className={`chip-btn ${estSize === sz.id ? 'active' : ''}`}
                          onClick={() => setEstSize(sz.id)}
                          style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}
                        >
                          <span style={{ fontSize: '0.95rem' }}>{sz.label}</span>
                          <span style={{ fontSize: '0.75rem', fontWeight: '400', opacity: 0.8 }}>
                            {sz.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline urgency */}
                  <div className="estimator-options-group">
                    <label className="estimator-label">
                      <Sparkles className="w-5 h-5 text-blue-500" />
                      <span>Delivery Target</span>
                    </label>
                    <div className="chips-container">
                      {TIMELINES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className={`chip-btn ${estTimeline === t.id ? 'active' : ''}`}
                          onClick={() => setEstTimeline(t.id)}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Estimate Result Display */}
                <div className="estimator-results">
                  <div>
                    <span className="results-header">Estimated Timeline</span>
                    <div className="results-price-range" style={{ fontSize: '2.5rem', marginTop: '10px' }}>
                      {estimate.duration}
                    </div>
                  </div>

                  <div className="results-details">
                    <div className="results-detail-row">
                      <span className="detail-row-label">Service Area</span>
                      <span className="detail-row-val">
                        {SERVICES_DATA.find((s) => s.id === estService)?.title}
                      </span>
                    </div>
                    <div className="results-detail-row">
                      <span className="detail-row-label">Team Allocation Size</span>
                      <span className="detail-row-val">
                        {estSize === 'mvp' ? '2-3 Experts' : estSize === 'pro' ? '4-6 Experts' : '8+ Engineers'}
                      </span>
                    </div>
                    <div className="results-detail-row">
                      <span className="detail-row-label">Deployment Channels</span>
                      <span className="detail-row-val">Included</span>
                    </div>
                  </div>

                  <div className="results-cta">
                    <button
                      type="button"
                      className="btn-primary w-full justify-center"
                      onClick={handleEstCTA}
                    >
                      Request Custom Quote <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow / Timeline Section */}
        <section id="workflow" className="section">
          <div className="section-container">
            <span className="section-tag">How We Work</span>
            <h2 className="section-title">The Spark Blueprint</h2>
            <p className="section-subtitle">
              We guide your product from early concept whiteboard iterations up to global market scaling.
            </p>

            <div className="timeline-container">
              <div className="timeline-line"></div>
              <div className="timeline-items">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-item-content">
                    <span className="timeline-step">01 . Discovery & Consultation</span>
                    <h3 className="timeline-title">Requirement Mapping</h3>
                    <p className="timeline-desc">
                      We schedule workshops to outline user flows, wireframes, architectures, and define key Key Performance Indicators (KPIs) to align project goals.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-item-content">
                    <span className="timeline-step">02 . UI/UX Design</span>
                    <h3 className="timeline-title">Fidelity Prototyping</h3>
                    <p className="timeline-desc">
                      Our graphic designers craft custom styles, mood boards, and interactive clickable prototypes so you can experience user feedback firsthand.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-item-content">
                    <span className="timeline-step">03 . Engineering Phase</span>
                    <h3 className="timeline-title">Agile Iterative Sprints</h3>
                    <p className="timeline-desc">
                      Our engineers run production sprints with standard code commits, weekly live demos, and build deployments in secure staging instances.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-item-content">
                    <span className="timeline-step">04 . Quality Assurance</span>
                    <h3 className="timeline-title">Testing & Verification</h3>
                    <p className="timeline-desc">
                      We perform manual edge-case testing, load spikes simulations, cross-browser compatibility scans, and secure cloud API integrity audits.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-item-content">
                    <span className="timeline-step">05 . Launch & Expansion</span>
                    <h3 className="timeline-title">App Deployment & Support</h3>
                    <p className="timeline-desc">
                      We transition codebase setups to cloud servers, submit applications to App Stores, set up Google Analytics tracking, and provide long-term security maintenance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Us / About Section */}
        <section id="about" className="section">
          <div className="section-container">
            <span className="section-tag">About Us</span>
            <h2 className="section-title">Why Leading Brands Choose Arth Spark</h2>
            <p className="section-subtitle">
              We integrate strategy, design, and robust coding standards under one roof to build systems that scale.
            </p>

            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="testimonial-quote">
                  &quot;Arth Spark delivered our custom client portal ahead of schedule. The code was pristine and their communication was top-notch throughout the project lifecycle.&quot;
                </p>
                <div className="testimonial-author">
                  <div className="author-avatar">RD</div>
                  <div className="author-info">
                    <h4 className="author-info-name">Rohan Deshmukh</h4>
                    <span className="author-info-title">CTO, Vertex Logistics</span>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="testimonial-quote">
                  &quot;The AI recommendation system built by the Arth Spark team reduced our processing times by 40%. Highly professional and technically outstanding team.&quot;
                </p>
                <div className="testimonial-author">
                  <div className="author-avatar">SM</div>
                  <div className="author-info">
                    <h4 className="author-info-name">Sara Miller</h4>
                    <span className="author-info-title">VP Product, Hyperion AI</span>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="testimonial-quote">
                  &quot;Their website speed optimization package pushed our e-commerce site load speeds under 1.2s. Our conversion numbers jumped by 20% in the first week alone.&quot;
                </p>
                <div className="testimonial-author">
                  <div className="author-avatar">AK</div>
                  <div className="author-info">
                    <h4 className="author-info-name">Amit Kumar</h4>
                    <span className="author-info-title">Founder, Trendify Retail</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="section-container">
            <span className="section-tag">Let&apos;s Collaborate</span>
            <h2 className="section-title">Ready to Spark Your Next Project?</h2>
            <p className="section-subtitle">
              Send us your project scope or questions. Our engineering team will review and reply within 24 hours.
            </p>

            <div className="contact-grid">
              {/* Contact info detail card */}
              <div className="contact-info-card">
                <div className="contact-info-header">
                  <h3 className="contact-info-title">Contact Information</h3>
                  <p className="contact-info-subtitle">
                    Reach out to us directly or fill in the consultation form to set up an introductory discovery meeting.
                  </p>
                </div>

                <div className="contact-info-list">
                  <div className="contact-item">
                    <div className="contact-icon-box">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="contact-label">Send Email</span>
                      <div className="contact-value">
                        <a href="mailto:supportarthspark@gmail.com">supportarthspark@gmail.com</a>
                      </div>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon-box">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="contact-label">Call Support</span>
                      <div className="contact-value">
                        <a href="tel:+917978895193">+91 7978895193</a>
                      </div>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon-box">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="contact-label">Location</span>
                      <div className="contact-value">Ranchi, Jharkhand, India</div>
                    </div>
                  </div>
                </div>

                <div className="contact-socials">
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-circle-btn" aria-label="LinkedIn">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-circle-btn" aria-label="Twitter">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-circle-btn" aria-label="Instagram">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a href="https://wa.me/917978895193" target="_blank" rel="noreferrer" className="social-circle-btn" aria-label="WhatsApp">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Interactive Contact Form */}
              <div className="contact-form-card">
                {isSubmitted ? (
                  <div className="success-state">
                    <div className="success-icon-wrapper">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h3 className="success-title">Message Received!</h3>
                    <p className="success-desc">
                      Thank you for contacting Arth Spark Pvt Ltd. A project manager will review your details and email you shortly at the address provided.
                    </p>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} noValidate>
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-input"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                      {formErrors.name && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="email">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                      {formErrors.email && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        className="form-input"
                        placeholder="7978895193"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                      {formErrors.phone && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="service">
                        Service of Interest
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="form-select"
                        value={formData.service}
                        onChange={handleInputChange}
                      >
                        <option value="General Query">General Query</option>
                        <option value="Mobile Development">Mobile Development</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="AI & ML Integration">AI & ML Integration</option>
                        <option value="Software Development">Software Development</option>
                        <option value="E-commerce Solutions">E-commerce Solutions</option>
                        <option value="Quality Assurance & Testing">Quality Assurance & Testing</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="message">
                        Message Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-textarea"
                        placeholder="Tell us about your project goals or timelines..."
                        value={formData.message}
                        onChange={handleInputChange}
                      ></textarea>
                      {formErrors.message && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{formErrors.message}</span>}
                    </div>

                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending Request...' : 'Send Message'} <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="logo-container" style={{ marginBottom: '16px' }}>
              <img src={logoImg} className="logo-img" style={{ width: '32px', height: '32px' }} alt="Arth Spark Logo" />
              <span className="text-gradient-spark">Arth Spark</span>
            </div>
            <p className="footer-col-desc">
              Arth Spark Pvt Ltd delivers standard-compliant custom web apps, mobile products, machine learning capabilities, and ROI-centric branding initiatives.
            </p>
          </div>

          <div>
            <h4 className="footer-col-title">Services</h4>
            <ul className="footer-links">
              <li>
                <a href="#services" className="footer-link">Mobile Apps</a>
              </li>
              <li>
                <a href="#services" className="footer-link">Web Development</a>
              </li>
              <li>
                <a href="#services" className="footer-link">Digital Marketing</a>
              </li>
              <li>
                <a href="#services" className="footer-link">AI & ML Solutions</a>
              </li>
              <li>
                <a href="#services" className="footer-link">Software Engineering</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Connect</h4>
            <ul className="footer-links">
              <li className="footer-link">
                Email:{' '}
                <a href="mailto:supportarthspark@gmail.com" className="text-gradient-spark">
                  supportarthspark@gmail.com
                </a>
              </li>
              <li className="footer-link">
                Phone:{' '}
                <a href="tel:+917978895193" className="text-gradient-spark">
                  +91 7978895193
                </a>
              </li>
              <li className="footer-link">Location: Ranchi, Jharkhand, India</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Arth Spark Pvt Ltd. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '20px' }}>
            <button onClick={() => setPrivacyModalOpen(true)} className="footer-modal-link">Privacy Policy</button>
            <button onClick={() => setTermsModalOpen(true)} className="footer-modal-link">Terms of Service</button>
          </span>
        </div>
      </footer>

      {/* Detail Overlay Modal */}
      <div
        className={`modal-overlay ${selectedService ? 'open' : ''}`}
        onClick={() => setSelectedService(null)}
      >
        {selectedService && (
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedService(null)}
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="modal-header">
              <div className="modal-icon-wrapper">
                {renderServiceIcon(selectedService.iconName)}
              </div>
              <h3 className="modal-title">{selectedService.title}</h3>
            </div>

            <p className="modal-desc">{selectedService.longDesc}</p>

            <h4 className="modal-section-title">Core Technology Stack</h4>
            <div className="modal-tech-list">
              {selectedService.techs.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <h4 className="modal-section-title">Key Project Deliverables</h4>
            <ul className="modal-bullets">
              {selectedService.deliverables.map((item) => (
                <li key={item} className="modal-bullet-item">
                  <Check className="bullet-icon w-5 h-5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="modal-cta-group">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setEstService(selectedService.id)
                  setSelectedService(null)
                  document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Estimate Cost <Calculator className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    service: selectedService.title,
                    message: `Hi, I am interested in ${selectedService.title} services. Please contact me for details.`
                  }))
                  setSelectedService(null)
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Inquire Directly <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Privacy Policy Modal */}
      <div className={`modal-overlay ${privacyModalOpen ? 'open' : ''}`} onClick={() => setPrivacyModalOpen(false)}>
        <div className="modal-content legal-modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close-btn" onClick={() => setPrivacyModalOpen(false)} aria-label="Close">
            <X className="w-5 h-5" />
          </button>
          <div className="legal-document">
            <h1>Privacy Policy &amp; Data Protection Agreement</h1>
            <p className="legal-date">Effective Date: July 14, 2026</p>
            <div className="legal-banner">
              At ArthSpark (<a href="https://arth-spark.vercel.app/" target="_blank" rel="noreferrer">https://arth-spark.vercel.app/</a>), accessible from our platform, one of our main priorities is the privacy of our clients and visitors. This Privacy Policy document contains types of information that is collected and recorded by ArthSpark and how we use, safeguard, and protect it.
            </div>
            
            <h2>1. Information We Collect</h2>
            <p>In order to provide our digital development, design, and consultancy services, we may collect personal and business-related information from you when you interact with our website or engage in a project with us. This includes:</p>
            <ul>
              <li><strong>Personal Identity Data</strong>: Full name, email address, contact number, and professional designation.</li>
              <li><strong>Business &amp; Project Data</strong>: Company name, website URL, project briefs, brand guidelines, content assets, intellectual property, and database requirements.</li>
              <li><strong>Credentials &amp; Access</strong>: Temporary credentials for servers, hosting providers, domains, or APIs necessary exclusively for project deployment.</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>ArthSpark utilizes the collected data strictly to fulfill professional obligations and enhance user experience. We use your data to:</p>
            <ul>
              <li>Commence, manage, execute, and deliver your development or creative projects.</li>
              <li>Communicate project updates, milestones, invoices, and technical support requests.</li>
              <li>Analyze website traffic and usage trends to optimize our platform's performance.</li>
              <li>Prevent fraudulent activities, security breaches, and unauthorized access.</li>
            </ul>

            <h2>3. Confidentiality &amp; Project Security</h2>
            <p>We treat your business models, project concepts, proprietary code, and strategic digital information with the highest level of professional secrecy.</p>
            <ul>
              <li><strong>Non-Disclosure Commitment</strong>: ArthSpark guarantees that no proprietary information, source code, or internal business mechanics shared during the project will be disclosed to any third parties without your explicit written consent.</li>
              <li><strong>Credential Hygiene</strong>: All temporary passwords, API tokens, and server accesses provided to our engineers are securely deleted or handed back instantly upon project completion and delivery.</li>
            </ul>

            <h2>4. Data Retention Policy</h2>
            <p>We retain personal information and project source codes only for as long as necessary to provide support services or satisfy legal, accounting, or regulatory requirements. Clients have the right to request the complete deletion of their staging backups from our local development environments once final payments are cleared and handovers are finalized.</p>

            <h2>5. Third-Party Services &amp; Hosting</h2>
            <p>Our website is hosted on Vercel (<a href="https://arth-spark.vercel.app/" target="_blank" rel="noreferrer">https://arth-spark.vercel.app/</a>), and we may utilize reliable third-party tools for communication, analytical purposes, or invoice processing. These platforms have their own independent privacy policies. ArthSpark does not sell, rent, trade, or distribute client contact data or personal identity details to external marketing agencies.</p>

            <h2>6. Client Rights &amp; Data Control</h2>
            <p>You reserve full authority over your data. You have the right to request access to the personal data we hold about you, request corrections to inaccurate information, or ask for data restriction/deletion under reasonable compliance terms.</p>

            <h2>7. Changes to This Privacy Policy</h2>
            <p>ArthSpark reserves the right to update or modify this Privacy Policy at any time to align with changing digital regulations or standard operational upgrades. We encourage clients to review this page periodically to remain informed about how we shield their data.</p>

            <div className="legal-footer">
              If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact our data protection desk via our official website: <a href="https://arth-spark.vercel.app/" target="_blank" rel="noreferrer">https://arth-spark.vercel.app/</a>
            </div>
          </div>
        </div>
      </div>

      {/* Terms of Service Modal */}
      <div className={`modal-overlay ${termsModalOpen ? 'open' : ''}`} onClick={() => setTermsModalOpen(false)}>
        <div className="modal-content legal-modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close-btn" onClick={() => setTermsModalOpen(false)} aria-label="Close">
            <X className="w-5 h-5" />
          </button>
          <div className="legal-document">
            <h1>Terms of Service &amp; Project Engagement Guidelines</h1>
            <p className="legal-date">Effective Date: July 14, 2026</p>
            <div className="legal-banner">
              Welcome to ArthSpark (<a href="https://arth-spark.vercel.app/" target="_blank" rel="noreferrer">https://arth-spark.vercel.app/</a>). These Terms of Service govern the professional relationship, financial commitments, and project delivery terms between ArthSpark (&quot;Company&quot;, &quot;We&quot;, &quot;Us&quot;) and our Clients (&quot;Client&quot;, &quot;You&quot;). By initiating a project with us, you explicitly agree to the terms outlined below.
            </div>

            <h2>1. Project Initiation &amp; Advance Payment</h2>
            <p>To ensure resource allocation, scheduling, and timely commencement of any development or creative workflow, ArthSpark requires a mandatory commitment fee.</p>
            <ul>
              <li><strong>Advance Requirement</strong>: A non-refundable advance payment equivalent to <strong>30% of the total estimated project value</strong> must be cleared prior to the commencement of any discovery, design, or engineering work.</li>
              <li><strong>Kick-off Timeline</strong>: The official project timeline and delivery schedule will only begin once the 30% advance payment has been successfully processed and verified in our accounts.</li>
            </ul>

            <h2>2. Milestone &amp; Installment-Based Payments (For High-Value Projects)</h2>
            <p>ArthSpark understands that comprehensive digital products and enterprise-grade software solutions involve substantial financial investments. To ease capital management for our clients, we offer structured payment plans for high-budget projects:</p>
            <ul>
              <li><strong>Eligibility</strong>: Projects exceeding standard budget thresholds may qualify for a multi-stage installment plan, subject to prior mutual agreement during the contract signing phase.</li>
              <li><strong>Structured Progression</strong>: The remaining 70% of the project cost can be broken down into structured installments tied directly to verifiable project milestones (e.g., Wireframe Approval, Beta Release, User Acceptance Testing).</li>
              <li><strong>Interim Deadlines</strong>: Each milestone payment must be cleared within 5 business days of reaching the respective milestone. Failure to do so may result in an immediate pause in project development.</li>
            </ul>

            <h2>3. Final Delivery &amp; Clearance of Outstanding Balance</h2>
            <p>We take pride in engineering high-quality digital solutions and guarantee full compliance with agreed project specifications. However, the final transfer of ownership and deployment is strictly contingent on full financial clearance.</p>
            <ul>
              <li><strong>Strict No-Clearance, No-Delivery Policy</strong>: The final deliverables, source code, server credentials, live deployment, and domain transfers will absolutely <strong>not be released</strong> to the client until the remaining balance is paid in full.</li>
              <li><strong>Pre-Delivery Review</strong>: Clients will be provided a secure staging, preview, or demonstration link to thoroughly review the completed project and verify that all requirements have been met.</li>
              <li><strong>Final Invoicing</strong>: Upon client approval of the preview version, the final invoice will be generated. Once the payment reflects in our accounts, the fully functional project files and live deployment assets will be formally handed over.</li>
            </ul>

            <div className="legal-notice-box">
              <strong>IMPORTANT LEGAL NOTICE REGARDING PROJECT SUSPENSION</strong>
              <p>If the final balance or any agreed milestone installment remains unpaid for more than 30 calendar days from the date of invoicing, ArthSpark reserves the right to terminate the agreement, withhold all deliverables indefinitely, and charge a late re-initiation fee should the client wish to resume the project at a later date.</p>
            </div>

            <h2>4. Client Responsibilities &amp; Content Provision</h2>
            <p>Timely delivery of the project relies heavily on active collaboration. The Client agrees to provide all necessary business information, assets, text copy, images, brand guidelines, and API access permissions required for development. Delays in providing these materials will result in a corresponding extension of the final delivery deadlines.</p>

            <h2>5. Scope Changes &amp; Revisions</h2>
            <p>Any modifications, additional feature requests, or major design shifts requested after the project scope document has been approved will be treated as a &quot;Change Order.&quot; These requests will be evaluated independently and billed as a separate cost added to the final invoice, or factored into an adjusted milestone plan.</p>

            <h2>6. Intellectual Property Rights</h2>
            <p>All intellectual property rights, source code, and design assets created during the project remain the exclusive property of ArthSpark until all outstanding financial liabilities are cleared by the client. Upon receiving 100% full and final payment, complete ownership and intellectual property rights will be fully transferred to the Client.</p>

            <div className="legal-footer">
              For any questions regarding these terms, payment schedules, or custom contract formulations, please reach out to the ArthSpark management team via our official channel: <a href="https://arth-spark.vercel.app/" target="_blank" rel="noreferrer">https://arth-spark.vercel.app/</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
