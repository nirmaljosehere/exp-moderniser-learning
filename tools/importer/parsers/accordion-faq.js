/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq block
 *
 * Source: https://wknd-trendsetters.site
 * Base Block: accordion
 *
 * Block Structure (from markdown example):
 * - Each row: 2 columns
 *   - Column 1: Question text
 *   - Column 2: Answer text
 *
 * Source HTML Pattern (from captured DOM):
 * <div class="flex-vertical">
 *   <div class="accordion transparent-accordion w-dropdown">
 *     <div class="w-dropdown-toggle">
 *       <div class="dropdown-icon w-icon-dropdown-toggle"></div>
 *       <div class="paragraph-lg">Question text?</div>
 *     </div>
 *     <nav class="accordion-content w-dropdown-list">
 *       <div>
 *         <div class="rich-text w-richtext">
 *           <p>Answer text.</p>
 *         </div>
 *       </div>
 *     </nav>
 *   </div>
 *   ... (4 items)
 * </div>
 *
 * Generated: 2026-02-10
 */
export default function parse(element, { document }) {
  // Extract accordion items
  // VALIDATED: Found <div class="accordion transparent-accordion w-dropdown"> in captured DOM (lines 450, 464, 478, 492)
  const accordionItems = Array.from(element.querySelectorAll('.accordion.transparent-accordion'));

  // Build cells array - each Q&A pair becomes a row with 2 columns
  const cells = [];

  accordionItems.forEach((item) => {
    // Column 1: Question
    // VALIDATED: Found <div class="paragraph-lg"> inside .w-dropdown-toggle (lines 454, 468, 482, 496)
    const questionEl = item.querySelector('.w-dropdown-toggle .paragraph-lg') ||
                       item.querySelector('.w-dropdown-toggle div:not(.dropdown-icon)');
    const question = questionEl ? questionEl.textContent.trim() : '';

    // Column 2: Answer
    // VALIDATED: Found <div class="rich-text w-richtext"><p>...</p></div> inside .accordion-content (lines 458-460, etc.)
    const answerEl = item.querySelector('.accordion-content .rich-text p') ||
                     item.querySelector('.accordion-content p') ||
                     item.querySelector('.w-dropdown-list p');
    const answer = answerEl ? answerEl.textContent.trim() : '';

    if (question) {
      cells.push([[question], [answer]]);
    }
  });

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Accordion-Faq', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
