import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Hammer, 
  Trees, 
  Droplet, 
  Phone, 
  MessageCircle, 
  Check, 
  CheckCircle, 
  ArrowRight, 
  ChevronRight, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Eye, 
  EyeOff, 
  Palette, 
  Layers, 
  Send, 
  Clock, 
  Award, 
  MapPin, 
  Users, 
  Menu, 
  X, 
  FileText, 
  ChevronLeft,
  Settings,
  HelpCircle,
  ThumbsUp,
  Inbox,
  ArrowUpRight,
  Upload,
  Trash2,
  RotateCcw,
  Shield,
  Wrench,
  Zap,
  Image,
  Search,
  Star,
  Quote,
  ExternalLink
} from 'lucide-react';
import { DE_THEMES, DE_BLOCKS, DE_SERVICES, DE_PROJECTS, DE_REVIEWS, GOOGLE_REVIEWS_URL } from './data';
import { ColorTheme, WebsiteBlock, LandscapingService, LandscapingProject, CustomerReview, LeadRequest, ChatMessage } from './types';
import { customLogoBase64 } from './logo_data';

// Import local image assets to prevent 404 errors in production builds
import cleanPavementBg from './assets/images/clean_pavement_bg_1783780997694.jpg';
import introProfessionellerLandschaftsbau from './assets/images/regenerated_image_1783673450305.png';

// Custom Arkadius Excavator Logo Component
interface ArkadiusLogoProps {
  isDark?: boolean;
  className?: string;
}

const ArkadiusLogo: React.FC<ArkadiusLogoProps> = ({ isDark = false, className = "h-10 w-auto" }) => {
  return (
    <svg 
      viewBox="0 0 540 135" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Shadow filter to match the 3D depth of the photo */}
        <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="2" dy="3" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.8" />
        </filter>

        {/* Paving stone brick pattern to match the exact background in the photo */}
        <pattern id="brickPattern" width="60" height="30" patternUnits="userSpaceOnUse">
          {/* Base dark grey granite color */}
          <rect width="60" height="30" fill="#424242" />
          {/* Horizontal grout lines */}
          <line x1="0" y1="0" x2="60" y2="0" stroke="#1a1a1a" strokeWidth="2.5" />
          <line x1="0" y1="15" x2="60" y2="15" stroke="#1a1a1a" strokeWidth="2.5" />
          <line x1="0" y1="30" x2="60" y2="30" stroke="#1a1a1a" strokeWidth="2.5" />
          {/* Vertical grout lines (Row 1) */}
          <line x1="0" y1="0" x2="0" y2="15" stroke="#1a1a1a" strokeWidth="2.5" />
          <line x1="30" y1="0" x2="30" y2="15" stroke="#1a1a1a" strokeWidth="2.5" />
          {/* Vertical grout lines (Row 2 - staggered) */}
          <line x1="15" y1="15" x2="15" y2="30" stroke="#1a1a1a" strokeWidth="2.5" />
          <line x1="45" y1="15" x2="45" y2="30" stroke="#1a1a1a" strokeWidth="2.5" />
          
          {/* Subtle concrete texture highlights */}
          <rect x="2" y="2" width="26" height="11" fill="#ffffff" fillOpacity="0.05" />
          <rect x="32" y="2" width="26" height="11" fill="#ffffff" fillOpacity="0.05" />
          <rect x="17" y="17" width="26" height="11" fill="#ffffff" fillOpacity="0.05" />
        </pattern>
      </defs>

      {/* 0. SOLID PAVING-STONE BACKGROUND CONTAINER (Matching the uploaded photo) */}
      <rect 
        x="2" 
        y="2" 
        width="536" 
        height="131" 
        rx="6" 
        fill="url(#brickPattern)" 
        stroke="#151515" 
        strokeWidth="3" 
      />

      {/* 1. THE STYLIZED "L" OF "LANDSCHAFTSBAU" */}
      <path 
        d="M 33,10 L 51,10 L 25,108 L 435,108 L 435,126 L 2,126 Z" 
        fill="#ffffff" 
        stroke="#000000" 
        strokeWidth="6" 
        strokeLinejoin="miter" 
        filter="url(#logoShadow)"
      />

      {/* 2. CUSTOM "A" WITH EXTENDED LEFT LEG */}
      <path 
        d="M 80,10 L 112,10 L 140,80 L 116,80 L 109,62 L 76,62 L 65,102 L 50,102 Z M 87,50 L 105,50 L 96,30 Z" 
        fill="#ffcc00" 
        stroke="#000000" 
        strokeWidth="10" 
        strokeLinejoin="miter" 
        fillRule="evenodd" 
        style={{ paintOrder: 'stroke fill' }}
        filter="url(#logoShadow)"
      />

      {/* 3. UPPER LINE: "RKADIUS" */}
      <text 
        x="148" 
        y="80" 
        filter="url(#logoShadow)"
        style={{
          fontFamily: 'Impact, "Arial Black", sans-serif',
          fontWeight: 900,
          fontSize: '82px',
          fill: '#ffcc00', // Rich yellow matching the photo
          stroke: '#000000', // Black outline
          strokeWidth: '10px',
          paintOrder: 'stroke fill',
          letterSpacing: '-0.02em',
        }}
      >
        RKADIUS
      </text>

      {/* 4. REGISTERED TRADEMARK "®" */}
      <text 
        x="505" 
        y="30" 
        filter="url(#logoShadow)"
        style={{
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontWeight: 'bold',
          fontSize: '18px',
          fill: '#ffcc00',
          stroke: '#000000',
          strokeWidth: '2px',
          paintOrder: 'stroke fill'
        }}
      >
        ®
      </text>

      {/* 5. LOWER LINE: "ANDSCHAFTSBAU" */}
      <text 
        x="70" 
        y="108" 
        filter="url(#logoShadow)"
        style={{
          fontFamily: 'Impact, "Arial Black", sans-serif',
          fontWeight: 900,
          fontSize: '34px',
          letterSpacing: '0.24em',
          fill: '#ffffff', // White
          stroke: '#000000', // Black outline
          strokeWidth: '6px',
          paintOrder: 'stroke fill',
        }}
      >
        ANDSCHAFTSBAU
      </text>
    </svg>
  );
};

interface ProjectSlideshowCardProps {
  project: LandscapingProject;
  activeTheme: ColorTheme;
  brandName: string;
  imageErrors: Record<string, boolean>;
  setImageErrors: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  setLightboxImage: (img: { src: string; title: string; type: string } | null) => void;
}

const ProjectSlideshowCard: React.FC<ProjectSlideshowCardProps> = ({
  project,
  activeTheme,
  brandName,
  imageErrors,
  setImageErrors,
  setLightboxImage,
}) => {
  const beforeImg = project.beforeImageUrl || project.imageUrl;
  const afterImg = project.afterImageUrl || project.imageUrl;

  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hasBeforeError = imageErrors[`${project.id}-before`] || !beforeImg || beforeImg.includes('placeholder');
  const hasAfterError = imageErrors[`${project.id}-after`] || !afterImg || afterImg.includes('placeholder');

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const startDragging = (clientX: number) => {
    setIsDragging(true);
    setHasInteracted(true);
    handleMove(clientX);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    startDragging(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    // We don't call e.preventDefault() here so page scrolling still works, 
    // unless the touch moves, which we lock globally if dragging.
    if (e.touches[0]) {
      startDragging(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches[0]) {
        // Prevent default touch movement to stop scrolling while dragging the slider
        if (e.cancelable) {
          e.preventDefault();
        }
        handleMove(e.touches[0].clientX);
      }
    };

    const handleGlobalUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalUp);
      window.addEventListener('touchmove', handleGlobalTouchMove, { passive: false });
      window.addEventListener('touchend', handleGlobalUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalUp);
      window.removeEventListener('touchmove', handleGlobalTouchMove);
      window.removeEventListener('touchend', handleGlobalUp);
    };
  }, [isDragging]);

  const handleZoomClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Zoom into whichever side dominates the screen, or let the user choose
    if (sliderPosition > 50) {
      setLightboxImage({ src: beforeImg, title: project.title, type: 'Vorher' });
    } else {
      setLightboxImage({ src: afterImg, title: project.title, type: 'Nachher' });
    }
  };

  const hasAnyError = hasBeforeError || hasAfterError;

  return (
    <div 
      className={`bg-white overflow-hidden border border-[var(--p-border)] flex flex-col group transition-all duration-200 ${
        activeTheme.id === 'clean-minimalism' ? 'rounded-none shadow-none hover:border-[var(--p-secondary)]' : 'rounded-2xl shadow-sm hover:shadow-md'
      }`}
    >
      {/* Interactive Slider Area */}
      <div 
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className="h-56 sm:h-64 md:h-72 relative overflow-hidden bg-slate-950 flex flex-col border-b border-[var(--p-border)] select-none cursor-ew-resize touch-pan-y"
      >
        {hasAnyError ? (
          <div className="w-full h-full bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-4 text-center space-y-1.5">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-gray-400">
              <Upload size={12} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Vergleichsbild fehlt</p>
            <p className="text-[8px] text-slate-500 font-mono break-all max-w-[200px] line-clamp-1">
              {beforeImg ? beforeImg.split('/').pop() : 'Kein Bild'}
            </p>
          </div>
        ) : (
          <div className="w-full h-full relative">
            {/* 1. After Image (Background / Right Side) */}
            <img 
              src={afterImg} 
              alt={`${project.title} (Nachher)`} 
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
              referrerPolicy="no-referrer"
              onError={() => {
                setImageErrors(prev => ({ ...prev, [`${project.id}-after`]: true }));
              }}
            />

            {/* 2. Before Image (Clipped / Left Side) */}
            <div 
              className="absolute inset-0 select-none pointer-events-none transition-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img 
                src={beforeImg} 
                alt={`${project.title} (Vorher)`} 
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
                onError={() => {
                  setImageErrors(prev => ({ ...prev, [`${project.id}-before`]: true }));
                }}
              />
            </div>

            {/* Gradient Overlay for aesthetic depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

            {/* Badges for labels */}
            {/* Vorher Badge (Pulsing or shifting depending on visibility) */}
            <span 
              className="absolute top-3 left-3 text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-1 text-white bg-zinc-600 rounded shadow-md z-20 pointer-events-none select-none transition-opacity duration-200"
              style={{ opacity: sliderPosition > 12 ? 1 : 0 }}
            >
              Vorher
            </span>

            {/* Nachher Badge */}
            <span 
              className="absolute top-3 right-3 text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-1 text-white bg-zinc-600 rounded shadow-md z-20 pointer-events-none select-none transition-opacity duration-200"
              style={{ opacity: sliderPosition < 88 ? 1 : 0 }}
            >
              Nachher
            </span>

            {/* Vertical Split Line */}
            <div 
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-25 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            />

            {/* Center Slider Drag Handle Button */}
            <div 
              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-slate-800 shadow-xl border border-gray-100 flex items-center justify-between px-1 z-30 cursor-ew-resize transition-transform duration-200 ${
                isDragging ? 'scale-110 bg-slate-50' : 'hover:scale-105 group-hover:scale-105'
              }`}
              style={{ left: `${sliderPosition}%` }}
            >
              <ChevronLeft size={12} className="text-gray-500 stroke-[3]" />
              <ChevronRight size={12} className="text-gray-500 stroke-[3]" />
            </div>

            {/* Interactive hint helper overlay (fades out after first drag interaction) */}
            <AnimatePresence>
              {!hasInteracted && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/65 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 pointer-events-none text-[9px] text-white font-medium uppercase tracking-wider shadow-lg animate-pulse"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  <span>Schieben zum Vergleichen</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Zoom / Lightbox Trigger Button */}
            <button 
              onClick={handleZoomClick}
              className="absolute bottom-3 right-3 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white/90 hover:text-white backdrop-blur-sm transition-all shadow-md hover:scale-105 z-20"
              title="Großansicht öffnen"
            >
              <Search size={12} className="stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className={`font-display font-semibold text-sm ${
              activeTheme.id === 'clean-minimalism' ? 'uppercase tracking-wider font-sans text-gray-800' : ''
            }`} style={{ color: 'var(--p-secondary)' }}>
              {project.title}
            </h3>
            <span className="text-[9px] font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
              {project.category}
            </span>
          </div>
          {project.description && (
            <p className="text-xs text-gray-500 leading-relaxed">
              {project.description}
            </p>
          )}
        </div>
        
        <div className="pt-3 border-t border-[var(--p-border)] flex items-center justify-between text-[10px]">
          <span className="font-semibold" style={{ color: 'var(--p-primary)' }}>100% realisiert durch {brandName}</span>
        </div>
      </div>

    </div>
  );
};

export default function App() {
  // General App State
  const [activeTab, setActiveTab] = useState<'look' | 'baukasten' | 'leads'>('look');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showGuidelines, setShowGuidelines] = useState<boolean>(false);
  const [brandName, setBrandName] = useState<string>('Arkadius Landschaftsbau');
  const [region, setRegion] = useState<string>('NRW Umgebung');
  
  // Customizer States
  const [activeTheme, setActiveTheme] = useState<ColorTheme>(DE_THEMES[0]);
  const [blocks, setBlocks] = useState<WebsiteBlock[]>(DE_BLOCKS);
  const [selectedBlockId, setSelectedBlockId] = useState<string>('hero');
  const [services, setServices] = useState<LandscapingService[]>(DE_SERVICES);
  const [reviews, setReviews] = useState<CustomerReview[]>(DE_REVIEWS);
  const [googleReviewUrl, setGoogleReviewUrl] = useState<string>(GOOGLE_REVIEWS_URL);
  
  // Efficiency Feature States
  const [enableWhatsApp, setEnableWhatsApp] = useState<boolean>(true);
  const [enableQuickForm, setEnableQuickForm] = useState<boolean>(true);
  const [showImpressum, setShowImpressum] = useState<boolean>(false);
  const [showDatenschutz, setShowDatenschutz] = useState<boolean>(false);

  // Logo Customization States (Loaded from localStorage for persistent customization)
  const [customLogo, setCustomLogo] = useState<string | null>(() => {
    try {
      return localStorage.getItem('arkadius_custom_logo');
    } catch (e) {
      return null;
    }
  });
  const [logoWidth, setLogoWidth] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('arkadius_logo_width');
      return stored ? Number(stored) : 140;
    } catch (e) {
      return 140;
    }
  });
  const [logoInvertFooter, setLogoInvertFooter] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('arkadius_logo_invert_footer');
      return stored === null ? true : stored === 'true';
    } catch (e) {
      return true;
    }
  });

  // Sync Logo Customization States to localStorage
  useEffect(() => {
    try {
      if (customLogo) {
        localStorage.setItem('arkadius_custom_logo', customLogo);
      } else {
        localStorage.removeItem('arkadius_custom_logo');
      }
    } catch (e) {
      console.warn('Could not save logo to localStorage:', e);
    }
  }, [customLogo]);

  // Synchronize localStorage customLogo to server logo_data.ts permanently
  useEffect(() => {
    const localLogo = localStorage.getItem('arkadius_custom_logo');
    if (localLogo && localLogo.startsWith('data:image/')) {
      fetch('/api/save-logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logo: localLogo })
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          console.log('Logo successfully stored permanently in code file via server endpoint.');
        }
      })
      .catch(err => console.error('Error syncing logo to server:', err));
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('arkadius_logo_width', String(logoWidth));
    } catch (e) {
      console.warn('Could not save logo width to localStorage:', e);
    }
  }, [logoWidth]);

  useEffect(() => {
    try {
      localStorage.setItem('arkadius_logo_invert_footer', String(logoInvertFooter));
    } catch (e) {
      console.warn('Could not save logo footer invert to localStorage:', e);
    }
  }, [logoInvertFooter]);
  
  // Simulated Interactive States inside Website Preview
  const [whatsappOpen, setWhatsappOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 'm1', sender: 'agent', text: 'Hallo! 🌿 Wie können wir Ihren Garten verschönern? Wählen Sie einfach eine Option oder schreiben Sie uns kurz.', time: '14:55' }
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [chatInputText, setChatInputText] = useState<string>('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [projectViews, setProjectViews] = useState<Record<string, 'before' | 'after'>>({});
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; type: string } | null>(null);

  // Auto scroll to chat bottom
  useEffect(() => {
    if (whatsappOpen) {
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [chatMessages, isTyping, whatsappOpen]);
  
  // Quick-Form States inside Preview
  const [formStep, setFormStep] = useState<number>(1);
  const [formAnliegen, setFormAnliegen] = useState<string>('Gartenneuanlage');
  const [formGroesse, setFormGroesse] = useState<string>('100m² - 500m²');
  const [formName, setFormName] = useState<string>('');
  const [formPhone, setFormPhone] = useState<string>('');
  const [formEmail, setFormEmail] = useState<string>('');
  const [formTimeframe, setFormTimeframe] = useState<string>('So schnell wie möglich');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Leads Database (State representation)
  const [leads, setLeads] = useState<LeadRequest[]>([
    {
      id: 'lead-1',
      name: 'Thomas Meier',
      phone: '0172-1234567',
      email: 'thomas@meier.de',
      service: 'Schwimmteiche & Wasserspiel',
      gardenSize: 'Über 500m²',
      timeframe: 'So schnell wie möglich',
      status: 'new',
      timestamp: 'Vor 10 Min.'
    },
    {
      id: 'lead-2',
      name: 'Annette Schmidt',
      phone: '0151-9876543',
      email: 'a.schmidt@gmx.de',
      service: 'Gartenplanung & 3D-Design',
      gardenSize: '100m² - 500m²',
      timeframe: 'In den nächsten 3 Monaten',
      status: 'approved',
      timestamp: 'Gestern, 16:45'
    }
  ]);

  // Handle mobile menu display state
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Handle preview scroll navigation simulation
  const previewContainerRef = useRef<HTMLDivElement>(null);
  
  const scrollToSection = (id: string) => {
    const container = previewContainerRef.current;
    if (!container) return;

    const element = container.querySelector(`#preview-section-${id}`) as HTMLElement;
    if (!element) return;

    const scrollParent = container.parentElement;
    if (!scrollParent) return;

    // Dynamically retrieve the sticky header's height to prevent overlaps
    const header = container.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 80;

    if (id === 'hero') {
      scrollParent.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    // Calculate precise offset of the target element relative to the container
    const elementRect = element.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const relativeTop = elementRect.top - containerRect.top;

    // Land exactly at the beginning of the section, leaving comfortable breathing space
    const targetScrollTop = relativeTop - headerHeight - 16;

    scrollParent.scrollTo({
      top: Math.max(0, targetScrollTop),
      behavior: 'smooth'
    });
  };

  // Quick form submit handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) return;

    const newLead: LeadRequest = {
      id: `lead-${Date.now()}`,
      name: formName,
      phone: formPhone,
      email: formEmail || 'keine Angabe',
      service: formAnliegen,
      gardenSize: formGroesse,
      timeframe: formTimeframe,
      status: 'new',
      timestamp: 'Gerade eben'
    };

    setLeads([newLead, ...leads]);
    setFormSubmitted(true);
    
    // Auto-scroll the sidebar to show the Leads list with a highlight
    setTimeout(() => {
      setActiveTab('leads');
    }, 1500);
  };

  // Reset form
  const resetForm = () => {
    setFormStep(1);
    setFormName('');
    setFormPhone('');
    setFormEmail('');
    setFormSubmitted(false);
  };

  // Simulated WhatsApp chat triggers
  const sendWhatsappPreset = (presetText: string) => {
    const userMsg: ChatMessage = {
      id: `m-u-${Date.now()}`,
      sender: 'client',
      text: presetText,
      time: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate reply
    setTimeout(() => {
      setIsTyping(false);
      const agentMsg: ChatMessage = {
        id: `m-a-${Date.now()}`,
        sender: 'agent',
        text: `Vielen Dank für das Interesse! Das Thema "${formAnliegen}" ist eine unserer Spezialitäten. Unter welcher Telefonnummer erreichen wir Sie für ein kurzes Kennenlernen am besten? 📞`,
        time: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, agentMsg]);
      
      // Auto register a lead
      const quickLead: LeadRequest = {
        id: `lead-wa-${Date.now()}`,
        name: 'Interessent über WhatsApp',
        phone: 'Noch offen (Chat läuft)',
        email: 'Über WhatsApp',
        service: presetText.replace('Hallo! Ich interessiere mich für ', ''),
        gardenSize: 'Aus Chat geklärt',
        timeframe: 'Flexibel',
        status: 'new',
        timestamp: 'Gerade eben'
      };
      setLeads(prev => [quickLead, ...prev]);
    }, 1500);
  };

  const sendCustomMessage = () => {
    const text = chatInputText.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `m-u-${Date.now()}`,
      sender: 'client',
      text: text,
      time: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInputText('');
    setIsTyping(true);

    // Human-like, context-aware landscape gardening master response generator
    setTimeout(() => {
      setIsTyping(false);
      
      const lowerText = text.toLowerCase();
      let reply = '';
      let serviceType = 'Individuelle Anfrage';

      if (lowerText.includes('preis') || lowerText.includes('kosten') || lowerText.includes('angebot') || lowerText.includes('günstig') || lowerText.includes('teuer') || lowerText.includes('bezahlen') || lowerText.includes('stundensatz') || lowerText.includes('budget') || lowerText.includes('finanzierung')) {
        reply = `Sehr gute Frage! Die genauen Kosten hängen stark vom Projektumfang, den gewünschten Materialien (z. B. Betonstein vs. edler Naturstein) und dem Gelände ab. 💰 Wir bieten Ihnen immer ein kostenloses Erstgespräch sowie eine Vor-Ort-Besichtigung an. Danach erstellen wir ein transparentes Festpreis-Angebot für Sie. Wann würde Ihnen ein Besuch vor Ort passen?`;
        serviceType = 'Preisanfrage';
      } else if (lowerText.includes('termin') || lowerText.includes('wann') || lowerText.includes('zeit') || lowerText.includes('besichtigung') || lowerText.includes('vorbeikommen') || lowerText.includes('treffen') || lowerText.includes('gespräch')) {
        reply = `Sehr gerne vereinbaren wir einen kostenlosen und unverbindlichen Beratungstermin direkt bei Ihnen vor Ort im Großraum ${region}! 🗓️ Schreiben Sie mir am besten kurz Ihre Telefonnummer und Postleitzahl hier rein, damit wir Sie zur Terminabsprache anrufen können. Alternativ sind wir auch telefonisch unter 01523 1720961 erreichbar.`;
        serviceType = 'Terminanfrage';
      } else if (lowerText.includes('garten') || lowerText.includes('planung') || lowerText.includes('neuanlage') || lowerText.includes('gestaltung') || lowerText.includes('rasen') || lowerText.includes('rollrasen') || lowerText.includes('bepflanzung') || lowerText.includes('baum') || lowerText.includes('hecke')) {
        reply = `Kreative Gartenplanung und komplette Neuanlagen sind unsere absolute Kernkompetenz! 🌿 Egal ob moderner Designgarten, insektenfreundliches Naturparadies oder pflegeleichter Familiengarten – wir planen mit Ihnen in 3D und setzen es meisterhaft um. Haben Sie schon eine ungefähre Vorstellung zur Gartengröße?`;
        serviceType = 'Gartenplanung';
      } else if (lowerText.includes('pflaster') || lowerText.includes('stein') || lowerText.includes('terrasse') || lowerText.includes('weg') || lowerText.includes('mauer') || lowerText.includes('einfahrt') || lowerText.includes('platten') || lowerText.includes('naturstein')) {
        reply = `Pflasterarbeiten und exklusiver Terrassenbau sind ein wichtiger Grundstein jedes Gartens. 🧱 Ob großformatige Feinsteinzeugplatten, robuste Einfahrten oder Natursteinmauern – wir verlegen millimetergenau und dauerhaft frostsicher. Um welche Fläche (in qm) geht es in etwa?`;
        serviceType = 'Pflasterarbeiten / Stein';
      } else if (lowerText.includes('wasser') || lowerText.includes('teich') || lowerText.includes('pool') || lowerText.includes('bewässerung') || lowerText.includes('brunnen') || lowerText.includes('bach') || lowerText.includes('zisterne')) {
        reply = `Wasser bringt ein ganz besonderes Flair in jeden Garten! 🌊 Wir realisieren biologische Schwimmteiche, edle Naturpools, stimmungsvolle Bachläufe und installieren auch vollautomatische, wassersparende Gartenbewässerungssysteme (z. B. von Gardena oder Hunter). Planen Sie ein Wasserspiel oder eine Bewässerung?`;
        serviceType = 'Wasserspiel & Technik';
      } else if (lowerText.includes('zaun') || lowerText.includes('sichtschutz') || lowerText.includes('gittermatten') || lowerText.includes('holz') || lowerText.includes('wpc')) {
        reply = `Für die perfekte Privatsphäre und Einfriedung montieren wir langlebige Doppelstabmattenzäune, Holzzäune, moderne WPC-Sichtschutzwände oder pflanzen formschöne, blickdichte Hecken. 🪵 Welcher Stil gefällt Ihnen am besten (z. B. modern in Anthrazit oder natürlich aus Holz)?`;
        serviceType = 'Sichtschutz / Zäune';
      } else if (lowerText.includes('bagger') || lowerText.includes('erdaushub') || lowerText.includes('erdarbeiten') || lowerText.includes('abbruch') || lowerText.includes('fundament') || lowerText.includes('entwässerung') || lowerText.includes('boden')) {
        reply = `Dank unseres eigenen modernen Fuhrparks mit Kompaktbaggern, Radladern und Spezialgeräten können wir Erdarbeiten, Fundamente, Bodenmodellierung und Erdaushub effizient und bodenschonend durchführen. 🚜 Was genau soll bewegt werden?`;
        serviceType = 'Erdarbeiten & Baggerarbeiten';
      } else if (lowerText.includes('hallo') || lowerText.includes('hi ') || lowerText.startsWith('hi') || lowerText.includes('guten tag') || lowerText.includes('moin') || lowerText.includes('servus') || lowerText.includes('tag')) {
        reply = `Hallo und herzlich willkommen beim Meister-Chat von ${brandName}! 😊 Schön, dass Sie uns schreiben. Wie können wir Ihnen heute bei Ihrem Projekt oder Garten helfen?`;
      } else if (lowerText.includes('danke') || lowerText.includes('super') || lowerText.includes('klasse') || lowerText.includes('perfekt') || lowerText.includes('vielen dank') || lowerText.includes('toll')) {
        reply = `Sehr gerne! Kundenzufriedenheit steht bei uns an erster Stelle. 😊 Wollen wir direkt einen kostenfreien Beratungstermin bei Ihnen vereinbaren? Hinterlassen Sie mir einfach Ihre Nummer, wir melden uns!`;
      } else if (/\+?\d{5,}/.test(text) || lowerText.includes('telefon') || lowerText.includes('handy') || lowerText.includes('nummer') || lowerText.includes('ruf')) {
        reply = `Perfekt, vielen Dank! 📞 Ich habe Ihre Rufnummer notiert. Einer unserer Experten wird sich innerhalb der nächsten 24 Stunden bei Ihnen melden, um Ihr Gartenprojekt im Detail zu besprechen. Wir freuen uns auf Sie!`;
        serviceType = 'Telefonkontakt hinterlegt';
      } else {
        reply = `Das klingt nach einem spannenden Projekt für Ihren Garten! 🏡 Als anerkannter Meisterbetrieb stehen wir Ihnen von der ersten Idee bis zur Fertigstellung zur Seite. Am besten besprechen wir die Details telefonisch oder bei einer kostenlosen Beratung vor Ort. Hinterlassen Sie uns gerne Ihre Telefonnummer oder rufen Sie uns direkt an unter 01523 1720961! 🌿`;
      }

      const agentMsg: ChatMessage = {
        id: `m-a-${Date.now()}`,
        sender: 'agent',
        text: reply,
        time: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
      };
      
      setChatMessages(prev => [...prev, agentMsg]);

      // Add as real lead
      const quickLead: LeadRequest = {
        id: `lead-wa-${Date.now()}`,
        name: 'Interessent im Meister-Chat',
        phone: /\+?\d{5,}/.test(text) ? text : 'Wird telefonisch geklärt',
        email: 'Über Live-Chat',
        service: serviceType,
        gardenSize: 'Individuell',
        timeframe: 'Flexibel',
        status: 'new',
        timestamp: 'Gerade eben'
      };
      setLeads(prev => [quickLead, ...prev]);

    }, 1500);
  };

  // Helper to map icon names to JSX
  const renderServiceIcon = (iconName: string, color: string) => {
    const props = { size: 24, style: { color: color } };
    switch (iconName) {
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Hammer': return <Hammer {...props} />;
      case 'Trees': return <Trees {...props} />;
      case 'Droplet': return <Droplet {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'Wrench': return <Wrench {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Grid': return <Layers {...props} />;
      case 'Layers': return <Layers {...props} />;
      default: return <Trees {...props} />;
    }
  };

  // Helper to render text with gorgeous italic serif accents for Clean Minimalism
  const renderRichTitle = (title: string) => {
    if (activeTheme.id !== 'clean-minimalism') {
      return title;
    }
    const wordsToItalicize = ['Traumgarten', 'Lebensraum', 'Meisterwerke', 'Gärten', 'Erholungsräume', 'Traum', 'Meisterbetrieb', 'Garten', 'Lebensstil', 'Lebensraum.', 'Landschaftsbau', 'Werte', 'Zuhause', 'Trockenlegung'];
    const regex = new RegExp(`(${wordsToItalicize.join('|')})`, 'gi');
    const parts = title.split(regex);
    return (
      <>
        {parts.map((part, index) => {
          if (wordsToItalicize.some(w => w.toLowerCase() === part.toLowerCase())) {
            return <span key={index} className="italic font-serif font-light text-[var(--p-primary)]">{part}</span>;
          }
          return <span key={index} className="font-serif font-light text-[var(--p-secondary)]">{part}</span>;
        })}
      </>
    );
  };

  // Find active block helper
  const getBlock = (id: string) => blocks.find(b => b.id === id) || DE_BLOCKS[0];

  const updateBlockField = (id: string, field: 'title' | 'subtitle' | 'description' | 'ctaText' | 'ctaTextSec', value: string) => {
    setBlocks(prev => prev.map(b => b.id === id ? { ...b, [field]: value } : b));
  };

  return (
    <div className="flex flex-col h-screen overflow-x-hidden font-sans">
      
      {/* ================= SIDEBAR / CONTROL PANEL (LEFT) ================= */}
      <div className="hidden">
        
        {/* App Title & Header */}
        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-600 rounded-lg text-white">
              <Trees size={20} />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-white tracking-tight">Website-Planner</h1>
              <p className="text-xs text-gray-400">Modulares Handwerk-Konzept</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-gray-900 px-2.5 py-1 rounded-full border border-gray-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[11px] font-mono text-emerald-400">Conversion Live</span>
          </div>
        </div>

        {/* Custom Tab Bar */}
        <div className="grid grid-cols-3 border-b border-gray-800 bg-gray-900/50">
          <button
            onClick={() => setActiveTab('look')}
            className={`py-3 text-xs font-medium border-b-2 flex flex-col items-center space-y-1 transition-all ${
              activeTab === 'look' 
                ? 'border-emerald-500 text-emerald-400 bg-gray-900' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Palette size={16} />
            <span>1. Der Look</span>
          </button>
          <button
            onClick={() => setActiveTab('baukasten')}
            className={`py-3 text-xs font-medium border-b-2 flex flex-col items-center space-y-1 transition-all ${
              activeTab === 'baukasten' 
                ? 'border-emerald-500 text-emerald-400 bg-gray-900' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Layers size={16} />
            <span>2. Baukasten</span>
          </button>
          <button
            onClick={() => setActiveTab('leads')}
            className={`py-3 text-xs font-medium border-b-2 flex flex-col items-center space-y-1 transition-all relative ${
              activeTab === 'leads' 
                ? 'border-emerald-500 text-emerald-400 bg-gray-900' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Inbox size={16} />
            <span>3. Leads & Features</span>
            {leads.filter(l => l.status === 'new').length > 0 && (
              <span className="absolute top-2 right-6 w-2 h-2 rounded-full bg-rose-500"></span>
            )}
          </button>
        </div>

        {/* Tab Content Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {/* TAB 1: LOOK / COLOR SCHEME */}
          {activeTab === 'look' && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Empfohlene Farbpaletten</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Ein exzellenter Landschaftsbauer benötigt natürliche, harmonische Farben. 
                  Wir haben 4 perfekt abgestimmte Farbschemata entworfen. Ein Klick ändert das Design live:
                </p>
              </div>

              <div className="space-y-3">
                {DE_THEMES.map((theme) => {
                  const isActive = activeTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => setActiveTheme(theme)}
                      className={`w-full p-4 rounded-xl border text-left transition-all relative ${
                        isActive 
                          ? 'bg-gray-900 border-emerald-500 shadow-md ring-1 ring-emerald-500/30' 
                          : 'bg-gray-950 border-gray-800 hover:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm text-white">{theme.name}</span>
                        {isActive && <Check size={16} className="text-emerald-400" />}
                      </div>
                      
                      {/* Color dots */}
                      <div className="flex items-center space-x-1.5 mb-2.5">
                        <span className="w-5 h-5 rounded-full border border-black/20" style={{ backgroundColor: theme.primary }} title="Primärfarbe (Grün/Brand)" />
                        <span className="w-5 h-5 rounded-full border border-black/20" style={{ backgroundColor: theme.secondary }} title="Sekundärfarbe (Schiefer/Tief)" />
                        <span className="w-5 h-5 rounded-full border border-black/20" style={{ backgroundColor: theme.accent }} title="Akzentfarbe (Erde/Terracotta)" />
                        <span className="w-5 h-5 rounded-full border border-black/20" style={{ backgroundColor: theme.bgLight }} title="Seiten-Hintergrund" />
                        <span className="w-5 h-5 rounded-full border border-black/20" style={{ backgroundColor: theme.bgDark }} title="Dunkler Hintergrund" />
                      </div>

                      <p className="text-xs text-gray-400 leading-relaxed italic">
                        "{theme.vibe}"
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="bg-emerald-950/20 border border-emerald-800/30 p-4 rounded-xl space-y-2">
                <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center space-x-2">
                  <Sparkles size={12} />
                  <span>Der Vibe des Designs</span>
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  <strong>Clean, ruhig & vertrauenerweckend:</strong> Großzügiger Freiraum (Whitespace) sorgt dafür, dass Ihre Referenzbilder optimal wirken. Wir verzichten auf unruhige Layouts. Die Typografie wirkt exklusiv und bodenständig zugleich.
                </p>
              </div>

              <div className="border-t border-gray-800 pt-4 space-y-3">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Globale Stammdaten</h4>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Ihr Firmenname</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    placeholder="z.B. Grüne Oase"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Ihre Region / Stadt</label>
                  <input
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    placeholder="z.B. Hamburg"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BAUKASTEN & LIVE EDITING */}
          {activeTab === 'baukasten' && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-sm font-semibold text-white mb-1.5">Modularer Startseiten-Aufbau</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Ihre Homepage besteht aus 5 perfekt optimierten Blöcken. Wählen Sie einen Block aus, um die Texte direkt anzupassen:
                </p>
              </div>

              {/* Block Selector Pill-Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {blocks.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => {
                      setSelectedBlockId(block.id);
                      scrollToSection(block.id);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${
                      selectedBlockId === block.id 
                        ? 'bg-emerald-600 border-emerald-500 text-white' 
                        : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    Block {block.id === 'hero' ? '1' : block.id === 'intro' ? '2' : block.id === 'services' ? '3' : block.id === 'projects' ? '4' : block.id === 'reviews' ? '5' : '6'}
                  </button>
                ))}
              </div>

              {/* Live Block Editor Panel */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800 pb-2.5">
                  <span className="text-xs font-semibold text-emerald-400 tracking-wider uppercase">
                    {getBlock(selectedBlockId).label}
                  </span>
                  <button 
                    onClick={() => scrollToSection(selectedBlockId)}
                    className="text-[10px] text-gray-400 hover:text-white flex items-center space-x-1"
                  >
                    <span>Vorschau anspringen</span>
                    <ArrowUpRight size={10} />
                  </button>
                </div>

                {/* Form Fields */}
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Überschrift (Headline)</label>
                    <textarea
                      rows={2}
                      value={getBlock(selectedBlockId).title}
                      onChange={(e) => updateBlockField(selectedBlockId, 'title', e.target.value)}
                      className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Unterüberschrift (Subheadline)</label>
                    <textarea
                      rows={2}
                      value={getBlock(selectedBlockId).subtitle}
                      onChange={(e) => updateBlockField(selectedBlockId, 'subtitle', e.target.value)}
                      className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  {getBlock(selectedBlockId).description !== undefined && (
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">Fließtext (Beschreibung)</label>
                      <textarea
                        rows={4}
                        value={getBlock(selectedBlockId).description}
                        onChange={(e) => updateBlockField(selectedBlockId, 'description', e.target.value)}
                        className="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 leading-relaxed"
                      />
                    </div>
                  )}

                  {/* CTA Text edits only for sections with buttons */}
                  {selectedBlockId === 'hero' && (
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div>
                        <label className="block text-[10px] text-gray-400 mb-1">Haupt-Button</label>
                        <input
                          type="text"
                          value={getBlock(selectedBlockId).ctaText || ''}
                          onChange={(e) => updateBlockField(selectedBlockId, 'ctaText', e.target.value)}
                          className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-gray-400 mb-1">Zweit-Button</label>
                        <input
                          type="text"
                          value={getBlock(selectedBlockId).ctaTextSec || ''}
                          onChange={(e) => updateBlockField(selectedBlockId, 'ctaTextSec', e.target.value)}
                          className="w-full bg-gray-950 border border-gray-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation Structure Info */}
              <div className="bg-gray-900/40 border border-gray-800/60 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center space-x-2">
                  <Menu size={14} className="text-emerald-400" />
                  <h4 className="text-xs font-semibold text-white">Die flache Navigation</h4>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Für maximale Übersichtlichkeit und eine perfekte Conversion-Rate setzen wir auf eine <strong>flache Menüstruktur mit 4 logischen Hauptpunkten</strong>:
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-gray-950 p-2 rounded border border-gray-800/80 flex items-center space-x-1.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-gray-300">1. Startseite</span>
                  </div>
                  <div className="bg-gray-950 p-2 rounded border border-gray-800/80 flex items-center space-x-1.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-gray-300">2. Leistungen</span>
                  </div>
                  <div className="bg-gray-950 p-2 rounded border border-gray-800/80 flex items-center space-x-1.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-gray-300">3. Referenzen</span>
                  </div>
                  <div className="bg-gray-950 p-2 rounded border border-gray-800/80 flex items-center space-x-1.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-gray-300">4. Kontakt</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CONVERSION FEATURES & LEADS INCOMING */}
          {activeTab === 'leads' && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-sm font-semibold text-white mb-2">Erfolgs- & Conversion-Features</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Handwerker-Websites konvertieren schlecht, wenn Kunden anrufen oder lange E-Mails schreiben müssen. Wir nutzen zwei hocheffektive Hebel:
                </p>
              </div>

              {/* Feature Toggles */}
              <div className="space-y-3">
                <div className="p-3 bg-gray-900 border border-gray-800 rounded-xl flex items-start space-x-3">
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 mt-0.5">
                    <Phone size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">Schwebender WhatsApp-Button</span>
                      <input 
                        type="checkbox" 
                        checked={enableWhatsApp} 
                        onChange={(e) => setEnableWhatsApp(e.target.checked)}
                        className="w-4 h-4 text-emerald-600 bg-gray-950 border-gray-800 rounded focus:ring-emerald-500"
                      />
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                      Ermöglicht unkomplizierte, informelle Kurzanfragen direkt per Smartphone. Senkt die Hemmschwelle um 60%.
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-gray-900 border border-gray-800 rounded-xl flex items-start space-x-3">
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 mt-0.5">
                    <FileText size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">Smartes Multi-Step-Formular</span>
                      <input 
                        type="checkbox" 
                        checked={enableQuickForm} 
                        onChange={(e) => setEnableQuickForm(e.target.checked)}
                        className="w-4 h-4 text-emerald-600 bg-gray-950 border-gray-800 rounded focus:ring-emerald-500"
                      />
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                      Ersetzt klassische starre Kontaktfelder durch spielerische Fragen (Gartengröße, Leistung). Liefert qualifiziertere Daten.
                    </p>
                  </div>
                </div>
              </div>

              {/* Leads List */}
              <div className="space-y-3 border-t border-gray-800 pt-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-2">
                    <span>Eingegangene Anfragen</span>
                    <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full text-[10px] font-mono">
                      {leads.length}
                    </span>
                  </h4>
                  <button 
                    onClick={() => {
                      setLeads([
                        {
                          id: 'lead-1',
                          name: 'Thomas Meier',
                          phone: '0172-1234567',
                          email: 'thomas@meier.de',
                          service: 'Schwimmteiche & Wasserspiel',
                          gardenSize: 'Über 500m²',
                          timeframe: 'So schnell wie möglich',
                          status: 'new',
                          timestamp: 'Vor 10 Min.'
                        },
                        {
                          id: 'lead-2',
                          name: 'Annette Schmidt',
                          phone: '0151-9876543',
                          email: 'a.schmidt@gmx.de',
                          service: 'Gartenplanung & 3D-Design',
                          gardenSize: '100m² - 500m²',
                          timeframe: 'In den nächsten 3 Monaten',
                          status: 'approved',
                          timestamp: 'Gestern, 16:45'
                        }
                      ]);
                    }}
                    className="text-[10px] text-gray-500 hover:text-white"
                  >
                    Zurücksetzen
                  </button>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Probieren Sie das Kontaktformular oder die WhatsApp-Simulation rechts im Live-Entwurf aus! Jede Einsendung erscheint sofort in dieser Liste:
                </p>

                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                  {leads.map((lead) => (
                    <div 
                      key={lead.id} 
                      className={`p-3 rounded-lg border text-left transition-all ${
                        lead.status === 'new' 
                          ? 'bg-emerald-950/20 border-emerald-800/60 shadow-sm shadow-emerald-500/5' 
                          : 'bg-gray-900 border-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-xs text-white">{lead.name}</span>
                        <span className="text-[10px] text-gray-500">{lead.timestamp}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-[10px] text-gray-300 mt-2">
                        <div className="flex items-center space-x-1 text-gray-400">
                          <Phone size={10} />
                          <span className="truncate">{lead.phone}</span>
                        </div>
                        <div className="text-right">
                          <span className="bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded text-[9px] font-medium inline-block">
                            {lead.service}
                          </span>
                        </div>
                        <div className="text-gray-400">
                          Fläche: <span className="text-gray-200 font-medium">{lead.gardenSize}</span>
                        </div>
                        <div className="text-right text-gray-400">
                          Zeit: <span className="text-gray-200 font-medium">{lead.timeframe}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Info panel in footer */}
        <div className="p-4 border-t border-gray-800 bg-gray-950 text-[11px] text-gray-400 space-y-1">
          <p className="font-semibold text-gray-300">💡 Tipp für die Anpassung:</p>
          <p className="leading-normal">
            Die Texte und Farben können Sie jederzeit mit den Reglern anpassen. Das ist Ihr absolut flexibles, modern konvertierendes Fundament.
          </p>
        </div>

      </div>

      {/* ================= WEBSITE PREVIEW (RIGHT) ================= */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Mock Browser Bar */}
        <div className="hidden">
          
          {/* Windows / Mac controls mockup */}
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          </div>

          {/* Browser Address Mock */}
          <div className="bg-gray-900 border border-gray-800 text-[11px] text-gray-400 rounded-md py-1 px-4 w-1/2 text-center truncate select-all">
            🌐 https://www.ihre-gartenbau-website.de
          </div>

          {/* Guidelines and Responsive Controls */}
          <div className="flex items-center space-x-3">
            
            {/* Toggle Guidelines */}
            <button
              onClick={() => setShowGuidelines(!showGuidelines)}
              className={`p-1.5 rounded-md border text-xs flex items-center space-x-1 transition-all ${
                showGuidelines 
                  ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' 
                  : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'
              }`}
              title="Blockbezeichnungen ein- oder ausblenden"
            >
              {showGuidelines ? <Eye size={13} /> : <EyeOff size={13} />}
              <span className="hidden sm:inline text-[10px]">Bausteine markieren</span>
            </button>

            {/* Responsive Mode Selectors */}
            <div className="hidden md:flex items-center space-x-0.5 bg-gray-900 p-0.5 rounded-lg border border-gray-800">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`p-1.5 rounded-md transition-all ${
                  previewMode === 'desktop' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
                title="Desktop-Ansicht"
              >
                <Monitor size={13} />
              </button>
              <button
                onClick={() => setPreviewMode('tablet')}
                className={`p-1.5 rounded-md transition-all ${
                  previewMode === 'tablet' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
                title="Tablet-Ansicht"
              >
                <Tablet size={13} />
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`p-1.5 rounded-md transition-all ${
                  previewMode === 'mobile' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
                title="Smartphone-Ansicht"
              >
                <Smartphone size={13} />
              </button>
            </div>
          </div>

        </div>

        {/* Live Website Viewport Container */}
        <div className="flex-1 overflow-y-auto bg-[var(--p-bg-light)]">
          
          {/* Interactive Website Wrapper representing active theme */}
          <div 
            ref={previewContainerRef}
            style={{
              '--p-primary': activeTheme.primary,
              '--p-secondary': activeTheme.secondary,
              '--p-accent': activeTheme.accent,
              '--p-bg-light': activeTheme.bgLight,
              '--p-bg-dark': activeTheme.bgDark,
              '--p-text-dark': activeTheme.textDark,
              '--p-text-light': activeTheme.textLight,
              '--p-border': activeTheme.borderCol,
              width: '100%',
            } as React.CSSProperties}
            className="relative bg-[var(--p-bg-light)] text-[var(--p-text-dark)] flex flex-col w-full min-h-screen"
          >
            
            {/* Mock Header Menu (Flache Navigation) */}
            <header className="sticky top-0 bg-[var(--p-bg-light)]/90 backdrop-blur-md border-b border-[var(--p-border)] py-4 px-6 md:px-12 flex items-center justify-between z-40 transition-all relative">
              <div className="flex items-center space-x-3">
                {/* Logo Wrapper */}
                <div className="relative">
                  <div 
                    className="flex items-center justify-center p-1.5 w-[110px] sm:w-[130px] md:w-[var(--logo-width)] max-h-12 md:max-h-16 transition-all"
                    style={{ '--logo-width': `${logoWidth}px` } as React.CSSProperties}
                  >
                    {customLogo || customLogoBase64 ? (
                      <img 
                        src={customLogo || customLogoBase64 || '/logo.png'} 
                        alt={brandName} 
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== customLogoBase64 && customLogoBase64) {
                            target.src = customLogoBase64;
                          }
                        }}
                        className="w-full h-auto object-contain flex-shrink-0 max-h-12 md:max-h-16 transition-all" 
                      />
                    ) : (
                      <ArkadiusLogo 
                        isDark={false} 
                        className="w-full h-auto object-contain flex-shrink-0 max-h-12 md:max-h-16 transition-all" 
                      />
                    )}
                  </div>
                </div>
              </div>
              
              {/* Menu points */}
              <nav className={`hidden md:flex items-center space-x-8 text-sm font-medium ${activeTheme.id === 'clean-minimalism' ? 'uppercase tracking-[0.2em] text-[10px]' : ''}`}>
                <button onClick={() => scrollToSection('hero')} className="hover:opacity-85 transition-opacity" style={{ color: 'var(--p-secondary)' }}>Startseite</button>
                <button onClick={() => scrollToSection('intro')} className="hover:opacity-85 transition-opacity" style={{ color: 'var(--p-secondary)' }}>Über uns</button>
                <button onClick={() => scrollToSection('services')} className="hover:opacity-85 transition-opacity" style={{ color: 'var(--p-secondary)' }}>Leistungen</button>
                <button onClick={() => scrollToSection('projects')} className="hover:opacity-85 transition-opacity" style={{ color: 'var(--p-secondary)' }}>Referenzen</button>
                <button onClick={() => scrollToSection('reviews')} className="hover:opacity-85 transition-opacity" style={{ color: 'var(--p-secondary)' }}>Bewertungen</button>
                <button onClick={() => scrollToSection('contact')} className="hover:opacity-85 transition-opacity" style={{ color: 'var(--p-secondary)' }}>Kontakt</button>
              </nav>
 
              {/* Call-to-action button */}
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className={`hidden sm:inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold tracking-wide shadow-sm hover:opacity-90 transition-all text-[var(--p-text-light)] ${
                    activeTheme.id === 'clean-minimalism' 
                      ? 'rounded-none border border-[var(--p-secondary)] bg-transparent !text-[var(--p-secondary)] hover:!bg-[var(--p-secondary)] hover:!text-[var(--p-bg-light)] tracking-widest uppercase py-2.5 px-5 font-bold shadow-none' 
                      : 'rounded-lg'
                  }`}
                  style={{ backgroundColor: activeTheme.id === 'clean-minimalism' ? 'transparent' : 'var(--p-primary)' }}
                >
                  {activeTheme.id !== 'clean-minimalism' && <Phone size={12} />}
                  <span>Jetzt anfragen</span>
                </button>
                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-1.5 rounded-lg border border-[var(--p-border)] hover:bg-slate-50 transition-colors focus:outline-none"
                  aria-label="Menü öffnen"
                >
                  {mobileMenuOpen ? (
                    <X size={18} style={{ color: 'var(--p-secondary)' }} />
                  ) : (
                    <Menu size={18} style={{ color: 'var(--p-secondary)' }} />
                  )}
                </button>
              </div>

              {/* Mobile Navigation Dropdown Overlay (Floating Glassmorphism) */}
              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="md:hidden absolute top-full left-0 right-0 w-full border-b border-[var(--p-border)] shadow-2xl px-6 py-6 flex flex-col space-y-2 z-50 overflow-hidden"
                    style={{
                      backgroundColor: activeTheme.id === 'clean-minimalism' 
                        ? 'rgba(255, 255, 255, 0.92)' 
                        : 'rgba(255, 255, 255, 0.88)',
                      backdropFilter: 'blur(20px) saturate(180%)',
                      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    }}
                  >
                    <button 
                      onClick={() => {
                        scrollToSection('hero');
                        setMobileMenuOpen(false);
                      }} 
                      className="text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-black/5 flex items-center justify-between"
                      style={{ color: 'var(--p-secondary)' }}
                    >
                      <span>Startseite</span>
                      <ChevronRight size={14} className="opacity-40" />
                    </button>
                    <button 
                      onClick={() => {
                        scrollToSection('intro');
                        setMobileMenuOpen(false);
                      }} 
                      className="text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-black/5 flex items-center justify-between"
                      style={{ color: 'var(--p-secondary)' }}
                    >
                      <span>Über uns</span>
                      <ChevronRight size={14} className="opacity-40" />
                    </button>
                    <button 
                      onClick={() => {
                        scrollToSection('services');
                        setMobileMenuOpen(false);
                      }} 
                      className="text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-black/5 flex items-center justify-between"
                      style={{ color: 'var(--p-secondary)' }}
                    >
                      <span>Leistungen</span>
                      <ChevronRight size={14} className="opacity-40" />
                    </button>
                    <button 
                      onClick={() => {
                        scrollToSection('projects');
                        setMobileMenuOpen(false);
                      }} 
                      className="text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-black/5 flex items-center justify-between"
                      style={{ color: 'var(--p-secondary)' }}
                    >
                      <span>Referenzen</span>
                      <ChevronRight size={14} className="opacity-40" />
                    </button>
                    <button 
                      onClick={() => {
                        scrollToSection('reviews');
                        setMobileMenuOpen(false);
                      }} 
                      className="text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-black/5 flex items-center justify-between"
                      style={{ color: 'var(--p-secondary)' }}
                    >
                      <span>Bewertungen</span>
                      <ChevronRight size={14} className="opacity-40" />
                    </button>
                    <button 
                      onClick={() => {
                        scrollToSection('contact');
                        setMobileMenuOpen(false);
                      }} 
                      className="text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-all hover:bg-black/5 flex items-center justify-between"
                      style={{ color: 'var(--p-secondary)' }}
                    >
                      <span>Kontakt</span>
                      <ChevronRight size={14} className="opacity-40" />
                    </button>
                    <div className="pt-2">
                      <button 
                        onClick={() => {
                          scrollToSection('contact');
                          setMobileMenuOpen(false);
                        }} 
                        className={`w-full text-center py-3 text-xs font-bold tracking-wide uppercase shadow-md transition-all text-[var(--p-text-light)] ${
                          activeTheme.id === 'clean-minimalism' 
                            ? 'border border-[var(--p-secondary)] bg-transparent !text-[var(--p-secondary)] hover:!bg-[var(--p-secondary)] hover:!text-white' 
                            : 'rounded-xl'
                        }`}
                        style={{ backgroundColor: activeTheme.id === 'clean-minimalism' ? 'transparent' : 'var(--p-primary)' }}
                      >
                        Jetzt anfragen
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </header>


            {/* ================= BLOCK 1: HERO-BEREICH ================= */}
            <section 
              id="preview-section-hero"
              className="relative min-h-[500px] md:min-h-[580px] flex items-center px-6 md:px-12 py-16 transition-all"
              style={{ 
                backgroundColor: activeTheme.id === 'clean-minimalism' ? 'var(--p-bg-light)' : 'var(--p-bg-dark)', 
                color: activeTheme.id === 'clean-minimalism' ? 'var(--p-text-dark)' : 'var(--p-text-light)' 
              }}
            >
              {/* Optional Blueprint Overlay Badge */}
              {showGuidelines && (
                <div className="absolute top-4 left-4 z-30 bg-emerald-600 text-white font-mono text-[10px] px-2 py-1 rounded shadow-md flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  <strong>{getBlock('hero').label}</strong>
                  <span className="opacity-70">| Blickfang & Sofort-Angebot</span>
                </div>
              )}

              {/* Background styling - using the beautiful clean pavement hero image */}
              <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
                <img 
                  src={cleanPavementBg} 
                  alt="Landschaftsbau Pflasterarbeiten" 
                  className="w-full h-full object-cover transition-all duration-500 opacity-95 md:opacity-100 brightness-95 contrast-105"
                  referrerPolicy="no-referrer"
                />
                {/* Clean gradient/overlay to ensure high contrast and perfect readability for hero text */}
                <div className={`absolute inset-0 ${
                  activeTheme.id === 'clean-minimalism' 
                    ? 'bg-gradient-to-r from-[var(--p-bg-light)]/95 via-[var(--p-bg-light)]/85 to-[var(--p-bg-light)]/40' 
                    : 'bg-gradient-to-r from-[var(--p-bg-dark)]/95 via-[var(--p-bg-dark)]/85 to-[var(--p-bg-dark)]/20'
                }`}></div>
              </div>

              {/* Hero content */}
              <div className="relative z-10 w-full max-w-3xl space-y-6">
                
                {/* Regional Trust Tag */}
                <div className={`inline-flex items-center ${
                  activeTheme.id === 'clean-minimalism' 
                    ? 'space-x-1 bg-transparent border-none p-0' 
                    : 'space-x-2 bg-[var(--p-primary)]/15 border border-[var(--p-primary)]/30 px-3 py-1.5 rounded-full'
                }`}>
                  {activeTheme.id !== 'clean-minimalism' && <MapPin size={12} style={{ color: 'var(--p-accent)' }} />}
                  <span className={`text-xs font-bold uppercase ${
                    activeTheme.id === 'clean-minimalism' 
                      ? 'tracking-[0.3em] font-sans text-[var(--p-primary)] text-[11px]' 
                      : 'tracking-wider text-[var(--p-text-light)]'
                  }`}>
                    Garten- & Landschaftsbau &bull; {region}
                  </span>
                </div>

                <h1 className={`font-display tracking-tight ${
                  activeTheme.id === 'clean-minimalism' 
                    ? 'text-3xl sm:text-4xl md:text-[2.8rem] lg:text-[3.5rem] xl:text-[4rem] text-[var(--p-secondary)] font-light leading-[1.15]' 
                    : 'font-bold text-3xl sm:text-4xl md:text-5xl leading-[1.1]'
                }`}>
                  {renderRichTitle(getBlock('hero').title)}
                </h1>
                
                <p className={`text-base md:text-xl opacity-90 leading-relaxed max-w-3xl ${
                  activeTheme.id === 'clean-minimalism' ? 'text-gray-500 font-light' : 'text-gray-200'
                }`}>
                  {getBlock('hero').subtitle}
                </p>

                {getBlock('hero').description && (
                  <p className={`text-xs md:text-sm opacity-75 max-w-xl ${
                    activeTheme.id === 'clean-minimalism' ? 'text-gray-400 font-light' : 'text-gray-300'
                  }`}>
                    {getBlock('hero').description}
                  </p>
                )}

                {/* Hero CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className={`inline-flex items-center justify-center space-x-2 px-6 py-3 font-semibold transition-all ${
                      activeTheme.id === 'clean-minimalism' 
                        ? 'rounded-none border border-[var(--p-secondary)] bg-[var(--p-secondary)] text-white hover:bg-transparent hover:text-[var(--p-secondary)] text-xs uppercase tracking-widest' 
                        : 'rounded-lg text-xs md:text-sm shadow-md hover:opacity-90 text-white'
                    }`}
                    style={{ backgroundColor: activeTheme.id === 'clean-minimalism' ? 'var(--p-secondary)' : 'var(--p-primary)' }}
                  >
                    <span>{getBlock('hero').ctaText}</span>
                    <ArrowRight size={14} />
                  </button>
                  
                  <button 
                    onClick={() => scrollToSection('projects')}
                    className={`inline-flex items-center justify-center space-x-2 px-6 py-3 font-semibold transition-all bg-transparent ${
                      activeTheme.id === 'clean-minimalism' 
                        ? 'rounded-none border border-[var(--p-secondary)] text-[var(--p-secondary)] hover:bg-[var(--p-secondary)] hover:text-white text-xs uppercase tracking-widest' 
                        : 'rounded-lg text-xs md:text-sm border border-white/20 hover:bg-white/10'
                    }`}
                  >
                    <span>{getBlock('hero').ctaTextSec}</span>
                  </button>
                </div>

                {/* Trust mini banner / statistics */}
                {activeTheme.id === 'clean-minimalism' ? (
                  <div className="flex items-center gap-6 sm:gap-10 pt-6 border-t border-gray-200/60 mt-6">
                    <div className="flex flex-col">
                      <span className="text-2xl font-light text-[var(--p-secondary)] leading-none mb-1">30</span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">Jahre Erfahrung</span>
                    </div>
                    <div className="w-px h-8 bg-gray-200"></div>
                    <div className="flex flex-col">
                      <span className="text-2xl font-light text-[var(--p-secondary)] leading-none mb-1">400</span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">Zufriedene Kunden</span>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10">
                    <div className="flex items-center space-x-2">
                      <Clock size={14} style={{ color: 'var(--p-accent)' }} />
                      <span className="text-[11px] text-gray-300 font-medium">Sofort-Rückruf</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award size={14} style={{ color: 'var(--p-accent)' }} />
                      <span className="text-[11px] text-gray-300 font-medium">Meisterbetrieb</span>
                    </div>
                  </div>
                )}

              </div>
            </section>


            {/* ================= BLOCK 2: VERTRAUENS-BLOCK ================= */}
            <section 
              id="preview-section-intro"
              className="relative px-6 md:px-12 py-16 md:py-24 transition-all"
              style={{ backgroundColor: 'var(--p-bg-light)' }}
            >
              {showGuidelines && (
                <div className="absolute top-4 left-4 z-30 bg-emerald-600 text-white font-mono text-[10px] px-2 py-1 rounded shadow-md flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  <strong>{getBlock('intro').label}</strong>
                  <span className="opacity-70">| Kurzvorstellung & Vertrauensaufbau</span>
                </div>
              )}

              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Intro Left Content */}
                <div className="lg:col-span-7 space-y-6">
                  
                  <div className="space-y-1.5">
                    <span className={`text-xs font-bold uppercase ${activeTheme.id === 'clean-minimalism' ? 'tracking-[0.3em] text-[var(--p-primary)]' : 'tracking-wider'}`} style={{ color: activeTheme.id === 'clean-minimalism' ? undefined : 'var(--p-accent)' }}>
                      {getBlock('intro').subtitle}
                    </span>
                    <h2 className={`font-display tracking-tight ${activeTheme.id === 'clean-minimalism' ? 'text-3xl md:text-4xl text-[var(--p-secondary)] font-light' : 'font-bold text-2xl md:text-3xl'}`} style={{ color: 'var(--p-secondary)' }}>
                      {renderRichTitle(getBlock('intro').title)}
                    </h2>
                  </div>

                  <p className={`text-sm leading-relaxed opacity-95 ${activeTheme.id === 'clean-minimalism' ? 'text-gray-600 font-light' : 'text-gray-700'}`}>
                    {getBlock('intro').description}
                  </p>

                  {/* High Quality Structured Sections */}
                  <div className="space-y-4 pt-2">
                    {/* Das Unternehmen */}
                    <div className={`p-5 border transition-all ${activeTheme.id === 'clean-minimalism' ? 'rounded-none border-gray-200 bg-white' : 'rounded-xl border-gray-100 bg-white shadow-sm hover:shadow-md'}`}>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="p-1.5 rounded bg-gray-100 text-black border border-gray-200">
                          <Award size={18} />
                        </span>
                        <h3 className="font-display font-bold text-xs md:text-sm text-gray-900">Das Unternehmen</h3>
                      </div>
                      <p className="text-[11px] md:text-xs text-gray-600 leading-relaxed">
                        Das Unternehmen hat bisher über 400 zufriedene Kunden überzeugt und sich auf dem harten Markt durch Kompetenz, Kreativität, Lösungsorientierung und Zuverlässigkeit etabliert. Mit 8 Top-Handwerkern (Stand 2011) hat sich das Unternehmen ein großes Leistungsspektrum angearbeitet und ist nach neuer Konzeptentwicklung und Fortbildungen (Stand 2018) mit erweitertem Portfolio für seine Kunden nach wie vor erreichbar.
                      </p>
                    </div>

                    {/* Kompetenz */}
                    <div className={`p-5 border transition-all ${activeTheme.id === 'clean-minimalism' ? 'rounded-none border-gray-200 bg-white' : 'rounded-xl border-gray-100 bg-white shadow-sm hover:shadow-md'}`}>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="p-1.5 rounded bg-gray-100 text-black border border-gray-200">
                          <Layers size={18} />
                        </span>
                        <h3 className="font-display font-bold text-xs md:text-sm text-gray-900">Kompetenz</h3>
                      </div>
                      <p className="text-[11px] md:text-xs text-gray-600 leading-relaxed">
                        Zur Kernkompetenz stehen Ausbildungen wie z.B. Straßenbauer, Maschinenschlosser, Baumaschinenführer, Garten u. Landschaftsbauer und in Zukunft auch Sachverständiger und Baugutachter als gute Grundlage für unser erfolgreiches Unternehmen, aber auch Kundenkorrespondenz, Einfühlungsvermögen und Räumliches Verständnis.
                      </p>
                    </div>

                    {/* Mitarbeiter */}
                    <div className={`p-5 border transition-all ${activeTheme.id === 'clean-minimalism' ? 'rounded-none border-gray-200 bg-white' : 'rounded-xl border-gray-100 bg-white shadow-sm hover:shadow-md'}`}>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="p-1.5 rounded bg-gray-100 text-black border border-gray-200">
                          <Users size={18} />
                        </span>
                        <h3 className="font-display font-bold text-xs md:text-sm text-gray-900">Mitarbeiter</h3>
                      </div>
                      <p className="text-[11px] md:text-xs text-gray-600 leading-relaxed">
                        Unsere Mitarbeiter sind immer top-motiviert und strahlen Sicherheit und Kompetenz aus. Jeder einzelne ist ein erfahrener Allrounder.
                      </p>
                    </div>
                  </div>

                </div>

                {/* Intro Right - beautiful stone waterfall generated landscape detail */}
                <div className="lg:col-span-5 relative">
                  <div className={`relative overflow-hidden aspect-[4/3] ${activeTheme.id === 'clean-minimalism' ? 'rounded-none shadow-none border border-[var(--p-border)]' : 'rounded-2xl shadow-lg border border-[var(--p-border)]'}`}>
                    <img 
                      src={introProfessionellerLandschaftsbau} 
                      alt="Professioneller Landschaftsbau" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Small floating stat card */}
                  <div className={`absolute -bottom-6 -left-6 p-4 border border-white/10 hidden sm:block ${activeTheme.id === 'clean-minimalism' ? 'rounded-none border-none !bg-[var(--p-secondary)] text-[var(--p-bg-light)] shadow-none font-light' : 'rounded-xl bg-[var(--p-bg-dark)] text-[var(--p-text-light)] shadow-xl'}`}>
                    <div className="font-display font-bold text-2xl" style={{ color: activeTheme.id === 'clean-minimalism' ? 'var(--p-bg-light)' : 'var(--p-accent)' }}>100%</div>
                    <div className={`text-[10px] uppercase tracking-wider font-medium ${activeTheme.id === 'clean-minimalism' ? 'text-gray-200' : 'text-gray-300'}`}>Zufriedenheit</div>
                  </div>
                </div>

              </div>
            </section>


            {/* ================= BLOCK 3: FOKUS-LEISTUNGEN ================= */}
            <section 
              id="preview-section-services"
              className="relative px-6 md:px-12 py-16 md:py-24 transition-all"
              style={{ 
                backgroundColor: activeTheme.id === 'clean-minimalism' ? 'var(--p-bg-light)' : '#ffffff', 
                borderTop: '1px solid var(--p-border)' 
              }}
            >
              {showGuidelines && (
                <div className="absolute top-4 left-4 z-30 bg-emerald-600 text-white font-mono text-[10px] px-2 py-1 rounded shadow-md flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  <strong>{getBlock('services').label}</strong>
                  <span className="opacity-70">| Kernkompetenzen (Grid-Übersicht)</span>
                </div>
              )}

              <div className="max-w-6xl mx-auto space-y-12">
                
                {/* Header text */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className={`text-xs font-bold uppercase ${activeTheme.id === 'clean-minimalism' ? 'tracking-[0.3em] text-[var(--p-primary)]' : 'tracking-wider'}`} style={{ color: activeTheme.id === 'clean-minimalism' ? undefined : 'var(--p-accent)' }}>
                    {getBlock('services').subtitle}
                  </span>
                  <h2 className={`font-display tracking-tight ${activeTheme.id === 'clean-minimalism' ? 'text-3xl md:text-4xl text-[var(--p-secondary)] font-light' : 'font-bold text-2xl md:text-3xl'}`} style={{ color: 'var(--p-secondary)' }}>
                    {renderRichTitle(getBlock('services').title)}
                  </h2>
                  <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                    {getBlock('services').description}
                  </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {services.map((service) => (
                    <div 
                      key={service.id}
                      className={`p-6 transition-all duration-200 flex flex-col justify-between ${
                        activeTheme.id === 'clean-minimalism' 
                          ? 'rounded-none border-t border-b border-l-0 border-r-0 border-[var(--p-border)] bg-transparent hover:shadow-none hover:border-[var(--p-secondary)]' 
                          : 'rounded-xl border bg-[var(--p-bg-light)] hover:shadow-md hover:-translate-y-1'
                      }`}
                      style={{ borderColor: 'var(--p-border)' }}
                    >
                      <div>
                        <div className={`p-3 inline-block mb-4 border border-[var(--p-border)] ${
                          activeTheme.id === 'clean-minimalism' ? 'rounded-none bg-transparent' : 'bg-white rounded-lg shadow-sm'
                        }`}>
                          {renderServiceIcon(service.iconName, 'var(--p-primary)')}
                        </div>
                        
                        <h3 className={`font-display font-semibold text-sm mb-3 ${
                          activeTheme.id === 'clean-minimalism' ? 'uppercase tracking-wider font-sans text-gray-800' : ''
                        }`} style={{ color: 'var(--p-secondary)' }}>
                          {service.title}
                        </h3>
                        
                        <div className="text-xs text-gray-500 leading-relaxed space-y-2.5">
                          {service.description.split('\n').map((line, idx) => {
                            const trimmed = line.trim();
                            if (!trimmed) return <div key={idx} className="h-1.5" />;
                            return <p key={idx}>{trimmed}</p>;
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>


            {/* ================= BLOCK 4: REFERENZEN & PROJEKTE ================= */}
            <section 
              id="preview-section-projects"
              className="relative px-6 md:px-12 py-16 md:py-24 transition-all"
              style={{ backgroundColor: 'var(--p-bg-light)', borderTop: '1px solid var(--p-border)' }}
            >
              {showGuidelines && (
                <div className="absolute top-4 left-4 z-30 bg-emerald-600 text-white font-mono text-[10px] px-2 py-1 rounded shadow-md flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  <strong>{getBlock('projects').label}</strong>
                  <span className="opacity-70">| Emotionale Referenzen (Vorher/Nachher)</span>
                </div>
              )}

              <div className="max-w-6xl mx-auto space-y-12">
                
                {/* Header text */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className={`text-xs font-bold uppercase ${activeTheme.id === 'clean-minimalism' ? 'tracking-[0.3em] text-[var(--p-primary)]' : 'tracking-wider'}`} style={{ color: activeTheme.id === 'clean-minimalism' ? undefined : 'var(--p-accent)' }}>
                    {getBlock('projects').subtitle}
                  </span>
                  <h2 className={`font-display tracking-tight ${activeTheme.id === 'clean-minimalism' ? 'text-3xl md:text-4xl text-[var(--p-secondary)] font-light' : 'font-bold text-2xl md:text-3xl'}`} style={{ color: 'var(--p-secondary)' }}>
                    {renderRichTitle(getBlock('projects').title)}
                  </h2>
                </div>

                {/* Portfolio Project List */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {DE_PROJECTS.map((project) => (
                    <ProjectSlideshowCard
                      key={project.id}
                      project={project}
                      activeTheme={activeTheme}
                      brandName={brandName}
                      imageErrors={imageErrors}
                      setImageErrors={setImageErrors}
                      setLightboxImage={setLightboxImage}
                    />
                  ))}
                </div>

              </div>
            </section>


            {/* ================= BLOCK 5: KUNDENSTIMMEN & BEWERTUNGEN ================= */}
            <section 
              id="preview-section-reviews"
              className="relative px-6 md:px-12 py-16 md:py-24 transition-all"
              style={{ 
                backgroundColor: activeTheme.id === 'clean-minimalism' ? 'var(--p-bg-light)' : '#ffffff', 
                borderTop: '1px solid var(--p-border)' 
              }}
            >
              {showGuidelines && (
                <div className="absolute top-4 left-4 z-30 bg-emerald-600 text-white font-mono text-[10px] px-2 py-1 rounded shadow-md flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  <strong>{getBlock('reviews').label}</strong>
                  <span className="opacity-70">| 3 Kundenstimmen mit Sternebewertung</span>
                </div>
              )}

              <div className="max-w-6xl mx-auto space-y-12">
                
                {/* Header text with Rating Badge */}
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold shadow-xs">
                    <div className="flex items-center space-x-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span>5.0 / 5.0 Google-Bewertungen</span>
                  </div>

                  <div>
                    <span className={`text-xs font-bold uppercase block mb-1 ${activeTheme.id === 'clean-minimalism' ? 'tracking-[0.3em] text-[var(--p-primary)]' : 'tracking-wider'}`} style={{ color: activeTheme.id === 'clean-minimalism' ? undefined : 'var(--p-accent)' }}>
                      {getBlock('reviews').subtitle}
                    </span>
                    <h2 className={`font-display tracking-tight ${activeTheme.id === 'clean-minimalism' ? 'text-3xl md:text-4xl text-[var(--p-secondary)] font-light' : 'font-bold text-2xl md:text-3xl'}`} style={{ color: 'var(--p-secondary)' }}>
                      {renderRichTitle(getBlock('reviews').title)}
                    </h2>
                  </div>

                  <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                    {getBlock('reviews').description}
                  </p>
                </div>

                {/* 3 Reviews Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                  {reviews.map((rev) => (
                    <a 
                      key={rev.id}
                      href={rev.reviewUrl || googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-6 transition-all duration-200 flex flex-col justify-between group ${
                        activeTheme.id === 'clean-minimalism' 
                          ? 'rounded-none border-t border-b border-l-0 border-r-0 border-[var(--p-border)] bg-transparent hover:border-[var(--p-secondary)]' 
                          : 'rounded-2xl border bg-[var(--p-bg-light)] hover:shadow-md hover:-translate-y-1'
                      }`}
                      style={{ borderColor: 'var(--p-border)' }}
                    >
                      <div className="space-y-4">
                        {/* Rating Stars & Quote Icon */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1 text-amber-400">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <Quote size={20} className="text-gray-300 opacity-60 group-hover:text-amber-500 transition-colors" />
                        </div>

                        {/* Review text */}
                        <p className={`text-xs md:text-sm leading-relaxed ${
                          activeTheme.id === 'clean-minimalism' ? 'text-gray-600 font-light italic' : 'text-gray-700'
                        }`}>
                          "{rev.text}"
                        </p>
                      </div>

                      {/* Author & Tag info */}
                      <div className="pt-6 mt-6 border-t border-[var(--p-border)] space-y-1">
                        <h4 className={`font-semibold text-xs md:text-sm group-hover:text-amber-600 transition-colors ${
                          activeTheme.id === 'clean-minimalism' ? 'text-gray-900 uppercase tracking-wider font-sans' : 'text-gray-900'
                        }`}>
                          {rev.author}
                        </h4>
                        <p className="text-[11px] text-gray-500">
                          {rev.dateTag}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* External Link Callout Box */}
                <div className={`p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 ${
                  activeTheme.id === 'clean-minimalism' 
                    ? 'border border-[var(--p-border)] bg-transparent rounded-none' 
                    : 'bg-slate-50 border border-slate-200 rounded-2xl shadow-xs'
                }`}>
                  <div className="space-y-1 text-center md:text-left">
                    <h3 className="font-semibold text-sm md:text-base text-gray-900 flex items-center justify-center md:justify-start gap-2">
                      <Star size={18} className="fill-amber-400 text-amber-400" />
                      <span>Möchten Sie mehr Kundenbewertungen lesen?</span>
                    </h3>
                    <p className="text-xs text-gray-500">
                      Lesen Sie weitere Erfahrungsberichte von Hausbesitzern in NRW direkt auf unserer Profilseite.
                    </p>
                  </div>

                  <a 
                    href={googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center space-x-2 px-5 py-3 text-xs font-semibold tracking-wide transition-all ${
                      activeTheme.id === 'clean-minimalism' 
                        ? 'border border-[var(--p-secondary)] bg-[var(--p-secondary)] text-[var(--p-bg-light)] hover:bg-transparent hover:text-[var(--p-secondary)] rounded-none uppercase tracking-widest' 
                        : 'bg-[var(--p-primary)] text-white hover:opacity-90 rounded-xl shadow-sm'
                    }`}
                  >
                    <span>Google-Bewertungen öffnen</span>
                    <ExternalLink size={14} />
                  </a>
                </div>

              </div>
            </section>


            {/* ================= BLOCK 6: SMART-KONTAKT / ANFRAGE-FUNKTION ================= */}
            <section 
              id="preview-section-contact"
              className="relative px-6 md:px-12 py-16 md:py-24 transition-all"
              style={{ 
                backgroundColor: activeTheme.id === 'clean-minimalism' ? 'var(--p-bg-light)' : 'var(--p-bg-dark)', 
                color: activeTheme.id === 'clean-minimalism' ? 'var(--p-text-dark)' : 'var(--p-text-light)',
                borderTop: activeTheme.id === 'clean-minimalism' ? '1px solid var(--p-border)' : 'none'
              }}
            >
              {showGuidelines && (
                <div className="absolute top-4 left-4 z-30 bg-emerald-600 text-white font-mono text-[10px] px-2 py-1 rounded shadow-md flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  <strong>{getBlock('contact').label}</strong>
                  <span className="opacity-70">| Smart-Kontakt (Multi-Step Conversion)</span>
                </div>
              )}

              <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Contact Left Info */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-1.5">
                    <span className={`text-xs font-bold uppercase ${activeTheme.id === 'clean-minimalism' ? 'tracking-[0.3em] text-[var(--p-primary)]' : 'tracking-wider text-[var(--p-accent)]'}`} style={activeTheme.id === 'clean-minimalism' ? undefined : { color: 'var(--p-accent)' }}>
                      {getBlock('contact').subtitle}
                    </span>
                    <h2 className={`font-display tracking-tight ${activeTheme.id === 'clean-minimalism' ? 'text-3xl md:text-4xl text-[var(--p-secondary)] font-light' : 'font-bold text-2xl md:text-3xl text-white'}`}>
                      {renderRichTitle(getBlock('contact').title)}
                    </h2>
                  </div>

                  <p className={`text-xs md:text-sm leading-relaxed ${activeTheme.id === 'clean-minimalism' ? 'text-gray-500 font-light' : 'text-gray-300'}`}>
                    {getBlock('contact').description}
                  </p>

                  {/* Direct response trust element & contact info */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 flex items-center justify-center flex-shrink-0 ${
                        activeTheme.id === 'clean-minimalism' 
                          ? 'rounded-none border border-[var(--p-primary)]/20 text-[var(--p-primary)] bg-transparent' 
                          : 'rounded-full bg-white/10 text-[var(--p-accent)]'
                      }`}>
                        <Phone size={14} />
                      </div>
                      <div>
                        <h4 className={`text-xs font-semibold ${activeTheme.id === 'clean-minimalism' ? 'text-gray-800 font-sans uppercase tracking-wider' : 'text-white'}`}>Telefonischer Kontakt</h4>
                        <a href="tel:015231720961" className={`text-xs font-bold ${activeTheme.id === 'clean-minimalism' ? 'text-[var(--p-primary)]' : 'text-amber-400'} hover:underline block`}>
                          01523 1720961
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 flex items-center justify-center flex-shrink-0 ${
                        activeTheme.id === 'clean-minimalism' 
                          ? 'rounded-none border border-[var(--p-primary)]/20 text-[var(--p-primary)] bg-transparent' 
                          : 'rounded-full bg-white/10 text-[var(--p-accent)]'
                      }`}>
                        <Clock size={14} />
                      </div>
                      <div>
                        <h4 className={`text-xs font-semibold ${activeTheme.id === 'clean-minimalism' ? 'text-gray-800 font-sans uppercase tracking-wider' : 'text-white'}`}>Öffnungszeiten</h4>
                        <p className={`text-[11px] ${activeTheme.id === 'clean-minimalism' ? 'text-gray-500' : 'text-gray-300'}`}>
                          Mo – Sa: 08:00 – 20:00 Uhr <br />
                          So: Geschlossen
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Right: Multi-Step Form Simulator */}
                <div className={`bg-white text-gray-900 p-6 md:p-8 border border-[var(--p-border)] lg:col-span-7 ${
                  activeTheme.id === 'clean-minimalism' ? 'rounded-none shadow-none' : 'rounded-2xl shadow-xl'
                }`}>
                  
                  {enableQuickForm ? (
                    <div>
                      {!formSubmitted ? (
                        <form onSubmit={handleFormSubmit} className="space-y-6">
                          
                          {/* Step counter / progress bar */}
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                              Gartenrechner - Schritt {formStep} von 3
                            </span>
                            <div className="flex space-x-1">
                              <span className={`w-6 h-1.5 ${activeTheme.id === 'clean-minimalism' ? 'rounded-none' : 'rounded'} ${formStep >= 1 ? 'bg-[var(--p-primary)]' : 'bg-gray-200'}`} />
                              <span className={`w-6 h-1.5 ${activeTheme.id === 'clean-minimalism' ? 'rounded-none' : 'rounded'} ${formStep >= 2 ? 'bg-[var(--p-primary)]' : 'bg-gray-200'}`} />
                              <span className={`w-6 h-1.5 ${activeTheme.id === 'clean-minimalism' ? 'rounded-none' : 'rounded'} ${formStep >= 3 ? 'bg-[var(--p-primary)]' : 'bg-gray-200'}`} />
                            </div>
                          </div>

                          {/* STEP 1: CHOOSE SERVICE */}
                          {formStep === 1 && (
                            <div className="space-y-4 animate-fadeIn">
                              <h3 className="font-semibold text-sm text-gray-900">Was ist Ihr primäres Anliegen?</h3>
                              
                              <div className="grid grid-cols-2 gap-3">
                                {[
                                  { id: 'Gartenneuanlage', label: 'Gartenneuanlage', icon: <Trees size={16} /> },
                                  { id: 'Pflasterarbeiten', label: 'Pflaster / Wege', icon: <Hammer size={16} /> },
                                  { id: 'Schwimmteich & Wasser', label: 'Wasser / Pool', icon: <Droplet size={16} /> },
                                  { id: 'Gartenpflege', label: 'Pflege & Zuschnitt', icon: <Sparkles size={16} /> },
                                ].map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setFormAnliegen(opt.id)}
                                    className={`p-3.5 border text-left flex items-center space-x-2 transition-all ${
                                      activeTheme.id === 'clean-minimalism' ? 'rounded-none' : 'rounded-xl'
                                    } ${
                                      formAnliegen === opt.id 
                                        ? 'border-[var(--p-primary)] bg-[var(--p-primary)]/5 ring-1 ring-[var(--p-primary)]/30 font-semibold' 
                                        : 'border-gray-200 hover:bg-gray-50'
                                    }`}
                                  >
                                    <span className="text-[var(--p-primary)]">{opt.icon}</span>
                                    <span className="text-xs text-gray-800">{opt.label}</span>
                                  </button>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() => setFormStep(2)}
                                className={`w-full py-3 text-xs font-semibold text-white flex items-center justify-center space-x-2 hover:opacity-95 transition-all mt-4 ${
                                  activeTheme.id === 'clean-minimalism' ? 'rounded-none tracking-widest uppercase font-bold' : 'rounded-lg'
                                }`}
                                style={{ backgroundColor: 'var(--p-primary)' }}
                              >
                                <span>Weiter zur Fläche</span>
                                <ChevronRight size={14} />
                              </button>
                            </div>
                          )}

                          {/* STEP 2: CHOOSE SIZE */}
                          {formStep === 2 && (
                            <div className="space-y-4 animate-fadeIn">
                              <h3 className="font-semibold text-sm text-gray-900">Wie groß ist die zu gestaltende Fläche ca.?</h3>
                              
                              <div className="space-y-2">
                                {[
                                  { id: 'Bis 100m²', label: 'Bis 100 m² (Kompakt / Vorgarten)' },
                                  { id: '100m² - 500m²', label: '100 m² - 500 m² (Normaler Hausgarten)' },
                                  { id: 'Über 500m²', label: 'Über 500 m² (Große Außenanlage)' },
                                ].map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setFormGroesse(opt.id)}
                                    className={`w-full p-3 border text-left flex items-center justify-between transition-all ${
                                      activeTheme.id === 'clean-minimalism' ? 'rounded-none' : 'rounded-xl'
                                    } ${
                                      formGroesse === opt.id 
                                        ? 'border-[var(--p-primary)] bg-[var(--p-primary)]/5 ring-1 ring-[var(--p-primary)]/30 font-semibold' 
                                        : 'border-gray-200 hover:bg-gray-50'
                                    }`}
                                  >
                                    <span className="text-xs text-gray-800">{opt.label}</span>
                                    {formGroesse === opt.id && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--p-primary)' }}></span>}
                                  </button>
                                ))}
                              </div>

                              <div className="grid grid-cols-2 gap-3 pt-2">
                                <button
                                  type="button"
                                  onClick={() => setFormStep(1)}
                                  className={`py-3 text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all flex items-center justify-center space-x-1 ${
                                    activeTheme.id === 'clean-minimalism' ? 'rounded-none uppercase tracking-widest' : 'rounded-lg'
                                  }`}
                                >
                                  <ChevronLeft size={14} />
                                  <span>Zurück</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setFormStep(3)}
                                  className={`py-3 text-xs font-semibold text-white hover:opacity-95 transition-all flex items-center justify-center space-x-1 ${
                                    activeTheme.id === 'clean-minimalism' ? 'rounded-none uppercase tracking-widest' : 'rounded-lg'
                                  }`}
                                  style={{ backgroundColor: 'var(--p-primary)' }}
                                >
                                  <span>Weiter</span>
                                  <ChevronRight size={14} />
                                </button>
                              </div>
                            </div>
                          )}

                          {/* STEP 3: CONTACT INFORMATION */}
                          {formStep === 3 && (
                            <div className="space-y-4 animate-fadeIn">
                              <h3 className="font-semibold text-sm text-gray-900">Wie dürfen wir Sie kontaktieren?</h3>
                              
                              <div className="space-y-3 text-left">
                                <div>
                                  <label className="block text-[9px] font-bold uppercase text-gray-500 mb-1">Ihr Name *</label>
                                  <input
                                    type="text"
                                    required
                                    value={formName}
                                    onChange={(e) => setFormName(e.target.value)}
                                    placeholder="z.B. Hans Müller"
                                    className={`w-full bg-gray-50 border border-gray-200 px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-[var(--p-primary)] focus:border-[var(--p-primary)] ${
                                      activeTheme.id === 'clean-minimalism' ? 'rounded-none bg-white' : 'rounded-lg'
                                    }`}
                                  />
                                </div>

                                <div>
                                  <label className="block text-[9px] font-bold uppercase text-gray-500 mb-1">Telefonnummer *</label>
                                  <input
                                    type="tel"
                                    required
                                    value={formPhone}
                                    onChange={(e) => setFormPhone(e.target.value)}
                                    placeholder="z.B. 0172 123456"
                                    className={`w-full bg-gray-50 border border-gray-200 px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-[var(--p-primary)] focus:border-[var(--p-primary)] ${
                                      activeTheme.id === 'clean-minimalism' ? 'rounded-none bg-white' : 'rounded-lg'
                                    }`}
                                  />
                                </div>

                                <div>
                                  <label className="block text-[9px] font-bold uppercase text-gray-500 mb-1">E-Mail (optional)</label>
                                  <input
                                    type="email"
                                    value={formEmail}
                                    onChange={(e) => setFormEmail(e.target.value)}
                                    placeholder="z.B. hans@mueller.de"
                                    className={`w-full bg-gray-50 border border-gray-200 px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-[var(--p-primary)] focus:border-[var(--p-primary)] ${
                                      activeTheme.id === 'clean-minimalism' ? 'rounded-none bg-white' : 'rounded-lg'
                                    }`}
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3 pt-2">
                                <button
                                  type="button"
                                  onClick={() => setFormStep(2)}
                                  className={`py-3 text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all flex items-center justify-center space-x-1 ${
                                    activeTheme.id === 'clean-minimalism' ? 'rounded-none uppercase tracking-widest' : 'rounded-lg'
                                  }`}
                                >
                                  <ChevronLeft size={14} />
                                  <span>Zurück</span>
                                </button>
                                <button
                                  type="submit"
                                  className={`py-3 text-xs font-semibold text-white hover:opacity-95 transition-all flex items-center justify-center space-x-1 ${
                                    activeTheme.id === 'clean-minimalism' ? 'rounded-none uppercase tracking-widest shadow-none' : 'rounded-lg shadow-md'
                                  }`}
                                  style={{ backgroundColor: 'var(--p-primary)' }}
                                >
                                  <span>Absenden</span>
                                  <Check size={14} />
                                </button>
                              </div>
                            </div>
                          )}

                        </form>
                      ) : (
                        // SUCCESS FORM STATE
                        <div className="py-8 text-center space-y-4 animate-scaleUp">
                          <div className={`w-16 h-16 bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100 ${
                            activeTheme.id === 'clean-minimalism' ? 'rounded-none' : 'rounded-full shadow-sm'
                          }`}>
                            <CheckCircle size={36} />
                          </div>
                          
                          <div className="space-y-1.5">
                            <h3 className="font-display font-bold text-lg text-gray-900">Anfrage erfolgreich versendet!</h3>
                            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                              Vielen Dank, Herr/Frau <strong>{formName}</strong>. Wir haben Ihre Daten erhalten und prüfen das Vorhaben <strong>({formAnliegen}, {formGroesse})</strong> für {region} sofort.
                            </p>
                          </div>

                          <div className={`bg-emerald-50 border border-emerald-100 p-3 max-w-xs mx-auto ${
                            activeTheme.id === 'clean-minimalism' ? 'rounded-none' : 'rounded-lg'
                          }`}>
                            <span className="text-[10px] font-semibold text-emerald-800 uppercase tracking-wide block">Nächster Schritt</span>
                            <span className="text-xs text-emerald-700">Wir rufen Sie auf Ihrer Nummer <strong>{formPhone}</strong> innerhalb der nächsten 2 Stunden an.</span>
                          </div>

                          <button 
                            type="button" 
                            onClick={resetForm}
                            className="text-xs text-gray-400 hover:text-gray-600 transition-colors pt-2 underline block mx-auto"
                          >
                            Noch eine Simulation absenden
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    // Inactive Form State placeholder
                    <div className="p-8 text-center text-gray-400">
                      <p className="text-xs">Formular ist im Planer deaktiviert.</p>
                    </div>
                  )}

                </div>

              </div>
            </section>


            {/* ================= WEBSITE FOOTER ================= */}
            <footer 
              className="py-12 px-6 md:px-12 transition-all mt-auto"
              style={{ 
                backgroundColor: 'var(--p-secondary)', 
                color: 'var(--p-text-light)', 
                borderTop: activeTheme.id === 'clean-minimalism' ? '1px solid var(--p-border)' : '1px solid rgba(255,255,255,0.1)' 
              }}
            >
              <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
                
                {/* Brand & Region */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-[110px] sm:w-[130px] md:w-[var(--logo-width)] max-h-12 md:max-h-16 transition-all"
                      style={{ '--logo-width': `${logoWidth}px` } as React.CSSProperties}
                    >
                      {customLogo || customLogoBase64 ? (
                        <img 
                          src={customLogo || customLogoBase64 || '/logo.png'} 
                          alt={brandName} 
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (target.src !== customLogoBase64 && customLogoBase64) {
                              target.src = customLogoBase64;
                            }
                          }}
                          className="w-full h-auto object-contain flex-shrink-0 max-h-12 md:max-h-16 transition-all" 
                        />
                      ) : (
                        <ArkadiusLogo 
                          className="w-full h-auto object-contain flex-shrink-0 max-h-12 md:max-h-16 transition-all" 
                        />
                      )}
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed max-w-xs">
                    Ihr anerkannter Meisterbetrieb für exklusive Außenanlagen und Gartenpflege im Großraum {region}.
                  </p>
                </div>

                {/* Quick Menu Links */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-white text-[11px] uppercase tracking-wider">Schnellzugriff</h4>
                  <div className="grid grid-cols-2 gap-2 text-gray-400">
                    <button onClick={() => scrollToSection('hero')} className="text-left hover:text-white transition-colors">Startseite</button>
                    <button onClick={() => scrollToSection('intro')} className="text-left hover:text-white transition-colors">Über uns</button>
                    <button onClick={() => scrollToSection('services')} className="text-left hover:text-white transition-colors">Leistungen</button>
                    <button onClick={() => scrollToSection('projects')} className="text-left hover:text-white transition-colors">Referenzen</button>
                    <button onClick={() => scrollToSection('reviews')} className="text-left hover:text-white transition-colors">Bewertungen</button>
                    <button onClick={() => scrollToSection('contact')} className="text-left hover:text-white transition-colors">Anfrage</button>
                  </div>
                </div>

                {/* Contact Footer Direct */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-white text-[11px] uppercase tracking-wider">Direktkontakt &amp; Zeiten</h4>
                  <div className="text-gray-400 space-y-2 text-xs">
                    <div className="flex items-center space-x-2">
                      <Phone size={13} style={{ color: 'var(--p-accent)' }} />
                      <a href="tel:015231720961" className="hover:text-white transition-colors">01523 1720961</a>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Clock size={13} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--p-accent)' }} />
                      <div className="text-[11px] leading-tight">
                        <p className="text-gray-300 font-medium">Mo – Sa: 08:00 – 20:00 Uhr</p>
                        <p className="text-gray-500">Sonntag: Geschlossen</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Legal line */}
              <div className="max-w-6xl mx-auto pt-8 mt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-400">
                <p>&copy; 2026 {brandName}. Alle Rechte vorbehalten.</p>
                <div className="flex space-x-4 mt-4 sm:mt-0">
                  <button onClick={() => setShowImpressum(true)} className="hover:text-white cursor-pointer bg-transparent border-none p-0 outline-none">Impressum</button>
                  <button onClick={() => setShowDatenschutz(true)} className="hover:text-white cursor-pointer bg-transparent border-none p-0 outline-none">Datenschutz</button>
                </div>
              </div>
            </footer>

            {/* ================= FLOATING WHATSAPP BUTTON & CHAT BOX ================= */}
            {enableWhatsApp && (
              <div className="fixed bottom-20 md:bottom-24 right-6 z-50 flex flex-col items-end">
                
                {/* Chat window simulation */}
                {whatsappOpen && (
                  <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden mb-3 animate-scaleUp text-left flex flex-col h-[420px]">
                    {/* Header */}
                    <div className="bg-emerald-600 text-white p-4 flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white relative">
                          🌿
                          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-emerald-600"></span>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold">{brandName} Meister-Chat</h4>
                          <span className="text-[10px] text-emerald-100 flex items-center space-x-1">
                            <Clock size={10} />
                            <span>Antwortet meist in 5 Min.</span>
                          </span>
                        </div>
                      </div>
                      <button onClick={() => setWhatsappOpen(false)} className="text-white hover:text-emerald-100">
                        <X size={16} />
                      </button>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-3 text-xs">
                      {chatMessages.map(msg => (
                        <div 
                          key={msg.id}
                          className={`flex ${msg.sender === 'client' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div 
                            className={`max-w-[85%] rounded-2xl p-3 shadow-sm ${
                              msg.sender === 'client' 
                                ? 'bg-emerald-600 text-white rounded-tr-none' 
                                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                            }`}
                          >
                            <p className="leading-relaxed">{msg.text}</p>
                            <span className={`text-[9px] text-right block mt-1 ${msg.sender === 'client' ? 'text-emerald-200' : 'text-gray-400'}`}>
                              {msg.time}
                            </span>
                          </div>
                        </div>
                      ))}

                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm border border-gray-100 text-gray-500">
                            <span className="inline-flex space-x-1">
                              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                            </span>
                          </div>
                        </div>
                      )}
                      
                      {/* Anchor element to automatically scroll to */}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Preset quick buttons to choose */}
                    <div className="p-2.5 bg-white border-t border-gray-100 space-y-1.5 flex-shrink-0">
                      <span className="text-[9px] font-semibold text-gray-400 block uppercase px-1">Schnell-Anfrage:</span>
                      <div className="flex flex-row space-x-1 overflow-x-auto pb-1 scrollbar-thin">
                        <button 
                          onClick={() => sendWhatsappPreset('Hallo! Ich interessiere mich für eine Gartenneuanlage.')}
                          className="flex-shrink-0 text-left py-1 px-2 rounded bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 text-[10px]"
                        >
                          🌱 Gartenneuanlage
                        </button>
                        <button 
                          onClick={() => sendWhatsappPreset('Hallo! Ich hätte gerne ein Angebot für Pflasterarbeiten.')}
                          className="flex-shrink-0 text-left py-1 px-2 rounded bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 text-[10px]"
                        >
                          🧱 Pflasterarbeiten
                        </button>
                      </div>
                    </div>

                    {/* Custom text input section */}
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        sendCustomMessage();
                      }}
                      className="p-2 border-t border-gray-100 flex items-center space-x-2 bg-white flex-shrink-0"
                    >
                      <input 
                        type="text" 
                        value={chatInputText}
                        onChange={(e) => setChatInputText(e.target.value)}
                        placeholder="Schreiben Sie dem Meister..."
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-gray-800 placeholder-gray-400"
                      />
                      <button 
                        type="submit"
                        disabled={!chatInputText.trim()}
                        className="p-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-100 disabled:text-gray-300 text-white rounded-full transition-colors flex items-center justify-center flex-shrink-0"
                      >
                        <Send size={12} />
                      </button>
                    </form>
                  </div>
                )}

                {/* Floating WhatsApp Bubble Green */}
                <button 
                  onClick={() => setWhatsappOpen(!whatsappOpen)}
                  className="w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-all duration-200 relative group animate-bounce"
                  style={{ animationDuration: '3s' }}
                >
                  <MessageCircle size={26} />
                  
                  {/* Tooltip */}
                  <span className="absolute right-16 bg-gray-950 text-white text-[10px] py-1 px-2.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    Frage an den Meister?
                  </span>

                  {/* Pulsing notification dot */}
                  <span className="absolute top-0 right-0 w-3 h-3 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
                </button>

              </div>
            )}

            {/* Impressum Modal */}
            {showImpressum && (
              <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
                <div className="bg-white rounded-2xl max-w-xl w-full p-6 relative max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-100 text-left flex flex-col">
                  <div className="flex items-center justify-between border-b pb-3 mb-4">
                    <h3 className="font-display font-bold text-lg text-gray-900">Impressum</h3>
                    <button 
                      onClick={() => setShowImpressum(false)} 
                      className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="space-y-4 text-xs text-gray-600 leading-relaxed overflow-y-auto pr-1">
                    <p className="font-semibold text-gray-800 text-sm">Impressum, Datenschutz werden hier aufgeführt:</p>
                    <p className="p-2.5 bg-amber-50 border border-amber-200 rounded text-amber-800 font-medium">Diese Website enthält Cookies!</p>
                    
                    <div className="grid grid-cols-1 gap-4 pt-2">
                      <div>
                        <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Name und Anschrift</h4>
                        <p className="text-gray-700 font-medium">Arkadius Landschaftsbau &amp; Planung</p>
                        <p>Am Spiecker 12<br />58840 Plettenberg</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Telefon</h4>
                          <p className="text-gray-700">01523 1720961</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Öffnungszeiten</h4>
                          <p className="text-gray-700">Mo – Sa: 08:00 – 20:00 Uhr | So: Geschlossen</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">E-Mail</h4>
                          <p className="text-gray-700">arkadius.landschaftsbau@gmail.com</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Geschäftsführer</h4>
                        <p className="text-gray-700">Arkadius Stephan Cepak</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Firmensitz / Registergericht</h4>
                        <p className="text-gray-700">Am Spiecker 12, (Östertalstr. 29) - 58840 Plettenberg</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Umsatzsteuer-Identifikationsnummer</h4>
                          <p className="text-gray-700">DE300722273</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Steuer-Nr.</h4>
                          <p className="text-gray-700">302/5016/2740</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Inhaltlich verantwortlich</h4>
                          <p className="text-gray-700">Arkadius Stephan Cepak</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Gerichtsstand</h4>
                          <p className="text-gray-700 font-medium">Plettenberg</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t flex justify-end">
                    <button 
                      onClick={() => setShowImpressum(false)} 
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Schließen
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Datenschutz Modal */}
            {showDatenschutz && (
              <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
                <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-100 text-left flex flex-col">
                  <div className="flex items-center justify-between border-b pb-3 mb-4 flex-shrink-0">
                    <h3 className="font-display font-bold text-lg text-gray-900">Datenschutzerklärung</h3>
                    <button 
                      onClick={() => setShowDatenschutz(false)} 
                      className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="space-y-4 text-xs text-gray-600 leading-relaxed overflow-y-auto pr-2 flex-1">
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <h4 className="font-bold text-gray-800 text-[11px] uppercase tracking-wider mb-1">Verantwortliche Stelle</h4>
                      <p className="font-semibold text-gray-800">Arkadius Landschaftsbau &amp; Planung</p>
                      <p>
                        Am Spiecker 12<br />
                        Oestertalstr. 29<br />
                        58840 Plettenberg<br />
                        Tel.: 01523 1720961<br />
                        E-Mail: arkadius.landschaftsbau@gmail.com<br />
                        Geschäftsführer: Arkadius Stephan Cepak
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm mb-1">1) Geltungsbereich</h4>
                      <p>
                        Diese Datenschutzerklärung soll die Nutzer dieser Website gemäß Bundesdatenschutzgesetz und Telemediengesetz über die Art, den Umfang und den Zweck der Erhebung und Verwendung personenbezogener Daten informieren. Wir nehmen Datenschutz sehr ernst und behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Vorschriften. Bedenken Sie, dass die Datenübertragung im Internet grundsätzlich mit Sicherheitslücken bedacht sein kann. Ein vollumfänglicher Schutz vor dem Zugriff durch Fremde ist nicht realisierbar.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm mb-1">2) Datenverarbeitung auf dieser Internetseite</h4>
                      <p>
                        Der Websitebetreiber bzw. Seitenprovider erhebt Daten über Zugriffe auf die Seite und speichert diese als „Server-Logfiles“ ab. Folgende Daten werden so protokolliert: Besuchte Website, Uhrzeit zum Zeitpunkt des Zugriffes, Menge der gesendeten Daten in Byte, Quelle/Verweis, von welchem Sie auf die Seite gelangten, verwendeter Browser, verwendetes Betriebssystem, verwendete IP-Adresse. Die erhobenen Daten dienen lediglich statistischen Auswertungen und zur Verbesserung der Website. Der Websitebetreiber behält sich allerdings vor, die Server-Logfiles nachträglich zu überprüfen, sollten konkrete Anhaltspunkte auf eine rechtswidrige Nutzung hinweisen.
                      </p>
                      <p className="mt-2 font-semibold text-gray-800">Cookies:</p>
                      <p>
                        Diese Website verwendet Cookies. Dabei handelt es sich um kleine Textdateien, welche auf Ihrem Endgerät gespeichert werden. Ihr Browser greift auf diese Dateien zu. Durch den Einsatz von Cookies erhöht sich die Benutzerfreundlichkeit und Sicherheit dieser Website. Gängige Browser bieten die Einstellungsoption, Cookies nicht zuzulassen. Hinweis: Es ist nicht gewährleistet, dass Sie auf alle Funktionen dieser Website ohne Einschränkungen zugreifen können, wenn Sie entsprechende Einstellungen vornehmen.
                      </p>
                      <p className="mt-2 font-semibold text-gray-800">Webanalyse (Google Analytics):</p>
                      <p>
                        Diese Website nutzt den Dienst „Google Analytics“, welcher von der Google Inc. (1600 Amphitheatre Parkway Mountain View, CA 94043, USA) angeboten wird, zur Analyse der Websitebenutzung durch Nutzer. Der Dienst verwendet „Cookies“. Die durch die Cookies gesammelten Informationen werden im Regelfall an einen Google-Server in den USA gesandt und dort gespeichert. Auf dieser Website greift die IP-Anonymisierung. Die IP-Adresse der Nutzer wird innerhalb der Mitgliedsstaaten der EU und des Europäischen Wirtschaftsraum gekürzt. Durch diese Kürzung entfällt der Personenbezug Ihrer IP-Adresse. Im Rahmen der Vereinbarung zur Auftragsdatenvereinbarung erstellt Google eine Auswertung der Websitenutzung und erbringt Dienstleistungen. Sie können die Speicherung der Cookies verhindern oder ein entsprechendes Browser-Plugin nutzen: <a href="https://tools.google.com/dlpage/gaoptout?hl=de" target="_blank" rel="noopener noreferrer" className="text-emerald-600 underline font-semibold">Google Analytics Opt-Out</a>.
                      </p>
                      <p className="mt-2 font-semibold text-gray-800">YouTube:</p>
                      <p>
                        Diese Internetseite beinhaltet Plugins von YouTube (Google Inc., San Bruno/Kalifornien, USA). Sobald Sie eine mit einem YouTube-Plugin ausgestattete Seite besuchen, wird eine Verbindung zu den Servern von YouTube aufgebaut. Dabei wird dem YouTube-Server mitgeteilt, welche spezielle Seite von Ihnen besucht wurde. Wenn Sie eingeloggt sind, ordnet YouTube Ihr Surfverhalten direkt Ihrem persönlichen Profil zu. Loggen Sie sich aus, um dies zu verhindern.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm mb-1">3) Personenbezogene Daten</h4>
                      <p>
                        Personenbezogene Daten sind Angaben, die die Identität des Nutzers offenlegen oder offenlegen können. Wir halten uns an den Grundsatz der Datenvermeidung. Es wird soweit wie möglich auf die Erhebung von personenbezogenen Daten verzichtet.
                      </p>
                      <p className="mt-2 font-semibold text-gray-800">Umgang mit personenbezogenen Daten:</p>
                      <p>
                        Bei Ihrer Kontaktaufnahme und Auftragserteilung erheben wir personenbezogene Daten, die zur Vertragsdurchführung und zur Erfüllung unserer vertraglichen und vorvertraglichen Pflichten notwendig sind, sowie zur Direktwerbung. Die erhobenen Daten werden gelöscht, sobald sie für den Zweck ihrer Verarbeitung nicht mehr erforderlich sind, es sei denn, dass gesetzliche Aufbewahrungspflichten (z.B. steuer- und handelsrechtlich) entgegenstehen oder Sie zugestimmt haben.
                      </p>
                      <p className="mt-2 font-semibold text-gray-800">Weitergabe der Daten an Dritte:</p>
                      <p>
                        Eine Übermittlung an Dritte zu anderen als den aufgeführten Zwecken findet nicht statt. Soweit dies für die Durchführung des Vertrages mit Ihnen erforderlich ist, werden Daten an Lieferanten, Subunternehmer etc. weitergegeben.
                      </p>
                      <p className="mt-2 font-semibold text-gray-800">Sicherheitshinweis:</p>
                      <p>
                        Wir bemühen uns um sichere Aufbewahrung. Bei E-Mail-Kommunikation oder Online-Formularen kann die vollständige Datensicherheit nicht gewährleistet werden, so dass wir bei vertraulichen Informationen den Postweg empfehlen.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm mb-1">4) Ihre Rechte auf Auskunft, Berichtigung, Sperre, Löschung und Widerspruch</h4>
                      <p>
                        Auskunft: Sie können Auskunft nach Art. 15 DSGVO über verarbeitete Daten verlangen.<br />
                        Recht auf Berichtigung: Sie können nach Art. 16 DSGVO Berichtigung verlangen.<br />
                        Recht auf Löschung: Sie können die Löschung verlangen, sofern die Voraussetzungen nach Art. 17 DSGVO vorliegen.<br />
                        Recht auf Einschränkung der Verarbeitung: Sie können Einschränkung nach Art. 18 DSGVO verlangen.<br />
                        Recht auf Datenübertragbarkeit: Sie können Datenübertragbarkeit nach Art. 20 DSGVO verlangen.<br />
                        Widerruf: Sie können Einwilligungen jederzeit widerrufen.<br />
                        Aufsichtsbehörde: Sie haben ein Beschwerderecht beim zuständigen Landesdatenschutzbeauftragten.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm mb-1">5) Kontaktformular</h4>
                      <p>
                        Bei Nutzung des Kontaktformulars willigt der Besucher in die Verarbeitung der übermittelten Daten ein. Dies geschieht auf Basis der freiwilligen Einwilligung gem. Art. 6 Abs. 1 Satz 1 Buchst. a) DSGVO. Die erhobenen Daten werden automatisch gelöscht, sobald die Anfrage erledigt ist und keine Gründe für eine weitere Aufbewahrung vorliegen (z. B. anschließende Beauftragung unseres Unternehmens).
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm mb-1">6) Foto und Videoaufnahmen für firmenbezogene Werbezwecke</h4>
                      <p>
                        Der Auftraggeber (AG) erteilt mit der Auftragsvergabe dem Auftragnehmer die Erlaubnis, Fotos und Videoaufnahmen, Drohnenaufnahmen (zensiert) zu erstellen und diese als Werbung zu nutzen. Dies geschieht unter Berücksichtigung der gesetzlichen Bestimmungen. Es werden nur firmenzugehörige Personen eingebunden.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 text-sm mb-1">7) Kontaktdaten unseres Datenschutzbeauftragten (DSB)</h4>
                      <p>
                        Arkadius Landschaftsbau &amp; Planung<br />
                        Am Spiecker 12<br />
                        Oestertalstr. 29<br />
                        58840 Plettenberg<br />
                        Tel.: 015231720961<br />
                        E-Mail: arkadius.landschaftsbau@gmail.com<br />
                        Arkadius Stephan Cepak
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t flex justify-end flex-shrink-0">
                    <button 
                      onClick={() => setShowDatenschutz(false)} 
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Schließen
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Lightbox Modal */}
            {lightboxImage && (
              <div 
                className="fixed inset-0 z-[200] flex flex-col items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fadeIn"
                onClick={() => setLightboxImage(null)}
              >
                {/* Close Button */}
                <button 
                  onClick={() => setLightboxImage(null)} 
                  className="absolute top-6 right-6 p-2.5 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all duration-200 shadow-lg z-10 hover:scale-110 border border-white/10"
                >
                  <X size={24} />
                </button>

                {/* Main Content Area */}
                <div 
                  className="relative max-w-5xl w-full h-[80vh] flex items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img 
                    src={lightboxImage.src} 
                    alt={`${lightboxImage.title} (${lightboxImage.type})`} 
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Caption Indicator */}
                <div 
                  className="mt-6 text-center text-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  <h4 className="font-display font-semibold text-lg">{lightboxImage.title}</h4>
                  <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest font-mono">
                    <span className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold ${
                      lightboxImage.type === 'Vorher' ? 'bg-black/60 border border-gray-700 text-gray-300' : 'bg-[var(--p-primary)] text-white'
                    }`}>
                      {lightboxImage.type}
                    </span>
                  </p>
                </div>
              </div>
            )}



          </div>

        </div>

      </div>

    </div>
  );
}
