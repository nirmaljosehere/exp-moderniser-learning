/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-gallery block
 *
 * Source: https://wknd-trendsetters.site
 * Base Block: tabs
 *
 * Block Structure (from markdown example):
 * - Each row: 2 columns
 *   - Column 1: Tab label text
 *   - Column 2: Heading (h3) + image
 *
 * Source HTML Pattern (from captured DOM):
 * <div class="w-tabs">
 *   <div class="w-tab-menu">
 *     <a class="tab-menu-link-transparent w-tab-link">
 *       <div class="paragraph-lg">Trends</div>
 *     </a>
 *     ...
 *   </div>
 *   <div class="tabs-content w-tab-content">
 *     <div class="w-tab-pane">
 *       <div class="grid-layout">
 *         <h3 class="h2-heading">Fresh fits, bold moves</h3>
 *         <img src="./images/..." class="image cover-image">
 *       </div>
 *     </div>
 *     ...
 *   </div>
 * </div>
 *
 * Generated: 2026-02-10
 */
export default function parse(element, { document }) {
  // Extract tab menu links (labels)
  // VALIDATED: Found <a class="tab-menu-link-transparent w-tab-link"> in captured DOM (lines 410-418)
  const tabLinks = Array.from(element.querySelectorAll('.w-tab-menu .w-tab-link'));

  // Extract tab panes (content)
  // VALIDATED: Found <div class="w-tab-pane"> in captured DOM (lines 421, 427, 433)
  const tabPanes = Array.from(element.querySelectorAll('.w-tab-content .w-tab-pane'));

  // Build cells array - each tab becomes a row with 2 columns
  const cells = [];

  const tabCount = Math.min(tabLinks.length, tabPanes.length);

  for (let i = 0; i < tabCount; i++) {
    // Column 1: Tab label
    // VALIDATED: Found <div class="paragraph-lg"> inside tab links (lines 411, 414, 417)
    const labelEl = tabLinks[i].querySelector('.paragraph-lg') ||
                    tabLinks[i].querySelector('div');
    const label = labelEl ? labelEl.textContent.trim() : '';

    // Column 2: Content (heading + image)
    const pane = tabPanes[i];

    // VALIDATED: Found <h3 class="h2-heading"> in each pane (lines 423, 429, 435)
    const heading = pane.querySelector('h3.h2-heading') ||
                    pane.querySelector('h3') ||
                    pane.querySelector('h2');

    // VALIDATED: Found <img class="image cover-image"> in each pane (lines 424, 430, 436)
    const image = pane.querySelector('img.cover-image') ||
                  pane.querySelector('img.image') ||
                  pane.querySelector('img');

    // Build content cell with heading and image
    const contentCell = document.createElement('div');

    if (heading) {
      const h3 = document.createElement('h3');
      h3.textContent = heading.textContent.trim();
      contentCell.appendChild(h3);
    }

    if (image) {
      contentCell.appendChild(image.cloneNode(true));
    }

    cells.push([[label], [contentCell]]);
  }

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Tabs-Gallery', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
