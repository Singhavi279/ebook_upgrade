import { useState } from 'react';
import { FlipbookViewer } from './components/FlipbookViewer';
import { LoginModal } from './components/LoginModal';
import { ConfettiEffect } from './components/ConfettiEffect';
import { EbookMetadata, ebookMetadata } from './components/EbookMetadata';
import { EbookDetailsView } from './components/EbookDetailsView';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showEbookDetails, setShowEbookDetails] = useState(false);

  const handleLogin = (email: string, password: string) => {
    // Mock login - in real app, this would validate credentials
    if (email && password) {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      setShowConfetti(true);

      // Stop confetti after 3 seconds
      setTimeout(() => {
        setShowConfetti(false);
      }, 3000);
    }
  };

  const handleLoginRequired = () => {
    setShowLoginModal(true);
  };

  const handleShowEbookDetails = () => {
    setIsOpen(false);
    setShowEbookDetails(true);
  };

  const handleOpenEbook = () => {
    setShowEbookDetails(false);
    setIsOpen(true);
  };

  if (!isOpen && !showEbookDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-slate-900 flex items-center justify-center">
        <button
          onClick={() => setIsOpen(true)}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg"
        >
          Open Flipbook
        </button>
      </div>
    );
  }

  if (showEbookDetails) {
    return (
      <>
        <EbookMetadata {...ebookMetadata} />
        <EbookDetailsView onOpenEbook={handleOpenEbook} />
        <ConfettiEffect trigger={showConfetti} />
      </>
    );
  }

  return (
    <>
      <EbookMetadata {...ebookMetadata} />

      <FlipbookViewer
        isLoggedIn={isLoggedIn}
        onClose={() => setIsOpen(false)}
        onLoginRequired={handleLoginRequired}
        onShowEbookDetails={handleShowEbookDetails}
      />

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      )}

      <ConfettiEffect trigger={showConfetti} />
    </>
  );
}