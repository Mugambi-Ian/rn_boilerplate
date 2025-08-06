import { useFormContext } from '@/shared/components/form/context/form.tsx';
import type { AuthUserPayload } from '@/modules/auth/data/models/user.ts';
import { directus } from '@/shared/utils/directus.ts';
import { useState } from 'react';

export function useAuthNav() {
  const [loading, setLoading] = useState(false);
  const form = useFormContext<AuthUserPayload>();
  const login = async () => {
    setLoading(true);
    const user = await directus.login(form.values.email, form.values.password);
    console.log(user);
    setLoading(false);
  };
  const resetScreen = () => {};
  const registerScreen = () => {};
  return { login, loading, resetScreen, registerScreen };
}
