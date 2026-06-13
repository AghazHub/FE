import { toast as sonnerToast } from "sonner";

export function useToast() {
  const toast = {
    error: (title: string, options?: { description?: string }) => {
      sonnerToast.error(title, {
        description: options?.description,
      });
    },
    success: (title: string, options?: { description?: string }) => {
      sonnerToast.success(title, {
        description: options?.description,
      });
    },
    message: (title: string, options?: { 
      description?: string; 
      duration?: number;
      action?: {
        label: string;
        onClick: () => void;
      };
    }) => {
      sonnerToast.message(title, {
        description: options?.description,
        duration: options?.duration,
        action: options?.action,
      });
    },
  };

  return { toast };
}
