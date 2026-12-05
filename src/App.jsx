import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthProvider } from './context/AuthContext';
import { AppRouter } from './routes/AppRouter';

/**
 * Componente raíz de la aplicación PetCare.
 */
export function App() {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const lang = (i18n.resolvedLanguage || i18n.language || 'es').slice(0, 2);
    document.documentElement.lang = lang;
    document.title = t('meta.title');
  }, [i18n.language, i18n.resolvedLanguage, t]);

  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
