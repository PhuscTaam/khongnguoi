import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  CheckCircle2, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight, 
  Menu, 
  X,
  Globe,
  Award,
  Clock,
  Building2,
  FileText,
  CreditCard,
  PieChart
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const ConsultationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // URL của Google Apps Script (Người dùng cần thay thế bằng URL thật)
    // Hướng dẫn: Tạo Google Sheet -> Extensions -> Apps Script -> Dán code xử lý POST -> Deploy làm Web App
    //const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz_placeholder/exec'; 
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx7rys8rvXS4k_ur4Y5HCEnAGNMlTX6tZq71sMQuFK-DbPgfL43gVTprXT0aT8yHzajkA/exec'; 
    
    try {
      // Sử dụng mode: 'no-cors' để tránh lỗi CORS với Google Apps Script
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      setStatus('success');
      setTimeout(() => {
        onClose();
        setStatus('idle');
        setFormData({ name: '', phone: '', email: '' });
      }, 2500);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-brand-paper w-full max-w-md rounded-3xl p-8 shadow-2xl relative text-brand-dark"
            onClick={e => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-brand-dark/40 hover:text-brand-dark transition-colors">
              <X size={24} />
            </button>
            
            <h3 className="text-3xl font-serif mb-2">Đăng ký tư vấn</h3>
            <p className="text-brand-dark/60 mb-8">Để lại thông tin, chúng tôi sẽ liên hệ lại trong vòng 24h.</p>
            
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <p className="font-bold text-xl">Gửi thành công!</p>
                <p className="text-brand-dark/60">Cảm ơn bạn đã quan tâm.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Họ và tên</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-brand-dark/5 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-gold outline-none"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số điện thoại</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="0901234567"
                    className="w-full bg-brand-dark/5 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-gold outline-none"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="email@example.com"
                    className="w-full bg-brand-dark/5 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-gold outline-none"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <button 
                  disabled={status === 'loading'}
                  className="w-full luxury-button-primary py-4 mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Đang gửi...
                    </>
                  ) : 'Gửi yêu cầu'}
                </button>
                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center mt-2">Có lỗi xảy ra, vui lòng thử lại sau.</p>
                )}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const HotlineModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-brand-paper w-full max-w-sm rounded-3xl p-8 shadow-2xl relative text-brand-dark text-center"
            onClick={e => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-brand-dark/40 hover:text-brand-dark transition-colors">
              <X size={24} />
            </button>
            
            <h3 className="text-2xl font-serif mb-6">Liên hệ Hotline</h3>
            
            <div className="bg-brand-dark/5 rounded-2xl p-6 mb-6">
              <p className="text-sm text-brand-dark/60 mb-2 uppercase tracking-widest font-bold">Số điện thoại</p>
              <a href="tel:0865356903" className="text-3xl font-bold text-brand-dark hover:text-brand-gold transition-colors">
                0865356903
              </a>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-brand-dark/60 uppercase tracking-widest font-bold">Quét mã Zalo</p>
              <div className="bg-white p-4 rounded-2xl shadow-inner inline-block border border-brand-dark/5">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://zalo.me/0865356903" 
                  alt="Zalo QR Code" 
                  className="w-48 h-48 mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-brand-dark/40 italic">Nhấn vào số điện thoại để gọi ngay hoặc quét mã để nhắn tin Zalo</p>
            </div>
            
            <button 
              onClick={onClose}
              className="w-full luxury-button-outline py-4 mt-8"
            >
              Đóng
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Logo = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={cn("w-10 h-10", className)}
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="48" className="fill-brand-dark" />
    <path 
      d="M35 30C35 30 30 40 30 55C30 70 40 75 45 75C50 75 55 70 55 55C55 40 50 30 35 30Z" 
      className="stroke-brand-paper" 
      strokeWidth="3"
    />
    <circle cx="65" cy="40" r="6" className="fill-blue-500" />
    <circle cx="75" cy="55" r="6" className="fill-blue-500" />
    <circle cx="65" cy="70" r="6" className="fill-brand-paper" />
    <line x1="50" y1="55" x2="65" y2="40" className="stroke-brand-paper" strokeWidth="2" />
    <line x1="50" y1="55" x2="75" y2="55" className="stroke-brand-paper" strokeWidth="2" />
    <line x1="50" y1="55" x2="65" y2="70" className="stroke-brand-paper" strokeWidth="2" />
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Giải pháp', href: '#solutions' },
    { name: 'Tính năng', href: '#features' },
    { name: 'Khách hàng', href: '#testimonials' },
    { name: 'Khongnguoi Automation', href: '#automation-info' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "bg-brand-paper/80 backdrop-blur-lg border-b border-brand-dark/5 py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold tracking-tight text-brand-dark leading-none">KHONGNGUOI.com</span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-brand-dark/60 font-bold">AI System Agency</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-brand-dark/70 hover:text-brand-dark transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => {
              const element = document.getElementById('ready');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="luxury-button-primary text-sm py-2 px-6"
          >
            Dùng thử miễn phí
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-paper border-b border-brand-dark/5 p-6 md:hidden flex flex-col gap-4 shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-serif text-brand-dark"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          <button 
            onClick={() => {
              const element = document.getElementById('ready');
              element?.scrollIntoView({ behavior: 'smooth' });
              setIsMobileMenuOpen(false);
            }}
            className="luxury-button-primary w-full mt-2"
          >
            Dùng thử miễn phí
          </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/5 -skew-x-12 transform translate-x-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-6">
            <Zap size={14} />
            Next-Generation AI Solutions
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-light leading-[1.1] text-brand-dark mb-8">
            AI Solutions for <br />
            <span className="italic font-normal">Individuals</span>
          </h1>
          <p className="text-lg text-brand-dark/60 max-w-lg mb-10 leading-relaxed">
            Khongnguoi giúp cá nhân tiết kiệm 80% thời gian xây dựng nội dung và quản lý hình ảnh, 
            loại bỏ các tác vụ thủ công và tối ưu hóa sức ảnh hưởng với công nghệ AI tiên tiến.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => {
                const element = document.getElementById('automation-info');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="luxury-button-primary flex items-center gap-2 group"
            >
              Giới thiệu
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold">100+</span>
              <span className="text-[10px] uppercase tracking-widest text-brand-dark/60">Cá nhân</span>
            </div>
            <div className="w-px h-8 bg-brand-dark/10" />
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold">100+</span>
              <span className="text-[10px] uppercase tracking-widest text-brand-dark/60">Dự án hoàn thành</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
              alt="AI System Agency" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-600">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-dark">Hóa đơn hợp lệ</p>
                <p className="text-[10px] text-brand-dark/50">Xác thực thành công</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                <PieChart size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-dark">Tiết kiệm 85%</p>
                <p className="text-[10px] text-brand-dark/50">Chi phí vận hành</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Solutions = () => {
  const solutions = [
    {
      icon: <FileText className="text-brand-gold" />,
      title: "Xây dựng nội dung",
      description: "Tự động lên ý tưởng, viết kịch bản và tối ưu hóa nội dung cho đa nền tảng.",
      features: ["AI Content Generator", "Kế hoạch nội dung tuần", "Tối ưu SEO cá nhân"]
    },
    {
      icon: <CreditCard className="text-brand-gold" />,
      title: "Quản lý Fanpage tự động",
      description: "Hệ thống tự động đăng bài, phản hồi bình luận và quản lý tương tác 24/7.",
      features: ["Lên lịch đăng bài", "Auto Reply thông minh", "Báo cáo tương tác"]
    },
    {
      icon: <Building2 className="text-brand-gold" />,
      title: "Chat Bot AI",
      description: "Trợ lý ảo thông minh hỗ trợ tư vấn và chăm sóc khách hàng theo phong cách cá nhân.",
      features: ["Học theo giọng văn bạn", "Tư vấn dịch vụ 1:1", "Thu thập lead tự động"]
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Giải pháp toàn diện cho <br /><span className="italic">Thương hiệu Cá nhân số</span></h2>
          <p className="text-brand-dark/60">Khongnguoi cung cấp hệ sinh thái các công cụ giúp bạn chuyển đổi số quy trình xây dựng thương hiệu cá nhân một cách triệt để.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((sol, idx) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 rounded-3xl border border-brand-dark/5 hover:border-brand-gold/30 hover:shadow-xl hover:shadow-brand-gold/5 transition-all duration-500 bg-brand-paper/30"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-paper flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {sol.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4">{sol.title}</h3>
              <p className="text-brand-dark/60 text-sm mb-6 leading-relaxed">{sol.description}</p>
              <ul className="space-y-3">
                {sol.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs font-medium text-brand-dark/80">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl" />
              <img 
                src="https://picsum.photos/seed/tech/800/1000" 
                alt="AI Technology" 
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">GIẢI PHÁP TỰ ĐỘNG HÓA <br /><span className="italic">BỨT PHÁ HIỆU SUẤT</span></h2>
            <div className="space-y-8">
              {[
                {
                  title: "1. Tự động hóa quy trình nghiệp vụ (BPA)",
                  desc: "Thay thế các tác vụ thủ công lặp đi lặp lại bằng hệ thống robot phần mềm thông minh.",
                  icon: <Zap className="text-brand-gold" />
                },
                {
                  title: "2. Luồng dữ liệu tự động hóa tức thì",
                  desc: "Hệ thống tự động xử lý, phân loại và báo cáo dữ liệu thời gian thực, hỗ trợ ra quyết định kinh doanh trong tích tắc.",
                  icon: <ShieldCheck className="text-brand-gold" />
                },
                {
                  title: "3. Hệ sinh thái kết nối đa nền tảng",
                  desc: "Xây dựng kịch bản tự động hóa linh hoạt, sẵn sàng mở rộng quy mô vận hành mà không cần tăng thêm nhân sự.",
                  icon: <Globe className="text-brand-gold" />
                }
              ].map((item, idx) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-serif mb-2">{item.title}</h4>
                    <p className="text-brand-dark/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const clients = [
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=400&h=400&auto=format&fit=crop", // Automation
    "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=400&h=400&auto=format&fit=crop", // Code
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&h=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=400&h=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400&h=400&auto=format&fit=crop",
  ];

  return (
    <section id="testimonials" className="py-24 bg-brand-dark text-brand-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Đối tác tin cậy</span>
          <h2 className="text-4xl font-serif">Đồng hành cùng các cá nhân</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {clients.map((img, idx) => (
            <div key={idx} className="flex justify-center group">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/10 hover:border-brand-gold/50 transition-all duration-500">
                <img 
                  src={img} 
                  alt={`Partner ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 grid md:grid-cols-2 gap-12">
          <div className="glass-card bg-white/5 border-white/10 p-10 rounded-3xl">
            <p className="text-xl font-serif italic mb-8 leading-relaxed">
              "Khongnguoi đã giúp chúng tôi số hóa hoàn toàn quy trình xử lý hóa đơn. 
              Từ việc mất hàng giờ mỗi ngày, giờ đây mọi thứ chỉ diễn ra trong vài phút với độ chính xác tuyệt đối."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 overflow-hidden">
                <img src="https://picsum.photos/seed/user1/100/100" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-bold text-sm">Lê Tiến Việt</p>
                <p className="text-xs text-brand-paper/50">Chuyên gia Thương hiệu - VPS</p>
              </div>
            </div>
          </div>
          
          <div className="glass-card bg-white/5 border-white/10 p-10 rounded-3xl">
            <p className="text-xl font-serif italic mb-8 leading-relaxed">
              "Một giải pháp không thể thiếu cho bất kỳ ai muốn tối ưu hóa hình ảnh cá nhân và 
              nâng cao năng lực quản trị thương hiệu trong kỷ nguyên số."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 overflow-hidden">
                <img src="https://picsum.photos/seed/user2/100/100" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-bold text-sm">Trần Phúc Tâm</p>
                <p className="text-xs text-brand-paper/50">Fresher</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutAutomation = () => {
  return (
    <section id="automation-info" className="py-32 bg-brand-dark text-brand-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">
            Khongnguoi Automation – <br />
            <span className="italic text-brand-gold">Tương Lai Của Quản Trị Vận Hành Thông Minh</span>
          </h2>
          <p className="text-xl text-brand-paper/70 leading-relaxed">
            Trong kỷ nguyên số, việc tối ưu hóa quy trình không còn là lựa chọn, mà là yếu tố sống còn của doanh nghiệp. 
            Khongnguoi Automation (thuộc hệ sinh thái AI System Agency) tự hào mang đến những giải pháp tự động hóa thế hệ mới, 
            giúp cá nhân, doanh nghiệp giải phóng nguồn lực và bứt phá hiệu suất.
          </p>
        </motion.div>

        <div className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-brand-paper/10" />
            <h3 className="text-2xl font-serif italic">Hệ Sinh Thái Giải Pháp "Thay Đổi Cuộc Chơi"</h3>
            <div className="h-px flex-1 bg-brand-paper/10" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Tự động hóa quy trình nghiệp vụ (BPA) thông minh",
                desc: "Thay thế các tác vụ lặp đi lặp lại bằng hệ thống robot phần mềm. Với công nghệ nhận diện OCR đạt độ chính xác tới 99.9%, mọi định dạng hóa đơn và chứng từ phức tạp đều được xử lý tự động và mượt mà.",
                icon: <Zap className="text-brand-gold" size={32} />
              },
              {
                title: "Kiểm soát và xác thực dữ liệu tức thì",
                desc: "Không còn độ trễ trong quản lý. Hệ thống của chúng tôi cho phép kết nối trực tiếp với dữ liệu Tổng cục Thuế, giúp xác thực tính hợp lệ của hóa đơn chỉ trong 1 giây. Đảm bảo tính minh bạch và an toàn tuyệt đối.",
                icon: <ShieldCheck className="text-brand-gold" size={32} />
              },
              {
                title: "Hệ sinh thái kết nối không giới hạn",
                desc: "Thiết kế để \"nói chung ngôn ngữ\" với mọi nền tảng. Từ các hệ thống ERP quốc tế như SAP, Oracle đến các phần mềm nội địa phổ biến như MISA, FAST và hơn 50+ ứng dụng khác.",
                icon: <Globe className="text-brand-gold" size={32} />
              }
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brand-gold/30 transition-colors group"
              >
                <div className="mb-6 p-4 rounded-2xl bg-brand-gold/10 w-fit group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{pillar.title}</h4>
                <p className="text-brand-paper/60 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-serif mb-12 italic">Tại sao chọn Khongnguoi Automation?</h3>
            <div className="space-y-10">
              {[
                {
                  title: "Công nghệ AI dẫn đầu",
                  desc: "Chúng tôi cung cấp các giải pháp AI thế hệ mới dành riêng cho doanh nghiệp và các ngành công nghiệp phụ trợ.",
                  icon: <Zap size={24} />
                },
                {
                  title: "Cá nhân hóa tối đa",
                  desc: "Dù bạn là doanh nghiệp lớn hay người dùng cá nhân, chúng tôi đều có những giải pháp AI Solutions được tinh chỉnh phù hợp với nhu cầu riêng biệt.",
                  icon: <Users size={24} />
                },
                {
                  title: "Tốc độ và Chính xác",
                  desc: "Loại bỏ hoàn toàn sai sót do con người và tăng tốc độ xử lý công việc lên gấp nhiều lần.",
                  icon: <Clock size={24} />
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                    <p className="text-brand-paper/50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800&h=800" 
                alt="AI Robot Automation" 
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 p-8 bg-brand-gold rounded-3xl text-brand-dark shadow-2xl">
              <p className="text-sm font-bold uppercase tracking-widest mb-2">Độ chính xác OCR</p>
              <p className="text-5xl font-serif font-bold italic">99.9%</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-2xl font-serif italic mb-12 leading-relaxed text-brand-paper/80">
            "Khongnguoi Automation không chỉ là một công cụ, mà là một người đồng hành giúp bạn tái cấu trúc bộ máy, 
            tập trung vào những giá trị sáng tạo cốt lõi thay vì những thủ tục giấy tờ phiền toái."
          </p>
          <div className="flex flex-col items-center gap-4">
            <a 
              href="https://www.google.com/search?q=Khongnguoi.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brand-gold hover:underline text-lg font-medium"
            >
              Khongnguoi.com – AI System Agency
            </a>
            <p className="text-brand-paper/40 uppercase tracking-[0.3em] text-xs font-bold">
              Next-Generation AI Solutions for Enterprise & Industry
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CTA = () => {
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [isHotlineModalOpen, setIsHotlineModalOpen] = useState(false);

  return (
    <section id="ready" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-6xl font-serif mb-8">Sẵn sàng để <br /><span className="italic">Bứt phá hiệu suất?</span></h2>
        <p className="text-brand-dark/60 text-lg mb-12 max-w-2xl mx-auto">
          Gia nhập cùng 100+ cá nhân đang dẫn đầu xu hướng chuyển đổi số thương hiệu cùng Khongnguoi.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => setIsConsultModalOpen(true)}
            className="luxury-button-primary px-12 py-4 text-lg"
          >
            Đăng ký tư vấn miễn phí
          </button>
          <button 
            onClick={() => setIsHotlineModalOpen(true)}
            className="luxury-button-outline px-12 py-4 text-lg"
          >
            Liên hệ hotline
          </button>
        </div>
      </div>
      
      <ConsultationModal isOpen={isConsultModalOpen} onClose={() => setIsConsultModalOpen(false)} />
      <HotlineModal isOpen={isHotlineModalOpen} onClose={() => setIsHotlineModalOpen(false)} />
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 -z-10" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 -z-10" />
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-paper border-t border-brand-dark/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="w-8 h-8" />
              <div className="flex flex-col">
                <span className="text-lg font-serif font-bold text-brand-dark leading-none">KHONGNGUOI.com</span>
                <span className="text-[7px] uppercase tracking-widest text-brand-dark/60 font-bold">AI System Agency</span>
              </div>
            </div>
            <p className="text-sm text-brand-dark/50 leading-relaxed">
              Giải pháp quản trị thương hiệu và tự động hóa hình ảnh cá nhân hàng đầu.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6">Sản phẩm</h4>
            <ul className="space-y-4 text-sm text-brand-dark/60">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Quản lý Fanpage tự động</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Chat Bot AI</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Marketing by AI</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Xây dựng nội dung</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6">Công ty</h4>
            <ul className="space-y-4 text-sm text-brand-dark/60">
              <li><a href="#" className="hover:text-brand-gold transition-colors">khongnguoi.com</a></li>
              
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6">Kết nối</h4>
            <p className="text-sm text-brand-dark/60 mb-4">
              Vinhomes Grand Park, Quận 9, TP. Hồ Chí Minh
            </p>
            <p className="text-sm text-brand-dark/60 mb-4">
              contact@khongnguoi.com
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-brand-dark/5 flex items-center justify-center hover:bg-brand-gold transition-colors cursor-pointer">
                <Globe size={16} />
              </div>
              <div className="w-8 h-8 rounded-full bg-brand-dark/5 flex items-center justify-center hover:bg-brand-gold transition-colors cursor-pointer">
                <Users size={16} />
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-dark/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-brand-dark/40">
            © 2024 Khongnguoi Automation. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-brand-dark/40">
            <a href="#" className="hover:text-brand-dark">Chính sách bảo mật</a>
            <a href="#" className="hover:text-brand-dark">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-gold/30">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Features />
        <Testimonials />
        <AboutAutomation />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
