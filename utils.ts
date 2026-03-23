import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatContextMessage(exam: string, subject: string, content: string) {
  return `[Exam: ${exam}, Subject: ${subject}]\n\n${content}`;
}

export function parseContextMessage(rawContent: string) {
  const match = rawContent.match(/^\[Exam: (.*?), Subject: (.*?)\]\n\n([\s\S]*)$/);
  if (match) {
    return {
      exam: match[1],
      subject: match[2],
      content: match[3],
    };
  }
  return { exam: null, subject: null, content: rawContent };
}
