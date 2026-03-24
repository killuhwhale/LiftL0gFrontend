const KEY = "liftl0g_return_to";

export const saveReturnTo = (path: string) =>
  sessionStorage.setItem(KEY, path);

export const consumeReturnTo = (): string | null => {
  const path = sessionStorage.getItem(KEY);
  sessionStorage.removeItem(KEY);
  return path;
};
