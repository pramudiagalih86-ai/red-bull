import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ContactFormData } from "../types";
import { 
  Send, 
  MapPin, 
  Mail, 
  Phone, 
  Building2, 
  Award, 
  Ticket, 
  CheckCircle2, 
  QrCode,
  Calendar,
  Sparkles
} from "lucide-react";

export default function ContactMarketing() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    carChoice: "rb20",
    inquiry: "",
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [ticketData, setTicketData] = useState<{ code: string; date: string } | null>(null);

  const carLabels: Record<string, string> = {
    rb20: "RB20 (Gelar Juara 2024)",
    rb19: "RB19 (Dominasi Sejarah 2023)",
    rb18: "RB18 (Era Ground-Effect 2022)",
    rb16b: "RB16B (Gelar Perdana Max 2021)",
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Gagal mendaftarkan kontak Anda.");
      }

      const data = await response.json();
      
      // Simulate ticket generation on successfully writing information to backend
      setTimeout(() => {
        setTicketData({
          code: data.code,
          date: new Date().toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
        });
        setIsSubmitting(false);
      }, 1500);

    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      carChoice: "rb20",
      inquiry: "",
    });
    setTicketData(null);
  };

  return (
    <div className="bg-[#0c1624] border border-white/10 rounded-xl overflow-hidden shadow-2xl relative" id="marketing-booking">
      {/* Red Bull decorative strip */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#E10600] to-[#FFCC00]" />

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN: CONTACT DETAILS / VIP BENEFITS */}
        <div className="lg:col-span-5 p-6 md:p-10 bg-black/20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="space-y-6">
            <div>
              <span className="bg-[#E10600] text-white px-2.5 py-1 text-[9px] font-black uppercase tracking-tighter italic inline-flex items-center gap-1">
                <Ticket className="w-3.5 h-3.5 text-[#FFCC00]" /> VIP MARKETING CONTACT
              </span>
              <h3 className="text-xl md:text-3xl font-black italic uppercase tracking-tighter text-white mt-3 leading-none">
                Kemitraan & Akses Garasi Utama
              </h3>
              <p className="text-white/60 text-xs md:text-sm mt-2 leading-relaxed">
                Hubungi tim pemasaran komersial Oracle Red Bull Racing di Indonesia untuk sponsorship, kolaborasi korporat, pameran sirkuit utama, atau pemesanan hospitality suite eksklusif Paddock Club.
              </p>
            </div>

            {/* Benefit Items */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#FFCC00]" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase italic text-white/90">Akses Pitlane Eksklusif</h4>
                  <p className="text-[11px] text-white/50 font-light">Tur berpemandu ke garasi Red Bull Racing selama pekan balapan berlangsung.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-[#E10600]" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase italic text-white/90">Paddock Club Suite Hospitality</h4>
                  <p className="text-[11px] text-white/50 font-light">Pengalaman bersantap bintang lima dengan pandangan tepat di atas pit-stop.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase italic text-white/90">Kemitraan Telemetri Data</h4>
                  <p className="text-[11px] text-white/50 font-light">Strategi promosi bertenaga tinggi terintegrasi di livery mobil atau baju balap pembalap.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Contacts */}
          <div className="space-y-3 pt-8 border-t border-white/10 mt-6 lg:mt-0">
            <div className="flex items-center gap-3 text-xs text-white/60">
              <MapPin className="w-4 h-4 text-[#E10600] shrink-0" />
              <span>Red Bull Technology Campus, Milton Keynes, UK / Jakarta Office</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
              <Mail className="w-4 h-4 text-[#FFCC00] shrink-0" />
              <span>vip.experience@redbullracing.com</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
              <Phone className="w-4 h-4 text-cyan-500 shrink-0" />
              <span>+62 (21) 500-REDBULL</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE FORM OR personal PASS TICKET */}
        <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-center bg-[#0B131E]">
          <AnimatePresence mode="wait">
            {!ticketData ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Nama Lengkap *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Contoh: Pramudia Galih"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#E10600] transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Email Bisnis *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="pramudia@perusahaan.com"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#E10600] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Phone field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Nomor Telepon</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+62 812-3456-7890"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#E10600] transition-colors"
                    />
                  </div>

                  {/* Company field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Perusahaan / Instansi</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="PT Maju Motorsport"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#E10600] transition-colors"
                    />
                  </div>
                </div>

                {/* Preferred Car Choice Dropdown */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Model Showroom Utama (Pilihan Utama)</label>
                  <select
                    name="carChoice"
                    value={formData.carChoice}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#E10600] transition-colors [&>option]:bg-[#0B131E]"
                  >
                    {Object.entries(carLabels).map(([key, label]) => (
                      <option key={key} value={key} className="bg-[#0B131E]">
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Inquiry text */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Isi Pesan Kemitraan / Paket Pembelian VIP</label>
                  <textarea
                    name="inquiry"
                    rows={3}
                    value={formData.inquiry}
                    onChange={handleInputChange}
                    placeholder="Tuliskan di sini paket hospitality yang ingin dipesan atau ajakan kolaborasi bisnis..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#E10600] transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.email}
                  className={`w-full py-3.5 font-black italic uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 skew-x-[-12deg] border cursor-pointer ${
                    isSubmitting || !formData.name || !formData.email
                      ? "bg-white/5 border-white/10 text-white/30 cursor-not-allowed"
                      : "bg-[#E10600] hover:brightness-110 text-white border-transparent hover:shadow-[0_0_20px_rgba(225,6,0,0.35)] shadow-md"
                  }`}
                >
                  <div className="skew-x-[12deg] flex items-center justify-center gap-2 text-xs">
                    <Send className="w-4 h-4" />
                    {isSubmitting ? "Rekam Data ke Grid PIT..." : "Kirim Pengajuan Telemetri VIP"}
                  </div>
                </button>
              </motion.form>
            ) : (
              // VIP PADDOCK PASS COMPONENT CARD (Authentic design)
              <motion.div
                key="vpass"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1 px-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto text-green-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black italic uppercase text-white mt-1">VIP Pass Terdaftar Berhasil!</h3>
                  <p className="text-xs text-white/60 mb-4">Telemetri data pendaftaran Anda telah disetujui oleh pitbox marketing.</p>
                </div>

                {/* Physical Ticket Pass representation with F1 styling */}
                <div className="w-full max-w-sm mx-auto bg-[#0c1624] border-2 border-[#FFCC00]/80 rounded-xl overflow-hidden shadow-2xl relative">
                  
                  {/* Neon yellow/gold glowing border and indicators */}
                  <div className="absolute top-4 right-4 bg-[#FFCC00] text-slate-950 text-[9px] font-black uppercase tracking-tighter italic px-2 py-0.5 rounded animate-pulse">
                    PADDOCK PASS
                  </div>

                  {/* Ticket Header */}
                  <div className="bg-black/40 p-4 border-b border-[#FFCC00]/25 text-center space-y-1">
                    <span className="text-[10px] uppercase font-mono text-white/40 font-bold tracking-widest block">ORACLE RED BULL RACING</span>
                    <span className="text-sm font-black italic uppercase text-white tracking-widest">GARAGE SHOWROOM PRIVILEGE</span>
                  </div>

                  {/* Cutout circles left and right */}
                  <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#0B131E] border-r-2 border-[#FFCC00]/80 translate-y-2" />
                  <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#0B131E] border-l-2 border-[#FFCC00]/80 translate-y-2" />

                  {/* Ticket Content */}
                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-y-3.5 text-xs text-slate-300 font-medium">
                      <div>
                        <span className="text-[9px] text-white/40 font-mono block uppercase">Holder Name</span>
                        <span className="text-white font-black uppercase italic tracking-tighter truncate max-w-[140px] inline-block">{formData.name}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-white/40 font-mono block uppercase">Client Agency</span>
                        <span className="text-white truncate max-w-[140px] inline-block font-medium">{formData.company || "Personal VIP"}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-white/40 font-mono block uppercase">F1 Machine Match</span>
                        <span className="text-[#FFCC00] font-black italic">{carLabels[formData.carChoice].split(" ")[0]} Edition</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-white/40 font-mono block uppercase">Telemetry Status</span>
                        <span className="text-green-400 font-mono text-[10px] uppercase animate-pulse font-bold">● VALIDATED BY TEAM</span>
                      </div>
                    </div>

                    {/* QR Code and Confirmation Code */}
                    <div className="pt-4 border-t border-dashed border-white/10 flex justify-between items-center gap-4">
                      <div>
                        <span className="text-[9px] text-white/40 font-mono block uppercase font-bold">VIP Code</span>
                        <span className="text-lg font-black text-white font-mono tracking-wider">{ticketData.code}</span>
                        <span className="text-[10px] text-white/50 font-mono block mt-1">{ticketData.date}</span>
                      </div>
                      
                      {/* Stylized QR placeholder with F1 tech line theme */}
                      <div className="w-16 h-16 bg-white p-1 rounded-md shrink-0 flex items-center justify-center">
                        <QrCode className="w-full h-full text-slate-950" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom bar of ticket */}
                  <div className="bg-black/30 px-6 py-2.5 text-[9px] font-mono text-center text-white/40 uppercase tracking-widest border-t border-white/5">
                    Scan At Pit Entrance • No: #RBR-GP-2026
                  </div>

                </div>

                <div className="text-center">
                  <button
                    onClick={handleResetForm}
                    className="text-xs font-mono text-[#cbd5e1] hover:text-[#E10600] transition-colors underline decoration-dashed uppercase tracking-wider cursor-pointer"
                  >
                    ← Kirim Pengajuan Form Lainnya
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
