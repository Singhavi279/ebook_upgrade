import React, { useState, useRef } from 'react';
import { X, Info, Menu, Share2, Download } from 'lucide-react';
import { ThumbnailSidebar } from './ThumbnailSidebar';
import { PageSpread } from './PageSpread';
import { ControlPanel } from './ControlPanel';
import { BottomToolbar } from './BottomToolbar';
import { EbookInfoPanel } from './EbookInfoPanel';
import { bookPages } from './bookData';
import { useResponsive } from '../hooks/useResponsive';

interface FlipbookViewerProps {
  isLoggedIn: boolean;
  onClose: () => void;
  onLoginRequired: () => void;
  onShowEbookDetails: () => void;
}

export function FlipbookViewer({ isLoggedIn, onClose, onLoginRequired, onShowEbookDetails }: FlipbookViewerProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [isSinglePageMode, setSinglePageMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showControlPanel, setShowControlPanel] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);

  const { isMobile, isTablet } = useResponsive();
  const showMobileSidebar = isMobile || isTablet;

  const totalPages = bookPages.length;

  const handlePageChange = (page: number): boolean => {
    if (page >= 3 && !isLoggedIn) {
      onLoginRequired();
      return false;
    }
    setCurrentPage(page);
    return true;
  };

  const handleDownload = () => {
    if (!isLoggedIn) {
      onLoginRequired();
      return;
    }
    alert('Download started! (Mock functionality)');
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    const increment = isSinglePageMode || isMobile ? 1 : 2;
    if (currentPage + increment < totalPages) {
      handlePageChange(currentPage + increment);
    }
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 25, 50));
  };

  const handleFitToScreen = () => {
    setZoom(100);
  };

  const handleShare = () => {
    const shareUrl = 'https://pregatips.com/ebook/fasting-fertility-pregnancy';
    const shareText = `Check out this ebook: Fasting and Its Impact on Fertility & Pregnancy\n\n${shareUrl}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleGotoFirstPage = () => {
    handlePageChange(0);
  };

  const handleGotoLastPage = () => {
    const lastPage = isLoggedIn ? totalPages - 1 : 2;
    handlePageChange(lastPage);
  };

  const getDisplayPageNumber = () => {
    if (isSinglePageMode || isMobile) {
      return `${currentPage + 1}/${totalPages}`;
    }
    const endPage = Math.min(currentPage + 2, totalPages);
    return `${currentPage + 1}-${endPage}/${totalPages}`;
  };

  // Touch gesture handling for mobile swipe navigation
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeThreshold = 50; // Minimum swipe distance in pixels
    const swipeDistance = touchStartX.current - touchEndX.current;

    if (Math.abs(swipeDistance) > swipeThreshold) {
      if (swipeDistance > 0) {
        // Swiped left - go to next page
        handleNext();
      } else {
        // Swiped right - go to previous page
        handlePrevious();
      }
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'linear-gradient(to bottom right, #14532d, #166534, #0f172a)',
        display: 'flex',
      }}
    >
      {/* Thumbnail Sidebar - Desktop always visible, Mobile/Tablet overlay */}
      {showMobileSidebar ? (
        <ThumbnailSidebar
          pages={bookPages}
          currentPage={currentPage}
          onPageSelect={handlePageChange}
          isLoggedIn={isLoggedIn}
          isOpen={showSidebar}
          onClose={() => setShowSidebar(false)}
        />
      ) : (
        <ThumbnailSidebar
          pages={bookPages}
          currentPage={currentPage}
          onPageSelect={handlePageChange}
          isLoggedIn={isLoggedIn}
        />
      )}

      {/* Main Viewer */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* Top Bar */}
        <div
          style={{
            position: 'absolute',
            top: isMobile ? '12px' : '16px',
            left: isMobile ? '12px' : '16px',
            right: isMobile ? '12px' : '16px',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: '8px' }}>
            {/* Mobile Menu Button */}
            {showMobileSidebar && (
              <button
                onClick={() => setShowSidebar(true)}
                style={{
                  width: isMobile ? '40px' : '44px',
                  height: isMobile ? '40px' : '44px',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  border: 'none',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Menu style={{ width: 20, height: 20, color: '#1f2937' }} />
              </button>
            )}

            {/* Close Button */}
            <button
              onClick={onShowEbookDetails}
              style={{
                width: isMobile ? '40px' : '44px',
                height: isMobile ? '40px' : '44px',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X style={{ width: 20, height: 20, color: '#1f2937' }} />
            </button>
          </div>

          {/* Action Buttons - Share and Download */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {/* WhatsApp Share Button */}
            <button
              onClick={handleShare}
              style={{
                width: isMobile ? '40px' : '44px',
                height: isMobile ? '40px' : '44px',
                backgroundColor: '#25D366',
                border: 'none',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)',
              }}
            >
              <Share2 style={{ width: 18, height: 18, color: 'white' }} />
            </button>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              style={{
                width: isMobile ? '40px' : '44px',
                height: isMobile ? '40px' : '44px',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Download style={{ width: 18, height: 18, color: '#1f2937' }} />
            </button>
          </div>
        </div>

        {/* Page Spread Area */}
        <div
          ref={viewerRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isMobile ? '60px 8px 8px' : '80px 32px 32px',
            overflow: 'auto',
          }}
        >
          <PageSpread
            pages={bookPages}
            currentPage={currentPage}
            zoom={zoom}
            isSinglePageMode={isSinglePageMode}
            isLoggedIn={isLoggedIn}
            onLoginRequired={onLoginRequired}
            showGrid={showGrid}
          />

          {/* Ebook Title - Below Preview, Subtle */}
          <p
            style={{
              fontSize: isMobile ? '13px' : '14px',
              fontWeight: '400',
              color: 'rgba(255, 255, 255, 0.5)',
              margin: '16px 0 0',
              textAlign: 'center',
              maxWidth: '600px',
            }}
          >
            Fasting and Its Impact on Fertility & Pregnancy
          </p>
        </div>

        {/* Control Panel Overlay */}
        {showControlPanel && (
          <ControlPanel
            onDownload={handleDownload}
            onSinglePageMode={() => setSinglePageMode(!isSinglePageMode)}
            onGotoFirstPage={handleGotoFirstPage}
            onGotoLastPage={handleGotoLastPage}
            onToggleSound={() => setSoundEnabled(!soundEnabled)}
            isSinglePageMode={isSinglePageMode}
            soundEnabled={soundEnabled}
            onClose={() => setShowControlPanel(false)}
          />
        )}

        {/* Bottom Toolbar */}
        <BottomToolbar
          currentPage={getDisplayPageNumber()}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onFitToScreen={handleFitToScreen}
          onShare={handleShare}
          onToggleGrid={() => setShowGrid(!showGrid)}
          onShowMore={() => setShowControlPanel(!showControlPanel)}
          showGrid={showGrid}
          canGoPrevious={currentPage > 0}
          canGoNext={
            isSinglePageMode || isMobile
              ? currentPage + 1 < totalPages
              : currentPage + 2 < totalPages
          }
        />
      </div>

      {/* Info Panel */}
      {showInfoPanel && (
        <EbookInfoPanel onClose={() => setShowInfoPanel(false)} />
      )}
    </div>
  );
}