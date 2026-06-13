"use client";
import React, { useRef, useEffect } from "react";
import { useMediaUpload } from "@/hooks/useMediaUpload";
import {
  Paper,
  Group,
  Text,
  Button,
  Image,
  Progress,
  Alert,
} from "@mantine/core";
import { Upload, AlertCircle } from "lucide-react";

interface ImageUploadProps {
  onUploadComplete: (mediaId: number) => void;
  onPreviewUrlChange: (url: string | null) => void;
  onUploadingChange?: (uploading: boolean) => void;
  label: string;
  initialPreviewUrl?: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onUploadComplete,
  onPreviewUrlChange,
  onUploadingChange,
  label,
  initialPreviewUrl,
}) => {
  const {
    uploading,
    progress,
    error,
    uploadedMedia,
    localPreviewUrl,
    uploadMedia,
    clearUploadedMedia,
  } = useMediaUpload();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Use localPreviewUrl if available, otherwise fall back to initialPreviewUrl
  const displayPreviewUrl = localPreviewUrl || initialPreviewUrl;

  useEffect(() => {
    if (uploadedMedia) {
      onUploadComplete(uploadedMedia.id);
    }
  }, [uploadedMedia, onUploadComplete]);

  // Only notify parent when local preview changes (when user uploads a new image)
  useEffect(() => {
    if (localPreviewUrl) {
      onPreviewUrlChange(localPreviewUrl);
    }
  }, [localPreviewUrl, onPreviewUrlChange]);

  // Notify parent when uploading state changes
  useEffect(() => {
    if (onUploadingChange) {
      onUploadingChange(uploading);
    }
  }, [uploading, onUploadingChange]);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        await uploadMedia(file);
      } catch (err) {
        // Error is already handled in the hook
      }
    }
  };

  return (
    <div>
      <Paper withBorder p="xs" radius="md">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: "none" }}
        />
        {displayPreviewUrl ? (
          <>
            <Image
              src={displayPreviewUrl}
              alt="Preview"
              radius="md"
              mb="xs"
              style={{ maxHeight: "120px", objectFit: "contain" }}
            />
            <Group gap="xs">
              <Button
                variant="outline"
                size="xs"
                fullWidth
                onClick={() => fileInputRef.current?.click()}
              >
                Change
              </Button>
            </Group>
          </>
        ) : (
          <Group
            justify="center"
            gap="xs"
            style={{
              border: "2px dashed #ced4da",
              padding: "12px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} strokeWidth={2} />
            <Text size="xs">Click to upload an image</Text>
          </Group>
        )}
        {uploading && (
          <Progress value={progress?.percentage || 0} mt="xs" size="xs" />
        )}
        {error && (
          <Alert
            icon={<AlertCircle size={14} />}
            color="red"
            title="Upload Error"
            mt="xs"
            p="xs"
          >
            {error}
          </Alert>
        )}
      </Paper>
    </div>
  );
};
