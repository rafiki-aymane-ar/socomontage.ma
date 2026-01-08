import { useEffect, useRef, useState } from 'react';
import './App.css';
import heroImage from './hero.png';

const MapPinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.9 6.85l-2.6 3.15-3.3-4L4 9v11l6 3 6-3 4 2V5l-7.1 1.85z" fill="#4285F4" />
    <path d="M10 21V10l-3-3.6V18l3 3z" fill="#34A853" />
    <path d="M14 18V7l2.1-0.54V15l-2.1 3.5z" fill="#FBBC05" />
    <path d="M16 15l4 2V5l-4 1.05V15z" fill="#EA4335" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" fill="#0077b5" />
  </svg>
);

const ArrowDownIcon = ({ style }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M12 5v14M19 12l-7 7-7-7" />
  </svg>
);

const partners = [
  { name: 'Jacobs', logo: 'Jacobs_Engineering_Group-Logo.wine.webp', type: 'wide' },
  { name: 'IMASA', logo: 'LogoIMASA01-HorizLeyenda.png', type: 'wide' },
  { name: 'Weir', logo: 'Weir_Group-Logo.wine.webp', type: 'chunky' },
  { name: 'Akwa', logo: 'akwa-group-logo-png_seeklogo-318142.png', type: 'wide' },
  { name: 'Cegelec', logo: 'cegelec-logo-slider.webp', type: 'standard' },
  { name: 'Etabs', logo: 'etabs.png', type: 'chunky' },
  { name: 'FLSmith', logo: 'flsmidth.webp', type: 'wide' },
  { name: 'Engie', logo: 'lg-67d4bca279e0c-ENGIE.webp', type: 'wide' },
  { name: 'MCIP', logo: 'mcip.png', type: 'wide' },
  { name: 'NGE', logo: 'nge-fait-evoluer-son-identite-visuelle_620x350.jpg', type: 'chunky-large' },
  { name: 'OCP', logo: 'ocp-logo-png_seeklogo-222172.png', type: 'chunky' },
  { name: 'ONEP', logo: 'oenp.png', type: 'chunky' },
  { name: 'Samsung', logo: 'samsung.png', type: 'wide' }
];

const servicesList = [
  {
    id: 'mines',
    title: 'Mines',
    description: 'Solutions complètes pour les infrastructures minières. Montage de charpentes lourdes, convoyeurs, et installations de traitement.',
    tasks: ['Montage structurel', 'Maintenance préventive', 'Installations de sécurité'],
    image: '/assets/services/mines.png'
  },
  {
    id: 'chimie',
    title: 'Chimie',
    description: 'Expertise pointue pour l’industrie chimique. Installation de tuyauterie complexe, cuves de stockage et unités de production sécurisées.',
    tasks: ['Tuyauterie industrielle', 'Chaudronnerie', 'Contrôle qualité rigoureux'],
    image: '/assets/services/chimie.png'
  },
  {
    id: 'agro',
    title: 'Agroalimentaire',
    description: 'Construction et maintenance pour le secteur agroalimentaire, respectant les normes d’hygiène et de sécurité les plus strictes.',
    tasks: ['Unités de transformation', 'Silos de stockage', 'Lignes de production'],
    image: '/assets/services/agro.png'
  },
  {
    id: 'petrol',
    title: 'Produit Pétrolier',
    description: 'Intervention sur sites pétroliers pour la construction et la rénovation de structures métalliques et pipelines.',
    tasks: ['Pipelines & Piping', 'Structures offshore/onshore', 'Maintenance haute sécurité'],
    image: '/assets/services/petrol.png'
  },
  {
    id: 'gaz',
    title: 'Gaz',
    description: 'Solutions techniques pour les installations gazières, garantissant étanchéité, sécurité et conformité aux standards internationaux.',
    tasks: ['Installations gazières', 'Stations de compression', 'Réseaux de distribution'],
    image: '/assets/services/gaz.png'
  },
  {
    id: 'ciment',
    title: 'Cimenterie',
    description: 'Partenaire historique des cimenteries pour le montage d’unités de broyage, fours rotatifs et infrastructures de stockage.',
    tasks: ['Fours rotatifs', 'Broyeurs', 'Bâtiments industriels'],
    image: '/assets/services/ciment.png'
  }
];

function App() {
  const historyRef = useRef(null);
  const videoRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Separate state for Modal Video
  const modalVideoRef = useRef(null);
  const [modalIsPlaying, setModalIsPlaying] = useState(false);
  const [modalProgress, setModalProgress] = useState(0);
  const [modalVolume, setModalVolume] = useState(0.7);
  const [modalIsMuted, setModalIsMuted] = useState(false);
  const servicesTabsRef = useRef(null);

  const scrollServices = (direction) => {
    if (servicesTabsRef.current) {
      const scrollAmount = 200;
      servicesTabsRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const [activeServiceId, setActiveServiceId] = useState(0);
  const [showMobileControls, setShowMobileControls] = useState(false);

  const toggleMobileVideoControls = () => {
    setShowMobileControls(!showMobileControls);
  };
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('.footer');
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (footerTop <= windowHeight) {
          setNearFooter(true);
        } else {
          setNearFooter(false);
        }
      }
    };

    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          // Once revealed, we can stop observing it
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, [showAllProjects]);

  const projectsList = [
    {
      id: 1,
      title: 'OCP LAVERIE BENGUERIR',
      nature: 'Montage Industriel',
      description: 'Montage d\'un crible pour laverie BENGUERIR OCP. Montage de deux Machines Mise à terril pour Laverie BENGUERIR OCP.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img408-1-400x271.jpg',
      category: 'Mines & Industrie',
      tech: ['Montage', 'Crible', 'Machines']
    },
    {
      id: 2,
      title: 'OCP LAVERIE MEA',
      nature: 'Tuyauterie & Installation',
      description: 'Fourniture et Installation de la Tuyauterie pour Laverie MEA OCP KHOURIBGA. Expertise en soudure et montage de circuits complexes.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img413-1.jpg',
      category: 'Mines & Industrie',
      tech: ['Tuyauterie', 'Installation', 'Soudure']
    },
    {
      id: 3,
      title: 'POSCO - OCP JORF LASFAR',
      nature: 'Construction Métallique',
      description: 'Montage d\'une Bâtiment de Jeté 152 Ton et les convoyeurs de transportation des engrais DAP. Travaux en hauteur et levage lourd.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img477-290x235.jpg',
      category: 'Mines & Industrie',
      tech: ['Charpente', 'Convoyeurs', 'Levage']
    },
    {
      id: 4,
      title: 'SAMSUNG C&T - OCP JFC3&4',
      nature: 'Fabrication & Montage',
      description: 'Fabrication et Montage les Pipe Rack de la zone SAP. Expertise en structures industrielles de grande envergure.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img482-1.jpg',
      category: 'Mines & Industrie',
      tech: ['Fabrication', 'Pipe Rack', 'SAP']
    },
    {
      id: 5,
      title: 'STROC - OCP KHOURIBGA',
      nature: 'Montage Équipement',
      description: 'Montage la roue pelle 300T/H laverie Eddaoui. Expertise en montage de machines de manutention lourde.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img510.jpg',
      category: 'Mines & Industrie',
      tech: ['Montage', 'Roue Pelle', 'Manutention']
    },
    {
      id: 6,
      title: 'OCP - IMACID JORF LASFAR',
      nature: 'Manutention & Montage',
      description: 'Transport Ripage et Montage de Vestibule 220T. Opérations complexes de levage et de déplacement de charges lourdes.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img515-1.jpg',
      category: 'Mines & Industrie',
      tech: ['Transport', 'Ripage', 'Montage']
    },
    {
      id: 7,
      title: 'OCP Laverie DAOUI',
      nature: 'Fabrication & Montage',
      description: 'Fabrication Montage Trimé pour Phosphate. Solutions sur mesure pour le traitement des minerais.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img814-400x266.jpg',
      category: 'Mines & Industrie',
      tech: ['Fabrication', 'Montage', 'Phosphate']
    },
    {
      id: 8,
      title: 'OCP Laverie BENGUERIR',
      nature: 'Montage Industriel',
      description: 'Montage Débourbeur pour Phosphate. Optimisation des processus de lavage minier.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img541-300x200.jpg',
      category: 'Mines & Industrie',
      tech: ['Montage', 'Débourbeur', 'Mines']
    },
    {
      id: 9,
      title: 'OCP SIDI CHANANE',
      nature: 'Maintenance & Usinage',
      description: 'Remise en état de la Couronne de DRAGLINE 7900 (Usinage de la piste des galets de rotation). Maintenance de haute précision sur équipements géants.',
      image: 'https://socomontage.ma/wp-content/uploads/2024/03/img561-400x213.jpg',
      category: 'Mines & Industrie',
      tech: ['Maintenance', 'Usinage', 'Dragline']
    }
  ];

  useEffect(() => {

    // Observer for Active Navigation Link (Strict, Center focus)
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: '-100px 0px -40% 0px' }
    );

    // Observer for Reveal Animations (Eager, triggers as soon as visible)
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // We can stop observing once revealed
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px' }
    );

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      navObserver.observe(section);
      revealObserver.observe(section);
    });

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      sections.forEach(section => {
        navObserver.unobserve(section);
        revealObserver.unobserve(section);
      });
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(progress);
    }
  };

  const handleProgressChange = (e) => {
    const newProgress = e.target.value;
    if (videoRef.current) {
      videoRef.current.currentTime = (newProgress / 100) * videoRef.current.duration;
      setProgress(newProgress);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      videoRef.current.muted = newVolume === 0;
      setIsMuted(newVolume === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuteState = !isMuted;
      setIsMuted(newMuteState);
      videoRef.current.muted = newMuteState;
      if (newMuteState) {
        setVolume(0);
      } else {
        setVolume(0.7);
        videoRef.current.volume = 0.7;
      }
    }
  };

  const toggleModal = () => {
    if (!isModalOpen) {
      // Opening modal
      if (videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      setIsModalOpen(true);
      setModalIsPlaying(true); // Auto-play in modal
    } else {
      // Closing modal
      if (modalVideoRef.current) {
        modalVideoRef.current.pause();
      }
      setModalIsPlaying(false);
      setIsModalOpen(false);
    }
  };

  // Modal Video Handlers
  const toggleModalPlay = () => {
    if (modalVideoRef.current) {
      if (modalVideoRef.current.paused) {
        modalVideoRef.current.play();
        setModalIsPlaying(true);
      } else {
        modalVideoRef.current.pause();
        setModalIsPlaying(false);
      }
    }
  };

  const handleModalTimeUpdate = () => {
    if (modalVideoRef.current) {
      const progress = (modalVideoRef.current.currentTime / modalVideoRef.current.duration) * 100;
      setModalProgress(progress);
    }
  };

  const handleModalProgressChange = (e) => {
    const newProgress = e.target.value;
    if (modalVideoRef.current) {
      modalVideoRef.current.currentTime = (newProgress / 100) * modalVideoRef.current.duration;
      setModalProgress(newProgress);
    }
  };

  const handleModalVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setModalVolume(newVolume);
    if (modalVideoRef.current) {
      modalVideoRef.current.volume = newVolume;
      modalVideoRef.current.muted = newVolume === 0;
      setModalIsMuted(newVolume === 0);
    }
  };

  const toggleModalMute = () => {
    if (modalVideoRef.current) {
      const newMuteState = !modalIsMuted;
      setModalIsMuted(newMuteState);
      modalVideoRef.current.muted = newMuteState;
      if (newMuteState) {
        setModalVolume(0);
      } else {
        setModalVolume(0.7);
        modalVideoRef.current.volume = 0.7;
      }
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  const scrollToProject = (projectId, index) => {
    if (index >= 4 && !showAllProjects) {
      setShowAllProjects(true);
      setTimeout(() => {
        scrollToSection(`project-${projectId}`);
      }, 100);
    } else {
      scrollToSection(`project-${projectId}`);
    }
  };


  // Partners Slider Logic
  const partnersTrackRef = useRef(null);
  const partnersAnimationRef = useRef(null);
  const partnersStateRef = useRef({
    currentPos: 0,
    isDragging: false,
    startX: 0,
    startPos: 0,
    velocity: -1,
    lastPageX: 0,
    lastTime: 0
  });

  useEffect(() => {
    const cardWidth = 180;
    const gap = 80;
    const itemWidth = cardWidth + gap;
    const totalSetWidth = partners.length * itemWidth;
    let lastFrameTime = performance.now();

    const animate = () => {
      const now = performance.now();
      const dt = (now - lastFrameTime) / 16.67; // Normalize to ~60fps
      lastFrameTime = now;

      const state = partnersStateRef.current;

      if (!state.isDragging) {
        // Apply momentum/velocity
        state.currentPos += state.velocity * dt;

        // Target velocity is -1 (auto scroll speed)
        // Lerp factor 0.05 determines how fast we return to auto-scroll
        const targetVelocity = -1;
        state.velocity += (targetVelocity - state.velocity) * 0.05 * dt;
      } else {
        // While dragging, drag velocity decays if user stops moving mouse
        if (now - state.lastTime > 100) {
          state.velocity = 0;
        }
      }

      // Infinite Loop Logic
      // Handle forward and backward wrapping
      while (state.currentPos <= -totalSetWidth) {
        state.currentPos += totalSetWidth;
        if (state.isDragging) state.startPos += totalSetWidth;
      }
      while (state.currentPos > 0) {
        state.currentPos -= totalSetWidth;
        if (state.isDragging) state.startPos -= totalSetWidth;
      }

      if (partnersTrackRef.current) {
        // Use translate3d for GPU acceleration and sub-pixel rendering
        partnersTrackRef.current.style.transform = `translate3d(${state.currentPos}px, 0, 0)`;
      }

      partnersAnimationRef.current = requestAnimationFrame(animate);
    };

    partnersAnimationRef.current = requestAnimationFrame(animate);

    return () => {
      if (partnersAnimationRef.current) {
        cancelAnimationFrame(partnersAnimationRef.current);
      }
    };
  }, []);

  const handleDragStart = (e) => {
    const pageX = e.pageX || (e.touches && e.touches[0].pageX);
    const state = partnersStateRef.current;

    state.isDragging = true;
    state.startX = pageX;
    state.startPos = state.currentPos;
    state.lastPageX = pageX;
    state.lastTime = performance.now();
    state.velocity = 0;

    if (partnersTrackRef.current) {
      partnersTrackRef.current.style.cursor = 'grabbing';
      partnersTrackRef.current.style.transition = 'none';
    }
  };

  const handleDragMove = (e) => {
    const state = partnersStateRef.current;
    if (!state.isDragging) return;

    const pageX = e.pageX || (e.touches && e.touches[0].pageX);
    const now = performance.now();
    const diff = pageX - state.startX;

    // Calculate velocity (pixels per frame approx)
    const dt = now - state.lastTime;
    const dx = pageX - state.lastPageX;

    if (dt > 0) {
      // exp moving average for smoother velocity
      const instantaneousVelocity = dx;
      state.velocity = state.velocity * 0.4 + instantaneousVelocity * 0.6;
    }

    state.lastPageX = pageX;
    state.lastTime = now;
    state.currentPos = state.startPos + diff;
  };

  const handleDragEnd = () => {
    partnersStateRef.current.isDragging = false;
    if (partnersTrackRef.current) {
      partnersTrackRef.current.style.cursor = 'grab';
    }
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isMobileMenuOpen) setIsAboutExpanded(false);
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'visible';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsAboutExpanded(false);
    document.body.style.overflow = 'visible';
  };

  return (
    <div className="App">
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <div className="branding-section">
            <div className="logo-section" onClick={() => scrollToSection('home')} style={{ cursor: 'pointer' }}>
              <div className="logo-soco">SOCO</div>
              <div className="logo-montage">MONTAGE</div>
            </div>
            <div className="header-divider mobile-hidden"></div>
            <div className="contact-info mobile-hidden">
              <div className="phone-number">(+212) 523 37 07 21</div>
              <div className="online-status">Nous sommes en ligne 24/7</div>
            </div>
          </div>

          <button className={`hamburger-btn ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu} aria-label="Menu">
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>

          <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
            <a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('home'); closeMobileMenu(); }}><span className="nav-number">01.</span> ACCUEIL</a>
            <div className={`nav-item-dropdown ${isAboutExpanded ? 'expanded' : ''}`}>
              <a
                href="#about"
                className={`nav-link ${(activeSection === 'about' || activeSection === 'partners') ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (window.innerWidth <= 992) {
                    setIsAboutExpanded(!isAboutExpanded);
                  } else {
                    scrollToSection('about');
                    closeMobileMenu();
                  }
                }}
              >
                <span className="nav-number">02.</span> QUI SOMMES NOUS
              </a>
              <div className={`dropdown-menu ${isAboutExpanded ? 'mobile-visible' : ''}`}>
                <div className="dropdown-item" onClick={() => { scrollToSection('about'); closeMobileMenu(); }}>NOTRE HISTOIRE</div>
                <div className="dropdown-item" onClick={() => { scrollToSection('partners'); closeMobileMenu(); }}>NOS PARTENAIRES</div>
              </div>
            </div>
            <a href="#services" className={`nav-link ${activeSection === 'services' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('services'); closeMobileMenu(); }}><span className="nav-number">03.</span> NOS SERVICES</a>
            <div className="nav-item-dropdown">
              <a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('projects'); closeMobileMenu(); }}><span className="nav-number">04.</span> NOS PROJECTS</a>
              <div className="dropdown-menu project-dropdown desktop-only-dropdown">
                {projectsList.map((project, index) => (
                  <div key={project.id} className="dropdown-item" onClick={() => { scrollToProject(project.id, index); closeMobileMenu(); }}>
                    {project.title}
                  </div>
                ))}
              </div>
            </div>
            <a href="#jobs" className={`nav-link ${activeSection === 'jobs' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('jobs'); closeMobileMenu(); }}><span className="nav-number">05.</span> NOUS REJOINDRE</a>
          </nav>

          <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}></div>
        </div>
      </header>

      <div className="dynamic-layout-container">
        <main>
          <section className="hero-section" id="home">
            <div className="container hero-container">
              <div className="hero-content reveal reveal-left">
                <h1 className="hero-title">
                  Votre <span className="text-highlight">partenaire</span> en construction métallique et montage industriel
                </h1>
                <p className="hero-subtitle">
                  <span className="subtitle-highlight">SOCOMONTAGE</span> accompagne les projets industriels de la conception à l'installation, avec des solutions fiables, durables <br />et sur mesure.
                </p>
                <div className="hero-buttons">
                  <button className="btn btn-outline" onClick={() => scrollToSection('projects')}>Voir nos projets !</button>
                  <button className="btn btn-filled" onClick={() => scrollToSection('quote')}>Demande devis</button>
                </div>
              </div>

              <div className="hero-image-container reveal reveal-right">
                <img src={heroImage} alt="Industrial Construction" className="hero-img" />
              </div>
            </div>
          </section>

          <section className="history-section" id="about" ref={historyRef}>
            <div className="container history-container">
              <div className="history-grid">
                <div className="history-left">
                  <div className="section-title-wrapper reveal reveal-up">
                    <h2 className="section-title">NOTRE HISTOIRE</h2>
                    <div className="title-line"></div>
                  </div>

                  <div className="history-content reveal reveal-up reveal-delay-1">
                    <p className="history-text">
                      <span className="text-highlight-bold">SOCOMONTAGE</span> est une entreprise Spécialisée dans la construction métallique & maintenance industrielle, et met au service de sa Clientèle sa qualité de fabrication et son Sérieux dans la réalisation des ouvrages. Grâce à son personnel, ferme de succès Et ayant un savoir-faire combiné par L'expérience profonde dans ce secteur, La société a toujours connu une importante Évolution et a investi d'une façon régulière En matériels afin que la production reste Innovante et répond aux exigences du Marché marocain et étranger.
                    </p>
                    <p className="history-text">
                      La société est spécialisée dans l'étude, La fabrication, le montage des charpentes, Des équipements chaudronnés, les équipements mécaniques, la tuyauterie et de La maintenance industrielle. Avec la richesse de son expérience, de son Savoir-faire,....
                    </p>
                    <button className="btn btn-outline history-btn">Plus sur nous !</button>
                  </div>
                </div>
                <div className="history-right reveal reveal-right">
                  <div className="history-video-container">
                    <div className={`custom-video-wrapper ${isPlaying ? 'playing' : 'paused'} ${showMobileControls ? 'show-controls' : ''}`}>
                      <video
                        ref={videoRef}
                        className="history-video"
                        onTimeUpdate={handleTimeUpdate}
                        onClick={(e) => { togglePlay(); toggleMobileVideoControls(); }}
                        loop
                        playsInline
                      >
                        <source src="/assets/SOCOMONTAGE_ video.mp4" type="video/mp4" />
                      </video>

                      <div className="video-overlay" onClick={(e) => { togglePlay(); toggleMobileVideoControls(); }}>
                        <div className="play-button-central">
                          {isPlaying ? (
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                          ) : (
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                          )}
                        </div>
                      </div>

                      <div className="custom-controls">
                        <button className="control-btn play-pause-btn" onClick={togglePlay}>
                          {isPlaying ? '⏸' : '▶'}
                        </button>

                        <div className="progress-container">
                          <input
                            type="range"
                            className="video-progress"
                            min="0"
                            max="100"
                            value={progress}
                            onChange={handleProgressChange}
                          />
                          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                        </div>

                        <div className="volume-controls">
                          <button className="control-btn mute-btn" onClick={toggleMute}>
                            {isMuted || volume === 0 ? '🔇' : '🔊'}
                          </button>
                          <div className="volume-slider-container">
                            <div className="volume-slider-track">
                              <input
                                type="range"
                                className="volume-slider"
                                min="0"
                                max="1"
                                step="0.1"
                                value={volume}
                                onChange={handleVolumeChange}
                              />
                              <div className="volume-bar-fill" style={{ height: `${volume * 100}%` }}></div>
                            </div>
                          </div>
                        </div>

                        <button className="control-btn expand-btn" onClick={toggleModal} title="Agrandir">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                            <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="partners-section" id="partners">
            <div className="container">
              <div className="section-title-wrapper partners-title reveal reveal-up">
                <div className="title-line"></div>
                <h2 className="section-title">NOS PARTENAIRES</h2>
                <div className="title-line"></div>
              </div>
              <div className="partners-slider-container reveal reveal-up reveal-delay-1">
                <div
                  className="partners-track"
                  ref={partnersTrackRef}
                  onMouseDown={handleDragStart}
                  onTouchStart={handleDragStart}
                  onMouseMove={handleDragMove}
                  onTouchMove={handleDragMove}
                  onMouseUp={handleDragEnd}
                  onMouseLeave={handleDragEnd}
                  onTouchEnd={handleDragEnd}
                >
                  {/* First set of logos */}
                  {partners.map((partner, index) => (
                    <div className={`partner-logo-box logo-${partner.type} logo-${partner.name.toLowerCase()}`} key={`p1-${index}`}>
                      <img src={`/assets/partenaires/${partner.logo}`} alt={partner.name} title={partner.name} draggable={false} />
                    </div>
                  ))}
                  {/* Duplicate set for seamless loop */}
                  {partners.map((partner, index) => (
                    <div className={`partner-logo-box logo-${partner.type} logo-${partner.name.toLowerCase()}`} key={`p2-${index}`}>
                      <img src={`/assets/partenaires/${partner.logo}`} alt={partner.name} title={partner.name} draggable={false} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </section>

          <section className="services-section" id="services">
            <div className="container">
              <div className="section-title-wrapper reveal reveal-up">
                <h2 className="section-title">NOS SERVICES</h2>
                <div className="title-line"></div>
              </div>
              <div className="services-content-wrapper reveal reveal-up reveal-delay-1">
                <div className="services-tabs-container">
                  <div className="services-tabs" ref={servicesTabsRef}>
                    {servicesList.map((service, index) => (
                      <button
                        key={service.id}
                        className={`service-tab-btn ${activeServiceId === index ? 'active' : ''}`}
                        onClick={() => setActiveServiceId(index)}
                      >
                        {service.title}
                      </button>
                    ))}
                  </div>
                  <div className="services-scroll-controls">
                    <button className="scroll-ctrl-btn" onClick={() => scrollServices('left')}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    <button className="scroll-ctrl-btn" onClick={() => scrollServices('right')}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                    </button>
                  </div>
                </div>
                <div className="services-display-area">
                  <div className="service-detail fade-in-key" key={activeServiceId}>
                    <h3 className="service-detail-title">
                      Ingénierie & Montage <span className="highlight-blue">@ {servicesList[activeServiceId].title}</span>
                    </h3>
                    <div className="service-image-container">
                      <img src={servicesList[activeServiceId].image} alt={servicesList[activeServiceId].title} className="service-img" />
                    </div>
                    <p className="service-detail-description">
                      {servicesList[activeServiceId].description}
                    </p>
                    <ul className="service-tasks-list">
                      {servicesList[activeServiceId].tasks.map((task, i) => (
                        <li key={i} className="service-task-item">
                          <span className="task-bullet">▹</span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>



          <section className="qhse-section" id="qhse">
            <div className="container">
              <div className="section-title-wrapper qhse-title-wrapper">
                <h2 className="section-title">POLITIQUE QHSE</h2>
                <div className="title-line"></div>
              </div>
              <div className="qhse-grid">
                <div className="qhse-left">
                  <div className="qhse-image-container">
                    <img src="/assets/QHSE-FRENCH-480x340.jpg.webp" alt="Politique QHSE" className="qhse-img" />
                  </div>
                </div>
                <div className="qhse-right">
                  <p className="qhse-text">
                    <span className="text-highlight-bold">SOCOMONTAGE</span> met a disposition a ses clients et parties intéressées son expérience sur le marché du Construction Métallique au Maroc.
                  </p>
                  <p className="qhse-text">
                    Grace a sa position, sa notoriété et son image de marque, <span className="text-highlight-bold">SOCOMONTAGE</span> s'inscrit dans un processus d'amélioration continue de ses performances pour maintenir ses leaderships.
                  </p>
                  <p className="qhse-text">
                    Avec l'implication de ses collaborateurs et de ses partenaires, <span className="text-highlight-bold">SOCOMONTAGE</span> s'engage a déployer sa stratégie et sa politique de management Qualité, Sécurité et Environnement et ce pour atteindre les objectifs cités ci-dessous.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="projects-section" id="projects">
            <div className="container">
              <div className="section-title-wrapper reveal reveal-up">
                <h2 className="section-title">NOS PROJETS</h2>
                <div className="title-line"></div>
              </div>

              <div className="projects-grid">
                {(showAllProjects ? projectsList : projectsList.slice(0, 4)).map((project, index) => (
                  <div className={`project-featured reveal ${index % 2 === 0 ? 'reveal-left' : 'reveal-right'}`} key={project.id} id={`project-${project.id}`}>
                    <div className="project-content">
                      <p className="project-overline">{project.nature}</p>
                      <h3 className="project-title">{project.title}</h3>
                      <div className="project-description-box">
                        <p>{project.description}</p>
                      </div>
                      <ul className="project-tech-list">
                        {project.tech.map((tech, i) => (
                          <li key={i}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="project-image-wrapper">
                      <div className="project-image-src" style={{ backgroundImage: `url(${project.image})` }}></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="show-more-projects">
                <button className="btn btn-show-more" onClick={() => {
                  if (showAllProjects) {
                    scrollToSection('projects');
                  }
                  setShowAllProjects(!showAllProjects);
                }}>
                  {showAllProjects ? "Voir moins" : "Voir plus de projets"}
                </button>
              </div>
            </div>
          </section>

          <section className="quote-section" id="quote">
            <div className="container">
              <div className="section-title-wrapper quote-title-wrapper reveal reveal-up">
                <div className="title-line"></div>
                <h2 className="section-title">DEMANDE DE DEVIS</h2>
                <div className="title-line"></div>
              </div>

              <div className="quote-container reveal reveal-up reveal-delay-1">
                <div className="quote-content">
                  <h3 className="quote-subtitle">Vous avez un projet en tête ?</h3>
                  <p className="quote-text">
                    Remplissez le formulaire ci-dessous et notre équipe d'experts vous contactera dans les plus brefs délais pour discuter de vos besoins et vous fournir une estimation personnalisée.
                  </p>
                  <div className="quote-info-items">
                    <div className="quote-info-item">
                      <span className="quote-info-label">Réponse rapide :</span>
                      <span className="quote-info-value">Sous 24h ouvrées</span>
                    </div>
                    <div className="quote-info-item">
                      <span className="quote-info-label">Support :</span>
                      <span className="quote-info-value">Expertise technique dédiée</span>
                    </div>
                  </div>
                </div>

                <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group">
                    <input type="text" placeholder="Nom Complet / Entreprise" className="form-input" required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <input type="email" placeholder="Email Professionnel" className="form-input" required />
                    </div>
                    <div className="form-group">
                      <input type="tel" placeholder="Téléphone" className="form-input" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <select className="form-input" required>
                      <option value="" disabled selected>Type de Service</option>
                      <option value="construction">Construction Métallique</option>
                      <option value="chaudronnerie">Chaudronnerie</option>
                      <option value="maintenance">Maintenance Industrielle</option>
                      <option value="montage">Montage</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <textarea placeholder="Description du projet..." className="form-input form-textarea" rows="4" required></textarea>
                  </div>
                  <button type="submit" className="btn btn-filled btn-quote-submit">Envoyer la demande</button>
                </form>
              </div>
            </div>
          </section>

          <section className="jobs-section" id="jobs">
            <div className="container">
              <div className="section-title-wrapper reveal reveal-up">
                <h2 className="section-title">NOUS REJOINDRE</h2>
                <div className="title-line"></div>
              </div>

              <div className="quote-container reveal reveal-up reveal-delay-1">
                <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group">
                    <input type="text" placeholder="Nom & Prénom" className="form-input" required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <input type="email" placeholder="Email" className="form-input" required />
                    </div>
                    <div className="form-group">
                      <input type="tel" placeholder="Téléphone" className="form-input" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <input type="text" placeholder="Poste Souhaité" className="form-input" required />
                  </div>
                  <div className="form-group">
                    <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600', color: '#555' }}>Joindre vortre CV (PDF/Word)</label>
                    <input type="file" className="form-input" accept=".pdf,.doc,.docx" required style={{ padding: '10px' }} />
                  </div>
                  <button type="submit" className="btn btn-filled btn-quote-submit">Postuler</button>
                </form>

                <div className="quote-content">
                  <h3 className="quote-subtitle">Construisez votre avenir avec nous</h3>
                  <p className="quote-text">
                    La SOCOMONTAGE est toujours à la recherche de jeunes talents passionnés pour rejoindre notre équipe. Si vous êtes motivé, dynamique et souhaitez évoluer dans le secteur de la construction métallique et de la maintenance industrielle, postulez dès maintenant !
                  </p>
                  <div className="quote-info-items">
                    <div className="quote-info-item">
                      <span className="quote-info-label">Opportunité :</span>
                      <span className="quote-info-value">Ingénierie, Technique.</span>
                    </div>
                    <div className="quote-info-item">
                      <span className="quote-info-label">Culture :</span>
                      <span className="quote-info-value">Excellence & Innovation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <div className={`layout-sidebars-sticky ${nearFooter ? 'near-footer' : ''}`}>
          <div className="social-sidebar-sticky">
            <div className="social-icon">
              <img src="/assets/google-maps.png" alt="Google Maps" />
            </div>
            <div className="social-icon">
              <img src="/assets/linkedin.png" alt="LinkedIn" />
            </div>
            <div className="sidebar-line-sticky"></div>
          </div>

          <div className="scroll-indicator-sticky" onClick={() => {
            if (nearFooter) scrollToSection('home');
            else if (activeSection === 'home') scrollToSection('about');
            else if (activeSection === 'about') scrollToSection('services');
            else if (activeSection === 'services') scrollToSection('projects');
            else if (activeSection === 'projects') scrollToSection('quote');
            else if (activeSection === 'quote') scrollToSection('jobs');
            else scrollToSection('about');
          }}>
            <div className="scroll-indicator-circle">
              <ArrowDownIcon style={nearFooter ? { transform: 'rotate(180deg)' } : {}} />
            </div>
            <span className="scroll-text">{nearFooter ? 'REMONTER' : 'VOIR PLUS'}</span>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo" onClick={() => scrollToSection('home')}>
                <div className="logo-soco">SOCO</div>
                <div className="logo-montage">MONTAGE</div>
              </div>
              <p className="footer-description">
                Expert en construction métallique, chaudronnerie et maintenance industrielle au Maroc depuis plus de 2 ans.
              </p>
            </div>

            <div className="footer-nav">
              <h4 className="footer-title">Navigation</h4>
              <ul className="footer-links">
                <li onClick={() => scrollToSection('home')}>Accueil</li>
                <li onClick={() => scrollToSection('about')}>Qui Sommes Nous</li>
                <li onClick={() => scrollToSection('services')}>Nos Services</li>
                <li onClick={() => scrollToSection('projects')}>Nos Projets</li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4 className="footer-title">CONTACT</h4>
              <ul className="footer-links">
                <li><a href="mailto:contact@socomontage.ma">contact@socomontage.ma</a></li>
                <li><a href="tel:+212523370721">(+212) 523 37 07 21</a></li>
                <br />
                <li>
                  <span style={{ fontWeight: '700', textDecoration: 'underline' }}>Siege :</span>
                  <br />
                  <span style={{ fontSize: '15px' }}>km16-Route 301 jorf lasfar <br /> BP 278 My Abdellah El-Jadida Maroc</span>
                </li>
              </ul>
            </div>

            <div className="footer-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26718.02082157284!2d-8.618280611248814!3d33.16812122758297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda9191de86c21d9%3A0xb123f55c048a3c05!2sSOCOMONTAGE!5e0!3m2!1sen!2sma!4v1767897321347!5m2!1sen!2sma"
                width="600"
                height="300"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>

          <div className="footer-bottom-divider"></div>

          <div className="footer-bottom">
            <p>
              <span className="credit-label">Designé & Développé par:</span>
              <span className="credit-name">Rafiki Aymane</span>
              <a href="https://rafiki-aymane-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="footer-credit-link">
                rafiki-aymane-portfolio.app
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      {
        isModalOpen && (
          <div className="video-modal-overlay" onClick={toggleModal}>
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={toggleModal}>&times;</button>
              <div className={`custom-video-wrapper modal-wrapper ${modalIsPlaying ? 'playing' : 'paused'}`}>
                <video
                  ref={modalVideoRef}
                  className="modal-video"
                  onTimeUpdate={handleModalTimeUpdate}
                  onClick={toggleModalPlay}
                  autoPlay
                  loop
                  playsInline
                >
                  <source src="/assets/SOCOMONTAGE_ video.mp4" type="video/mp4" />
                </video>

                <div className="video-overlay" onClick={toggleModalPlay}>
                  <div className="play-button-central">
                    {modalIsPlaying ? (
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    )}
                  </div>
                </div>

                <div className="custom-controls">
                  <button className="control-btn play-pause-btn" onClick={toggleModalPlay}>
                    {modalIsPlaying ? '⏸' : '▶'}
                  </button>

                  <div className="progress-container">
                    <input
                      type="range"
                      className="video-progress"
                      min="0"
                      max="100"
                      value={modalProgress}
                      onChange={handleModalProgressChange}
                    />
                    <div className="progress-bar-fill" style={{ width: `${modalProgress}%` }}></div>
                  </div>

                  <div className="volume-controls">
                    <button className="control-btn mute-btn" onClick={toggleModalMute}>
                      {modalIsMuted || modalVolume === 0 ? '🔇' : '🔊'}
                    </button>
                    <div className="volume-slider-container">
                      <div className="volume-slider-track">
                        <input
                          type="range"
                          className="volume-slider"
                          min="0"
                          max="1"
                          step="0.1"
                          value={modalVolume}
                          onChange={handleModalVolumeChange}
                        />
                        <div className="volume-bar-fill" style={{ height: `${modalVolume * 100}%` }}></div>
                      </div>
                    </div>
                  </div>

                  <button className="control-btn expand-btn" onClick={toggleModal} title="Réduire">
                    <img src="/assets/shrink-icon.png" alt="Réduire" style={{ width: '20px', height: '20px', filter: 'invert(1)' }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
}

export default App;
