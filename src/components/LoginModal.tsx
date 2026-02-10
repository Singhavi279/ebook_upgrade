import { useState } from 'react';
import { X, Check, CheckCircle, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useResponsive } from '../hooks/useResponsive';

interface LoginModalProps {
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
}

export function LoginModal({ onClose, onLogin }: LoginModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'value' | 'phone' | 'otp' | 'success'>('value');
  const [downloadLink, setDownloadLink] = useState('');
  const { isMobile } = useResponsive();

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      setDownloadLink('https://example.com/download/ebook.pdf');
      setStep('success');
      setTimeout(() => {
        onLogin('user@example.com', 'password');
      }, 2000);
    }
  };

  // Ebook cover image from first page
  const ebookCoverUrl = 'https://images.unsplash.com/photo-1751984034233-eb9d2c0937c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVnbmFudCUyMHdvbWFuJTIwaGVhbHRoeSUyMGZvb2QlMjBudXRyaXRpb258ZW58MXx8fHwxNzcwNjM0MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080';

  const benefits = [
    'Complete ebook access',
    'Expert medical insights',
    'Free download included',
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: isMobile ? 'flex-end' : 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: isMobile ? '0' : '16px',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={isMobile ? { y: '100%' } : { scale: 0.9, opacity: 0 }}
        animate={isMobile ? { y: 0 } : { scale: 1, opacity: 1 }}
        exit={isMobile ? { y: '100%' } : { scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        style={{
          background: 'linear-gradient(160deg, #0c2e15 0%, #14532d 30%, #052e16 70%, #000000 100%)',
          borderRadius: isMobile ? '24px 24px 0 0' : '24px',
          boxShadow: '0 -10px 60px rgba(0, 0, 0, 0.5)',
          width: '100%',
          maxWidth: isMobile ? '100%' : '420px',
          overflow: 'hidden',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '32px',
            height: '32px',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            border: 'none',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <X style={{ width: '16px', height: '16px', color: 'rgba(255,255,255,0.8)' }} />
        </button>

        <AnimatePresence mode="wait">
          {/* Step 1: Value Proposition */}
          {step === 'value' && (
            <motion.div
              key="value"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -50 }}
              style={{ padding: isMobile ? '32px 24px 40px' : '36px 32px 36px' }}
            >
              {/* Ebook Cover */}
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div
                  style={{
                    width: '120px',
                    height: '160px',
                    margin: '0 auto',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255,255,255,0.1)',
                    transform: 'rotate(-3deg)',
                  }}
                >
                  <img
                    src={ebookCoverUrl}
                    alt="Ebook Cover"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              </div>

              {/* Headline */}
              <h2
                style={{
                  fontSize: isMobile ? '24px' : '26px',
                  fontWeight: 'bold',
                  color: 'white',
                  textAlign: 'center',
                  margin: '0 0 24px',
                  lineHeight: '1.2',
                }}
              >
                Unlock Complete Access
              </h2>

              {/* Benefits */}
              <div style={{ marginBottom: '28px' }}>
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: index < benefits.length - 1 ? '14px' : '0',
                    }}
                  >
                    <div
                      style={{
                        width: '22px',
                        height: '22px',
                        backgroundColor: 'rgba(34, 197, 94, 0.2)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Check style={{ width: '13px', height: '13px', color: '#4ade80' }} />
                    </div>
                    <span
                      style={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontSize: '15px',
                        fontWeight: '500',
                      }}
                    >
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => setStep('phone')}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: 'linear-gradient(135deg, #d4a04a 0%, #c78d2e 50%, #b8781a 100%)',
                  border: 'none',
                  borderRadius: '14px',
                  color: '#1a1a1a',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(212, 160, 74, 0.35)',
                  letterSpacing: '0.3px',
                }}
              >
                Login with Phone Number
              </button>

              {/* Disclaimer */}
              <p
                style={{
                  textAlign: 'center',
                  color: 'rgba(255, 255, 255, 0.45)',
                  fontSize: '12px',
                  marginTop: '14px',
                }}
              >
                100% Free • No Credit Card Required
              </p>
            </motion.div>
          )}

          {/* Step 2: Phone Input */}
          {step === 'phone' && (
            <motion.div
              key="phone"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              style={{ padding: isMobile ? '32px 24px 40px' : '36px 32px 36px' }}
            >
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    backgroundColor: 'rgba(34, 197, 94, 0.15)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  <Phone style={{ width: '26px', height: '26px', color: '#4ade80' }} />
                </div>
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: 'white',
                    margin: '0 0 4px',
                  }}
                >
                  Enter Your Number
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', margin: 0 }}>
                  We'll send a verification code
                </p>
              </div>

              <form onSubmit={handleSendOTP}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '48px',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontWeight: '600',
                      fontSize: '15px',
                    }}
                  >
                    +91
                  </div>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="Mobile number"
                    maxLength={10}
                    autoFocus
                    style={{
                      flex: 1,
                      height: '48px',
                      padding: '0 14px',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '10px',
                      fontSize: '16px',
                      color: 'white',
                      outline: 'none',
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={phoneNumber.length < 10}
                  style={{
                    width: '100%',
                    padding: '14px',
                    background:
                      phoneNumber.length >= 10
                        ? 'linear-gradient(135deg, #d4a04a 0%, #c78d2e 50%, #b8781a 100%)'
                        : 'rgba(255, 255, 255, 0.1)',
                    border: 'none',
                    borderRadius: '12px',
                    color: phoneNumber.length >= 10 ? '#1a1a1a' : 'rgba(255,255,255,0.3)',
                    fontWeight: 'bold',
                    fontSize: '15px',
                    cursor: phoneNumber.length >= 10 ? 'pointer' : 'not-allowed',
                    boxShadow:
                      phoneNumber.length >= 10
                        ? '0 4px 20px rgba(212, 160, 74, 0.35)'
                        : 'none',
                    marginBottom: '12px',
                  }}
                >
                  Send OTP
                </button>

                <button
                  type="button"
                  onClick={() => setStep('value')}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                  }}
                >
                  ← Back
                </button>
              </form>
            </motion.div>
          )}

          {/* Step 3: OTP Verification */}
          {step === 'otp' && (
            <motion.div
              key="otp"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              style={{ padding: isMobile ? '32px 24px 40px' : '36px 32px 36px' }}
            >
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: 'white',
                    margin: '0 0 6px',
                  }}
                >
                  Verify OTP
                </h3>
                <p style={{ color: '#4ade80', fontSize: '13px', margin: 0 }}>
                  Sent to +91 {phoneNumber}
                </p>
              </div>

              <form onSubmit={handleVerifyOTP}>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="• • • • • •"
                  maxLength={6}
                  autoFocus
                  style={{
                    width: '100%',
                    height: '52px',
                    padding: '0 16px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '10px',
                    fontSize: '22px',
                    textAlign: 'center',
                    letterSpacing: '0.4em',
                    fontFamily: 'monospace',
                    color: 'white',
                    outline: 'none',
                    marginBottom: '16px',
                    boxSizing: 'border-box',
                  }}
                  required
                />

                <button
                  type="submit"
                  disabled={otp.length !== 6}
                  style={{
                    width: '100%',
                    padding: '14px',
                    background:
                      otp.length === 6
                        ? 'linear-gradient(135deg, #d4a04a 0%, #c78d2e 50%, #b8781a 100%)'
                        : 'rgba(255, 255, 255, 0.1)',
                    border: 'none',
                    borderRadius: '12px',
                    color: otp.length === 6 ? '#1a1a1a' : 'rgba(255,255,255,0.3)',
                    fontWeight: 'bold',
                    fontSize: '15px',
                    cursor: otp.length === 6 ? 'pointer' : 'not-allowed',
                    boxShadow:
                      otp.length === 6
                        ? '0 4px 20px rgba(212, 160, 74, 0.35)'
                        : 'none',
                    marginBottom: '12px',
                  }}
                >
                  Verify OTP
                </button>

                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                  }}
                >
                  ← Change number
                </button>
              </form>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ padding: isMobile ? '40px 24px 48px' : '44px 32px 40px', textAlign: 'center' }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 10, delay: 0.1 }}
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  boxShadow: '0 8px 24px rgba(34, 197, 94, 0.35)',
                }}
              >
                <CheckCircle style={{ width: '32px', height: '32px', color: 'white' }} />
              </motion.div>

              <h3
                style={{
                  fontSize: '22px',
                  fontWeight: 'bold',
                  color: 'white',
                  margin: '0 0 6px',
                }}
              >
                You're All Set! 🎉
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: '0 0 24px' }}>
                Your ebook is ready to read
              </p>

              <a
                href={downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '14px',
                  background: 'linear-gradient(135deg, #d4a04a 0%, #c78d2e 50%, #b8781a 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#1a1a1a',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                  boxShadow: '0 4px 20px rgba(212, 160, 74, 0.35)',
                  marginBottom: '16px',
                }}
              >
                Continue Reading
              </a>

              <motion.p
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ fontSize: '13px', color: '#4ade80', margin: 0 }}
              >
                ✨ Unlocking full content...
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}