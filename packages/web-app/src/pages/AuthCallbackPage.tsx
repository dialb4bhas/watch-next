import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalytics } from '../hooks/useAnalytics';

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const { track } = useAnalytics();

  useEffect(() => {
    const handleCallback = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');
      const error = params.get('error');

      if (error) {
        track('social_login_error', { error });
        navigate('/?auth=error');
        return;
      }

      if (!code) {
        navigate('/');
        return;
      }

      try {
        // Exchange code for tokens
        const cognitoDomain = import.meta.env.VITE_COGNITO_DOMAIN || 'watchnext-dev';
        const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID || '';
        const redirectUri = window.location.origin + '/auth/callback';
        const region = import.meta.env.VITE_AWS_REGION || 'us-east-1';

        const tokenUrl = `https://${cognitoDomain}.auth.${region}.amazoncognito.com/oauth2/token`;
        
        const response = await fetch(tokenUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            grant_type: 'authorization_code',
            client_id: clientId,
            code,
            redirect_uri: redirectUri,
          }),
        });

        if (!response.ok) throw new Error('Token exchange failed');

        const tokens = await response.json();
        
        // Decode ID token to get user info
        const idTokenPayload = JSON.parse(atob(tokens.id_token.split('.')[1]));
        
        localStorage.setItem('userId', idTokenPayload.sub);
        localStorage.setItem('authToken', tokens.access_token);
        localStorage.setItem('idToken', tokens.id_token);
        localStorage.setItem('refreshToken', tokens.refresh_token);

        track('social_login_success', { provider: idTokenPayload.identities?.[0]?.providerName });
        navigate('/onboarding');
      } catch (error) {
        console.error('Auth callback error:', error);
        track('social_login_error', { error: error instanceof Error ? error.message : 'Unknown error' });
        navigate('/?auth=error');
      }
    };

    handleCallback();
  }, [navigate, track]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
        <p className="text-muted-text">Completing sign in...</p>
      </div>
    </div>
  );
}
