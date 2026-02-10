/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-feature block
 *
 * Source: https://wknd-trendsetters.site
 * Base Block: cards
 *
 * Block Structure (from markdown example):
 * - Each row: 1 column with feature description text
 * - 8 items total (icon + text pairs, icons skipped as SVG data URIs)
 *
 * Source HTML Pattern (from captured DOM):
 * <div class="grid-layout desktop-4-column tablet-3-column ...">
 *   <div class="flex-horizontal flex-gap-xxs">
 *     <div><div class="icon"><img src="data:image/svg+xml..."></div></div>
 *     <p class="utility-margin-bottom-0">Feature text...</p>
 *   </div>
 *   ... (8 items)
 * </div>
 *
 * Generated: 2026-02-10
 */
export default function parse(element, { document }) {
  // Extract feature items
  // VALIDATED: Found <div class="flex-horizontal flex-gap-xxs"> items in captured DOM (lines 257+)
  const featureItems = Array.from(element.querySelectorAll('.flex-horizontal.flex-gap-xxs'));

  // Build cells array - each feature item becomes a row with a single cell
  const cells = [];

  featureItems.forEach((item) => {
    // Extract the text paragraph from each feature item
    // VALIDATED: Found <p class="utility-margin-bottom-0"> in each item (lines 263, 271, etc.)
    const text = item.querySelector('p.utility-margin-bottom-0') ||
                 item.querySelector('p');

    if (text) {
      cells.push([text.textContent.trim()]);
    }
  });

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Cards-Feature', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
