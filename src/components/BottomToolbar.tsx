import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Share2,
  MoreHorizontal,
  X,
  Download,
  BookOpen,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useResponsive } from '../hooks/useResponsive';

interface BottomToolbarProps {
  currentPage: string;
  onPrevious: () => void;
  onNext: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitToScreen: () => void;
  onShare: () => void;
  onToggleGrid: () => void;
  onShowMore: () => void;
  showGrid: boolean;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

export function BottomToolbar({
  currentPage,
  onPrevious,
  onNext,
  onZoomIn,
  onZoomOut,
  onFitToScreen,
  onShare,
  onToggleGrid,
  onShowMore,
  showGrid,
  canGoPrevious,
  canGoNext,
}: BottomToolbarProps) {
  const { isMobile, isTablet } = useResponsive();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const buttonStyle = {
    width: isMobile ? '44px' : '40px',
    height: isMobile ? '44px' : '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#166534',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  };

  const disabledStyle = {
    ...buttonStyle,
    backgroundColor: '#14532d',
    color: '#166534',
    cursor: 'not-allowed',
  };

  const iconSize = isMobile ? 20 : 20;

  return (
    <>
      <div
        style={{
          backgroundColor: 'rgba(20, 83, 45, 0.8)',
          backdropFilter: 'blur(8px)',
          borderTop: '1px solid rgba(22, 101, 52, 0.3)',
          padding: isMobile ? '12px 16px' : '16px 24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '1024px',
            margin: '0 auto',
          }}
        >
          {/* Navigation Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '8px' }}>
            <button
              onClick={onPrevious}
              disabled={!canGoPrevious}
              style={canGoPrevious ? buttonStyle : disabledStyle}
            >
              <ChevronLeft style={{ width: iconSize, height: iconSize }} />
            </button>

            <div
              style={{
                minWidth: isMobile ? '50px' : '60px',
                textAlign: 'center',
                color: 'white',
                fontSize: isMobile ? '13px' : '14px',
              }}
            >
              {currentPage}
            </div>

            <button
              onClick={onNext}
              disabled={!canGoNext}
              style={canGoNext ? buttonStyle : disabledStyle}
            >
              <ChevronRight style={{ width: iconSize, height: iconSize }} />
            </button>
          </div>

          {/* Desktop/Tablet Tools */}
          {!isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button onClick={onZoomOut} style={buttonStyle}>
                <ZoomOut style={{ width: iconSize, height: iconSize }} />
              </button>

              <button onClick={onZoomIn} style={buttonStyle}>
                <ZoomIn style={{ width: iconSize, height: iconSize }} />
              </button>

              <button onClick={onFitToScreen} style={buttonStyle}>
                <Maximize2 style={{ width: iconSize, height: iconSize }} />
              </button>

              {!isTablet && (
                <>
                  <div style={{ width: '1px', height: '32px', backgroundColor: 'rgba(22, 101, 52, 0.5)', margin: '0 8px' }} />

                  <button onClick={onShare} style={buttonStyle}>
                    <Share2 style={{ width: iconSize, height: iconSize }} />
                  </button>

                  <button onClick={onShowMore} style={buttonStyle}>
                    <MoreHorizontal style={{ width: iconSize, height: iconSize }} />
                  </button>
                </>
              )}

              {isTablet && (
                <button onClick={() => setShowMobileMenu(true)} style={buttonStyle}>
                  <MoreHorizontal style={{ width: iconSize, height: iconSize }} />
                </button>
              )}
            </div>
          )}

          {/* Mobile: Menu Button */}
          {isMobile && (
            <button onClick={() => setShowMobileMenu(true)} style={buttonStyle}>
              <MoreHorizontal style={{ width: iconSize, height: iconSize }} />
            </button>
          )}
        </div>
      </div>

      {/* Mobile/Tablet Menu Overlay */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
            onClick={() => setShowMobileMenu(false)}
          >
            <motion.div
              initial={{ y: 300 }}
              animate={{ y: 0 }}
              exit={{ y: 300 }}
              transition={{ type: 'spring', damping: 25 }}
              style={{
                backgroundColor: 'white',
                borderRadius: '24px 24px 0 0',
                width: '100%',
                maxWidth: '500px',
                padding: '24px',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937' }}>More Options</h3>
                <button
                  onClick={() => setShowMobileMenu(false)}
                  style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: '#f3f4f6',
                    border: 'none',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X style={{ width: 16, height: 16, color: '#6b7280' }} />
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                <MenuButton icon={ZoomIn} label="Zoom In" onClick={() => { onZoomIn(); setShowMobileMenu(false); }} />
                <MenuButton icon={ZoomOut} label="Zoom Out" onClick={() => { onZoomOut(); setShowMobileMenu(false); }} />
                <MenuButton icon={Maximize2} label="Fit Screen" onClick={() => { onFitToScreen(); setShowMobileMenu(false); }} />
                <MenuButton icon={Share2} label="Share" onClick={() => { onShare(); setShowMobileMenu(false); }} />
                <MenuButton icon={Download} label="Download" onClick={() => { onShowMore(); setShowMobileMenu(false); }} />
                <MenuButton icon={BookOpen} label="About" onClick={() => { onShowMore(); setShowMobileMenu(false); }} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface MenuButtonProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}

function MenuButton({ icon: Icon, label, onClick }: MenuButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        padding: '16px',
        backgroundColor: '#f0fdf4',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
      }}
    >
      <Icon style={{ width: 24, height: 24, color: '#16a34a' }} />
      <span style={{ fontSize: '12px', color: '#374151' }}>{label}</span>
    </button>
  );
}