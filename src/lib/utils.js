import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility Functions Library
 * Collection of reusable helper functions
 */

/**
 * Merge Tailwind CSS classes intelligently
 * Combines clsx for conditional classes and twMerge for Tailwind conflict resolution
 *
 * @param {...(string|object|array)} inputs - Class names, objects, or arrays
 * @returns {string} Merged class string
 *
 * @example
 * cn("px-4 py-2", isActive && "bg-blue-500")
 * cn("p-4", "p-8") // "p-8" (correctly overrides)
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format number with commas
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 *
 * @example
 * formatNumber(1234567) // "1,234,567"
 */
export function formatNumber(num) {
  return new Intl.NumberFormat("en-US").format(num);
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text with ellipsis
 *
 * @example
 * truncate("Long text here", 10) // "Long text..."
 */
export function truncate(text, maxLength = 50) {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

/**
 * Debounce function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 *
 * @example
 * const debouncedSearch = debounce(handleSearch, 300);
 */
export function debounce(func, wait = 300) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Generate unique ID
 * @param {string} prefix - Optional prefix for ID
 * @returns {string} Unique ID
 *
 * @example
 * generateId("element") // "element-1234567890"
 */
export function generateId(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Deep clone object
 * @param {object} obj - Object to clone
 * @returns {object} Cloned object
 *
 * @example
 * const cloned = deepClone(originalObject);
 */
export function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Sleep/delay function
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} Promise that resolves after delay
 *
 * @example
 * await sleep(1000); // Wait 1 second
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Check if value is empty (null, undefined, empty string, empty array, empty object)
 * @param {*} value - Value to check
 * @returns {boolean} True if empty
 *
 * @example
 * isEmpty(null) // true
 * isEmpty([]) // true
 * isEmpty({}) // true
 */
export function isEmpty(value) {
  if (value == null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}
