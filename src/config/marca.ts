// Identidad de Unísono en un solo lugar. Para cambiar el nombre visible alcanza con `nombre`; los mails del servidor lo repiten en src/domain/notificaciones.ts y alertas.ts.
// logo.png es el isotipo (las dos líneas que se unen) y wordmark.png el nombre con su tipografía, ambos con fondo transparente.
// Salen del logo que mandó Nico (JPEG 3840×2160); cuando llegue el vectorial, guardarlos como .svg y cambiar las importaciones.
// Cuando llegue el vectorial, guardarlos como .svg y cambiar las importaciones; nada más depende de los archivos.
import logo from '@/assets/logo.png';
import wordmark from '@/assets/wordmark.png';

export const MARCA = {
  nombre: 'Unísono',
  lema: 'Conectando empresas. Generando negocios.',
  /** El lema en dos renglones, como va debajo del nombre en la cabecera. */
  lemaRenglones: ['Conectando empresas.', 'Generando negocios.'],
  /** Quién opera Unísono y adónde escribir. Se muestran en Términos, Privacidad y el pie; null = todavía sin definir. */
  operador: 'Nicolás Wilke' as string | null,
  // ayuda@proveo.com.ar nunca se registró y ya no corresponde al nombre: queda sin mail hasta tener dominio propio.
  contacto: null as string | null,
  logo,
  wordmark,
  // Paleta "Turquesa fresca" (misma que src/styles/tokens.css). `turquesa` es la de texto y botones (AA); `turquesaLogo` solo para gráficos.
  colores: { tinta: '#102A2E', turquesa: '#0A7A73', turquesaLogo: '#0E9C8E', suave: '#EBF4F3', acento: '#F28C6B', fondo: '#F7F8F8' },
} as const;
