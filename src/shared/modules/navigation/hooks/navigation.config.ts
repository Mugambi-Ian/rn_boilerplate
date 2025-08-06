import { useAppRouter, type AppNavigation } from '@/shared/modules/navigation/context/navigation';
import { useEffect } from 'react';

export function useNavigationConfig(navigator?: AppNavigation) {
  const router = useAppRouter();
  useEffect(() => {
    if (navigator) router.setup(navigator);
  }, []);
  return { router };
}
