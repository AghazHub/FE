// src/api/utils/responseHandler.ts

import { useAuthStore } from "@/stores/authStore";

export async function handleApiResponse<T>(response: Response): Promise<T> {
  // Check for 401 Unauthorized
  if (response.status === 401) {
    // Only wipe session state if there was actually a session to wipe.
    // This guards against a deep-link race where a route mounts and fires
    // API calls before zustand persist has finished rehydrating the token
    // from localStorage — the pre-rehydrate request gets 401, and without
    // this guard we'd `logout()` the just-rehydrated session, breaking
    // deep-link navigation across all three personas
    // (SUPER-266 / SUPER-320 / SUPER-323).
    const authStore = useAuthStore.getState();
    if (authStore.token) {
      authStore.logout();
    }

    // Throw error to stop further processing
    throw new Error("Unauthorized - Please log in again");
  }

  // Handle other non-ok responses
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    let errorData: any = null;
    
    try {
      errorData = await response.json();
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch {
      // If response is not JSON, use default message
    }
    
    // Create error with additional properties
    const error: any = new Error(errorMessage);
    error.status = response.status;
    error.statusCode = response.status;
    if (errorData) {
      error.data = errorData;
      // Preserve any additional error fields
      Object.keys(errorData).forEach(key => {
        if (key !== 'message' && key !== 'error') {
          error[key] = errorData[key];
        }
      });
    }
    
    throw error;
  }

  // Parse and return successful response
  try {
    return await response.json();
  } catch {
    // Return empty object if response has no body
    return {} as T;
  }
}

// For responses that might return text instead of JSON
export async function handleApiTextResponse(response: Response): Promise<string> {
  // Check for 401 Unauthorized — same guard as handleApiResponse above.
  // Only wipe session state if a session actually exists.
  if (response.status === 401) {
    const authStore = useAuthStore.getState();
    if (authStore.token) {
      authStore.logout();
    }

    // Throw error to stop further processing
    throw new Error("Unauthorized - Please log in again");
  }

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    
    try {
      const errorText = await response.text();
      errorMessage = errorText || errorMessage;
    } catch {
      // Use default message if can't read response
    }
    
    throw new Error(errorMessage);
  }

  return response.text();
}