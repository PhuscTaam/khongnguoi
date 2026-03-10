import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip,
  Bar,
  ComposedChart
} from 'recharts';
import { 
  ChevronRight, 
  CheckCircle2, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight, 
  Facebook,
  Menu, 
  X,
  Globe,
  Award,
  Clock,
  Building2,
  FileText,
  CreditCard,
  PieChart,
  TrendingUp
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const MainStockChart = () => {
  const data = [
    { time: '09:00', price: 1240, volume: 450 },
    { time: '09:30', price: 1245, volume: 600 },
    { time: '10:00', price: 1238, volume: 800 },
    { time: '10:30', price: 1242, volume: 550 },
    { time: '11:00', price: 1250, volume: 900 },
    { time: '11:30', price: 1255, volume: 1200 },
    { time: '13:00', price: 1252, volume: 700 },
    { time: '13:30', price: 1258, volume: 850 },
    { time: '14:00', price: 1265, volume: 1500 },
    { time: '14:30', price: 1262, volume: 1100 },
    { time: '15:00', price: 1270, volume: 2000 },
  ];

  return (
    <div className="w-full h-[400px] bg-brand-dark/40 backdrop-blur-md rounded-3xl p-6 border border-white/10 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-gold/5 to-transparent pointer-events-none" />
      
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div>
          <h3 className="text-brand-paper font-serif text-2xl flex items-center gap-2">
            VN-INDEX
            <span className="text-emerald-500 text-sm font-sans font-bold">+12.45 (1.02%)</span>
          </h3>
          <p className="text-brand-paper/40 text-[10px] uppercase tracking-widest font-bold">Real-time Market Analysis</p>
        </div>
        <div className="flex gap-2">
          {['1D', '1W', '1M', '1Y'].map(t => (
            <button key={t} className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${t === '1D' ? 'bg-brand-gold text-brand-dark' : 'bg-white/5 text-brand-paper/40 hover:bg-white/10'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[280px] w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              hide 
            />
            <YAxis 
              yAxisId="price"
              domain={['dataMin - 5', 'dataMax + 5']} 
              hide 
            />
            <YAxis 
              yAxisId="volume"
              domain={[0, 'dataMax * 3']} 
              hide 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ color: '#d4af37' }}
            />
            <Area 
              yAxisId="price"
              type="monotone" 
              dataKey="price" 
              stroke="#d4af37" 
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              strokeWidth={3}
              animationDuration={2000}
            />
            <Bar 
              yAxisId="volume"
              dataKey="volume" 
              fill="#d4af37" 
              opacity={0.2} 
              radius={[4, 4, 0, 0]}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 grid grid-cols-6 pointer-events-none opacity-5">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="border-r border-white" />
        ))}
      </div>
      <div className="absolute inset-0 grid grid-rows-4 pointer-events-none opacity-5">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="border-b border-white" />
        ))}
      </div>
    </div>
  );
};

const MiniStockChart = () => {
  const data = [
    { name: '09:00', value: 42.5 },
    { name: '10:00', value: 43.2 },
    { name: '11:00', value: 42.8 },
    { name: '12:00', value: 44.5 },
    { name: '13:00', value: 45.1 },
    { name: '14:00', value: 44.8 },
    { name: '15:00', value: 46.2 },
  ];

  return (
    <div className="w-full h-32 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#ef4444" 
            fillOpacity={1} 
            fill="url(#colorValue)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

const ConsultationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // URL của Google Apps Script (Người dùng cần thay thế bằng URL thật)
    // Hướng dẫn: Tạo Google Sheet -> Extensions -> Apps Script -> Dán code xử lý POST -> Deploy làm Web App
    //const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz_placeholder/exec'; 
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyma5NSD8paNwUzw0GfVR8PO3fTgi8_BidapdSE5_irPPPpnxX3jccwRZE88vMpxTs/exec'; 
    
    try {
      // Sử dụng mode: 'no-cors' để tránh lỗi CORS với Google Apps Script
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, source: 'Modal Form' }),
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
              <a href="tel:0938181023" className="text-3xl font-bold text-brand-dark hover:text-brand-gold transition-colors">
                0938181023
              </a>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-brand-dark/60 uppercase tracking-widest font-bold">Quét mã Zalo</p>
              <div className="bg-white p-4 rounded-2xl shadow-inner inline-block border border-brand-dark/5">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://zalo.me/0938181023" 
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
  <div className={cn("flex items-center justify-center", className)}>
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className="w-8 h-8"
    >
      <path 
        d="M10 25L46 90L56 75L30 25H10Z" 
        fill="currentColor" 
        className="text-brand-dark"
      />
      <path 
        d="M90 25L54 90L44 75L70 25H90Z" 
        fill="currentColor" 
        className="text-brand-gold"
      />
    </svg>
  </div>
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
    { name: 'Phân tích', href: '#solutions' },
    { name: 'Chiến lược', href: '#features' },
    { name: 'Cộng đồng', href: '#community' },
    { name: 'Về Trung Chart Thủ', href: '#automation-info' },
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
            <span className="text-xl font-serif font-bold tracking-tight text-brand-dark leading-none uppercase">Trung Chart Thủ</span>
            <div className="flex items-center gap-1">
              <span className="text-[8px] uppercase tracking-[0.2em] text-brand-dark/60 font-bold">Stock Analyst</span>
            </div>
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
            Liên Hệ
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
            Liên Hệ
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
            <svg 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg" 
              className="w-3.5 h-3.5"
            >
              <path d="M10 25L46 90L56 75L30 25H10Z" fill="currentColor" />
              <path d="M90 25L54 90L44 75L70 25H90Z" fill="currentColor" />
            </svg>
            Chart nói - Trung phân tích
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-light leading-[1.1] text-brand-dark mb-8">
            Trung <br />
            <span className="italic font-normal">Chart Thủ</span>
          </h1>
          <p className="text-lg text-brand-dark/60 max-w-lg mb-10 leading-relaxed">
            Chuyên gia phân tích kỹ thuật và chiến lược đầu tư chứng khoán. 
            Kết hợp sức mạnh của dữ liệu và kinh nghiệm thực chiến để tìm kiếm cơ hội bứt phá trong mọi chu kỳ thị trường.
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
              <span className="text-2xl font-serif font-bold">5000+</span>
              <span className="text-[10px] uppercase tracking-widest text-brand-dark/60">Followers</span>
            </div>
            <div className="w-px h-8 bg-brand-dark/10" />
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold">8+</span>
              <span className="text-[10px] uppercase tracking-widest text-brand-dark/60">Năm lăn lộn</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10">
            <MainStockChart />
            
            {/* Floating elements - repositioned to complement the chart */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-4 glass-card p-4 rounded-2xl z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-600">
                  <svg 
                    viewBox="0 0 100 100" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="w-5 h-5"
                  >
                    <path d="M10 25L46 90L56 75L30 25H10Z" fill="currentColor" className="opacity-40" />
                    <path d="M90 25L54 90L44 75L70 25H90Z" fill="currentColor" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-dark">Lợi nhuận +25%</p>
                  <p className="text-[10px] text-brand-dark/50">Danh mục</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-4 glass-card p-4 rounded-2xl z-20 hidden md:block"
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Solutions = () => {
  const solutions = [
    {
      icon: <BarChart3 className="text-brand-gold" />,
      title: "Phân tích kỹ thuật",
      description: "Đọc hiểu ngôn ngữ của biểu đồ, xác định xu hướng và các điểm xoay chiều quan trọng.",
      features: ["Price Action chuyên sâu", "Hệ thống chỉ báo độc quyền", "Phân tích đa khung thời gian"]
    },
    {
      icon: <PieChart className="text-brand-gold" />,
      title: "Chiến lược đầu tư",
      description: "Xây dựng danh mục tối ưu dựa trên khẩu vị rủi ro và mục tiêu lợi nhuận của từng cá nhân.",
      features: ["Giao dịch thực chiến", "Quản trị danh mục", "Tối ưu hóa điểm ra vào"]
    },
    {
      icon: <ShieldCheck className="text-brand-gold" />,
      title: "Quản trị rủi ro",
      description: "Bảo vệ thành quả đầu tư bằng các nguyên tắc kỷ luật và hệ thống cảnh báo sớm.",
      features: ["Cắt lỗ chủ động", "Đi vốn thông minh", "Tâm lý chiến trong đầu tư"]
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Dịch vụ & <br /><span className="italic">Đồng hành đầu tư</span></h2>
          <p className="text-brand-dark/60">Trung mang đến những góc nhìn sắc bén và phương pháp đầu tư bài bản giúp bạn tự tin hơn trên thị trường chứng khoán.</p>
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
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" 
                alt="Stock Market Trading" 
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">PHƯƠNG PHÁP ĐẦU TƯ <br /><span className="italic">CHART NÓI - TRUNG PHÂN TÍCH</span></h2>
            <div className="space-y-8">
              {[
                {
                  title: "1. Đọc hiểu dòng tiền thông minh",
                  desc: "Theo dấu chân của các 'ông lớn' trên thị trường thông qua khối lượng và hành động giá.",
                  icon: <Zap className="text-brand-gold" />
                },
                {
                  title: "2. Hệ thống chỉ báo tinh gọn",
                  desc: "Không dùng quá nhiều chỉ báo gây nhiễu, tập trung vào những gì thực sự hiệu quả và có độ trễ thấp.",
                  icon: <ShieldCheck className="text-brand-gold" />
                },
                {
                  title: "3. Kỷ luật và Tâm lý vững vàng",
                  desc: "Xây dựng bộ quy tắc giao dịch nghiêm ngặt để loại bỏ yếu tố cảm xúc trong quá trình đầu tư.",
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
    "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1611974717483-5828d01627d7?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&w=400&h=400&q=80",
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
              "Trung Chart Thủ đã giúp tôi thay đổi hoàn toàn tư duy đầu tư. 
              Từ việc mua bán theo cảm xúc, giờ đây tôi đã có một hệ thống giao dịch bài bản và kỷ luật."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-bold text-sm">Lê Tiến Việt</p>
                <p className="text-xs text-brand-paper/50">Nhà đầu tư cá nhân</p>
              </div>
            </div>
          </div>
          
          <div className="glass-card bg-white/5 border-white/10 p-10 rounded-3xl">
            <p className="text-xl font-serif italic mb-8 leading-relaxed">
              "Những phân tích của Trung luôn rất sắc bén và đi thẳng vào vấn đề. 
              Đây là nơi tốt nhất để học hỏi về phân tích kỹ thuật thực chiến tại Việt Nam."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-gold/20 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&auto=format&fit=crop" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-bold text-sm">Trần Phúc Tâm</p>
                <p className="text-xs text-brand-paper/50">Trader chuyên nghiệp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSecurities = () => {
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
            Tầm Nhìn Chiến Lược & <br />
            <span className="italic text-brand-gold">Tư Duy Đầu Tư Thực Chiến</span>
          </h2>
          <p className="text-xl text-brand-paper/70 leading-relaxed">
            Trong thị trường tài chính đầy biến động, việc sở hữu một phương pháp đầu tư bài bản không còn là lựa chọn, mà là yếu tố sống còn của nhà đầu tư. 
            Trung Chart Thủ tự hào mang đến những giải pháp phân tích kỹ thuật chuyên sâu, 
            giúp cá nhân làm chủ dòng tiền và bứt phá lợi nhuận bền vững.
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
                title: "Phân tích kỹ thuật thực chiến",
                desc: "Mọi thông tin đều phản ánh vào giá. Trung tập trung vào việc giải mã các mẫu hình biểu đồ để tìm kiếm cơ hội có xác suất thắng cao nhất.",
                icon: <BarChart3 className="text-brand-gold" size={32} />
              },
              {
                title: "Kiểm soát tâm lý giao dịch",
                desc: "Thị trường là cuộc chiến của tâm lý. Trung giúp bạn xây dựng một tinh thần thép để không bị cuốn theo những đợt sóng FOMO hay hoảng loạn.",
                icon: <ShieldCheck className="text-brand-gold" size={32} />
              },
              {
                title: "Cộng đồng kết nối không giới hạn",
                desc: "Nơi chia sẻ kiến thức, kinh nghiệm và các cơ hội đầu tư tiềm năng hàng ngày. Cùng nhau tiến bộ và chinh phục thị trường.",
                icon: <Users className="text-brand-gold" size={32} />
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
            <h3 className="text-4xl font-serif mb-12 italic">Tại sao chọn Trung Chart Thủ?</h3>
            <div className="space-y-10">
              {[
                {
                  title: "Kinh nghiệm thực chiến",
                  desc: "Hơn 8 năm lăn lộn trên thị trường, trải qua đủ các chu kỳ thăng trầm để đúc kết ra những bài học xương máu.",
                  icon: <Award size={24} />
                },
                {
                  title: "Cá nhân hóa chiến lược",
                  desc: "Mỗi nhà đầu tư có một vị thế khác nhau. Trung giúp bạn tìm ra phong cách giao dịch phù hợp nhất với bản thân.",
                  icon: <Users size={24} />
                },
                {
                  title: "Hỗ trợ 24/7",
                  desc: "Thị trường tài chính không bao giờ ngủ. Trung luôn sẵn sàng đồng hành và giải đáp mọi thắc mắc của bạn.",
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
                src="https://images.unsplash.com/photo-1535320903710-d993d3d77d29?q=80&w=2070&auto=format&fit=crop" 
                alt="Stock Market Analysis" 
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 p-8 bg-brand-gold rounded-3xl text-brand-dark shadow-2xl">
              <p className="text-sm font-bold uppercase tracking-widest mb-2">Tỷ lệ thắng</p>
              <p className="text-5xl font-serif font-bold italic">75%+</p>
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
            "Chart nói - Trung phân tích. Đừng cố gắng dự đoán thị trường, hãy học cách phản ứng với những gì thị trường đang nói với bạn."
          </p>
          <div className="flex flex-col items-center gap-4">
            <div className="flex gap-6 mb-4">
              <a href="#" className="text-brand-gold hover:scale-110 transition-transform"><Users size={24} /></a>
              <a href="#" className="text-brand-gold hover:scale-110 transition-transform"><Globe size={24} /></a>
              <a href="#" className="text-brand-gold hover:scale-110 transition-transform">
                <svg 
                  viewBox="0 0 100 100" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="w-6 h-6"
                >
                  <path d="M10 25L46 90L56 75L30 25H10Z" fill="currentColor" className="opacity-40" />
                  <path d="M90 25L54 90L44 75L70 25H90Z" fill="currentColor" />
                </svg>
              </a>
            </div>
            <p className="text-brand-paper/40 uppercase tracking-[0.3em] text-xs font-bold">
              Trung Chart Thủ - Stock Analyst & Investment Strategist
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const QRCodeSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-12 p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center text-center relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-brand-gold/5 to-transparent pointer-events-none" />
      
      <h3 className="text-brand-paper font-serif text-2xl mb-2 relative z-10">
        Giới thiệu mở tài khoản bằng mã QR/Link
      </h3>
      <p className="text-brand-paper/60 text-sm mb-8 relative z-10">
        Mã giới thiệu của Quý khách: <span className="text-brand-gold font-bold">BUIO</span>
      </p>
      
      <div className="relative mb-6 group-hover:scale-105 transition-transform duration-500">
        <div className="absolute -inset-4 bg-brand-gold/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="w-48 h-48 bg-white p-3 rounded-2xl shadow-2xl relative z-10">
          <img 
            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://openaccount.vps.com.vn/oav3/linktosmo/?MKTID=BUIO" 
            alt="QR mở tài khoản" 
            className="w-full h-full"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      
      <p className="text-brand-gold font-bold uppercase tracking-[0.2em] text-xs mb-8 relative z-10">
        QR mở tài khoản
      </p>
      
      <div className="grid grid-cols-3 gap-8 w-full max-w-sm relative z-10">
        <button className="flex flex-col items-center gap-2 group/btn">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-brand-paper group-hover/btn:bg-brand-gold group-hover/btn:text-brand-dark transition-all">
            <Users size={20} />
          </div>
          <span className="text-[10px] text-brand-paper/40 font-bold uppercase tracking-wider">Chia sẻ</span>
        </button>
        <button className="flex flex-col items-center gap-2 group/btn">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-brand-paper group-hover/btn:bg-brand-gold group-hover/btn:text-brand-dark transition-all">
            <TrendingUp size={20} />
          </div>
          <span className="text-[10px] text-brand-paper/40 font-bold uppercase tracking-wider">Tải QR</span>
        </button>
        <button className="flex flex-col items-center gap-2 group/btn">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-brand-paper group-hover/btn:bg-brand-gold group-hover/btn:text-brand-dark transition-all">
            <FileText size={20} />
          </div>
          <span className="text-[10px] text-brand-paper/40 font-bold uppercase tracking-wider">Sao chép Link</span>
        </button>
      </div>
    </motion.div>
  );
};

const Community = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', service: 'Mở tài khoản VPS' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyma5NSD8paNwUzw0GfVR8PO3fTgi8_BidapdSE5_irPPPpnxX3jccwRZE88vMpxTs/exec'; 
    
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, source: 'Community Form' }),
      });
      
      setStatus('success');
      setFormData({ name: '', phone: '', service: 'Mở tài khoản VPS' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  const links = [
    {
      title: "Mở tài khoản miễn phí",
      subtitle: "VPS Securities",
      isFeatured: true,
      icon: (
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold to-brand-gold/60 flex flex-col items-center justify-center shadow-lg shadow-brand-gold/20 border border-white/20"
        >
          <TrendingUp size={20} className="text-brand-dark mb-0.5" />
          <span className="text-[10px] font-black text-brand-dark leading-none">VPS</span>
        </motion.div>
      ),
      href: "https://openaccount.vps.com.vn/oav3/linktosmo/?MKTID=BUIO",
      color: "border-brand-gold/30 bg-gradient-to-r from-brand-gold/10 to-transparent hover:border-brand-gold shadow-xl shadow-brand-gold/5"
    },
    {
      title: "Nhóm lệnh phái sinh",
      subtitle: "Zalo Group",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0068ff] to-[#0052cc] flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <span className="font-bold text-[10px] tracking-tighter">ZALO</span>
        </div>
      ),
      href: "https://zalo.me/g/qltdsz492",
      color: "hover:border-blue-500/50"
    },
    {
      title: "Nhóm Vip theo dõi mã cơ sở",
      subtitle: "Zalo Group",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0068ff] to-[#0052cc] flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <span className="font-bold text-[10px] tracking-tighter">ZALO</span>
        </div>
      ),
      href: "https://zalo.me/g/wewvde251",
      color: "hover:border-blue-500/50"
    },
    {
      title: "Zalo nhóm cộng đồng",
      subtitle: "Zalo Group",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0068ff] to-[#0052cc] flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <span className="font-bold text-[10px] tracking-tighter">ZALO</span>
        </div>
      ),
      href: "https://zalo.me/g/ukxugs223",
      color: "hover:border-blue-500/50"
    },
    {
      title: "Facebook",
      subtitle: "Fanpage chính thức",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1877F2] to-[#0e5a9a] flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
          <Facebook size={20} fill="currentColor" />
        </div>
      ),
      href: "https://www.facebook.com/ga.nha.48?mibextid=wwXIfr&rdid=SGaMIe74OlOhvKka&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18L5MT745w%2F%3Fmibextid%3DwwXIfr#",
      color: "hover:border-blue-600/50"
    },
    {
      title: "TikTok",
      subtitle: "Video phân tích hàng ngày",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center text-white border border-white/10 shadow-lg shadow-black/40">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
          </svg>
        </div>
      ),
      href: "https://www.tiktok.com/@phaisinhtinhthuc?_r=1&_t=ZS-94Efk0uVZ8H",
      color: "hover:border-pink-500/50"
    }
  ];

  return (
    <section id="community" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background Elements - Inspired by the user image's city vibe */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-900/20 via-transparent to-brand-dark" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-6"
          >
            <Users size={14} className="text-brand-gold" />
            <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.2em]">
              Hệ sinh thái đầu tư
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-brand-paper mb-6 leading-tight"
          >
            Kết nối cùng <br />
            <span className="italic text-brand-gold">Trung Chart Thủ</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-paper/60 max-w-xl mx-auto"
          >
            Tham gia cộng đồng để nhận tín hiệu giao dịch sớm nhất, phân tích chuyên sâu và hỗ trợ trực tiếp từ đội ngũ chuyên gia.
          </motion.p>
        </div>

        <QRCodeSection />

        <div className="space-y-4">
          {links.map((link, idx) => (
            <motion.a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "flex items-center gap-6 p-5 rounded-2xl bg-white/5 border border-white/10 transition-all duration-500 group relative overflow-hidden",
                link.color
              )}
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-500 relative z-10">
                {link.icon}
              </div>
              
              <div className="flex-1 relative z-10">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="text-brand-paper font-serif text-xl group-hover:text-brand-gold transition-colors">
                    {link.title}
                  </h4>
                  {link.isFeatured && (
                    <span className="px-2 py-0.5 rounded-md bg-brand-gold text-brand-dark text-[10px] font-bold uppercase tracking-wider animate-pulse">
                      Hot
                    </span>
                  )}
                </div>
                <p className="text-brand-paper/40 text-[10px] uppercase tracking-[0.2em] font-bold">
                  {link.subtitle}
                </p>
              </div>
              
              <div className="relative z-10">
                {link.isFeatured ? (
                  <div className="px-6 py-2.5 rounded-full bg-brand-gold text-brand-dark text-sm font-bold uppercase tracking-wider shadow-lg shadow-brand-gold/20 group-hover:scale-105 transition-all duration-300">
                    Đăng ký
                  </div>
                ) : (
                  <div className="text-brand-paper/20 group-hover:text-brand-gold group-hover:translate-x-2 transition-all duration-500">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 p-10 rounded-[40px] bg-gradient-to-br from-brand-gold/10 to-transparent border border-brand-gold/20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <PieChart size={120} className="text-brand-gold" />
          </div>
          <p className="text-brand-paper/90 font-serif italic text-xl relative z-10 leading-relaxed">
            "Sự khác biệt giữa một nhà đầu tư thành công và những người khác không phải là thiếu kiến thức, mà là thiếu sự đồng hành đúng đắn."
          </p>
          <div className="mt-6 flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-gold/40" />
            ))}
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
        <h2 className="text-5xl md:text-6xl font-serif mb-8">Sẵn sàng để <br /><span className="italic">Bứt phá lợi nhuận?</span></h2>
          <p className="text-brand-dark/60 text-lg mb-12 max-w-2xl mx-auto">
            Đồng hành cùng Trung Chart Thủ để làm chủ thị trường và tối ưu hóa lợi nhuận ngay hôm nay.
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
                <span className="text-lg font-serif font-bold text-brand-dark leading-none uppercase">Trung Chart Thủ</span>
                <div className="flex items-center gap-1">
                  <span className="text-[7px] uppercase tracking-widest text-brand-dark/60 font-bold">Stock Analyst</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-brand-dark/50 leading-relaxed">
              Chuyên gia phân tích kỹ thuật và chiến lược đầu tư chứng khoán hàng đầu.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6">Dịch vụ</h4>
            <ul className="space-y-4 text-sm text-brand-dark/60">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Phân tích kỹ thuật</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Chiến lược đầu tư</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Quản trị rủi ro</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Đào tạo thực chiến</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6">Thương hiệu</h4>
            <ul className="space-y-4 text-sm text-brand-dark/60">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Trung Chart Thủ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6">Kết nối</h4>
            <p className="text-sm text-brand-dark/60 mb-4">
              TP. Hồ Chí Minh, Việt Nam
            </p>
            <p className="text-sm text-brand-dark/60 mb-4">
              dactrungpham@gmail.com
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-brand-dark/5 flex items-center justify-center hover:bg-brand-gold transition-colors cursor-pointer">
                <Globe size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-dark/5 flex items-center justify-center hover:bg-brand-gold transition-colors cursor-pointer">
                <Users size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-dark/5 flex items-center justify-center hover:bg-brand-gold transition-colors cursor-pointer">
                <svg 
                  viewBox="0 0 100 100" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="w-4 h-4"
                >
                  <path d="M10 25L46 90L56 75L30 25H10Z" fill="currentColor" className="opacity-40" />
                  <path d="M90 25L54 90L44 75L70 25H90Z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-dark/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-brand-dark/40">
            © 2026 Trung Chart Thủ. All rights reserved.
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
        <AboutSecurities />
        <Community />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
