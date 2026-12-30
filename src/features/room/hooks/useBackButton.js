import { useEffect } from 'react';

export default function useBackButton(onBack) {
  useEffect(() => {
    function handleHashChange() {
      if (window.location.hash === '#room') return;
      window.history.pushState(null, '', '#room');
      onBack();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [onBack]);
}
