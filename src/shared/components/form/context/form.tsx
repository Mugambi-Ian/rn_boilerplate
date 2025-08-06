import type { ReactNode } from 'react';
import React, { createContext, useContext } from 'react';
import type { NavigationRoute, NavigationStackParams } from '@/shared/modules/navigation/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { generic_default } from '@/shared/utils/object';
import { useFormContextSetup } from '@/shared/components/form/hooks/form.setup.ts';

export type AppNavigation = NativeStackNavigationProp<NavigationStackParams, NavigationRoute, string | undefined>;
export interface FormContextProps<T> extends Omit<ReturnType<typeof useFormContextSetup>, 'update'> {
  values: T;
  initialize: (v?: T) => void;
  update: (key: keyof T, value?: number | string | string[]) => void;
}

export const FormContext = createContext<FormContextProps<any>>(generic_default<FormContextProps<any>>({}));

export const GlobalFormContext = createContext<FormContextProps<any>>(generic_default());

export function GlobalFormWrapper(props: Readonly<{ children: ReactNode }>) {
  const context = useFormContextSetup();

  return <GlobalFormContext.Provider value={context}>{props.children}</GlobalFormContext.Provider>;
}

export function useFormContext<T>() {
  return useContext(GlobalFormContext) as FormContextProps<T>;
}

export function useFormValuesContext<T>() {
  return (useContext(GlobalFormContext) as FormContextProps<T>).values;
}

export function useFormInitializeContext<T>() {
  const initialize = (useContext(GlobalFormContext) as FormContextProps<T>).initialize;
  return (opt: T) => initialize(opt);
}
