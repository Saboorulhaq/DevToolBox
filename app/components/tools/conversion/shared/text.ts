export function decodeEntities(s: string) {
  const box = document.createElement("textarea");
  box.innerHTML = s;
  return box.value;
}
export const toBytes = (s: string) => Array.from(new TextEncoder().encode(s));
