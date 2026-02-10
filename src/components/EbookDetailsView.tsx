import { ArrowLeft, ArrowRight, ChevronRight, Shield, Globe, Building2, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ebookMetadata } from './EbookMetadata';
import { useResponsive } from '../hooks/useResponsive';

interface EbookDetailsViewProps {
    onOpenEbook: () => void;
}

// Mock suggested ebooks
const suggestedEbooks = [
    {
        id: 1,
        title: 'Pregnancy Nutrition Guide',
        date: 'Jan 2026',
        image: 'https://images.unsplash.com/photo-1608023642775-9b3b86de7128?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGhvbGRpbmclMjBiYWJ5JTIwaW5mYW50fGVufDF8fHx8MTc3MDYzNDA3MHww&ixlib=rb-4.1.0&q=80&w=400',
    },
    {
        id: 2,
        title: 'Fertility & Wellness',
        date: 'Dec 2025',
        image: 'https://images.unsplash.com/photo-1636249253913-40e83d5423e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaGVhbHRoJTIwaW5mb2dyYXBoaWMlMjBkZXNpZ258ZW58MXx8fHwxNzcwNjM0MDcxfDA&ixlib=rb-4.1.0&q=80&w=400',
    },
    {
        id: 3,
        title: 'Healthy Lifestyle Tips',
        date: 'Nov 2025',
        image: 'https://images.unsplash.com/photo-1692182549439-2a78c119dc40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbGlmZXN0eWxlJTIweW9nYXxlbnwxfHx8fDE3NzA2MzQwNzJ8MA&ixlib=rb-4.1.0&q=80&w=400',
    },
];

export function EbookDetailsView({ onOpenEbook }: EbookDetailsViewProps) {
    const { isMobile, isTablet } = useResponsive();

    const coverUrl = 'https://images.unsplash.com/photo-1751984034233-eb9d2c0937c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVnbmFudCUyMHdvbWFuJTIwaGVhbHRoeSUyMGZvb2QlMjBudXRyaXRpb258ZW58MXx8fHwxNzcwNjM0MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080';

    const summaryParagraphs = [
        "Fasting is practised for spiritual, cultural, or health reasons, but requires careful consideration when fertility or pregnancy is involved. This guide explains how different fasting types affect hormonal balance, ovulation, sperm health, and pregnancy safety, enabling readers to make informed choices without compromising health.",
        "The guide details common fasting practices, such as intermittent fasting, time-restricted eating, and religious fasts. It explains how prolonged calorie restriction can affect menstrual cycles, nutrient levels, and reproductive hormones in women, as well as testosterone and sperm quality in men. It also highlights the risks of eliminating entire food groups, including deficiencies in iron, calcium, protein, and B vitamins.",
        "The guide provides specific guidance on fasting during pregnancy, outlining when it should be avoided, warning signs that require immediate medical attention, and situations in which modified fasting may be considered only under medical supervision. It also offers practical alternatives for festival fasts, safe meal and snack ideas, and clear medical guidelines.",
        "Medically reviewed and culturally sensitive, this resource helps couples balance tradition, faith, and fertility while prioritising maternal and reproductive health."
    ];

    const coverWidth = isMobile ? 180 : isTablet ? 240 : 280;
    const containerPadding = isMobile ? '16px' : '24px';

    const handleShare = () => {
        const shareUrl = 'https://pregatips.com/ebook/fasting-fertility-pregnancy';
        const shareText = `Check out this ebook: ${ebookMetadata.title}\n\n${shareUrl}`;
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(to bottom, #0a1f0f 0%, #051208 50%, #020a05 100%)',
                color: 'white',
                overflowY: 'auto',
            }}
        >
            {/* ─── NAVBAR ─── */}
            <div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: isMobile ? '56px' : '64px',
                    backgroundColor: 'rgba(10, 31, 15, 0.95)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100,
                }}
            >
                <div
                    style={{
                        maxWidth: '640px',
                        width: '100%',
                        padding: `0 ${containerPadding}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    {/* Logo/Title */}
                    <h3
                        style={{
                            fontSize: isMobile ? '16px' : '18px',
                            fontWeight: '600',
                            color: 'white',
                            margin: 0,
                        }}
                    >
                        Pregatips.com
                    </h3>

                    {/* Share Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleShare}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: isMobile ? '8px 14px' : '10px 16px',
                            backgroundColor: '#25D366',
                            border: 'none',
                            borderRadius: '8px',
                            color: 'white',
                            fontWeight: '600',
                            fontSize: isMobile ? '13px' : '14px',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)',
                        }}
                    >
                        <Share2 style={{ width: isMobile ? 14 : 16, height: isMobile ? 14 : 16 }} />
                        {!isMobile && <span>Share</span>}
                    </motion.button>
                </div>
            </div>

            <div
                style={{
                    maxWidth: '640px',
                    margin: '0 auto',
                    paddingTop: isMobile ? '56px' : '64px', // Account for fixed navbar
                }}
            >
                {/* ─── HERO SECTION ─── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{
                        padding: `${isMobile ? '16px' : '24px'} ${containerPadding} 0`,
                        textAlign: 'center',
                    }}
                >
                    {/* Cover Image */}
                    <div
                        style={{
                            width: `${coverWidth}px`,
                            aspectRatio: '0.707',
                            margin: '0 auto 24px',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            transform: 'perspective(1000px) translateY(-8px) rotateX(2deg)',
                            boxShadow: `
                                0 25px 60px rgba(0, 0, 0, 0.7),
                                0 10px 30px rgba(16, 185, 129, 0.15),
                                0 5px 15px rgba(16, 185, 129, 0.1),
                                0 0 0 1px rgba(255,255,255,0.1)
                            `,
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        }}
                    >
                        <img
                            src={coverUrl}
                            alt="Ebook Cover"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                            }}
                        />
                    </div>

                    {/* Title - Below Cover, Subtle */}
                    <h1
                        style={{
                            fontSize: isMobile ? '16px' : '18px',
                            fontWeight: '500',
                            color: 'rgba(255, 255, 255, 0.7)',
                            margin: '16px 0 8px',
                            lineHeight: '1.4',
                        }}
                    >
                        {ebookMetadata.title}
                    </h1>

                    {/* Subtitle */}
                    <p
                        style={{
                            fontSize: '13px',
                            color: 'rgba(255,255,255,0.45)',
                            margin: '0 0 24px',
                        }}
                    >
                        Pregatips.com · Feb 2026
                    </p>

                    {/* Preview Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={onOpenEbook}
                        style={{
                            width: '100%',
                            maxWidth: '320px',
                            padding: '16px 24px',
                            backgroundColor: '#1e7145',
                            border: 'none',
                            borderRadius: '10px',
                            color: 'white',
                            fontWeight: '700',
                            fontSize: '16px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            margin: '0 auto',
                            boxShadow: '0 4px 12px rgba(30, 113, 69, 0.3)',
                        }}
                    >
                        Preview
                    </motion.button>
                </motion.div>

                {/* ─── DIVIDER ─── */}
                <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)', margin: '32px 0' }} />

                {/* ─── DISCOVER OTHER EBOOKS ─── */}
                <div style={{ padding: `0 ${containerPadding}` }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '16px',
                        }}
                    >
                        <h2
                            style={{
                                fontSize: '17px',
                                fontWeight: '600',
                                color: 'white',
                                margin: 0,
                            }}
                        >
                            Discover other ebooks
                        </h2>
                        <ChevronRight style={{ width: 20, height: 20, color: 'rgba(255,255,255,0.4)' }} />
                    </div>
                </div>

                {/* Horizontal Scroll Carousel */}
                <div
                    style={{
                        overflowX: 'auto',
                        paddingLeft: containerPadding,
                        paddingRight: containerPadding,
                        paddingBottom: '8px',
                        display: 'flex',
                        gap: '14px',
                        scrollbarWidth: 'none',
                    }}
                >
                    {suggestedEbooks.map((ebook) => (
                        <div
                            key={ebook.id}
                            style={{
                                flexShrink: 0,
                                width: isMobile ? '130px' : '150px',
                                cursor: 'pointer',
                            }}
                        >
                            <div
                                style={{
                                    width: '100%',
                                    aspectRatio: '0.707',
                                    borderRadius: '6px',
                                    overflow: 'hidden',
                                    marginBottom: '8px',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                                }}
                            >
                                <img
                                    src={ebook.image}
                                    alt={ebook.title}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                            </div>
                            <p
                                style={{
                                    fontSize: '12px',
                                    fontWeight: '500',
                                    color: 'rgba(255,255,255,0.8)',
                                    margin: '0 0 2px',
                                    lineHeight: '1.3',
                                }}
                            >
                                {ebook.title}
                            </p>
                            <p
                                style={{
                                    fontSize: '11px',
                                    color: 'rgba(255,255,255,0.35)',
                                    margin: 0,
                                }}
                            >
                                {ebook.date}
                            </p>
                        </div>
                    ))}
                </div>

                {/* ─── DIVIDER ─── */}
                <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)', margin: '28px 0' }} />

                {/* ─── IN THIS EBOOK (Summary) ─── */}
                <div style={{ padding: `0 ${containerPadding}` }}>
                    <h2
                        style={{
                            fontSize: '17px',
                            fontWeight: '600',
                            color: 'white',
                            margin: '0 0 16px',
                        }}
                    >
                        In this ebook
                    </h2>

                    {summaryParagraphs.map((para, index) => (
                        <p
                            key={index}
                            style={{
                                color: 'rgba(255,255,255,0.65)',
                                fontSize: '14px',
                                lineHeight: '1.7',
                                margin: index < summaryParagraphs.length - 1 ? '0 0 14px' : '0',
                            }}
                        >
                            {para}
                        </p>
                    ))}
                </div>

                {/* ─── DIVIDER ─── */}
                <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.08)', margin: '28px 0' }} />

                {/* ─── ABOUT ─── */}
                <div style={{ padding: `0 ${containerPadding} 48px` }}>
                    <h2
                        style={{
                            fontSize: '17px',
                            fontWeight: '600',
                            color: 'white',
                            margin: '0 0 20px',
                        }}
                    >
                        About
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        {/* Title */}
                        <AboutRow
                            label="Title"
                            value={ebookMetadata.title}
                        />

                        {/* Medically Reviewed By */}
                        <AboutRow
                            label="Medically Reviewed By"
                            value={
                                <span>
                                    <a
                                        href="https://www.askapollo.com/physical-appointment/gynaecologist/dr-akhila-c-58f40084-db72-4e87-ac1c-ba8df00c6f0f"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            color: '#4ade80',
                                            textDecoration: 'none',
                                            fontWeight: '600',
                                        }}
                                    >
                                        Dr. Akhila C
                                    </a>
                                    , Consultant – Obstetrics & Gynaecology, Apollo Hospitals
                                </span>
                            }
                        />

                        {/* Language */}
                        <AboutRow label="Language" value="English" />

                        {/* Publisher */}
                        <AboutRow label="Publisher" value="Pregatips.com" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function AboutRow({ label, value }: { label: string; value: React.ReactNode }) {
    return (
        <div>
            <div
                style={{
                    fontSize: '12px',
                    color: 'rgba(255,255,255,0.35)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '4px',
                }}
            >
                {label}
            </div>
            <div
                style={{
                    fontSize: '14px',
                    color: 'rgba(255,255,255,0.85)',
                    lineHeight: '1.5',
                }}
            >
                {value}
            </div>
        </div>
    );
}
