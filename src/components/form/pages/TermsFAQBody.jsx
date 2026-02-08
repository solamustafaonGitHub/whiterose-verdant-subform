import "../../../styles/a4.css";
import "../../../styles/termsFAQ.css";

import PageFooter from "./PageFooter";
import { faqData } from "../../../data/faqData";
import { termsIntro } from "../../../data/termsIntro";

export default function TermsFAQBody() {
  /* =========================
     TERMS (PAGE 6+)
  ========================= */
  const PARAGRAPHS_PER_PAGE = 14;

  const termBlocks = [];
  termsIntro.forEach(section => {
    termBlocks.push({ type: "title", text: section.title });
    section.body.forEach(paragraph => {
      termBlocks.push({ type: "paragraph", text: paragraph });
    });
  });

  const termsPages = [];
  for (let i = 0; i < termBlocks.length; i += PARAGRAPHS_PER_PAGE) {
    termsPages.push(termBlocks.slice(i, i + PARAGRAPHS_PER_PAGE));
  }

  /* =========================
     FAQ (AFTER TERMS)
  ========================= */
  const FAQS_PER_PAGE = 6;
  const faqPages = [];
  for (let i = 0; i < faqData.length; i += FAQS_PER_PAGE) {
    faqPages.push(faqData.slice(i, i + FAQS_PER_PAGE));
  }

  return (
    <>
      {/* =========================
          TERMS PAGES (PAGE 6+)
      ========================= */}
      {termsPages.map((pageBlocks, pageIndex) => (
        <div key={`terms-${pageIndex}`} className="a4-page personal-info-page">

          <div className="section-title">
            <span>
              {pageIndex === 0
                ? "TERMS & CONDITIONS"
                : "TERMS & CONDITIONS (CONTINUED)"}
            </span>
          </div>

          {pageBlocks.map((block, idx) =>
            block.type === "title" ? (
              <h4 key={idx} className="terms-section-title">
                {block.text}
              </h4>
            ) : (
              <p key={idx} className="terms-intro-text">
                {block.text}
              </p>
            )
          )}

          <PageFooter
            pageNumber={6 + pageIndex}
            totalPages={12}
          />
        </div>
      ))}

      {/* =========================
          FAQ PAGES (AFTER TERMS)
      ========================= */}
      {faqPages.map((pageFaqs, pageIndex) => (
        <div
          key={`faq-${pageIndex}`}
          className="a4-page personal-info-page"
        >

          <div className="section-title">
            <span>
              {pageIndex === 0
                ? "FREQUENTLY ASKED QUESTIONS"
                : "FREQUENTLY ASKED QUESTIONS (CONTINUED)"}
            </span>
          </div>

          <div className="faq-list">
            {pageFaqs.map((item, index) => (
              <div key={index} className="faq-item">

                <p className="faq-question">
                  <strong>Q:</strong> {item.question}
                </p>

                <p className="faq-answer">
                  <strong>A:</strong> {item.answer}
                </p>

                {item.image && (
                  <div className="faq-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.imageAlt || "FAQ illustration"}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <PageFooter
            pageNumber={6 + termsPages.length + pageIndex}
            totalPages={12}
          />
        </div>
      ))}
    </>
  );
}

