import type { NavigationRoute } from '@/shared/modules/navigation/navigation';
import { useState } from 'react';

import type { AppNavigation } from '../context/navigation';
import type { Undefined } from '@/shared/utils/object';

export function useNavigationSetup(_navigation?: AppNavigation) {
  const [navigation, setNavigation] = useState<AppNavigation | undefined>(_navigation);
  const setup = (navigator: Undefined<AppNavigation>) => {
    if (navigator) {
      return setNavigation(navigator);
    } else return false;
  };

  const back = () => {
    if (navigation) {
      return navigation.goBack();
    }
  };

  const resetTo = (r: NavigationRoute, s?: NavigationRoute) => {
    if (navigation) {
      const routes = [{ name: r }];
      if (s) routes.push({ name: s });
      navigation.reset({
        index: 0,
        routes,
      });
    }
  };

  const push = (route: NavigationRoute) => {
    if (navigation) {
      navigation.navigate(route);
      return true;
    }
    return false;
  };

  const replace = (route: NavigationRoute) => {
    if (navigation) {
      navigation.replace(route);
    }
  };

  const pushFunc = (route: NavigationRoute, callback?: () => any) => () => {
    push(route);
    if (callback) callback();
  };

  return {
    back,
    push,
    setup,
    resetTo,
    replace,
    pushFunc,
    isSetup: !!navigation,
  };
}
