import type { ReactNode } from 'react';
import React from 'react';
import { GlobalFormWrapper } from '@/shared/components/form/context/form.tsx';
import { ScreenContextProvider } from '@/shared/modules/screen/context/screen.tsx';
import { RouterWrapper } from '@/shared/modules/navigation/context/navigation';

export function ApplicationContainer({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <GlobalFormWrapper>
      <ScreenContextProvider>
        <RouterWrapper>{children}</RouterWrapper>
      </ScreenContextProvider>
    </GlobalFormWrapper>
  );
}
