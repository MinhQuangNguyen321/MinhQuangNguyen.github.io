import React, { useState } from 'react';
import { Button21Oaks } from './Button21Oaks';
import { ScribbleUnderline } from '../data/scribbles';
import { PROFILE_INFO } from '../data/profileData';
import confetti from 'canvas-confetti';
import { Copy, Check, Mail, Phone, Send, MessageSquare } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [formSent, setFormSent] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_INFO.email);
    setCopiedEmail(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#00F2FE', '#6366F1', '#10B981']
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PROFILE_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate send
    setFormSent(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.7 }
    });
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative border-t border-white/5 bg-dark-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-mono mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Kết nối & Hợp tác</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-cream-50 leading-tight">
            Let's Build{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-sky to-accent-indigo">
              Something Great
              <ScribbleUnderline color="#00F2FE" className="w-full h-3 -bottom-2 left-0 absolute" />
            </span>
          </h2>
          <p className="text-cream-300 text-sm md:text-base mt-4 font-light">
            Mình luôn sẵn lòng trao đổi về các cơ hội thực tập Software Engineer, dự án phát triển công nghệ mới hoặc chia sẻ kinh nghiệm học tập.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Quick Connect Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="glass-card p-6 border border-white/10 flex items-center justify-between group hover:border-accent-cyan/40 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-dark-800 border border-white/10 flex items-center justify-center text-accent-cyan group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-cream-300 block">Email trực tiếp</span>
                  <a 
                    href={`mailto:${PROFILE_INFO.email}`} 
                    className="font-mono text-sm text-cream-100 hover:text-accent-cyan transition-colors font-medium break-all"
                  >
                    {PROFILE_INFO.email}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl bg-dark-800 hover:bg-dark-700 text-cream-200 hover:text-white border border-white/10 transition-all"
                title="Sao chép email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card p-6 border border-white/10 flex items-center justify-between group hover:border-emerald-500/40 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-dark-800 border border-white/10 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-cream-300 block">Số điện thoại / Zalo</span>
                  <a 
                    href={`tel:${PROFILE_INFO.phone}`} 
                    className="font-mono text-sm text-cream-100 hover:text-emerald-400 transition-colors font-medium"
                  >
                    {PROFILE_INFO.phoneFormatted}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyPhone}
                className="p-2.5 rounded-xl bg-dark-800 hover:bg-dark-700 text-cream-200 hover:text-white border border-white/10 transition-all"
                title="Sao chép số điện thoại"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Links Row */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 flex items-center gap-3 group hover:border-accent-sky/40 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0A66C2]/15 text-[#0A66C2] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-cream-300 block">Professional</span>
                  <span className="font-bold text-xs text-cream-100 group-hover:text-accent-sky transition-colors">LinkedIn</span>
                </div>
              </a>

              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 flex items-center gap-3 group hover:border-white/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                  <GitHubIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-cream-300 block">Source Code</span>
                  <span className="font-bold text-xs text-cream-100 group-hover:text-white transition-colors">GitHub</span>
                </div>
              </a>
            </div>

          </div>

          {/* Right: Quick Direct Inquiry Form */}
          <div className="lg:col-span-7 glass-card p-6 md:p-8 border border-white/10">
            <h3 className="font-display font-bold text-xl text-cream-50 mb-2">
              Gửi tin nhắn trực tiếp
            </h3>
            <p className="text-xs text-cream-300 font-light mb-6">
              Bạn có thể để lại thông tin và lời nhắn, mình sẽ phản hồi lại sớm nhất qua email hoặc điện thoại.
            </p>

            {formSent ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg text-white">Tin nhắn đã được gửi!</h4>
                <p className="text-xs text-cream-200">
                  Cảm ơn bạn đã liên hệ. Mình sẽ phản hồi lại ngay khi kiểm tra hòm thư.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitForm} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-cream-300">Họ và tên *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="VD: Nguyễn Văn A"
                      className="w-full px-4 py-2.5 rounded-xl bg-dark-800/80 border border-white/10 text-xs text-cream-100 focus:outline-none focus:border-accent-cyan/60 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-cream-300">Email của bạn *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-dark-800/80 border border-white/10 text-xs text-cream-100 focus:outline-none focus:border-accent-cyan/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-cream-300">Nội dung tin nhắn *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Chia sẻ về cơ hội thực tập, dự án hoặc câu hỏi của bạn..."
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-800/80 border border-white/10 text-xs text-cream-100 focus:outline-none focus:border-accent-cyan/60 transition-colors resize-none"
                  />
                </div>

                <Button21Oaks
                  variant="cyan"
                  onClick={() => {}}
                  className="w-full sm:w-auto"
                  icon={<Send className="w-4 h-4" />}
                >
                  Gửi lời nhắn ngay
                </Button21Oaks>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
