import { Lock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BookPage } from './bookData';
import { useResponsive } from '../hooks/useResponsive';

interface ThumbnailSidebarProps {
  pages: BookPage[];
  currentPage: number;
  onPageSelect: (page: number) => boolean;
  isLoggedIn: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export function ThumbnailSidebar({
  pages,
  currentPage,
  onPageSelect,
  isLoggedIn,
  isOpen = true,
  onClose,
}: ThumbnailSidebarProps) {
  const { isMobile, isTablet } = useResponsive();

  // Desktop: always visible sidebar
  if (!isMobile && !isTablet) {
    return (
      <div
        style={{
          width: '160px',
          backgroundColor: 'rgba(20, 83, 45, 0.5)',
          borderRight: '1px solid rgba(22, 101, 52, 0.3)',
          overflowY: 'auto',
        }}
      >
        <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {pages.map((page, index) => (
            <ThumbnailButton
              key={page.id}
              page={page}
              index={index}
              currentPage={currentPage}
              isLoggedIn={isLoggedIn}
              onPageSelect={onPageSelect}
            />
          ))}
        </div>
      </div>
    );
  }

  // Mobile/Tablet: overlay sidebar
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 50,
            }}
            onClick={onClose}
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              bottom: 0,
              width: isMobile ? '80%' : '280px',
              maxWidth: '320px',
              backgroundColor: '#14532d',
              zIndex: 60,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3)',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '16px',
                borderBottom: '1px solid rgba(22, 101, 52, 0.5)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                Pages
              </span>
              <button
                onClick={onClose}
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X style={{ width: 18, height: 18, color: 'white' }} />
              </button>
            </div>

            {/* Thumbnails */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '12px',
                display: 'grid',
                gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(2, 1fr)',
                gap: '12px',
              }}
            >
              {pages.map((page, index) => (
                <ThumbnailButton
                  key={page.id}
                  page={page}
                  index={index}
                  currentPage={currentPage}
                  isLoggedIn={isLoggedIn}
                  onPageSelect={(idx) => {
                    const result = onPageSelect(idx);
                    if (result && onClose) onClose();
                    return result;
                  }}
                />
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface ThumbnailButtonProps {
  page: BookPage;
  index: number;
  currentPage: number;
  isLoggedIn: boolean;
  onPageSelect: (page: number) => boolean;
}

function ThumbnailButton({ page, index, currentPage, isLoggedIn, onPageSelect }: ThumbnailButtonProps) {
  const isLocked = index >= 3 && !isLoggedIn;
  const isActive = index === currentPage;

  return (
    <button
      onClick={() => onPageSelect(index)}
      style={{
        width: '100%',
        aspectRatio: '0.707',
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        boxShadow: isActive ? '0 0 0 2px #22c55e, 0 4px 12px rgba(0, 0, 0, 0.2)' : '0 2px 8px rgba(0, 0, 0, 0.15)',
        transition: 'all 0.2s',
      }}
    >
      {/* Page Number */}
      <div
        style={{
          position: 'absolute',
          top: '4px',
          left: '4px',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          color: 'white',
          fontSize: '10px',
          padding: '2px 6px',
          borderRadius: '4px',
          zIndex: 10,
        }}
      >
        {index + 1}
      </div>

      {/* Thumbnail Content */}
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: page.bgColor || 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px',
        }}
      >
        {isLocked ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8' }}>
            <Lock style={{ width: 20, height: 20, marginBottom: '4px' }} />
            <span style={{ fontSize: '9px' }}>Locked</span>
          </div>
        ) : page.imageUrl ? (
          <img
            src={page.imageUrl}
            alt={`Page ${index + 1}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div
            style={{
              fontSize: '8px',
              color: '#475569',
              textAlign: 'center',
              lineHeight: '1.3',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 6,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {page.title}
          </div>
        )}
      </div>

      {/* Lock Overlay */}
      {isLocked && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(2px)',
          }}
        />
      )}
    </button>
  );
}