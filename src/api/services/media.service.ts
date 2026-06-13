// api/services/media.service.ts

import { API_BASE_URL, getAuthHeaders, defaultHeaders } from "../config";
import {
  Media,
  InitMediaRequest,
  InitMediaResponse,
  FinalizeMediaRequest,
} from "../types/media.types";
import { handleApiResponse } from "../utils/responseHandler";

export const mediaApi = {
  initMedia: async (
    token: string,
    mediaData: InitMediaRequest
  ): Promise<InitMediaResponse> => {
    const response = await fetch(`${API_BASE_URL}/media/init`, {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify(mediaData),
    });

    return handleApiResponse<InitMediaResponse>(response);
  },

  finalizeMedia: async (
    token: string,
    finalizeData: FinalizeMediaRequest
  ): Promise<Media> => {
    const response = await fetch(`${API_BASE_URL}/media/finalize`, {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify(finalizeData),
    });

    return handleApiResponse<Media>(response);
  },

  // Public media upload APIs (for creator portal)
  // Token is optional - public endpoints don't require authentication
  // If token is provided, it will be used; otherwise defaultHeaders are used
  initPublicMedia: async (
    token: string | undefined,
    mediaData: InitMediaRequest
  ): Promise<InitMediaResponse> => {
    const response = await fetch(`${API_BASE_URL}/media/public/init`, {
      method: "POST",
      headers: token ? getAuthHeaders(token) : defaultHeaders,
      body: JSON.stringify(mediaData),
    });

    return handleApiResponse<InitMediaResponse>(response);
  },

  finalizePublicMedia: async (
    token: string | undefined,
    finalizeData: FinalizeMediaRequest
  ): Promise<Media> => {
    const response = await fetch(`${API_BASE_URL}/media/public/finalize`, {
      method: "POST",
      headers: token ? getAuthHeaders(token) : defaultHeaders,
      body: JSON.stringify(finalizeData),
    });

    return handleApiResponse<Media>(response);
  },
};
