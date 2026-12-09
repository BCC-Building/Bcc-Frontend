
import { useEffect, useState, useRef, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";

export default function WelcomePopup() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const showTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  // ─── Check if popup should show ──────────────────────────────────────────
  useEffect(() => {
    const checkPopup = () => {
      //  1. Check if already seen
      const hasSeen = localStorage.getItem("bcc_welcome_seen");
      if (hasSeen) {
        setVisible(false);
        return;
      }

      //  2. Don't show on admin dashboard
      const path = location.pathname;
      if (path.includes("/admin") || path.includes("/dashboard")) {
        setVisible(false);
        return;
      }

      //  3. Show popup after 600ms
      showTimerRef.current = setTimeout(() => {
        setVisible(true);
        //  3. Mark as seen immediately when shown
        localStorage.setItem("bcc_welcome_seen", "true");
      }, 600);
    };

    checkPopup();

    return () => {
      if (showTimerRef.current) clearTimeout(showTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [location.pathname]);

  const handleClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setClosing(true);
    closeTimerRef.current = setTimeout(() => setVisible(false), 300);
  }, []);

  if (!visible) return null;

  return (
    <>
      <aside
        className={`wp-notice ${closing ? "wp-notice--out" : "wp-notice--in"}`}
        aria-label="Welcome to BCC"
      >
        <div
          className={`wp-popup ${closing ? "wp-popup--out" : "wp-popup--in"}`}
        >
          {/* Top glow */}
          <div className="wp-top-glow" aria-hidden="true" />

          {/* Close button */}
          <button
            className="wp-close"
            onClick={handleClose}
            aria-label="Close welcome popup"
          >
            <X size={18} aria-hidden="true" />
          </button>

          {/* Header */}
          <div className="wp-header">
            <p className="wp-eyebrow">Welcome to BCC</p>
            <h2 className="wp-title">Ready for your next project?</h2>
          </div>

          {/* Body */}
          <div className="wp-body">
            <p className="wp-message">
              See how BCC turns plans into lasting projects with
              <strong> confidence</strong>.
            </p>

            <Link className="wp-cta" to="/projects">
              Explore Projects →
            </Link>
          </div>
          <div className="wp-footer-bar" aria-hidden="true" />
        </div>
      </aside>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500;600&display=swap');

        .wp-notice {
          position: fixed;
          right: 88px;
          bottom: 24px;
          z-index: 9999;
          width: min(390px, calc(100vw - 32px));
          pointer-events: none;
        }

        .wp-notice--in { animation: wp-notice-in 0.3s ease both; }
        .wp-notice--out { animation: wp-notice-in 0.3s ease reverse both; }

        @keyframes wp-notice-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ─── Popup card ─── */
        .wp-popup {
          position: relative;
          width: 100%;
          pointer-events: auto;
          background: linear-gradient(145deg, #0d1629 0%, #111827 60%, #0d1629 100%);
          border-radius: 18px;
          border: 1px solid rgba(234, 163, 32, 0.22);
          overflow: hidden;
          box-shadow:
            0 0 0 1px rgba(234,163,32,0.07),
            0 18px 48px rgba(0,0,0,0.25),
            0 0 60px rgba(234,163,32,0.04) inset;
        }

        .wp-popup--in { animation: wp-popup-in 0.3s ease both; }
        .wp-popup--out { animation: wp-popup-in 0.3s ease reverse both; }

        @keyframes wp-popup-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ─── Top glow ─── */
        .wp-top-glow {
          position: absolute;
          top: -70px; left: 50%;
          transform: translateX(-50%);
          width: 320px; height: 140px;
          background: radial-gradient(ellipse, rgba(234,163,32,0.14) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        /* ─── Close button ─── */
        .wp-close {
          position: absolute;
          top: 14px; right: 14px;
          width: 32px; height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: #445566;
          font-size: 13px;
          z-index: 10;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
          line-height: 1;
        }

        .wp-close:hover {
          background: rgba(234,163,32,0.12);
          border-color: rgba(234,163,32,0.32);
          color: #eaa320;
        }

        /* ─── Header ─── */
        .wp-header {
          padding: 22px 52px 0 22px;
          text-align: left;
          position: relative;
          z-index: 1;
        }

        .wp-eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #eaa320;
          margin: 0 0 8px;
          animation: wp-fade-up 0.5s 0.5s both;
        }

        .wp-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700;
          color: #ffffff;
          line-height: 1.25;
          margin: 0 0 14px;
          animation: wp-fade-up 0.5s 0.65s both;
        }

        @keyframes wp-fade-up {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ─── Body ─── */
        .wp-body {
          padding: 0 22px 18px;
          text-align: left;
          position: relative; z-index: 1;
          animation: wp-fade-up 0.5s 0.9s both;
        }

        .wp-message {
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px; font-weight: 300;
          line-height: 1.78;
          color: #6a7e94;
          margin: 0 0 14px;
        }

        .wp-message strong {
          color: #d4a93a;
          font-weight: 500;
        }

        /* ─── CTA Button ─── */
        .wp-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 13px 20px;
          background: linear-gradient(135deg, #c8922a 0%, #eaa320 50%, #f5c842 100%);
          border: none;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: #0a0f1e;
          position: relative;
          overflow: hidden;
          margin-bottom: 4px;
          box-shadow: 0 6px 24px rgba(234,163,32,0.25);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .wp-cta::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 55%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent);
          animation: wp-shimmer 2.6s ease-in-out infinite;
        }

        @keyframes wp-shimmer {
          0%      { left: -100%; }
          50%, 100% { left: 160%; }
        }

        .wp-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(234,163,32,0.38);
          color: #0a0f1e;
        }

        .wp-cta:active {
          transform: translateY(0);
        }

        /* ─── Animated gold footer bar ─── */
        .wp-footer-bar {
          height: 3px;
          background: linear-gradient(90deg, #c8922a, #eaa320, #f5c842, #eaa320, #c8922a);
          background-size: 200% 100%;
          animation: wp-gold-move 3s linear infinite;
        }

        @keyframes wp-gold-move {
          0%   { background-position: 0% 0%; }
          100% { background-position: 200% 0%; }
        }

        /* ─── Responsive ─── */
        @media (max-width: 480px) {
          .wp-notice {
            right: 88px;
            bottom: 16px;
            width: min(340px, calc(100vw - 104px));
          }
          .wp-popup { max-width: none; }
          .wp-header { padding: 18px 48px 0 18px; }
          .wp-eyebrow { margin-bottom: 6px; }
          .wp-title { font-size: 17px; margin-bottom: 10px; }
          .wp-body { padding: 0 18px 14px; }
          .wp-message { font-size: 12px; line-height: 1.55; margin-bottom: 10px; }
          .wp-cta { min-height: 44px; margin-bottom: 4px; }
        }

        @media (max-width: 359px) {
          .wp-notice {
            left: 16px;
            right: 16px;
            bottom: 88px;
            width: auto;
          }
        }
      `}</style>
    </>
  );
}