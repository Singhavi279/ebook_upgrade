import { X, BookOpen, Shield, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { ebookMetadata } from './EbookMetadata';

interface EbookInfoPanelProps {
  onClose: () => void;
}

export function EbookInfoPanel({ onClose }: EbookInfoPanelProps) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 overflow-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-br from-green-50 to-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl text-white mb-2">
                {ebookMetadata.title}
              </h1>
              <div className="flex items-center gap-2 text-white font-bold">
                <Shield className="w-4 h-4" />
                <span>Medically Reviewed by Dr. Sample Name, Specialization Name, Hospital Name</span>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">
          {/* Summary Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-green-600" />
              <h2 className="text-xl text-gray-800">Ebook Summary</h2>
            </div>
            <div className="text-gray-700 leading-relaxed space-y-3">
              {ebookMetadata.summary.split('. ').map((sentence, index) => (
                <p key={index}>{sentence.trim()}{sentence.includes('.') ? '' : '.'}</p>
              ))}
            </div>
          </div>

          {/* Publication Info */}
          <div className="pt-6 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-sm text-gray-500 mb-1">Publisher</div>
                <div className="text-gray-800">{ebookMetadata.publisher}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Format</div>
                <div className="text-gray-800">Digital Ebook</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Pages</div>
                <div className="text-gray-800">8</div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4">
            <button
              onClick={onClose}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Start Reading
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

