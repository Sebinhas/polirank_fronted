import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Genera una URL de avatar con las iniciales del nombre usando ui-avatars.com
 * @param {string} nombre - Nombre completo de la persona
 * @param {number} size - Tamaño del avatar (default: 200)
 * @returns {string} URL del avatar
 */
export function generarAvatarConIniciales(nombre, size = 200) {
  if (!nombre || nombre.trim() === '') {
    return `https://ui-avatars.com/api/?name=Usuario&size=${size}&background=0c8d32&color=fff&bold=true`;
  }
  
  // Limpiar el nombre (remover títulos como Dr., Prof., etc.)
  const nombreLimpio = nombre
    .replace(/^(Dr\.|Prof\.|Profesora|Profesor|Ing\.|Lic\.)\s+/i, '')
    .trim();
  
  // Generar URL con ui-avatars.com usando el nombre completo
  // ui-avatars.com automáticamente extrae las iniciales
  const nombreEncoded = encodeURIComponent(nombreLimpio);
  return `https://ui-avatars.com/api/?name=${nombreEncoded}&size=${size}&background=0c8d32&color=fff&bold=true`;
}