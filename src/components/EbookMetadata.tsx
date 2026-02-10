import { useEffect } from 'react';

interface EbookMetadataProps {
  title: string;
  medicallyReviewedBy: string;
  summary: string;
  keywords?: string[];
  author?: string;
  publisher?: string;
  datePublished?: string;
}

export function EbookMetadata({
  title,
  medicallyReviewedBy,
  summary,
  keywords = [],
  author = 'Pregatips.com',
  publisher = 'Pregatips.com',
  datePublished = '2024',
}: EbookMetadataProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Add meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', summary.substring(0, 160) + '...');

    // Add meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords.join(', '));

    // Add Open Graph tags
    const ogTags = [
      { property: 'og:title', content: title },
      { property: 'og:description', content: summary.substring(0, 200) },
      { property: 'og:type', content: 'book' },
      { property: 'og:site_name', content: 'Pregatips.com' },
    ];

    ogTags.forEach(({ property, content }) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

    // Add Twitter Card tags
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: summary.substring(0, 200) },
    ];

    twitterTags.forEach(({ name, content }) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });
  }, [title, summary, keywords]);

  // Structured Data (JSON-LD) for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: title,
    author: {
      '@type': 'Organization',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: publisher,
    },
    datePublished: datePublished,
    description: summary,
    inLanguage: 'en',
    bookFormat: 'EBook',
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Patient',
    },
    about: [
      {
        '@type': 'MedicalCondition',
        name: 'Fertility',
      },
      {
        '@type': 'MedicalCondition',
        name: 'Pregnancy',
      },
    ],
    keywords: keywords.join(', '),
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hidden but accessible content for SEO and LLMs */}
      <div className="sr-only" aria-hidden="false">
        <article itemScope itemType="https://schema.org/Book">
          <h1 itemProp="name">{title}</h1>
          
          <div itemProp="author" itemScope itemType="https://schema.org/Organization">
            <span itemProp="name">{author}</span>
          </div>

          <div>
            <strong>Medically Reviewed By:</strong>{' '}
            <span itemProp="medicalReviewer">{medicallyReviewedBy}</span>
          </div>

          <div itemProp="description">
            <h2>Ebook Summary:</h2>
            <p>{summary}</p>
          </div>

          <meta itemProp="bookFormat" content="EBook" />
          <meta itemProp="inLanguage" content="en" />
        </article>
      </div>
    </>
  );
}

// Default metadata for the ebook
export const ebookMetadata = {
  title: 'Fasting and Its Impact on Fertility & Pregnancy',
  medicallyReviewedBy: 'Medical Experts at Pregatips.com',
  summary: `Fasting is practised for spiritual, cultural, or health reasons, but requires careful consideration when fertility or pregnancy is involved. This guide explains how different fasting types affect hormonal balance, ovulation, sperm health, and pregnancy safety, enabling readers to make informed choices without compromising health. The guide details common fasting practices, such as intermittent fasting, time-restricted eating, and religious fasts. It explains how prolonged calorie restriction can affect menstrual cycles, nutrient levels, and reproductive hormones in women, as well as testosterone and sperm quality in men. It also highlights the risks of eliminating entire food groups, including deficiencies in iron, calcium, protein, and B vitamins. The guide provides specific guidance on fasting during pregnancy, outlining when it should be avoided, warning signs that require immediate medical attention, and situations in which modified fasting may be considered only under medical supervision. It also offers practical alternatives for festival fasts, safe meal and snack ideas, and clear medical guidelines. Medically reviewed and culturally sensitive, this resource helps couples balance tradition, faith, and fertility while prioritising maternal and reproductive health.`,
  keywords: [
    'fasting and fertility',
    'pregnancy and fasting',
    'intermittent fasting fertility',
    'fertility nutrition',
    'pregnancy health',
    'reproductive health',
    'fertility guide',
    'pregnancy safety',
    'fasting during pregnancy',
    'hormonal balance',
    'ovulation',
    'sperm health',
    'menstrual cycle',
    'religious fasting',
    'time-restricted eating',
    'fertility diet',
    'pregnancy nutrition',
    'maternal health',
    'preconception health',
  ],
  author: 'Pregatips.com',
  publisher: 'Pregatips.com',
  datePublished: '2024',
};
