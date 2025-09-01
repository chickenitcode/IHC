import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Heart, Users, Target, Star, Mail, Phone, MapPin, Facebook } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { submitToGoogleSheets, testGoogleAppsScript } from './utils/googleForm';

// Analytics stub
const track = (eventName: string, payload?: any) => {
  console.log('Analytics event:', eventName, payload);
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeInDown = {
  hidden: { opacity: 0, y: -30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { 
    y: -6, 
    scale: 1.02,
    transition: { duration: 0.3, ease: "easeInOut" }
  }
};

// Function to map activity index to image filename
const getActivityImageName = (index: number): string => {
  const imageMap = [
    'buoi-toi-yeu-thuong-min.png',    // Buổi tối yêu thương - ảnh mới
    'giai-dieu-chua-lanh-min.jpg',
    'vui-cung-anh-trang-min.jpg',
    'chao-don-tan-sinh-vien-min.jpg',
    'tap-huan-hoat-dong-thanh-vien-min.jpg',
    'ngay-hoi-clb-doi-nhom-dhqg-min.jpg',
    'khong-gian-chua-lanh-20-11-min.jpg',
    'sinh-vien-va-ngay-hoi-quoc-phong-toan-dan-min.jpg',
    'dance-of-connection-min.jpg',
    'dai-hoi-thanh-vien-cau-lac-bo-min.jpg',
    'xuan-tinh-nguyen-min.jpg',
    'sac-mau-cam-xuc-min.jpg',
    'thien-hoc-duong-min.jpg',
    'thien-ben-suoi-min.png',
    'chuong-trinh-vi-tre-em-vung-cao-min.png',
    'thi-thu-ielts-min.png',          // Thi thử IELTS - ảnh mới
    'tat-nien-min.jpg',
    'ngon-lua-tri-an-min.png',        // Ngọn lửa tri ân - ảnh mới
    'quoc-te-phu-nu-min.jpg',
    'goc-chia-se-min.jpg'
  ];
  
  return imageMap[index] || 'buoi-toi-yeu-thuong-min.png'; // fallback to first image
};

// Function to map featured event index to image filename
const getFeaturedEventImageName = (index: number): string => {
  const featuredImageMap = [
    'sac-mau-cam-xuc-1-min.jpg',    // Không gian chữa lành - Sắc màu cảm xúc
    'thien-hoc-duong-1-min.jpg',    // Workshop: Thiền Học Đường
    'xuan-tinh-nguyen-1-min.jpg'    // Xuân Tình nguyện – Đội hình Trái tim yêu thương
  ];
  
  return featuredImageMap[index] || 'sac-mau-cam-xuc-1-min.jpg'; // fallback to first image
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -150]);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
      setShowBackToTop(scrollPosition > 300);
      
      // Update active section
      const sections = document.querySelectorAll('section[id]');
      const scrollPos = scrollPosition + 100;
      
      sections.forEach((section) => {
        const element = section as HTMLElement;
        if (element.offsetTop <= scrollPos && element.offsetTop + element.offsetHeight > scrollPos) {
          setActiveSection(element.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
    track('navigation_click', { section: sectionId });
  };

  // Form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData);
    
    // Track form submission
    track('form_submit', data);
    
    try {
      // Submit to Google Sheets
      const result = await submitToGoogleSheets(data as any);
      
      if (result.success) {
        alert(result.message);
        // Reset form
        (e.target as HTMLFormElement).reset();
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Có lỗi xảy ra, vui lòng thử lại!');
    }
  };

  return (
    <div className="min-h-screen bg-white text-text">
      {/* Header */}
      <motion.header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              {/* Logo Hội sinh viên */}
              <img 
                src="/assets/images/logo/logo-hsv.png" 
                alt="Hội Sinh Viên Việt Nam Logo" 
                className="h-10 w-10 object-cover rounded-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiMxOTc2RDIiLz4KPHN2ZyB4PSI4IiB5PSI4IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDkuNzRMMTIgMTZMMTAuOTEgOS43NEw0IDlMMTAuOTEgOC4yNkwxMiAyeiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cjwvc3ZnPgo=';
                }}
              />
              {/* Logo CLB */}
              <img 
                src="/assets/images/logo/logo.png" 
                alt="CLB Healing IHC Logo" 
                className="h-10 w-10 object-cover rounded-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiNGMjhCNzQiLz4KPHN2ZyB4PSI4IiB5PSI4IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwLjg0IDQuNjFhNS41IDUuNSAwIDAgMC03Ljc4IDBMMTIgNS42N2wtMS4wNi0xLjA2YTUuNSA1LjUgMCAwIDAtNy43OCA3Ljc4bDEuMDYgMS4wNkwxMiAyMS4yM2w3Ljc4LTcuNzggMS4wNi0xLjA2YTUuNSA1LjUgMCAwIDAgMC03Ljc4eiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cjwvc3ZnPgo=';
                }}
              />
              <span className="text-xl font-bold text-deep">CLB Healing IHC</span>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {[
                ['Giới thiệu', 'about'],
                ['Hoạt động', 'activities'],
                ['Lợi ích', 'benefits'],
                ['Sự kiện', 'events'],
                ['Đội ngũ', 'team'],
                ['Tham gia', 'join'],
                ['Liên hệ', 'contact']
              ].map(([label, id]) => (
                <motion.button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-sm font-medium transition-all duration-200 relative ${
                    activeSection === id ? 'text-primary' : 'text-text hover:text-primary'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {label}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: activeSection === id ? '100%' : 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                  />
                </motion.button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <motion.button
                onClick={() => scrollToSection('join')}
                className="hidden lg:block bg-accent text-white px-6 py-2 rounded-2xl font-medium transition-all duration-300"
                whileHover={{ scale: 1.05, backgroundColor: '#D85A3F' }}
                whileTap={{ scale: 0.95 }}
              >
                Tham gia ngay
              </motion.button>
              
              {/* Mobile menu button */}
              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-text hover:text-primary transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-sm border-t border-neutral shadow-lg"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <div className="container mx-auto px-4 py-6">
                  <motion.div 
                    className="flex flex-col space-y-4"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                    {[
                      ['Giới thiệu', 'about'],
                      ['Hoạt động', 'activities'],
                      ['Lợi ích', 'benefits'],
                      ['Sự kiện', 'events'],
                      ['Đội ngũ', 'team'],
                      ['Tham gia', 'join'],
                      ['Liên hệ', 'contact']
                    ].map(([label, id]) => (
                      <motion.button
                        key={id}
                        onClick={() => scrollToSection(id)}
                        className="text-left text-text hover:text-primary transition-colors font-medium"
                        variants={fadeInUp}
                        whileHover={{ x: 10 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {label}
                      </motion.button>
                    ))}
                    <motion.button
                      onClick={() => scrollToSection('join')}
                      className="bg-accent text-white px-6 py-3 rounded-2xl font-medium transition-all duration-300 w-full"
                      variants={fadeInUp}
                      whileHover={{ scale: 1.02, backgroundColor: '#D85A3F' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Tham gia ngay
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/images/hero/hero.png" 
            alt="CLB Healing IHC Hero Background" 
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.parentElement!.style.background = 'linear-gradient(to bottom right, rgba(241, 118, 84, 0.12), rgba(156, 163, 175, 0.2), rgba(34, 197, 94, 0.12))';
            }}
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <motion.div 
          className="container mx-auto px-4 py-20 text-center relative z-10"
          style={{ y: heroY }}
        >
          <motion.div 
            className="max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Main Title */}
            <motion.div 
              className="bg-white/30 backdrop-blur-sm rounded-2xl px-6 py-3 mb-4 shadow-sm inline-block"
              variants={fadeInDown}
            >
              <motion.h1 
                className="text-5xl md:text-7xl font-bold text-deep leading-tight"
              >
                CLB Healing IHC
              </motion.h1>
            </motion.div>

            {/* Organization Info */}
            <motion.div 
              className="bg-white/30 backdrop-blur-sm rounded-2xl px-4 py-2 mb-8 shadow-sm inline-block max-w-2xl"
              variants={fadeInDown}
            >
              <motion.p 
                className="text-sm font-semibold text-text/80 text-center"
              >
                Trực thuộc Hội Sinh Viên Việt Nam Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
              </motion.p>
            </motion.div>
            
            {/* Tagline */}
            <motion.div 
              className="bg-white/30 backdrop-blur-sm rounded-2xl px-5 py-2 mb-4 shadow-sm inline-block"
              variants={fadeInDown}
            >
              <motion.p 
                className="text-xl md:text-2xl text-text/80 font-medium"
              >
                Tĩnh lặng để lắng nghe, kết nối để chữa lành
              </motion.p>
            </motion.div>

            {/* Quote */}
            <motion.div 
              className="bg-white/30 backdrop-blur-sm rounded-2xl px-4 py-2 mb-12 shadow-sm inline-block max-w-lg"
              variants={fadeInDown}
            >
              <motion.p 
                className="text-sm text-text/70 italic"
              >
                "Chúng ta không cần phải trở thành ai khác, chỉ cần là chính mình."
              </motion.p>
            </motion.div>
            
            {/* Action Button - Only show on mobile */}
            <motion.div 
              className="flex justify-center lg:hidden"
              variants={fadeInUp}
            >
              <motion.button
                onClick={() => scrollToSection('join')}
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-3xl font-semibold shadow-lg flex items-center justify-center gap-2 transition-all duration-300 border border-white/30"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                Tham gia ngay
                <ChevronRight size={20} />
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-bg-soft">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-deep text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Giới thiệu
          </motion.h2>
          
          {/* Zig-zag layout for Mission and Vision */}
          <div className="space-y-16 mb-16">
            {/* Row 1: Mission - Text Left, Image Right */}
            <motion.div 
              className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Text Card */}
              <motion.article 
                className="order-2 lg:order-1 bg-white p-8 rounded-2xl shadow-lg ring-1 ring-gray-200/50"
                variants={cardHover}
                initial="rest"
                whileHover="hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">❤️</span>
                  <h3 className="text-xl font-bold text-deep">Sứ mệnh</h3>
                </div>
                <p className="text-text/80 leading-relaxed">
                  CLB Healing IHC ra đời với khát vọng mang thiền, chữa lành và tâm lý học đường đến gần hơn với sinh viên. Chúng tôi tạo ra một không gian an toàn, nơi mỗi người có thể lắng nghe chính mình, kết nối với người khác và tìm thấy sự bình an giữa nhịp sống hiện đại.
                </p>
              </motion.article>
              
              {/* Image */}
              <motion.div 
                className="order-1 lg:order-2"
                variants={fadeInUp}
              >
                <img 
                  src="/assets/images/about/tam-nhin-min.png" 
                  alt="Tầm nhìn CLB Healing IHC - Hệ sinh thái Thiền - chữa lành trong môi trường đại học"
                  className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-lg ring-2 ring-primary/20"
                />
              </motion.div>
            </motion.div>

            {/* Row 2: Vision - Image Left, Text Right */}
            <motion.div 
              className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Image */}
              <motion.div 
                className="order-1 lg:order-1"
                variants={fadeInUp}
              >
                <img 
                  src="/assets/images/about/su-menh-min.png" 
                  alt="Sứ mệnh CLB Healing IHC - Không gian thiền và chữa lành cho sinh viên"
                  className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-lg ring-2 ring-secondary/20"
                />
              </motion.div>
              
              {/* Text Card */}
              <motion.article 
                className="order-2 lg:order-2 bg-white p-8 rounded-2xl shadow-lg ring-1 ring-gray-200/50"
                variants={cardHover}
                initial="rest"
                whileHover="hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">🎯</span>
                  <h3 className="text-xl font-bold text-deep">Tầm nhìn</h3>
                </div>
                <p className="text-text/80 leading-relaxed">
                  Trở thành hệ sinh thái Thiền – Chữa lành đầu tiên trong môi trường đại học tại Việt Nam, nơi sinh viên không chỉ học tập mà còn được chăm sóc về tinh thần, nuôi dưỡng lòng trắc ẩn và xây dựng một cộng đồng hạnh phúc, lành mạnh.
                </p>
              </motion.article>
            </motion.div>
          </div>

          {/* Core Values */}
          <div className="mb-12">
            <motion.h3 
              className="text-2xl font-bold text-deep text-center mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              Giá trị cốt lõi
            </motion.h3>
            <motion.div 
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {[
                { title: 'An yên', desc: 'Tôn trọng nhịp sống và cảm xúc cá nhân' },
                { title: 'Chân thành', desc: 'Tạo nên một cộng đồng gắn kết, không phán xét' },
                { title: 'Lan tỏa', desc: 'Mang những giá trị của thiền và chữa lành đến thế hệ trẻ' },
                { title: 'Phát triển', desc: 'Khơi mở tiềm năng bản thân thông qua trải nghiệm, chia sẻ và phụng sự' }
              ].map((value, index) => (
                <motion.div 
                  key={index} 
                  className="bg-white p-6 rounded-2xl shadow-lg text-center transition-all duration-300"
                  variants={fadeInUp}
                  whileHover={{ 
                    y: -6, 
                    scale: 1.02,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Star className="text-white" size={24} />
                  </motion.div>
                  <h4 className="text-lg font-bold text-deep mb-2">{value.title}</h4>
                  <p className="text-sm text-text/80">{value.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Target Audience */}
          <motion.div 
            className="bg-white p-8 rounded-2xl shadow-lg mx-auto max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            whileHover={{ 
              y: -6,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
          >
            <h3 className="text-xl font-bold text-deep mb-4 flex items-center justify-center gap-3">
              <Users className="text-accent" size={24} />
              Đối tượng
            </h3>
            <ul className="text-text/80 space-y-2 text-center">
              <li>• Sinh viên muốn giảm căng thẳng</li>
              <li>• Bạn trẻ yêu thích Thiền, tâm lý, chữa lành, thần học và phát triển bản thân</li>
              <li>• Người tìm kiếm cộng đồng an toàn, thấu hiểu</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-deep text-center mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Hoạt động chính
          </motion.h2>
          <motion.p 
            className="text-center text-text/80 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Tình nguyện & Thiền học
          </motion.p>
          
          <motion.div 
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              'Bữa tối yêu thương',
              'Workshop: Giai điệu chữa lành',
              'Vui Cùng Ánh Trăng',
              'Ngày hội chào đón tân sinh viên 2024',
              'Tập huấn hoạt động Thành viên',
              'Gian hàng ngày hội CLB Đội nhóm ĐHQG',
              'Không gian chữa lành - 20/11',
              'Giao lưu "Sinh viên và Ngày hội quốc phòng toàn dân"',
              'Dance of connection',
              'Đại hội thành viên IHC 2025–2028',
              'Xuân Tình nguyện – Đội hình Trái tim yêu thương',
              'Không gian chữa lành - Sắc màu cảm xúc',
              'Thiền học đường - Không gian chữa lành',
              'Thiền bên suối - Kết nối với thiên nhiên',
              'Chương trình vì trẻ em vùng cao',
              'Thi thử IELTS - Hỗ trợ học tập',
              'Tất niên - Tổng kết năm học',
              'Ngọn lửa tri ân',
              'Quốc tế phụ nữ - Vinh danh phái đẹp',
              'Góc chia sẻ - Không gian tâm sự'
            ].map((activity, index) => (
              <motion.div 
                key={index} 
                className="bg-bg-soft rounded-2xl overflow-hidden shadow-lg transition-all duration-300"
                variants={fadeInUp}
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <img 
                    src={`/assets/images/activities/${getActivityImageName(index)}`}
                    alt={activity}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center"><div class="text-primary"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></div></div>`;
                    }}
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-deep text-sm leading-tight">{activity}</h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-bg-soft">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-deep text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Lợi ích khi tham gia
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div 
              className="bg-white p-8 rounded-2xl shadow-lg"
              variants={fadeInUp}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <h3 className="text-2xl font-bold text-deep mb-6 text-center">Kỹ năng</h3>
              <ul className="space-y-4">
                {[
                  'Quản lý cảm xúc & giảm căng thẳng (Thiền, chánh niệm, trị liệu)',
                  'Kỹ năng mềm (giao tiếp, teamwork, tổ chức sự kiện, đối ngoại)',
                  'Lãnh đạo & quản trị bản thân',
                  'Sáng tạo & tự tin qua dự án cộng đồng, workshop, nghệ thuật'
                ].map((skill, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <motion.div 
                      className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="text-text/80">{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              className="bg-white p-8 rounded-2xl shadow-lg"
              variants={fadeInUp}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <h3 className="text-2xl font-bold text-deep mb-6 text-center">Cơ hội</h3>
              <ul className="space-y-4">
                {[
                  'Tham gia workshop & khóa Thiền chuyên sâu',
                  'Kết nối anh, chị, thầy, cô, chuyên gia về thiền, tâm lý, sức khỏe tinh thần',
                  'Trải nghiệm tình nguyện, thiện nguyện',
                  'Trở thành nòng cốt, đóng góp ý tưởng',
                  'Ghi dấu bằng hoạt động khác biệt'
                ].map((opportunity, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <motion.div 
                      className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="text-text/80">{opportunity}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-deep text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Sự kiện nổi bật
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-3 gap-8 mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                title: 'Không gian chữa lành - Sắc màu cảm xúc',
                date: '15/02/2025',
                location: 'Campus KHTN'
              },
              {
                title: 'Workshop: Thiền Học Đường',
                date: '20/04/2025',
                location: 'Campus IHC'
              },
              {
                title: 'Xuân Tình nguyện – Đội hình Trái tim yêu thương',
                date: '06/01/2025',
                location: 'Nhà Bè - TP.HCM'
              }
            ].map((event, index) => (
              <motion.div 
                key={index} 
                className="bg-bg-soft rounded-2xl overflow-hidden shadow-lg transition-all duration-300"
                variants={fadeInUp}
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <motion.div 
                  className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={`/assets/images/activities/${getFeaturedEventImageName(index)}`}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center"><div class="text-primary"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></div></div>`;
                    }}
                  />
                </motion.div>
                <div className="p-6">
                  <h4 className="font-bold text-deep mb-2">{event.title}</h4>
                  <p className="text-sm text-text/60 mb-1">{event.date}</p>
                  <p className="text-sm text-text/60 mb-4">{event.location}</p>
                  <motion.button 
                    className="text-primary font-medium text-sm transition-colors duration-200"
                    whileHover={{ x: 5, color: '#D85A3F' }}
                  >
                    Tìm hiểu thêm →
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <motion.button
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-white px-8 py-4 rounded-2xl font-semibold shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05, backgroundColor: '#E67355' }}
              whileTap={{ scale: 0.95 }}
            >
              Đăng ký tham gia
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-bg-soft">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-deep text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Đội ngũ
          </motion.h2>
          
          <motion.div 
            className="space-y-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Row 1: Trưởng ban chuyên môn, Chủ nhiệm, Phó chủ nhiệm */}
            <motion.div 
              className="grid sm:grid-cols-3 gap-8 justify-items-center"
              variants={fadeInUp}
            >
              {/* Trưởng ban chuyên môn */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-lg text-center transition-all duration-300 w-full max-w-sm order-3 md:order-1"
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <motion.div 
                  className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src="/assets/images/team/3.png" 
                    alt="Trưởng ban chuyên môn CLB Healing IHC"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = document.createElement('span');
                      fallback.className = 'text-white font-bold text-2xl';
                      fallback.textContent = 'H';
                      target.parentNode?.appendChild(fallback);
                    }}
                  />
                </motion.div>
                <h4 className="font-bold text-deep mb-2 text-lg">Ngô Hoàng Gia Huy</h4>
                <div className="space-y-1">
                  <p className="text-sm text-text/60 font-medium">Trưởng ban chuyên môn ZenX</p>
                  <p className="text-xs text-text/50">Thành viên ban chủ nhiệm</p>
                  <p className="text-xs text-text/50">2006 • Khoa Sinh học - Công nghệ sinh học</p>
                  <p className="text-xs text-text/60 italic">Thực hiện, giám sát và phát triển các hoạt động chuyên môn</p>
                </div>
              </motion.div>

              {/* Chủ nhiệm */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-lg text-center transition-all duration-300 w-full max-w-sm order-1 md:order-2"
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <motion.div 
                  className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src="/assets/images/team/1.png" 
                    alt="Chủ nhiệm CLB Healing IHC"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = document.createElement('span');
                      fallback.className = 'text-white font-bold text-2xl';
                      fallback.textContent = 'G';
                      target.parentNode?.appendChild(fallback);
                    }}
                  />
                </motion.div>
                <h4 className="font-bold text-deep mb-2 text-lg">Mai Tấn Giáp</h4>
                <div className="space-y-1">
                  <p className="text-sm text-text/60 font-medium">Nhà sáng lập - Chủ nhiệm Câu lạc bộ</p>
                  <p className="text-xs text-text/50">2004 • Khoa Công nghệ thông tin</p>
                  <p className="text-xs text-text/60 italic">Vai trò trung tâm điều hành, định hướng hoạt động và định hình câu lạc bộ</p>
                </div>
              </motion.div>

              {/* Phó chủ nhiệm */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-lg text-center transition-all duration-300 w-full max-w-sm order-2 md:order-3"
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <motion.div 
                  className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src="/assets/images/team/2.png" 
                    alt="Phó chủ nhiệm CLB Healing IHC"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = document.createElement('span');
                      fallback.className = 'text-white font-bold text-2xl';
                      fallback.textContent = 'H';
                      target.parentNode?.appendChild(fallback);
                    }}
                  />
                </motion.div>
                <h4 className="font-bold text-deep mb-2 text-lg">Nguyễn Hữu Gia Hưng</h4>
                <div className="space-y-1">
                  <p className="text-sm text-text/60 font-medium">Đồng sáng lập - Phó chủ nhiệm Câu lạc bộ</p>
                  <p className="text-xs text-text/50">2004 • Khoa Công nghệ thông tin</p>
                  <p className="text-xs text-text/60 italic">Hỗ trợ mọi hoạt động, giám sát và lan tỏa hình ảnh Câu lạc bộ</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Row 2: Thành viên 4 và 5 */}
            <motion.div 
              className="grid sm:grid-cols-2 gap-8 justify-items-center max-w-2xl mx-auto"
              variants={fadeInUp}
            >
              {/* Thành viên 4 */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-lg text-center transition-all duration-300 w-full max-w-sm order-4"
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src="/assets/images/team/4.png" 
                    alt="Thành viên CLB Healing IHC"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = document.createElement('span');
                      fallback.className = 'text-white font-bold text-xl';
                      fallback.textContent = 'H';
                      target.parentNode?.appendChild(fallback);
                    }}
                  />
                </motion.div>
                <h4 className="font-bold text-deep mb-2">Nguyễn Thị Thu Hiền</h4>
                <div className="space-y-1">
                  <p className="text-sm text-text/60">Thành viên Ban chủ nhiệm</p>
                  <p className="text-xs text-text/50">2006 • Khoa Toán - Tin học</p>
                  <p className="text-xs text-text/60 italic">Trực tiếp tổ chức, giám sát hoạt động, chịu trách nhiệm các ấn phẩm truyền thông</p>
                </div>
              </motion.div>

              {/* Thành viên 5 */}
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-lg text-center transition-all duration-300 w-full max-w-sm order-5"
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src="/assets/images/team/5.png" 
                    alt="Thành viên CLB Healing IHC"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = document.createElement('span');
                      fallback.className = 'text-white font-bold text-xl';
                      fallback.textContent = 'H';
                      target.parentNode?.appendChild(fallback);
                    }}
                  />
                </motion.div>
                <h4 className="font-bold text-deep mb-2">Đặng Trần Nhã Hân</h4>
                <div className="space-y-1">
                  <p className="text-sm text-text/60">Thành viên Ban chủ nhiệm</p>
                  <p className="text-xs text-text/50">2006 • Khoa Địa chất</p>
                  <p className="text-xs text-text/60 italic">Thực hiện công tác truyền thông, hỗ trợ các hoạt động chuyên môn, quan sát tình hình dư luận</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-deep mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Tham gia CLB Healing IHC
          </motion.h2>
          <motion.p 
            className="text-xl text-text/80 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hãy cùng chúng tôi tạo nên một cộng đồng chữa lành, nơi mỗi người đều có thể tìm thấy sự bình an và kết nối chân thật.
          </motion.p>
          
          <motion.div 
            className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ 
              y: -6,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information - Row 1 */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <label htmlFor="fullName" className="block text-sm font-medium text-deep mb-2">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    placeholder="Nhập họ và tên đầy đủ"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <label htmlFor="school" className="block text-sm font-medium text-deep mb-2">
                    Tên trường *
                  </label>
                  <input
                    type="text"
                    id="school"
                    name="school"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    placeholder="Ví dụ: Đại học Khoa học Tự nhiên"
                  />
                </motion.div>
              </div>

              {/* Academic Information - Row 2 */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <label htmlFor="faculty" className="block text-sm font-medium text-deep mb-2">
                    Khoa *
                  </label>
                  <input
                    type="text"
                    id="faculty"
                    name="faculty"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    placeholder="Ví dụ: Khoa Công nghệ Thông tin"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.25 }}
                >
                  <label htmlFor="studentId" className="block text-sm font-medium text-deep mb-2">
                    Mã số sinh viên *
                  </label>
                  <input
                    type="text"
                    id="studentId"
                    name="studentId"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    placeholder="Ví dụ: 22xxxxxx"
                  />
                </motion.div>
              </div>

              {/* Contact Information - Row 3 */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <label htmlFor="phone" className="block text-sm font-medium text-deep mb-2">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    placeholder="Ví dụ: 0123456789"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.35 }}
                >
                  <label htmlFor="email" className="block text-sm font-medium text-deep mb-2">
                    Email liên hệ *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    placeholder="your.email@example.com"
                  />
                </motion.div>
              </div>

              {/* Social Media - Row 4 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <label htmlFor="facebook" className="block text-sm font-medium text-deep mb-2">
                  Link Facebook cá nhân
                </label>
                <input
                  type="url"
                  id="facebook"
                  name="facebook"
                  className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                  placeholder="https://facebook.com/your-profile"
                />
              </motion.div>

              {/* Personal Details - Row 5 */}
              <div className="grid md:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.45 }}
                >
                  <label className="block text-sm font-medium text-deep mb-3">
                    Giới tính
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="nam"
                        className="mr-2 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-text/80">Nam</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="nu"
                        className="mr-2 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-text/80">Nữ</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="khac"
                        className="mr-2 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-text/80">Khác</span>
                    </label>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <label htmlFor="birthDate" className="block text-sm font-medium text-deep mb-2">
                    Ngày tháng năm sinh
                  </label>
                  <input
                    type="date"
                    id="birthDate"
                    name="birthDate"
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.55 }}
                >
                  <label htmlFor="hometown" className="block text-sm font-medium text-deep mb-2">
                    Quê quán
                  </label>
                  <input
                    type="text"
                    id="hometown"
                    name="hometown"
                    className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                    placeholder="Ví dụ: TP. Hồ Chí Minh"
                  />
                </motion.div>
              </div>

              {/* Self Introduction - Row 6 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <label htmlFor="selfIntro" className="block text-sm font-medium text-deep mb-2">
                  Giới thiệu về bản thân *
                </label>
                <textarea
                  id="selfIntro"
                  name="selfIntro"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none"
                  placeholder="Viết đôi dòng giới thiệu về bản thân, sở thích, và những điều bạn quan tâm..."
                />
              </motion.div>

              {/* Motivation - Row 7 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.65 }}
              >
                <label htmlFor="motivation" className="block text-sm font-medium text-deep mb-2">
                  Vì sao bạn muốn tham gia vào Câu lạc bộ? *
                </label>
                <textarea
                  id="motivation"
                  name="motivation"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none"
                  placeholder="Chia sẻ lý do và động lực tham gia CLB Healing IHC..."
                />
              </motion.div>

              {/* Leadership Interest - Row 8 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.7 }}
              >
                <label className="block text-sm font-medium text-deep mb-3">
                  Bạn có muốn tham gia vào ban điều hành hay cộng tác viên ban điều hành không?
                </label>
                <div className="space-y-3">
                  <label className="flex items-start">
                    <input
                      type="radio"
                      name="leadership"
                      value="ban-dieu-hanh"
                      className="mr-3 mt-1 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-text/80">Có, tôi muốn tham gia Ban điều hành</span>
                  </label>
                  <label className="flex items-start">
                    <input
                      type="radio"
                      name="leadership"
                      value="cong-tac-vien"
                      className="mr-3 mt-1 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-text/80">Có, tôi muốn tham gia Cộng tác viên Ban điều hành</span>
                  </label>
                  <label className="flex items-start">
                    <input
                      type="radio"
                      name="leadership"
                      value="thanh-vien"
                      className="mr-3 mt-1 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-text/80">Chưa, tôi muốn tham gia như thành viên</span>
                  </label>
                </div>
              </motion.div>

              {/* Interview Location - Row 9 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.75 }}
              >
                <label htmlFor="interviewLocation" className="block text-sm font-medium text-deep mb-2">
                  Cơ sở đăng ký phỏng vấn *
                </label>
                <select
                  id="interviewLocation"
                  name="interviewLocation"
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 bg-white"
                >
                  <option value="">Chọn cơ sở phỏng vấn</option>
                  <option value="linh-trung">Linh Trung</option>
                  <option value="nguyen-van-cu">Nguyễn Văn Cừ</option>
                  <option value="online">Online</option>
                </select>
              </motion.div>
              
              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full bg-accent text-white px-8 py-4 rounded-2xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent/50"
                whileHover={{ scale: 1.05, backgroundColor: '#D85A3F' }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.8 }}
              >
                Đăng ký tham gia ngay
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-deep text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Liên hệ
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div 
              className="bg-bg-soft rounded-2xl p-6 text-center transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <Mail className="text-primary mx-auto mb-4" size={32} />
              </motion.div>
              <h4 className="font-bold text-deep mb-2">Email</h4>
              <a 
                href="mailto:clb.chualanh.ihc.khtn@gmail.com"
                className="text-text/80 hover:text-primary transition-colors text-sm break-all"
              >
                clb.chualanh.ihc.khtn@gmail.com
              </a>
            </motion.div>
            
            <motion.div 
              className="bg-bg-soft rounded-2xl p-6 text-center transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Facebook className="text-secondary mx-auto mb-4" size={32} />
              </motion.div>
              <h4 className="font-bold text-deep mb-2">Fanpage</h4>
              <a 
                href="https://www.facebook.com/chualanhIHC/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text/80 hover:text-secondary transition-colors text-sm"
              >
                @chualanhIHC
              </a>
            </motion.div>
            
            <motion.div 
              className="bg-bg-soft rounded-2xl p-6 text-center transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <Phone className="text-accent mx-auto mb-4" size={32} />
              </motion.div>
              <h4 className="font-bold text-deep mb-2">Số điện thoại</h4>
              <a 
                href="tel:0949630549"
                className="text-text/80 hover:text-accent transition-colors text-sm"
              >
                0788746899
              </a>
              <p className="text-xs text-text/60 mt-1">(Mai Tấn Giáp)</p>
            </motion.div>
            
            <motion.div 
              className="bg-bg-soft rounded-2xl p-6 text-center transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: -10 }}
                transition={{ duration: 0.3 }}
              >
                <MapPin className="text-deep mx-auto mb-4" size={32} />
              </motion.div>
              <h4 className="font-bold text-deep mb-2">Địa chỉ</h4>
              <p className="text-text/80 text-sm">
                227, Nguyễn Văn Cừ, phường Chợ Quán
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="bg-deep text-white py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3 mb-4 md:mb-0"
              whileHover={{ scale: 1.05 }}
            >
              {/* Logo Hội sinh viên */}
              <img 
                src="/assets/images/logo/logo-hsv.png" 
                alt="Hội Sinh Viên Việt Nam Logo" 
                className="h-8 w-8 object-cover rounded-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiMxOTc2RDIiLz4KPHN2ZyB4PSI0IiB5PSI0IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDkuNzRMMTIgMTZMMTAuOTEgOS43NEw0IDlMMTAuOTEgOC4yNkwxMiAyeiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cjwvc3ZnPgo=';
                }}
              />
              {/* Logo CLB */}
              <img 
                src="/assets/images/logo/logo.png" 
                alt="CLB Healing IHC Logo" 
                className="h-8 w-8 object-cover rounded-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiNGMjhCNzQiLz4KPHN2ZyB4PSI0IiB5PSI0IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwLjg0IDQuNjFhNS41IDUuNSAwIDAgMC03Ljc4IDBMMTIgNS42N2wtMS4wNi0xLjA2YTUuNSA1LjUgMCAwIDAtNy43OCA3Ljc4bDEuMDYgMS4wNkwxMiAyMS4yM2w3Ljc4LTcuNzggMS4wNi0xLjA2YTUuNSA1LjUgMCAwIDAgMC03Ljc4eiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cjwvc3ZnPgo=';
                }}
              />
              <span className="font-bold">CLB Healing IHC</span>
            </motion.div>
            
            <div className="flex flex-wrap items-center gap-6 text-sm">
              {[
                ['Giới thiệu', 'about'],
                ['Hoạt động', 'activities'],
                ['Lợi ích', 'benefits'],
                ['Liên hệ', 'contact']
              ].map(([label, id]) => (
                <motion.button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="text-white/80 hover:text-white transition-colors duration-200 relative"
                  whileHover={{ y: -2 }}
                >
                  {label}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-white"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                  />
                </motion.button>
              ))}
            </div>
          </div>
          
          <motion.div 
            className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p>&copy; 2025 CLB Healing IHC. Tất cả quyền được bảo lưu.</p>
          </motion.div>
        </div>
      </motion.footer>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-accent text-white rounded-full shadow-lg z-40 flex items-center justify-center transition-all duration-300"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1, backgroundColor: '#D85A3F' }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;