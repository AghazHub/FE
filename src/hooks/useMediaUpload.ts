// src/hooks/useMediaUpload.ts
import { useState, useCallback, useRef, useEffect } from "react";
import { mediaApi, MediaType, type Media } from "@/api";
import { useAuthStore } from "../stores/authStore";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

interface UploadProgress {
  percentage: number;
  loaded: number;
  total: number;
}

interface UseMediaUploadReturn {
  uploading: boolean;
  progress: UploadProgress | null;
  error: string | null;
  uploadedMedia: Media | null;
  uploadedFile: File | null;
  localPreviewUrl: string | null;
  uploadMedia: (file: File) => Promise<Media>;
  clearError: () => void;
  clearUploadedMedia: () => void;
}

// Utility function to detect media type from file
const getMediaTypeFromFile = (file: File): MediaType => {
  const mimeType = file.type.toLowerCase();

  if (mimeType.startsWith("image/")) {
    return MediaType.IMAGE;
  } else if (mimeType.startsWith("video/")) {
    return MediaType.VIDEO;
  } else if (
    mimeType === "application/pdf" ||
    mimeType.startsWith("text/") ||
    mimeType === "application/msword" ||
    mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return MediaType.DOCUMENT;
  } else if (
    mimeType === "application/zip" ||
    mimeType === "application/x-rar-compressed" ||
    mimeType === "application/x-7z-compressed"
  ) {
    return MediaType.ARCHIVE;
  } else {
    return MediaType.OTHER;
  }
};

// Generate pre-signed URL and upload to S3
const uploadToS3 = async (
  file: File,
  credentials: {
    accessKeyId: string;
    secretAccessKey: string;
    sessionToken: string;
    bucket: string;
    location: string;
    region: string;
    mediaId: number;
  },
  signal?: AbortSignal,
): Promise<void> => {
  // Create S3 client with temporary credentials
  const s3Client = new S3Client({
    region: credentials.region,
    credentials: {
      accessKeyId: credentials.accessKeyId,
      secretAccessKey: credentials.secretAccessKey,
      sessionToken: credentials.sessionToken,
    },
  });

  // Create the PutObject command
  const putObjectCommand = new PutObjectCommand({
    Bucket: credentials.bucket,
    Key: credentials.location,
    ContentType: file.type,
  });

  try {
    // Generate pre-signed URL (valid for 1 hour)
    const preSignedUrl = await getSignedUrl(s3Client, putObjectCommand, {
      expiresIn: 3600, // 1 hour
    });

    // Upload using the pre-signed URL with fetch instead of XMLHttpRequest
    const response = await fetch(preSignedUrl, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
      signal,
    });

    if (!response.ok) {
      throw new Error(
        `S3 upload failed: ${response.status} ${response.statusText}`,
      );
    }
  } catch (error) {
    throw new Error(
      `Failed to upload to S3: ${
        error instanceof Error ? error.message : "Unknown error"
      }`,
    );
  }
};

export const useMediaUpload = (options?: { usePublicApi?: boolean }): UseMediaUploadReturn => {
  const { token } = useAuthStore();
  const usePublicApi = options?.usePublicApi ?? false;
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<UploadProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploadedMedia, setUploadedMedia] = useState<Media | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);

  // Use ref to track current preview URL for cleanup
  const previewUrlRef = useRef<string | null>(null);
  // AbortController for cancelling in-flight uploads
  const abortControllerRef = useRef<AbortController | null>(null);

  // Abort uploads on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const uploadMedia = useCallback(
    async (file: File) => {
      if (!token && !usePublicApi) {
        throw new Error("No authentication token available");
      }

      // Validate file type - only allow images and videos
      const mediaType = getMediaTypeFromFile(file);
      if (mediaType !== MediaType.IMAGE && mediaType !== MediaType.VIDEO) {
        throw new Error("Only image and video files are allowed");
      }

      // Abort any previous upload
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setUploading(true);
      setProgress(null);
      setError(null);
      setUploadedMedia(null);
      setUploadedFile(file);

      // Clean up previous preview URL if it exists
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }

      // Create local preview URL
      const previewUrl = URL.createObjectURL(file);
      previewUrlRef.current = previewUrl;
      setLocalPreviewUrl(previewUrl);

      try {
        const initResponse = await (usePublicApi
          ? mediaApi.initPublicMedia(undefined, {
              name: file.name,
              size: file.size,
              type: getMediaTypeFromFile(file),
              public: true,
            })
          : mediaApi.initMedia(token!, {
              name: file.name,
              size: file.size,
              type: getMediaTypeFromFile(file),
              public: false,
            }));

        await uploadToS3(file, initResponse, controller.signal);

        const finalizeResponse = await (usePublicApi
          ? mediaApi.finalizePublicMedia(undefined, { id: initResponse.mediaId })
          : mediaApi.finalizeMedia(token!, { id: initResponse.mediaId }));

        setUploadedMedia(finalizeResponse);
        return finalizeResponse;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Upload failed";
        setError(errorMessage);

        if (previewUrlRef.current) {
          URL.revokeObjectURL(previewUrlRef.current);
          previewUrlRef.current = null;
        }
        setLocalPreviewUrl(null);
        setUploadedFile(null);
        throw error;
      } finally {
        setUploading(false);
      }
    },
    [token],
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearUploadedMedia = useCallback(() => {
    setUploadedMedia(null);
    setProgress(null);
    setError(null);
    setUploadedFile(null);

    // Clean up preview URL using ref
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setLocalPreviewUrl(null);
  }, []);

  return {
    uploading,
    progress,
    error,
    uploadedMedia,
    uploadedFile,
    localPreviewUrl,
    uploadMedia,
    clearError,
    clearUploadedMedia,
  };
};
