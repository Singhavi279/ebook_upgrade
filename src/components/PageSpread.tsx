import { Lock } from 'lucide-react';
import { BookPage } from './bookData';
import { useResponsive } from '../hooks/useResponsive';

interface PageSpreadProps {
  pages: BookPage[];
  currentPage: number;
  zoom: number;
  isSinglePageMode: boolean;
  isLoggedIn: boolean;
  onLoginRequired: () => void;
  showGrid: boolean;
}

export function PageSpread({
  pages,
  currentPage,
  zoom,
  isSinglePageMode,
  isLoggedIn,
  onLoginRequired,
  showGrid,
}: PageSpreadProps) {
  const { isMobile, isTablet, orientation, width, height } = useResponsive();

  // Force single page on mobile or tablet portrait
  const effectiveSinglePage = isSinglePageMode || isMobile || (isTablet && orientation === 'portrait');

  const leftPage = pages[currentPage];
  const rightPage = !effectiveSinglePage && currentPage + 1 < pages.length
    ? pages[currentPage + 1]
    : null;

  const isLeftLocked = currentPage >= 3 && !isLoggedIn;
  const isRightLocked = rightPage && currentPage + 1 >= 3 && !isLoggedIn;

  // Calculate responsive page dimensions
  const getPageStyle = () => {
    const aspectRatio = 0.707; // A4 aspect ratio

    if (isMobile) {
      // Mobile: Full width minus padding
      const pageWidth = Math.min(width - 32, 400);
      return {
        width: pageWidth,
        height: pageWidth / aspectRatio,
      };
    }

    if (isTablet) {
      if (orientation === 'portrait') {
        // Single page centered
        const pageWidth = Math.min(width - 48, 450);
        return {
          width: pageWidth,
          height: pageWidth / aspectRatio,
        };
      } else {
        // Landscape: dual pages
        const availableWidth = width - 200; // Account for sidebar + padding
        const pageWidth = Math.min((availableWidth - 24) / 2, 400);
        return {
          width: pageWidth,
          height: pageWidth / aspectRatio,
        };
      }
    }

    // Desktop/Laptop: Use available height as constraint
    const maxHeight = height - 200; // Account for toolbar + padding
    const pageHeight = Math.min(maxHeight, 700);
    const pageWidth = pageHeight * aspectRatio;

    return {
      width: Math.min(pageWidth, 500),
      height: Math.min(pageHeight, 707),
    };
  };

  const pageStyle = getPageStyle();

  return (
    <div
      style={{
        display: 'flex',
        gap: isMobile ? '0' : '16px',
        transition: 'transform 0.3s',
        transform: `scale(${zoom / 100})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Left/Single Page */}
      <Page
        page={leftPage}
        isLocked={isLeftLocked}
        onLoginRequired={onLoginRequired}
        showGrid={showGrid}
        width={pageStyle.width}
        height={pageStyle.height}
        isMobile={isMobile}
      />

      {/* Right Page */}
      {rightPage && (
        <Page
          page={rightPage}
          isLocked={isRightLocked}
          onLoginRequired={onLoginRequired}
          showGrid={showGrid}
          width={pageStyle.width}
          height={pageStyle.height}
          isMobile={isMobile}
        />
      )}
    </div>
  );
}

interface PageProps {
  page: BookPage;
  isLocked: boolean;
  onLoginRequired: () => void;
  showGrid: boolean;
  width: number;
  height: number;
  isMobile: boolean;
}

function Page({ page, isLocked, onLoginRequired, showGrid, width, height, isMobile }: PageProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: 'white',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        borderRadius: '8px',
        overflow: 'hidden',
        ...(showGrid ? { boxShadow: '0 0 0 2px rgba(34, 197, 94, 0.3), 0 25px 50px -12px rgba(0, 0, 0, 0.25)' } : {}),
      }}
    >
      {isLocked ? (
        // Locked Page Content
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(to bottom right, #f0fdf4, #ecfdf5)',
            padding: isMobile ? '16px' : '32px',
          }}
        >
          <Lock style={{ width: isMobile ? '40px' : '64px', height: isMobile ? '40px' : '64px', color: '#16a34a', marginBottom: '16px' }} />
          <h3 style={{ fontSize: isMobile ? '18px' : '24px', color: '#14532d', marginBottom: '8px', textAlign: 'center' }}>
            Content Locked
          </h3>
          <p style={{ color: '#15803d', textAlign: 'center', marginBottom: '24px', fontSize: isMobile ? '13px' : '16px' }}>
            Please login to access pages beyond the free preview
          </p>
          <button
            onClick={onLoginRequired}
            style={{
              padding: isMobile ? '10px 20px' : '12px 24px',
              backgroundColor: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: isMobile ? '14px' : '16px',
              cursor: 'pointer',
            }}
          >
            Login to Continue
          </button>
        </div>
      ) : (
        // Page Content
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: page.bgColor || 'white',
            padding: isMobile ? '16px' : '48px',
            overflow: 'auto',
          }}
        >
          {page.imageUrl && (
            <div style={{ marginBottom: '16px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src={page.imageUrl}
                alt={page.title}
                style={{ width: '100%', height: isMobile ? '100px' : '192px', objectFit: 'cover' }}
              />
            </div>
          )}

          <div style={{ fontSize: isMobile ? '10px' : '12px', color: '#16a34a', marginBottom: '8px' }}>
            Pregatips.com
          </div>

          <h2 style={{
            fontSize: isMobile ? '18px' : '30px',
            color: '#1e293b',
            marginBottom: '16px',
            lineHeight: '1.2'
          }}>
            {page.title}
          </h2>

          <div style={{
            color: '#334155',
            whiteSpace: 'pre-line',
            lineHeight: '1.6',
            fontSize: isMobile ? '12px' : '16px',
          }}>
            {page.content}
          </div>
        </div>
      )}

      {/* Grid Overlay */}
      {showGrid && !isLocked && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
      )}
    </div>
  );
}