export const generic_default = <T>(val?: any) => {
  return (val || {}) as unknown as T;
};
export const timeout_async = <T>(func: () => Undefined<Void<T> | Promise<Void<T>>>, duration?: number) => {
  return new Promise<Undefined<Void<T>>>((resolve, reject) => {
    setTimeout(() => {
      const result = func();
      if (!(result instanceof Promise)) return resolve(result);
      return result.then(out => resolve(out)).catch(err => reject(new Error(err)));
    }, duration ?? 10);
  });
};
export const generic_duplicate = <T>(val?: T, noDup?: boolean): T => {
  if (!noDup) return JSON.parse(object_stringify(val)) as T;
  //@ts-expect-error
  return val;
};

export const object_stringify = (val?: any) => {
  return JSON.stringify(val || {}, null, 2);
};

export const generic_props_nullable = <T>(val?: T) => {
  return generic_duplicate(val) as UndefinedOrStringsProps<T>;
};

export const generic_undefined = <T>(val?: T) => {
  return val as UndefinedProps<T>;
};
export const generic_key_of_prop = <T>(val?: T) => {
  return val as KeyOfProps<T>;
};

export const array_resolve = <T>(data?: T[]): T[] => {
  return data || [];
};
export const isTrue = <T>(val?: T | string | number | T[] | symbol | null): boolean => {
  let isInvalid = val === undefined || val === null;
  isInvalid = isInvalid || (typeof val === 'number' && val === 0);
  isInvalid = isInvalid || (typeof val === 'string' && (val === '' || val === 'undefined'));
  isInvalid = isInvalid || (Array.isArray(val) && val.length === 0);
  return !isInvalid;
};

export const isPositiveNumberGreater = (val?: number | string | null, start?: number) => {
  if (val === undefined || val === null) return false;
  const value = typeof val === 'string' ? parseFloat(val) : val;
  return value >= (start ?? 1);
};

export type Void<T> = T | void;
export type Booleanish = 'true' | 'false';
export type Undefined<T> = T | undefined;
export type Nullable<T> = T | null | undefined;
export type UndefinedOrStringsProps<T> = {
  [key in keyof T]: string | undefined;
};
export type UndefinedProps<T> = {
  [key in keyof T]: undefined;
};
export type KeyOfProps<T> = {
  [key in keyof T]: keyof T;
};

export const list_loaders = (length = 0) => new Array(8).fill('loader').map((x, i) => `${x}_${i + length}`);

// @ts-ignore
export function removeEmptyStringProps(obj: object) {
  if (typeof obj !== 'object' || obj === null) return obj; // Return non-objects as is

  return Object.fromEntries(
    Object.entries(obj)
      // @ts-ignore
      .map(([key, value]) => [key, removeEmptyStringProps(value)]) // Recursively process nested objects
      .filter(([_, value]) => value !== ''), // Remove properties with empty string values
  );
}
