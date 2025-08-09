import FingerprintJS from '@fingerprintjs/fingerprintjs';

let fpPromise: Promise<{ get: () => Promise<{ visitorId: string }> }> | null = null;

export async function getBrowserFingerprint(): Promise<string> {
  try {
    if (!fpPromise) {
      fpPromise = FingerprintJS.load();
    }
    
    const fp = await fpPromise;
    const result = await fp.get();
    
    return result.visitorId;
  } catch (error) {
    console.error('Fingerprint generation failed:', error);
    // フォールバック: ブラウザ情報とタイムスタンプでユニークIDを生成
    const fallback = [
      navigator.userAgent,
      navigator.language,
      screen.width,
      screen.height,
      new Date().getTimezoneOffset(),
      Date.now().toString()
    ].join('|');
    
    // 簡易ハッシュ関数
    let hash = 0;
    for (let i = 0; i < fallback.length; i++) {
      const char = fallback.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 32bit整数に変換
    }
    
    return `fallback_${Math.abs(hash).toString(36)}`;
  }
}