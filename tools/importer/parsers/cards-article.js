/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-article block
 *
 * Source: https://wknd-trendsetters.site
 * Base Block: cards
 *
 * Block Structure (from markdown example):
 * - Each row: 2 columns
 *   - Column 1: Article image
 *   - Column 2: Title (bold), description text, and Read link
 *
 * Source HTML Pattern (from captured DOM):
 * <div class="grid-layout tablet-1-column grid-gap-md">
 *   <a href="..." class="utility-link-content-block">
 *     <div class="grid-layout mobile-portrait-1-column y-center grid-gap-sm">
 *       <img alt="..." src="./images/..." class="cover-image utility-aspect-1x1">
 *       <div>
 *         <div class="flex-horizontal ..."><div class="tag">...</div><div>3 min read</div></div>
 *         <h3 class="h4-heading">Title</h3>
 *         <p>Description</p>
 *         <div>Read</div>
 *       </div>
 *     </div>
 *   </a>
 *   ... (4 cards)
 * </div>
 *
 * Generated: 2026-02-10
 */
export default function parse(element, { document }) {
  // Extract article card links
  // VALIDATED: Found <a class="utility-link-content-block"> in captured DOM (lines 339, 355, 371, 387)
  const articleCards = Array.from(element.querySelectorAll('a.utility-link-content-block'));

  // Build cells array - each article card becomes a row with 2 columns
  const cells = [];

  articleCards.forEach((card) => {
    // Column 1: Image
    // VALIDATED: Found <img class="cover-image utility-aspect-1x1"> in captured DOM (lines 341, 357, 373, 389)
    const image = card.querySelector('img.cover-image') ||
                  card.querySelector('img');

    // Column 2: Title + description + link
    // VALIDATED: Found <h3 class="h4-heading"> (lines 349, 365, 381, 397)
    const title = card.querySelector('h3.h4-heading') ||
                  card.querySelector('h3');

    // VALIDATED: Found <p> after the heading (lines 350, 366, 382, 398)
    const description = card.querySelector('p');

    // Build content cell with title (bold), description, and link
    const contentCell = document.createElement('div');

    if (title) {
      const strong = document.createElement('strong');
      strong.textContent = title.textContent.trim();
      contentCell.appendChild(strong);
      contentCell.appendChild(document.createTextNode(' '));
    }

    if (description) {
      contentCell.appendChild(document.createTextNode(description.textContent.trim() + ' '));
    }

    // Create read link using the card's href
    const href = card.getAttribute('href');
    if (href) {
      const readLink = document.createElement('a');
      readLink.href = href;
      readLink.textContent = 'Read';
      contentCell.appendChild(readLink);
    }

    // Add row with image column and content column
    if (image) {
      cells.push([[image], [contentCell]]);
    } else {
      cells.push([contentCell]);
    }
  });

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Cards-Article', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
