import React, { useState } from 'react';
import {
  X,
  Sparkles,
  User,
  Briefcase,
  RotateCcw,
  Check,
  Mail,
  Phone,
  MapPin,
  Building,
  Image as ImageIcon,
  CalendarClock,
  Upload,
} from 'lucide-react';
import { ProfileInfo } from '../types/portfolio';
import { defaultProfile } from '../data/portfolioData';
import { soundManager } from '../utils/audio';
import { readAndResizeImage, approxDataUrlKb } from '../utils/imageUpload';

interface ClientCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileInfo;
  onUpdateProfile: (updated: ProfileInfo) => void;
  darkMode: boolean;
}

const targetRolePresets = [
  {
    id: 'supervisor',
    label: 'Sales Supervisor',
    title: 'Sales Supervisor | B2B Sales, Team Leadership & Sales Analytics',
    headline:
      'Results-driven and strategic sales professional with a proven track record in driving revenue growth, managing key accounts, and leading high-performing teams.',
  },
  {
    id: 'operations',
    label: 'Sales Operations',
    title: 'Sales Operations & Administration Supervisor',
    headline:
      'Sales operations specialist who keeps the order-to-delivery engine accurate — transactions, approvals, documentation and management reporting.',
  },
  {
    id: 'analyst',
    label: 'Sales Analyst',
    title: 'Sales Analyst | Business Analytics & Performance Reporting',
    headline:
      'Analytical sales professional turning raw transactional data into performance, productivity and conversion insight using Power BI and advanced Excel.',
  },
];

export const ClientCustomizerModal: React.FC<ClientCustomizerModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
  darkMode,
}) => {
  const [formData, setFormData] = useState<ProfileInfo>({ ...profile });
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [photoStatus, setPhotoStatus] = useState('');
  const [photoError, setPhotoError] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setPhotoError(false);
    setPhotoStatus('');

    try {
      const dataUrl = await readAndResizeImage(file);
      setFormData((prev) => ({ ...prev, avatarUrl: dataUrl }));
      setPhotoStatus(`Photo ready (${approxDataUrlKb(dataUrl)} KB) — click Apply Changes to save.`);
      soundManager.playTone(780, 0.06);
    } catch (err) {
      setPhotoError(true);
      setPhotoStatus(err instanceof Error ? err.message : 'Could not process that image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (!isOpen) return null;

  const inputClass = `w-full px-3 py-2 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
    darkMode
      ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-500'
      : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
  }`;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playTone(800, 0.08);
    onUpdateProfile(formData);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div
        className={`w-full max-w-2xl rounded-2xl shadow-2xl border p-6 relative my-8 ${
          darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">Tailor This Portfolio</h2>
              <p className="text-xs text-slate-400">
                Personalise the page before sending it to a specific company or recruiter.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          {/* Target employer */}
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-transparent border border-indigo-500/30">
            <div className="flex items-center gap-2 mb-1.5">
              <Building className="w-4 h-4 text-indigo-400" />
              <label className="text-xs font-bold text-indigo-300">Target Company (optional)</label>
            </div>
            <p className="text-[11px] text-slate-400 mb-2">
              Enter the employer you are applying to. A personalised banner will appear at the top of
              the portfolio — a strong touch when you send the link with your application.
            </p>
            <input
              type="text"
              placeholder="e.g. Nestlé Philippines, Ayala Land, Woolworths Group"
              value={formData.clientNameTarget || ''}
              onChange={(e) => setFormData({ ...formData, clientNameTarget: e.target.value })}
              className={inputClass}
            />
          </div>

          {/* Role angle presets */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Position the portfolio for a role type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {targetRolePresets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    soundManager.playTone(620, 0.05);
                    setFormData({ ...formData, title: p.title, headline: p.headline });
                  }}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                    formData.title === p.title
                      ? 'bg-indigo-500/15 border-indigo-500 text-indigo-300 ring-1 ring-indigo-500/50'
                      : darkMode
                      ? 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <div className="text-xs font-bold truncate">{p.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Reframe headline</div>
                </button>
              ))}
            </div>
          </div>

          {/* Core fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" /> Professional Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Headline</label>
            <input
              type="text"
              required
              value={formData.headline}
              onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Professional Summary
            </label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5" /> Availability Message
            </label>
            <input
              type="text"
              value={formData.availabilityText}
              onChange={(e) => setFormData({ ...formData, availabilityText: e.target.value })}
              className={inputClass}
            />
          </div>

          {/* Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1">
                <Mail className="w-3 h-3" /> Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`${inputClass} text-xs`}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1">
                <Phone className="w-3 h-3" /> Phone
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={`${inputClass} text-xs font-mono`}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className={`${inputClass} text-xs`}
              />
            </div>
          </div>

          {/* Photo uploader */}
          <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-emerald-400" />
              <label className="text-xs font-bold text-emerald-300">Your Profile Photo</label>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={formData.avatarUrl}
                alt="Profile preview"
                className="w-20 h-20 rounded-2xl object-cover object-top bg-slate-800 ring-2 ring-emerald-500/40 shrink-0"
              />

              <div className="flex-1 min-w-0 space-y-2">
                <label
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                    darkMode
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-600'
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? 'Processing…' : 'Upload your photo'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>

                {photoStatus && (
                  <p
                    className={`text-[11px] flex items-center gap-1 ${
                      photoError ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {!photoError && <Check className="w-3 h-3" />}
                    <span>{photoStatus}</span>
                  </p>
                )}

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Your photo is stored in this browser and stays on the site after refresh. It is
                  never uploaded anywhere.
                </p>
              </div>
            </div>

            <details className="group">
              <summary className="text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer select-none">
                Or paste an image URL / file path
              </summary>
              <input
                type="text"
                value={formData.avatarUrl.startsWith('data:') ? '' : formData.avatarUrl}
                placeholder="/images/my-photo.jpg"
                onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                className={`${inputClass} text-xs font-mono mt-2`}
              />
            </details>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800/60">
            <button
              type="button"
              onClick={() => {
                soundManager.playTone(400, 0.05);
                setFormData({ ...defaultProfile });
              }}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all active:scale-95 cursor-pointer"
              >
                {saved ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Applied</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Apply Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
