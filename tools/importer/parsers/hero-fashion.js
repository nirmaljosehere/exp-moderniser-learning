/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-fashion block
 *
 * Source: https://wknd-trendsetters.site
 * Base Block: hero
 *
 * Block Structure (from markdown example):
 * - Row 1: Images (2 images side by side)
 * - Row 2: Heading (h1)
 * - Row 3: Description paragraph
 * - Row 4: CTA buttons
 *
 * Source HTML Pattern (from captured DOM):
 * <header class="section utility-overflow-hidden secondary-section">
 *   <div class="container small-container">
 *     <h1 class="h1-heading">...</h1>
 *     <p class="subheading">...</p>
 *     <div class="button-group align-center">
 *       <a class="button w-button">See more</a>
 *       <a class="button secondary-button w-button">Lookbook</a>
 *     </div>
 *   </div>
 *   <div class="w-layout-grid grid-layout">
 *     <div class="utility-aspect-1x1"><img ...></div>
 *     <div class="utility-aspect-1x1"><img ...></div>
 *   </div>
 * </header>
 *
 * Generated: 2026-02-10
 */
export default function parse(element, { document }) {
  // Extract heading
  // VALIDATED: Found <h1 class="h1-heading"> in captured DOM (line 237)
  const heading = element.querySelector('h1.h1-heading') ||
                  element.querySelector('h1') ||
                  element.querySelector('h2');

  // Extract description
  // VALIDATED: Found <p class="subheading"> in captured DOM (line 238)
  const description = element.querySelector('p.subheading') ||
                      element.querySelector('p');

  // Extract CTA buttons
  // VALIDATED: Found <a class="button w-button"> and <a class="button secondary-button w-button"> (lines 240-241)
  const buttons = Array.from(element.querySelectorAll('.button-group a.button, .button-group a.w-button'));

  // Extract images
  // VALIDATED: Found <img class="image cover-image"> inside .utility-aspect-1x1 divs (lines 246, 249)
  const images = Array.from(element.querySelectorAll('.grid-layout img.cover-image, .grid-layout img.image'));

  // Build cells array matching the hero-fashion block table structure
  const cells = [];

  // Row 1: Images (combined in single cell)
  if (images.length > 0) {
    const imageCell = [];
    images.forEach((img) => {
      imageCell.push(img);
    });
    cells.push(imageCell);
  }

  // Row 2: Heading
  if (heading) {
    cells.push([heading]);
  }

  // Row 3: Description
  if (description) {
    cells.push([description]);
  }

  // Row 4: CTA buttons
  if (buttons.length > 0) {
    const buttonCell = [];
    buttons.forEach((btn) => {
      buttonCell.push(btn);
    });
    cells.push(buttonCell);
  }

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Hero-Fashion', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
