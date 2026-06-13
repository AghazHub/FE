import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function downloadFile(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}


export const formatTagForApi = (tag: string) => {
  return tag
    .toLowerCase()
    .replace(/\s*&\s*/g, '-') // Replaces " & " with "-"
    .replace(/\s+/g, '-')     // Replaces any remaining spaces with "-"
    .replace(/[^a-z0-9-]/g, ''); // Strips out any other special characters just in case
};