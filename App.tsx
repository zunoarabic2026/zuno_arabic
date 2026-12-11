import React, { useState, useEffect, useRef } from 'react';
import { Camera, Upload, Link2, RotateCcw, X, ArrowUpLeft, Check } from 'lucide-react';

// ============================================================================
// EASY-TO-EDIT SOCIAL MEDIA CONFIGURATION (ARABIC)
// ============================================================================
type PlatformId = 'youtube' | 'instagram' | 'tiktok';

interface SocialLinkConfig {
  id: PlatformId;
  name: string;
  actionLabel: string;
  handle: string;
  url: string;
  iosDeepLink: string;
  androidIntent: string;
  clickHint: string;
}

const SOCIAL_LINKS_CONFIG: Record<PlatformId, SocialLinkConfig> = {
  youtube: {
    id: 'youtube',
    name: 'يوتيوب',
    actionLabel: 'اشترك',
    handle: '@ZUNO_ARABICPsychology',
    url: 'https://www.youtube.com/@ZUNO_ARABICPsychology?sub_confirmation=1',
    iosDeepLink: 'youtube://www.youtube.com/@ZUNO_ARABICPsychology?sub_confirmation=1',
    androidIntent:
      'intent://www.youtube.com/@ZUNO_ARABICPsychology?sub_confirmation=1#Intent;package=com.google.android.youtube;scheme=https;S.browser_fallback_url=https%3A%2F%2Fwww.youtube.com%2F%40ZUNO_ARABICPsychology%3Fsub_confirmation%3D1;end',
    clickHint: 'جارٍ فتح تطبيق يوتيوب...',
  },
  instagram: {
    id: 'instagram',
    name: 'إنستغرام',
    actionLabel: 'تابعنا',
    handle: '@zuno.arabic.2026',
    url: 'https://www.instagram.com/zuno.arabic.2026/reels/',
    iosDeepLink: 'instagram://user?username=zuno.arabic.2026',
    androidIntent:
      'intent://www.instagram.com/_u/zuno.arabic.2026/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=https%3A%2F%2Fwww.instagram.com%2Fzuno.arabic.2026%2Freels%2F;end',
    clickHint: 'جارٍ فتح تطبيق إنستغرام...',
  },
  tiktok: {
    id: 'tiktok',
    name: 'تيك توك',
    actionLabel: 'تابعنا',
    handle: '@zunoarabic',
    url: 'https://www.tiktok.com/@zunoarabic',
    iosDeepLink: 'snssdk1233://user/profile/@zunoarabic',
    androidIntent:
      'intent://www.tiktok.com/@zunoarabic#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=https%3A%2F%2Fwww.tiktok.com%2F%40zunoarabic;end',
    clickHint: 'جارٍ فتح تطبيق تيك توك...',
  },
};

const PLATFORM_ORDER: PlatformId[] = ['youtube', 'instagram', 'tiktok'];

// Default ZUNO profile picture (inlined at build time)
const DEFAULT_AVATAR = 'data:image/png;base64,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pZWTC4snzl88dfnyYn84cejQnicefTXb+MNnv/y911/92CNP3JVO7HHRVOlsnnc6jcl2Y7TRM96xwWF1hUsdHzcbkw8perOL76LevIu235ZpZjrALcpIhFctifjUS1pUHZFZG9+/78ATDz702c9+5uvffeHv/MJ/ds9TT64a8yzMnXzt5NKVi71+X6PJXXsrk5ZiQeEiJ4mYRhx30kYnL2W1n68PsrOXl06vrzUP7k/3z3/11Zf/8mvPPv3o44dm5pqDbEej4frrxpVd9k6sBp7VXElLvSozMtyjvIqbJeXV6+/mr3k3jd+2beISOQ/4vG408JeG54cq9W7K++4gf+Lgkbt2zf/eH/2Bn2n//D/+pYuj4TdPvvq9hXMLG+uZ0bTdaTTbrnCry6tK4vI2uxJfeV84U3hTeluame7MRJvNUORtUtrk9eUrF1114MnHX1m78qk//+z9dx199PDdbnF5T6sTaRXHZpx/fP133KeBQpa6sM+S8Tsjb65GkAvynhxXHXhPOt+m0xB41tLIO15GR44MKtOqalSlXe/90Ac+EFXuTz/zp4cfOPbkx3/85YWLL7z+2ounX7/UW89FhkW53tvIhllkonazHds4jpLIxtZaYyKeBMrS5XnZ6/XyrIiSRE1cVJq0utJpXxj024f3nu2vff6vvrx/756P0FF/MNNIfDEyno8bEjY13qmAMXPXeo7L157ecdnoTY476UntghkfhXfeV1Npw5Z5FIs1fiqNZoy5f8++2WaTp4J9x44+/Mwzp5eufO/ipddXVl0alb7MysJ7H0c2ska8c1VZlPCV544LVSmlM06t8NBXis98Ncp55HNRaTTz7FpGXpYi8Xt3LEXud//k/zl04OCuTseOhjNp2jImEeH2HKshJwHeOufISHBjlHDjtnCjhdvVmNtt8G7XN3GUpuloNGinSeKqjtEWuZjndx88+JWvfGXv4YP77jt66vLlE+cvLPYGcXei4o2YipeALd/qU69B4US2EM7HT5xkk1PIBpGIVhoVcTywtmdlaveerzz3tSOHDre9dJzjZhyJGicqrMtubAzz8v453ncUMs258wyqkRjXgEJX2Sw7sGd+PdtYyQZHHry/SpPvnjt7vreRexInqkPp1YGSHcgYlXHV5shY5t4EIUkDGxAimfG58RUrZagSaZxuiI9mp16+cLrS6uj83uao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';

const STORAGE_KEYS = {
  activePlatform: 'zuno_ar_active_avatar_platform_v1',
  avatars: 'zuno_ar_platform_avatars_v1',
};

// ============================================================================
// OFFICIAL PLATFORM SVG ICONS
// ============================================================================
function PlatformIcon({ platform, className = 'w-6 h-6' }: { platform: PlatformId; className?: string }) {
  if (platform === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }

  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.activePlatform);
      if (saved === 'youtube' || saved === 'instagram' || saved === 'tiktok') {
        return saved;
      }
    } catch {
      // Ignore storage restrictions
    }
    return 'youtube';
  });

  const [avatars, setAvatars] = useState<Record<PlatformId, string>>(() => {
    const defaults: Record<PlatformId, string> = {
      youtube: DEFAULT_AVATAR,
      instagram: DEFAULT_AVATAR,
      tiktok: DEFAULT_AVATAR,
    };
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.avatars);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          youtube: parsed.youtube || DEFAULT_AVATAR,
          instagram: parsed.instagram || DEFAULT_AVATAR,
          tiktok: parsed.tiktok || DEFAULT_AVATAR,
        };
      }
    } catch {
      // Ignore storage restrictions
    }
    return defaults;
  });

  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [urlError, setUrlError] = useState('');
  const [imageLoadFailed, setImageLoadFailed] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.activePlatform, selectedPlatform);
    } catch {
      // Ignore storage restrictions
    }
  }, [selectedPlatform]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.avatars, JSON.stringify(avatars));
    } catch {
      // Ignore storage restrictions
    }
  }, [avatars]);

  useEffect(() => {
    setImageLoadFailed(false);
  }, [selectedPlatform, avatars]);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleOpenSocial = (e: React.MouseEvent<HTMLAnchorElement>, item: SocialLinkConfig) => {
    showStatus(item.clickHint);

    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);

    if (isAndroid) {
      // Android Chrome/Brave: launch native app directly via Intent URI with built-in browser fallback
      e.preventDefault();
      window.location.href = item.androidIntent;
      return;
    }

    if (isIOS) {
      // iOS: launch native app via custom URL scheme, fallback to web only if app didn't open
      e.preventDefault();
      let appOpened = false;
      const markOpened = () => {
        appOpened = true;
      };
      document.addEventListener('visibilitychange', markOpened, { once: true });
      window.addEventListener('pagehide', markOpened, { once: true });
      window.addEventListener('blur', markOpened, { once: true });

      const fallbackTimer = window.setTimeout(() => {
        document.removeEventListener('visibilitychange', markOpened);
        window.removeEventListener('pagehide', markOpened);
        window.removeEventListener('blur', markOpened);
        if (!appOpened && !document.hidden) {
          window.open(item.url, '_blank', 'noopener,noreferrer');
        }
      }, 900);

      try {
        window.location.href = item.iosDeepLink;
      } catch {
        window.clearTimeout(fallbackTimer);
        window.open(item.url, '_blank', 'noopener,noreferrer');
      }
    }
  };

  const handleOpenModal = () => {
    const current = avatars[selectedPlatform];
    setUrlInput(current.startsWith('http') ? current : '');
    setUrlError('');
    setIsAvatarModalOpen(true);
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setUrlError('يرجى لصق رابط الصورة.');
      return;
    }
    if (!/^https?:\/\/.+/i.test(trimmed)) {
      setUrlError('يجب أن يبدأ الرابط بـ https:// أو http://');
      return;
    }
    setAvatars((prev) => ({ ...prev, [selectedPlatform]: trimmed }));
    setIsAvatarModalOpen(false);
    showStatus(`تم تحديث صورة ${SOCIAL_LINKS_CONFIG[selectedPlatform].name}.`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUrlError('يرجى اختيار ملف صورة صالح (PNG, JPG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatars((prev) => ({ ...prev, [selectedPlatform]: reader.result as string }));
        setIsAvatarModalOpen(false);
        showStatus(`تم رفع صورة ${SOCIAL_LINKS_CONFIG[selectedPlatform].name}.`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleResetAvatar = () => {
    setAvatars((prev) => ({ ...prev, [selectedPlatform]: DEFAULT_AVATAR }));
    setUrlInput('');
    setUrlError('');
    setIsAvatarModalOpen(false);
    showStatus(`تمت استعادة الصورة الافتراضية لـ ${SOCIAL_LINKS_CONFIG[selectedPlatform].name}.`);
  };

  const activeAvatarSrc = imageLoadFailed ? DEFAULT_AVATAR : avatars[selectedPlatform];

  return (
    <div
      dir="rtl"
      lang="ar"
      className="min-h-screen w-full text-white flex flex-col justify-between relative overflow-x-hidden selection:bg-[#E50914] selection:text-white"
      style={{
        backgroundColor: '#080808',
        fontFamily: "'Cairo', 'Tajawal', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Subtle Cinematic Red Ambient Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(229, 9, 20, 0.16) 0%, rgba(229, 9, 20, 0.04) 38%, rgba(8, 8, 8, 0) 70%)',
        }}
      />

      {/* Main Centered Container */}
      <main className="relative z-10 w-full max-w-md mx-auto px-5 pt-12 pb-8 flex-1 flex flex-col items-center justify-center">
        {/* PROFILE SECTION */}
        <section className="w-full flex flex-col items-center text-center mb-9">
          {/* Circular Profile Picture with Crimson Ring */}
          <div className="relative group mb-5">
            <div
              className="absolute -inset-1 rounded-full opacity-75 blur-md transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: 'linear-gradient(135deg, #E50914 0%, #6b0006 50%, #E50914 100%)',
              }}
            />
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[2px] bg-gradient-to-b from-[#E50914] via-[#E50914]/60 to-[#262626] shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0e0e0e]">
                <img
                  src={activeAvatarSrc}
                  alt={`صورة ZUNO على ${SOCIAL_LINKS_CONFIG[selectedPlatform].name}`}
                  onError={() => setImageLoadFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Subtle Customize Trigger */}
            <button
              type="button"
              onClick={handleOpenModal}
              title="تغيير أو رفع صورة الملف الشخصي"
              aria-label="تغيير أو رفع صورة الملف الشخصي"
              className="absolute bottom-0 left-0 w-8 h-8 rounded-full bg-[#141414] border border-white/15 text-gray-300 hover:text-white hover:border-[#E50914] hover:bg-[#E50914] flex items-center justify-center shadow-lg transition-all duration-200 active:scale-95"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Small Platform Profile-Picture Selector */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#121212] border border-white/10 mb-6 shadow-inner"
            role="tablist"
            aria-label="اختيار مصدر صورة الملف الشخصي"
          >
            {PLATFORM_ORDER.map((platform) => {
              const isSelected = selectedPlatform === platform;
              const label = SOCIAL_LINKS_CONFIG[platform].name;
              return (
                <button
                  key={platform}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#E50914] text-white shadow-[0_0_12px_rgba(229,9,20,0.45)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <PlatformIcon platform={platform} className="w-3 h-3" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Brand Name */}
          <h1
            dir="ltr"
            className="text-4xl sm:text-5xl font-extrabold tracking-[0.18em] text-white uppercase mb-2.5 drop-shadow-[0_2px_16px_rgba(229,9,20,0.22)]"
          >
            ZUNO
          </h1>

          {/* Tagline */}
          <p className="text-sm sm:text-base font-bold text-[#E50914] mb-2">
            افهم السلوك البشري.
          </p>

          {/* Short Description */}
          <p className="text-sm sm:text-base text-gray-300/90 font-normal max-w-xs leading-relaxed">
            اكتشف العلم وراء عقلك.
          </p>
        </section>

        {/* SOCIAL MEDIA BUTTONS */}
        <section className="w-full flex flex-col gap-3.5" aria-label="حسابات ZUNO الرسمية">
          {PLATFORM_ORDER.map((platform) => {
            const item = SOCIAL_LINKS_CONFIG[platform];
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleOpenSocial(e, item)}
                className="group relative w-full rounded-2xl p-[1px] bg-gradient-to-l from-white/10 via-white/5 to-[#E50914]/30 hover:from-[#E50914] hover:via-[#E50914]/70 hover:to-[#E50914] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.65)] hover:shadow-[0_10px_32px_rgba(229,9,20,0.25)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]"
              >
                <div className="relative w-full rounded-[15px] bg-[#101010] group-hover:bg-[#140a0b] px-5 py-4 flex items-center justify-between transition-colors duration-300 overflow-hidden">
                  {/* Subtle hover red sheen */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'linear-gradient(270deg, rgba(229,9,20,0.10) 0%, rgba(229,9,20,0.02) 60%, transparent 100%)',
                    }}
                  />

                  {/* Right (in RTL): Icon + Platform Name + Handle */}
                  <div className="relative z-10 flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#181818] border border-white/10 group-hover:border-[#E50914]/60 group-hover:bg-[#E50914]/15 flex items-center justify-center text-white group-hover:text-[#E50914] transition-all duration-300 shrink-0">
                      <PlatformIcon platform={item.id} className="w-5 h-5" />
                    </div>
                    <div className="text-right min-w-0">
                      <div className="text-base font-semibold text-white tracking-wide">
                        {item.name}
                      </div>
                      <div dir="ltr" className="text-xs text-gray-400 truncate text-right">
                        {item.handle}
                      </div>
                    </div>
                  </div>

                  {/* Left (in RTL): Action Pill */}
                  <div className="relative z-10 flex items-center gap-2 shrink-0">
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#E50914]/15 text-[#ff3b45] border border-[#E50914]/40 group-hover:bg-[#E50914] group-hover:text-white group-hover:border-[#E50914] transition-all duration-300">
                      {item.actionLabel}
                    </span>
                    <ArrowUpLeft className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>
                </div>
              </a>
            );
          })}
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-6 text-center">
        <p dir="ltr" className="text-xs tracking-[0.15em] text-gray-500 uppercase">
          © 2026 ZUNO.
        </p>
      </footer>

      {/* TOAST NOTIFICATION */}
      {statusMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#161616] border border-[#E50914]/50 text-xs text-white shadow-2xl flex items-center gap-2 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-[#E50914]" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* PROFILE PICTURE CUSTOMIZATION MODAL */}
      {isAvatarModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="avatar-modal-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[#111111] border border-white/15 p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 id="avatar-modal-title" className="text-sm font-semibold text-white">
                صورة {SOCIAL_LINKS_CONFIG[selectedPlatform].name}
              </h2>
              <button
                type="button"
                onClick={() => setIsAvatarModalOpen(false)}
                aria-label="إغلاق"
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Upload Image Button */}
            <div className="mb-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1a1a1a] hover:bg-[#222222] border border-white/10 hover:border-[#E50914]/60 text-xs font-medium text-white flex items-center justify-center gap-2 transition-all"
              >
                <Upload className="w-4 h-4 text-[#E50914]" />
                <span>رفع صورة من الجهاز</span>
              </button>
            </div>

            {/* Paste Image URL Form */}
            <form onSubmit={handleApplyUrl} className="space-y-3">
              <div>
                <label htmlFor="avatar-url-input" className="block text-xs text-gray-400 mb-1.5">
                  أو الصق رابط الصورة
                </label>
                <div className="relative">
                  <Link2 className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="avatar-url-input"
                    type="url"
                    dir="ltr"
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value);
                      setUrlError('');
                    }}
                    placeholder="https://example.com/avatar.jpg"
                    className="w-full pr-8 pl-3 py-2 rounded-xl bg-[#080808] border border-white/15 focus:border-[#E50914] focus:outline-none text-xs text-white placeholder-gray-600 text-left"
                  />
                </div>
                {urlError && <p className="text-[11px] text-[#ff4d57] mt-1.5">{urlError}</p>}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleResetAvatar}
                  className="px-3 py-2 rounded-xl bg-[#181818] hover:bg-[#222222] border border-white/10 text-xs text-gray-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة تعيين</span>
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 rounded-xl bg-[#E50914] hover:bg-[#c80812] text-xs font-semibold text-white transition-colors"
                >
                  حفظ رابط الصورة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
