import { useState, FormEvent } from 'react';
import { CLUB_INFO } from '../data/clubData';
import { MapPin, Clock, Shield, Send, CheckCircle2, Instagram, Linkedin, Youtube, Mail, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry / Event Sponsorship',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiry.name || !inquiry.email || !inquiry.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold text-[#002855] uppercase tracking-widest mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#002855]"></span>
            <span>Campus Presence &amp; Connect</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Meeting Venue &amp; Secretariat Contact
          </h2>
          <p className="text-sm text-slate-600 mt-1 font-medium">
            Drop by our weekly fellowship hour or get in touch with our faculty coordinator and student directors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Venue & Official Details */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Meeting Room Card */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#002855] uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-[#002855]" />
                <span>Physical Campus Secretariat</span>
              </div>

              <div className="space-y-3 text-xs text-slate-600 font-normal">
                <div>
                  <span className="font-bold text-slate-900 block">Weekly Meeting Room:</span>
                  <span className="text-slate-700">{CLUB_INFO.meetingVenue}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block">Meeting Timings:</span>
                  <span className="text-slate-700">{CLUB_INFO.meetingSchedule}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block">College Campus:</span>
                  <span className="text-slate-700">{CLUB_INFO.collegeName}, SNS Kalvi Nagar, Sathy Main Road, Coimbatore, Tamil Nadu</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Visitors and observers welcome during open General Body Meetings.</span>
              </div>
            </div>

            {/* Institutional Information */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#002855] uppercase tracking-wider">
                <Shield className="w-4 h-4 text-[#002855]" />
                <span>Rotaract Affiliation Details</span>
              </div>

              <div className="space-y-2 text-xs text-slate-600 font-normal">
                <div className="flex justify-between py-1.5 border-b border-slate-200">
                  <span className="text-slate-500">Parent Club:</span>
                  <span className="font-bold text-slate-900">{CLUB_INFO.sponsoredBy}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200">
                  <span className="text-slate-500">Rotaract District:</span>
                  <span className="font-bold text-slate-900">{CLUB_INFO.district} ({CLUB_INFO.zone})</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200">
                  <span className="text-slate-500">Club ID:</span>
                  <span className="font-mono-code font-bold text-slate-900">{CLUB_INFO.charterNo}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500">Faculty Coordinator:</span>
                  <span className="font-bold text-slate-900">{CLUB_INFO.facultyAdvisor}</span>
                </div>
              </div>
            </div>

            {/* Official Digital & Social Channels */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-[#002855] uppercase tracking-wider">
                  Official Digital Handles
                </div>
                <span className="text-[10px] font-bold text-slate-400 font-mono">@rotaractclubof.snsct</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={CLUB_INFO.socials?.instagram || "https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-pink-500 hover:shadow-xs transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center group-hover:bg-pink-600 group-hover:text-white transition-colors shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 truncate">Instagram</div>
                    <div className="text-[10px] text-slate-500 truncate">@rotaractclubof.snsct</div>
                  </div>
                </a>

                <a
                  href={CLUB_INFO.socials?.linkedin || "https://www.linkedin.com/company/rotaract-club-of-snsct/"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0077b5] hover:shadow-xs transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-[#0077b5] flex items-center justify-center group-hover:bg-[#0077b5] group-hover:text-white transition-colors shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 truncate">LinkedIn</div>
                    <div className="text-[10px] text-slate-500 truncate">Rotaract SNSCT</div>
                  </div>
                </a>

                <a
                  href={CLUB_INFO.socials?.youtube || "https://youtube.com/@rotaractclubofsnsct?si=AmDNgairW6EQC6Bw"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-red-500 hover:shadow-xs transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors shrink-0">
                    <Youtube className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 truncate">YouTube</div>
                    <div className="text-[10px] text-slate-500 truncate">@rotaractclubofsnsct</div>
                  </div>
                </a>

                <a
                  href={`mailto:${CLUB_INFO.contactEmail}`}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#002855] hover:shadow-xs transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#002855] flex items-center justify-center group-hover:bg-[#002855] group-hover:text-white transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 truncate">Secretariat</div>
                    <div className="text-[10px] text-slate-500 truncate">{CLUB_INFO.contactEmail}</div>
                  </div>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Student Query Form */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-black text-base sm:text-lg text-slate-950">
                    Send a Message to the Secretariat
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Have a project proposal, sponsorship pitch, or general question for our board?
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiry.name}
                      onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                      placeholder="e.g. Student Name or Sponsor"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-[#002855] focus:ring-1 focus:ring-[#002855] focus:outline-hidden bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={inquiry.email}
                      onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-[#002855] focus:ring-1 focus:ring-[#002855] focus:outline-hidden bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Subject / Category *
                  </label>
                  <select
                    value={inquiry.subject}
                    onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-[#002855] focus:ring-1 focus:ring-[#002855] focus:outline-hidden bg-white transition-colors"
                  >
                    <option value="General Inquiry">General Club Inquiry</option>
                    <option value="Event Collaboration & Sponsorship">Event Collaboration &amp; CSR / Sponsorship</option>
                    <option value="Blood Donation Camp Partnership">Blood Donation Camp Partnership</option>
                    <option value="Twin Club International Inquiry">Twin Club &amp; Letterhead Exchange (Overseas)</option>
                    <option value="Alumni Connection">Alumni Network &amp; Mentorship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Message / Proposal *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={inquiry.message}
                    onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                    placeholder="Provide details about your query or how you would like to collaborate..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-[#002855] focus:ring-1 focus:ring-[#002855] focus:outline-hidden bg-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#002855] hover:bg-blue-900 text-white px-5 py-3 rounded-xl font-bold text-xs transition-colors flex items-center gap-2 cursor-pointer shadow-2xs"
                >
                  <Send className="w-3.5 h-3.5 text-[#F7A81B]" />
                  <span>Send Message to Secretariat</span>
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-3 animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-black text-base text-slate-950">Message Transmitted!</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto font-medium">
                  Thank you, <strong>{inquiry.name}</strong>. Your message has been forwarded to Club Secretary Rtr. Rohan Varma and President Rtr. SMIYLA CHRISTY. We usually respond within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setInquiry({ name: '', email: '', subject: 'General Inquiry', message: '' });
                  }}
                  className="mt-2 text-xs text-[#002855] font-bold underline cursor-pointer hover:text-blue-700"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
