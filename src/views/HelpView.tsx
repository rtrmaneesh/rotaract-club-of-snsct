import { useState } from 'react';
import { useClubData } from '../context/ClubDataContext';
import ImageWithFallback from '../components/ImageWithFallback';
import {
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle,
  Droplets,
  Pencil,
} from 'lucide-react';

interface HelpViewProps {
  onOpenJoin: () => void;
}

export default function HelpView({ onOpenJoin }: HelpViewProps) {
  const { boardMembers, clubInfo, siteContent, isEditorUnlocked, openManager } = useClubData();
  const help = siteContent.help;
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const president =
    boardMembers.find(
      (m) =>
        m.role.toLowerCase().includes('president') &&
        !m.role.toLowerCase().includes('past') &&
        !m.role.toLowerCase().includes('ipp')
    ) || boardMembers[0];

  const secAdmin =
    boardMembers.find(
      (m) => m.role.toLowerCase().includes('secretary') && m.role.toLowerCase().includes('admin')
    ) || boardMembers[1];

  const secComm =
    boardMembers.find(
      (m) =>
        m.role.toLowerCase().includes('secretary') &&
        (m.role.toLowerCase().includes('comm') || m.role.toLowerCase().includes('communication'))
    ) || boardMembers[2];

  const bloodChair =
    boardMembers.find(
      (m) => m.role.toLowerCase().includes('blood') || m.name.toLowerCase().includes('praveen')
    ) || {
      id: 'bm-21',
      name: 'Rtr. Praveen J',
      role: 'Blood Donor Cell Chair',
      email: 'rtrpraveenj@gmail.com',
      phone: '+91 63837 67465',
      photoUrl: 'https://lh3.googleusercontent.com/d/1lh0f70VC5dMHnJzpHJ4GW68ri4PTiwAz',
    };

  const presidentEmail = president?.email || 'rtr.smiyla@gmail.com';
  const secAdminEmail = secAdmin?.email || 'rtr.vishal19@gmail.com';
  const secCommEmail = secComm?.email || 'rtr.vishmitha@gmail.com';
  const bloodChairEmail = help.bloodEmail || bloodChair?.email || 'rtrpraveenj@gmail.com';
  const bloodChairPhone = help.bloodPhone || bloodChair?.phone || '+91 63837 67465';
  const bloodChairName = help.bloodName || bloodChair?.name || 'Rtr. Praveen J';
  const bloodChairPhoto = help.bloodPhotoUrl ?? bloodChair?.photoUrl ?? '';

  const faqs = help.faqs || [];

  const categories = ['All', 'Membership', 'Projects', 'Certificates', 'Leadership', 'Rotary'];
  const filteredFaqs = selectedCategory === 'All' ? faqs : faqs.filter((f) => f.category === selectedCategory);

  const contacts = [
    {
      role: president?.role || 'President',
      name: president?.name || 'Rtr. Smiyla Christy S E',
      email: presidentEmail,
      photoUrl: president?.photoUrl,
    },
    {
      role: secAdmin?.role || 'Secretary - Admin',
      name: secAdmin?.name || 'Rtr. Vishal P C',
      email: secAdminEmail,
      photoUrl: secAdmin?.photoUrl,
    },
    {
      role: secComm?.role || 'Secretary - Comm',
      name: secComm?.name || 'Rtr. Vishmitha B',
      email: secCommEmail,
      photoUrl: secComm?.photoUrl,
    },
    {
      role: 'Blood Donor Chair',
      name: bloodChair?.name || 'Rtr. Praveen J',
      email: bloodChairEmail,
      phone: bloodChairPhone,
      photoUrl: bloodChair?.photoUrl,
    },
  ];

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 relative">
        {isEditorUnlocked && (
          <button
            type="button"
            onClick={() => openManager('help')}
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-[#002855] text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-[#001d3d] cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#F7A81B]" />
            <span>Edit Help &amp; FAQs</span>
          </button>
        )}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            {help.headerEyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight">
            {help.headerTitle}
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            {help.headerSubtitle}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

        {/* 24/7 Emergency Blood Donor Cell Spotlight */}
        <section className="bg-white border border-rose-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              {bloodChairPhoto ? (
                <ImageWithFallback
                  src={bloodChairPhoto}
                  alt={bloodChairName}
                  className="w-16 h-16 rounded-lg object-cover object-top border border-slate-200 shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
                  <Droplets className="w-7 h-7" />
                </div>
              )}
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-700 inline-flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>{help.bloodHeading}</span>
                </p>
                <h2 className="text-xl font-bold text-slate-950">{bloodChairName}</h2>
                <p className="text-sm text-slate-600">
                  {help.bloodRole} &middot; {help.bloodDescription}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`tel:${bloodChairPhone.replace(/\s+/g, '')}`}
                className="bg-rose-700 hover:bg-rose-800 text-white text-sm font-medium px-4 py-2.5 rounded-md inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">{bloodChairPhone}</span>
              </a>
              <a
                href={`https://wa.me/${bloodChairPhone.replace(/[^0-9]/g, '')}?text=Hello%20Rtr.%20Praveen%20J,%20I%20have%20an%20urgent%20blood%20requirement`}
                target="_blank"
                rel="noreferrer"
                className="border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium px-4 py-2.5 rounded-md inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${bloodChairEmail}`}
                className="border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium px-3.5 py-2.5 rounded-md inline-flex items-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-600" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </section>

        {/* Direct Secretariat Directory */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Official Leadership Directory
              </p>
              <h2 className="text-2xl font-bold text-slate-950 mt-1">
                Direct Secretariat Contacts
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenJoin}
              className="text-sm font-semibold text-[#002855] hover:underline self-start sm:self-auto cursor-pointer"
            >
              Apply for Membership &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contacts.map((person) => (
              <div key={person.role} className="space-y-3 border-b border-slate-200 pb-5 sm:border-b-0 sm:pb-0">
                <div className="flex items-center gap-3">
                  {person.photoUrl && (
                    <ImageWithFallback
                      src={person.photoUrl}
                      alt={person.name}
                      className="w-11 h-11 rounded-md object-cover object-top border border-slate-200 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 truncate">
                      {person.role}
                    </div>
                    <div className="font-semibold text-sm text-slate-950 truncate">
                      {person.name}
                    </div>
                  </div>
                </div>
                <div className="space-y-1 text-xs">
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex items-center gap-1.5 text-[#002855] hover:underline break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{person.email}</span>
                  </a>
                  {person.phone && (
                    <div className="text-slate-600 flex items-center gap-1.5 tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{person.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-950">Frequently Asked Questions</h2>
            <div className="flex items-center gap-5 border-b border-slate-200 overflow-x-auto scrollbar-none">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setActiveFaq(0);
                    }}
                    className={`relative pb-3 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-[#002855] font-semibold' : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                    {active && <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-slate-200 border-b border-slate-200">
            {filteredFaqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={`${faq.category}-${index}`} id={`faq-item-${index}`}>
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full py-5 text-left flex items-center justify-between gap-6 cursor-pointer group"
                  >
                    <span className="text-base font-medium text-slate-950 group-hover:text-[#002855] transition-colors">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#002855] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Official Social Channels */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Official Channels
          </span>
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-700">
            <a
              href={clubInfo?.socials?.instagram || 'https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#002855] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <a
              href={clubInfo?.socials?.linkedin || 'https://www.linkedin.com/company/rotaract-club-of-snsct/'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#002855] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={clubInfo?.socials?.youtube || 'https://youtube.com/@rotaractclubofsnsct?si=AmDNgairW6EQC6Bw'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#002855] transition-colors"
            >
              <Youtube className="w-4 h-4" />
              <span>YouTube</span>
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
