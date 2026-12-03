import QRCode from 'qrcode';

export const MAX_CERTIFICATE_QR_URL_LENGTH = 2048;

export interface CertificateQrPosition {
  x: number;
  y: number;
  enabled?: boolean;
  x_manual?: number;
  y_manual?: number;
  size?: number;
  show_label?: boolean;
  show_hostname?: boolean;
}

export function normalizeCertificateQrUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const raw = value.trim();
  if (
    !raw ||
    raw.length > MAX_CERTIFICATE_QR_URL_LENGTH ||
    /[\u0000-\u001f\u007f]/.test(raw)
  ) {
    return null;
  }

  try {
    const parsed = new URL(raw);
    if (
      parsed.protocol !== 'https:' ||
      !parsed.hostname ||
      parsed.username ||
      parsed.password
    ) {
      return null;
    }
    parsed.hostname = parsed.hostname.toLowerCase();
    if (parsed.port === '443') parsed.port = '';
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function drawCertificateQrCode(options: {
  ctx: CanvasRenderingContext2D;
  canvasWidth: number;
  canvasHeight: number;
  targetUrl?: string;
  label?: string;
  language?: string;
  position: CertificateQrPosition;
}): Promise<void> {
  const { ctx, canvasWidth, canvasHeight, position } = options;
  const targetUrl = normalizeCertificateQrUrl(options.targetUrl);
  if (!targetUrl || position.enabled === false) return;

  try {
    const xPercent = Number.isFinite(position.x_manual) ? position.x_manual! : position.x;
    const yPercent = Number.isFinite(position.y_manual) ? position.y_manual! : position.y;
    const centerX = Math.round((xPercent / 100) * canvasWidth);
    const centerY = Math.round((yPercent / 100) * canvasHeight);
    const sizePercent = Math.min(24, Math.max(6, position.size || 10));
    const size = Math.round((canvasWidth * sizePercent) / 100);
    const qrCanvas = document.createElement('canvas');

    await QRCode.toCanvas(qrCanvas, targetUrl, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: size,
      color: { dark: '#111111', light: '#ffffff' },
    });

    const left = Math.round(centerX - size / 2);
    const top = Math.round(centerY - size / 2);
    const padding = Math.max(4, Math.round(size * 0.04));
    const label = String(
      options.label ||
        (options.language === 'en'
          ? 'Scan to view the link'
          : 'Bağlantıyı görüntülemek için tarayın')
    ).trim();
    const hostname = new URL(targetUrl).hostname.replace(/^www\./, '');
    const fontSize = Math.max(12, Math.round(canvasWidth * 0.009));

    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(left - padding, top - padding, size + padding * 2, size + padding * 2);
    ctx.drawImage(qrCanvas, left, top, size, size);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    if (position.show_label !== false && label) {
      ctx.fillStyle = '#333333';
      ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
      ctx.fillText(label, centerX, top + size + padding * 2, size * 1.8);
    }
    if (position.show_hostname !== false) {
      ctx.fillStyle = '#666666';
      ctx.font = `500 ${Math.max(10, Math.round(fontSize * 0.82))}px system-ui, -apple-system, sans-serif`;
      ctx.fillText(
        hostname,
        centerX,
        top +
          size +
          padding * 2 +
          (position.show_label !== false && label ? fontSize * 1.35 : 0),
        size * 1.8
      );
    }
    ctx.restore();
  } catch (error) {
    console.error('Sertifika QR kodu oluşturulamadı:', error);
  }
}
