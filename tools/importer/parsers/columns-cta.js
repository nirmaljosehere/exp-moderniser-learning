/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-cta block
 *
 * Source: https://wknd-trendsetters.site
 * Base Block: columns
 *
 * Block Structure (from markdown example):
 * - Single row: 2 columns
 *   - Column 1: Heading (h2) + description text
 *   - Column 2: CTA buttons (Sign up, Connect)
 *
 * Source HTML Pattern (from captured DOM):
 * <div class="grid-layout desktop-4-column tablet-1-column grid-gap-sm y-center">
 *   <div>
 *     <h2>Join the style revolution</h2>
 *     <p class="subheading utility-margin-bottom-0">Get trend alerts...</p>
 *   </div>
 *   <div class="button-group vertical-stretch">
 *     <a href="/fashion-insights" class="button w-button">Sign up</a>
 *     <a href="/fashion-trends-of-the-season" class="button secondary-button w-button">Connect</a>
 *   </div>
 * </div>
 *
 * Generated: 2026-02-10
 */
export default function parse(element, { document }) {
  // Get the two main child divs (content column and button column)
  const childDivs = Array.from(element.querySelectorAll(':scope > div'));

  // Column 1: Heading + description
  // VALIDATED: Found <h2>Join the style revolution</h2> in captured DOM (line 513)
  const heading = element.querySelector('h2');

  // VALIDATED: Found <p class="subheading utility-margin-bottom-0"> in captured DOM (line 514)
  const description = element.querySelector('p.subheading') ||
                      element.querySelector('p');

  // Build content cell for column 1
  const contentCell = document.createElement('div');
  if (heading) {
    const h2 = document.createElement('h2');
    h2.textContent = heading.textContent.trim();
    contentCell.appendChild(h2);
  }
  if (description) {
    const p = document.createElement('p');
    p.textContent = description.textContent.trim();
    contentCell.appendChild(p);
  }

  // Column 2: CTA buttons
  // VALIDATED: Found <a class="button w-button"> and <a class="button secondary-button w-button"> (lines 517-518)
  const buttons = Array.from(element.querySelectorAll('.button-group a.button, .button-group a.w-button'));

  // Build button cell for column 2
  const buttonCell = document.createElement('div');
  buttons.forEach((btn) => {
    const link = document.createElement('a');
    link.href = btn.getAttribute('href') || '#';
    link.textContent = btn.textContent.trim();
    buttonCell.appendChild(link);
    buttonCell.appendChild(document.createTextNode(' '));
  });

  // Build cells array - single row with 2 columns
  const cells = [
    [[contentCell], [buttonCell]],
  ];

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, { name: 'Columns-Cta', cells });

  // Replace original element with structured block table
  element.replaceWith(block);
}
