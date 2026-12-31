import { useState, useEffect, FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CLUB_INFO } from '../data/clubData';
import { X, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { submitJoinDetailsToGoogleSheet, JoinSubmission } from '../services/joinSheetService';
import MemberAdminDrawer from './MemberAdminDrawer';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEPARTMENTS = [
  'Artificial Intelligence & Data Science (AI & DS)',
  'Computer Science & Engineering (CSE)',
  'Information Technology (IT)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Mechanical Engineering (MECH)',
  'Civil Engineering (CIVIL)',
  'Computer Science & Business Systems (CSBS)',
  'Master of Business Administration (MBA)',
  'Master of Computer Applications (MCA)',
  'Other Department',
];

const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate (PG)'];

export default function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<JoinSubmission | null>(null);

  const [name, setName] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [customDepartment, setCustomDepartment] = useState('');
  const [year, setYear] = useState(YEARS[0]);
  const [personalEmail, setPersonalEmail] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!mounted) return null;

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please enter your full name';

    if (department === 'Other Department' && !customDepartment.trim()) {
      errs.department = 'Please specify your department';
    }

    if (!personalEmail.trim()) {
      errs.personalEmail = 'Please enter your personal email ID';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalEmail.trim())) {
      errs.personalEmail = 'Please enter a valid email address';
    }

    if (!contactNo.trim()) {
      errs.contactNo = 'Please enter your contact number';
    } else if (contactNo.trim().replace(/\D/g, '').length < 10) {
      errs.contactNo = 'Please enter a valid 10-digit contact number';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const finalDepartment = department === 'Other Department' ? customDepartment.trim() : department;

    try {
      const result = await submitJoinDetailsToGoogleSheet({
        name: name.trim(),
        department: finalDepartment,
        year,
        personalEmail: personalEmail.trim(),
        contactNo: contactNo.trim(),
      });
      if (!result.success || !result.submission) {
        if (result.errors) {
          setErrors(result.errors);
        } else {
          setErrors({ form: result.message || 'Unable to submit application right now.' });
        }
        return;
      }
      setSubmittedData(result.submission);
    } catch (err) {
      console.error('Error during form submission:', err);
      setErrors({ form: 'Unable to submit your application right now. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setDepartment(DEPARTMENTS[0]);
    setCustomDepartment('');
    setYear(YEARS[0]);
    setPersonalEmail('');
    setContactNo('');
    setErrors({});
    setSubmittedData(null);
    onClose();
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          id="join-modal-portal"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          aria-labelledby="join-modal-title"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            id="join-modal-dialog"
            className="relative w-full max-w-lg bg-white text-slate-900 rounded-xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] z-10 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#002855]">
                  Membership Application
                </p>
                <h3 id="join-modal-title" className="text-xl font-bold text-slate-950 mt-0.5">
                  Join Rotaract SNSCT
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{CLUB_INFO.collegeName}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close join form"
                className="p-1.5 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              {!submittedData ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* 1. Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="join-form-name" className="block text-xs font-semibold text-slate-700">
                      1. Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="join-form-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="Enter your full name"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-hidden ${
                        errors.name
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-slate-300 focus:border-[#002855]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-rose-600">{errors.name}</p>}
                  </div>

                  {/* 2. Department */}
                  <div className="space-y-1.5">
                    <label htmlFor="join-form-department" className="block text-xs font-semibold text-slate-700">
                      2. Department <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="join-form-department"
                      value={department}
                      onChange={(e) => {
                        setDepartment(e.target.value);
                        if (errors.department) setErrors({ ...errors, department: '' });
                      }}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden cursor-pointer"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    {department === 'Other Department' && (
                      <input
                        type="text"
                        value={customDepartment}
                        onChange={(e) => {
                          setCustomDepartment(e.target.value);
                          if (errors.department) setErrors({ ...errors, department: '' });
                        }}
                        placeholder="Specify your department"
                        className="w-full mt-2 px-3.5 py-2 text-sm rounded-md bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-[#002855] focus:outline-hidden"
                      />
                    )}
                    {errors.department && <p className="text-xs text-rose-600">{errors.department}</p>}
                  </div>

                  {/* 3. Year */}
                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-slate-700">
                      3. Year of Study <span className="text-rose-600">*</span>
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                      {YEARS.map((yr) => {
                        const selected = year === yr;
                        return (
                          <button
                            type="button"
                            key={yr}
                            onClick={() => setYear(yr)}
                            className={`py-2 px-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#002855] text-white border-[#002855]'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                            }`}
                          >
                            {yr === 'Postgraduate (PG)' ? 'PG' : yr.replace(' Year', '')}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Personal Mail ID */}
                  <div className="space-y-1.5">
                    <label htmlFor="join-form-email" className="block text-xs font-semibold text-slate-700">
                      4. Personal Mail ID <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="join-form-email"
                      type="email"
                      required
                      value={personalEmail}
                      onChange={(e) => {
                        setPersonalEmail(e.target.value);
                        if (errors.personalEmail) setErrors({ ...errors, personalEmail: '' });
                      }}
                      placeholder="name@gmail.com"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-hidden ${
                        errors.personalEmail
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-slate-300 focus:border-[#002855]'
                      }`}
                    />
                    {errors.personalEmail && (
                      <p className="text-xs text-rose-600">{errors.personalEmail}</p>
                    )}
                  </div>

                  {/* 5. Contact No */}
                  <div className="space-y-1.5">
                    <label htmlFor="join-form-contact" className="block text-xs font-semibold text-slate-700">
                      5. Contact Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="join-form-contact"
                      type="tel"
                      required
                      value={contactNo}
                      onChange={(e) => {
                        setContactNo(e.target.value);
                        if (errors.contactNo) setErrors({ ...errors, contactNo: '' });
                      }}
                      placeholder="10-digit mobile / WhatsApp number"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-hidden tabular-nums ${
                        errors.contactNo
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-slate-300 focus:border-[#002855]'
                      }`}
                    />
                    {errors.contactNo && (
                      <p className="text-xs text-rose-600">{errors.contactNo}</p>
                    )}
                  </div>

                  <div className="pt-2 space-y-2.5">
                    {errors.form && (
                      <p className="text-xs text-rose-600 text-center" role="alert">
                        {errors.form}
                      </p>
                    )}
                    <button
                      type="submit"
                      id="submit-join-details-btn"
                      disabled={isSubmitting}
                      className="w-full bg-[#002855] hover:bg-[#001d3d] text-white py-3 rounded-md font-medium text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <span>Submit Application</span>
                      )}
                    </button>

                    <p className="text-center text-xs text-slate-500 inline-flex w-full items-center justify-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                      <span>Details are accessible only to Rotaract club coordinators.</span>
                    </p>
                  </div>
                </form>
              ) : (
                <div className="py-2 space-y-5">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-950">Application Received</h4>
                    <p className="text-sm text-slate-600">
                      Thank you, <strong className="text-slate-950">{submittedData.name}</strong>. Your details have been submitted successfully.
                    </p>
                  </div>

                  <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-xs sm:text-sm">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Name</dt>
                      <dd className="font-medium text-slate-950 text-right">{submittedData.name}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Department</dt>
                      <dd className="font-medium text-slate-950 text-right">{submittedData.department}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Year</dt>
                      <dd className="font-medium text-slate-950 text-right">{submittedData.year}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Email</dt>
                      <dd className="font-medium text-slate-950 text-right break-all">{submittedData.personalEmail}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500">Contact</dt>
                      <dd className="font-mono-code font-medium text-slate-950 text-right tabular-nums">{submittedData.contactNo}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full bg-[#002855] hover:bg-[#001d3d] text-white py-3 rounded-md font-medium text-sm transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}

              {/* Passcode-gated Rotaract Member Portal */}
              <MemberAdminDrawer />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
