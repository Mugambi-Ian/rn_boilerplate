import clsx from 'clsx';
import { Platform } from 'react-native';

const className = {
  secondary: {
    icon: 'mx-2',
    text: 'text-orange-600 dark:text-orange-400 self-center text-base',
    loader: 'self-center items-center justify-center mx-auto',
    button:
      'border border-orange-600 bg-white dark:bg-black text-orange-600 dark:text-orange-400 rounded-2xl w-full px-4 py-3 shadow-sm',
  },

  alternate: {
    icon: 'mx-2',
    text: 'text-orange-600 dark:text-orange-400 self-center text-base',
    loader: 'self-center items-center justify-center',
    button: 'rounded-2xl px-4 py-6 bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-300 shadow-md',
  },

  primary: {
    icon: clsx('mx-2', Platform.select({ android: 'mr-4' })),
    text: clsx('self-center text-base font-medium text-white', Platform.select({ android: '-ml-2' })),
    loader: 'self-center items-center justify-center',
    button:
      'flex-row items-center justify-center shadow-black bg-orange-600 w-full px-4 py-3 rounded-2xl shadow-lg transition-all duration-300 ease-in-out',
  },
};

export const ButtonStyle = className;
export type ButtonStyleType = keyof typeof className;
