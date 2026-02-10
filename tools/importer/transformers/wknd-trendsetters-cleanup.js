/* eslint-disable */
/* global WebImporter */

/**
 * Transformer for WKND Trendsetters website cleanup
 * Purpose: Remove navigation, footer, Webflow-specific elements, and non-content items
 * Applies to: wknd-trendsetters.site (all templates)
 * Generated: 2026-02-10
 *
 * SELECTORS EXTRACTED FROM:
 * - Captured DOM during migration workflow (migration-work/cleaned.html)
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove navigation
    // EXTRACTED: Found <div class="nav secondary-nav"> in captured DOM (line 2)
    WebImporter.DOMUtils.remove(element, [
      '.nav.secondary-nav',
    ]);

    // Remove Webflow navigation overlay and mobile menu elements
    // EXTRACTED: Found <div class="w-nav-overlay"> in captured DOM (line 231)
    WebImporter.DOMUtils.remove(element, [
      '.w-nav-overlay',
      '.nav-mobile-menu-button',
    ]);

    // Remove Webflow dropdown list elements (mega nav)
    // EXTRACTED: Found <nav class="nav-mega-menu-dropdown-list w-dropdown-list"> in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '.w-dropdown-list',
    ]);

    // Remove SVG data URI icons (inline base64 SVGs used for decorative icons)
    // EXTRACTED: Found multiple <img src="data:image/svg+xml;base64,..."> throughout captured DOM
    const svgIcons = element.querySelectorAll('img[src^="data:image/svg+xml"]');
    svgIcons.forEach((icon) => {
      // Only remove if inside icon containers, not standalone content images
      const parent = icon.closest('.icon, .icon-small, .icon-medium, .nav-logo-icon, .button-icon, .dropdown-icon');
      if (parent) {
        icon.remove();
      }
    });

    // Remove screen-reader-only text divs (social link labels)
    // EXTRACTED: Found <div class="utility-screen-reader-visible-only"> in captured DOM (line 539+)
    WebImporter.DOMUtils.remove(element, [
      '.utility-screen-reader-visible-only',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove footer
    // EXTRACTED: Found <footer class="footer inverse-footer"> in captured DOM (line 523)
    WebImporter.DOMUtils.remove(element, [
      'footer.footer.inverse-footer',
    ]);

    // Remove remaining standard non-content elements
    WebImporter.DOMUtils.remove(element, [
      'noscript',
      'link',
    ]);
  }
}
