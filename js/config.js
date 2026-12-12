'use strict';

/**
 * Centralized brand and contact configuration for Nova Digital.
 * Frozen to prevent accidental runtime mutation.
 */
(function initConfig(global) {
  const NOVA_CONFIG = Object.freeze({
    brandName: 'Nova Digital',
    siteUrl: 'https://novadigital.cv',
    whatsappNumber: '8801314147868',
    displayPhone: '+880 1314-147868',
    email: 'ask.novadigital@gmail.com',
    facebookUrl: 'https://www.facebook.com/novadigitalbd',
    /**
     * Build a sanitized, allowlisted WhatsApp link.
     * @param {string} [message]
     * @returns {string}
     */
    buildWhatsAppUrl(message) {
      const base = `https://wa.me/${this.whatsappNumber}`;
      if (typeof message !== 'string' || !message.trim()) {
        return base;
      }
      return `${base}?text=${encodeURIComponent(message)}`;
    }
  });

  global.NovaDigital = global.NovaDigital || {};
  global.NovaDigital.config = NOVA_CONFIG;
})(window);
