// ==========================================================
// REBEL CLOTHING – site settings
// Change the details here and the whole site updates.
// ==========================================================

// Kalindu's WhatsApp number: country code first, no + or spaces (e.g. 94771234567)
export const WHATSAPP_NUMBER = '94XXXXXXXXX'

export const INSTAGRAM_URL = 'https://www.instagram.com/_rebel_clothin_/'

// Leave empty to hide the TikTok link
export const TIKTOK_URL = ''

// Builds a WhatsApp link with the message already typed in
export function whatsappLink(message = 'Hi Rebel, I want to place an order.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
