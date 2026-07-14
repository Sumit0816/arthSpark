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
  Star
} from 'lucide-react'
import './App.css'
import logoImg from './assets/arthSpark.png'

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

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    // Simulate API call to send lead details
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'General Query',
        message: ''
      })
    }, 1500)
  }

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
    <div className={`relative ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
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
        </nav>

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
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Hero Section */}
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

            {/* Visual Hero Mockup Card */}
            <div className="hero-visual">
              <div className="hero-cube-container float-animation">
                <div className="cube-header">
                  <div className="cube-dots">
                    <span className="cube-dot"></span>
                    <span className="cube-dot"></span>
                    <span className="cube-dot"></span>
                  </div>
                  <span className="cube-badge">arth-spark-v1.0.ts</span>
                </div>
                <div className="cube-body">
                  <div className="cube-code-line w-full accent"></div>
                  <div className="cube-code-line w-3-4"></div>
                  <div className="cube-code-line w-2-3"></div>
                  <div className="cube-code-line w-1-2 accent"></div>
                  <div className="cube-code-line w-full"></div>
                </div>
                <div className="cube-footer">
                  <div className="cube-pulse-indicator">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
                    <span>System Active</span>
                  </div>
                </div>
                {/* Floating Micro-Cards */}
                <div className="floating-card-1 float-animation" style={{ animationDelay: '-1.5s' }}>
                  <div className="floating-icon">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <span>AI Engine Live</span>
                </div>
                <div className="floating-card-2 float-animation" style={{ animationDelay: '-3s' }}>
                  <div className="floating-icon">
                    <Globe className="w-4 h-4" />
                  </div>
                  <span>Web App Ready</span>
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
                    <span className="results-header">Estimated Budget Range</span>
                    <div className="results-price-range">
                      ${estimate.minCostUSD.toLocaleString()} - ${estimate.maxCostUSD.toLocaleString()}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>
                      Approx. ₹{estimate.minCostINR.toLocaleString()} - ₹{estimate.maxCostINR.toLocaleString()}
                    </div>
                    <div className="results-timeline">
                      Timeline: {estimate.duration}
                    </div>
                  </div>

                  <div className="results-details">
                    <div className="results-detail-row">
                      <span className="detail-row-label">Base Technology Factor</span>
                      <span className="detail-row-val">
                        {SERVICES_DATA.find((s) => s.id === estService)?.baseFactor.toFixed(1)}x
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
                      Lock In This Rate <ArrowRight className="w-4 h-4" />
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
                        <a href="mailto:arthSpark09@gmail.com">arthSpark09@gmail.com</a>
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
                <a href="mailto:arthSpark09@gmail.com" className="text-gradient-spark">
                  arthSpark09@gmail.com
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
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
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
    </div>
  )
}
