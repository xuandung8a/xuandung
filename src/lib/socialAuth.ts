export type Provider = 'google' | 'facebook' | 'twitter';

export const USER_KEY = 'pixaid-user';

const redirectUri = () => `${window.location.origin}/auth/callback`;

/**
 * Chuyển sang trang đăng nhập của nhà cung cấp.
 * Trả về thông báo lỗi nếu chưa cấu hình, hoặc null khi đã chuyển trang.
 * Cần khai báo VITE_GOOGLE_CLIENT_ID / VITE_FACEBOOK_APP_ID trong file .env (xem .env.example).
 */
export function startSocialLogin(provider: Provider): string | null {
  if (provider === 'google') {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
    if (!clientId) return 'Chưa cấu hình đăng nhập Google: thêm VITE_GOOGLE_CLIENT_ID vào file .env.';
    const q = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri(),
      response_type: 'token',
      scope: 'openid email profile',
      state: 'google',
      prompt: 'select_account',
    });
    window.location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${q}`);
    return null;
  }

  if (provider === 'facebook') {
    const appId = import.meta.env.VITE_FACEBOOK_APP_ID as string | undefined;
    if (!appId) return 'Chưa cấu hình đăng nhập Facebook: thêm VITE_FACEBOOK_APP_ID vào file .env.';
    const q = new URLSearchParams({
      client_id: appId,
      redirect_uri: redirectUri(),
      response_type: 'token',
      scope: 'email,public_profile',
      state: 'facebook',
    });
    window.location.assign(`https://www.facebook.com/v19.0/dialog/oauth?${q}`);
    return null;
  }

  return 'Đăng nhập bằng Twitter chưa được hỗ trợ.';
}
