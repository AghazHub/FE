"use client";

import React, { useState, useCallback, useRef } from "react";
import {
  Stack,
  Group,
  Button,
  Text,
  Box,
  Modal,
  ActionIcon,
  Progress,
  Image,
  Paper,
} from "@mantine/core";
import { Upload, Trash2, Camera, Check, Crop } from "lucide-react";
import Cropper, { Area, Point } from "react-easy-crop";
import { useMediaUpload } from "@/hooks/useMediaUpload";
import { type Media } from "@/api";

interface LogoUploaderProps {
  currentLogoUrl?: string | null;
  onLogoUploaded: (mediaId: number) => void;
  onLogoRemoved?: () => void;
  onUploadingChange?: (isUploading: boolean) => void;
  disabled?: boolean;
  size?: number;
  usePublicApi?: boolean;
}

// Helper function to create cropped image
const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new window.Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));
    image.setAttribute("crossOrigin", "anonymous");
    image.src = url;
  });

const getCroppedImg = async (
  imageSrc: string,
  pixelCrop: Area
): Promise<Blob> => {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("No 2d context");
  }

  // Set canvas size to the cropped area size
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  // Draw the cropped image
  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  // Return as blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Canvas is empty"));
        }
      },
      "image/jpeg",
      0.95
    );
  });
};

const LogoUploader: React.FC<LogoUploaderProps> = ({
  currentLogoUrl,
  onLogoUploaded,
  onLogoRemoved,
  onUploadingChange,
  disabled = false,
  size = 100,
  usePublicApi = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const reportedMediaIdRef = useRef<number | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [localPreview, setLocalPreview] = useState<string | null>(null);

  // Revoke blob URL on unmount or when preview changes
  React.useEffect(() => {
    return () => {
      if (localPreview) {
        URL.revokeObjectURL(localPreview);
      }
    };
  }, [localPreview]);

  const {
    uploading,
    progress,
    error,
    uploadedMedia,
    uploadMedia,
    clearUploadedMedia,
  } = useMediaUpload({ usePublicApi });

  const onCropComplete = useCallback(
    (croppedArea: Area, croppedAreaPixels: Area) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImageSrc(reader.result as string);
        setCropModalOpen(true);
      });
      reader.readAsDataURL(file);
    }
    event.target.value = "";
  };

  const handleCropConfirm = async () => {
    if (!imageSrc || !croppedAreaPixels) return;

    try {
      const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
      const croppedFile = new File([croppedBlob], "logo.jpg", {
        type: "image/jpeg",
      });

      // Create local preview
      const previewUrl = URL.createObjectURL(croppedBlob);
      setLocalPreview(previewUrl);

      // Close modal and upload
      setCropModalOpen(false);
      setImageSrc(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);

      await uploadMedia(croppedFile);
    } catch (e) {
      console.error("Error cropping image:", e);
    }
  };

  const handleCancelCrop = () => {
    setCropModalOpen(false);
    setImageSrc(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  };

  const handleRemoveLogo = () => {
    setLocalPreview(null);
    clearUploadedMedia();
    onLogoRemoved?.();
  };

  // Notify parent when upload completes — guarded by ref so a callback
  // reference change on re-render doesn't fire this a second time.
  React.useEffect(() => {
    if (uploadedMedia?.id && reportedMediaIdRef.current !== uploadedMedia.id) {
      reportedMediaIdRef.current = uploadedMedia.id;
      onLogoUploaded(uploadedMedia.id);
    }
  }, [uploadedMedia, onLogoUploaded]);

  // Notify parent about uploading state changes
  React.useEffect(() => {
    onUploadingChange?.(uploading);
  }, [uploading, onUploadingChange]);

  const showCurrentLogo = currentLogoUrl && !uploadedMedia && !localPreview;
  const showNewLogo = localPreview || uploadedMedia;
  const previewUrl = localPreview || (uploadedMedia?.path as string) || null;

  return (
    <>
      <Stack gap="xs">
        <Group justify="space-between" align="center">
          <Text size="sm" fw={500}>
            Account Logo
          </Text>
          {(showCurrentLogo || showNewLogo) && (
            <ActionIcon
              size="sm"
              variant="subtle"
              color="red"
              onClick={handleRemoveLogo}
              title="Remove logo"
              disabled={disabled || uploading}
              style={{
                backgroundColor: "var(--error-bg)",
                borderRadius: "50%",
              }}
            >
              <Trash2 size={14} />
            </ActionIcon>
          )}
        </Group>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          style={{ display: "none" }}
          disabled={disabled || uploading}
        />

        {/* Upload Progress */}
        {uploading && progress && (
          <Box>
            <Group justify="space-between" mb={5}>
              <Text size="xs" c="dimmed">
                Uploading...
              </Text>
              <Text size="xs" c="dimmed" fw={500}>
                {progress.percentage}%
              </Text>
            </Group>
            <Progress
              value={progress.percentage}
              size="sm"
              color="blue"
              style={{ borderRadius: "4px" }}
            />
          </Box>
        )}

        {/* Current Logo */}
        {showCurrentLogo && (
          <Paper
            p="md"
            withBorder
            style={{
              borderRadius: "8px",
              backgroundColor: "var(--light-gray-bg)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Image
              src={currentLogoUrl}
              alt="Account logo"
              radius="md"
              fit="cover"
              style={{
                width: size,
                height: size,
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />
            <Button
              variant="subtle"
              size="xs"
              mt="sm"
              leftSection={<Crop size={14} />}
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled || uploading}
            >
              Change Logo
            </Button>
          </Paper>
        )}

        {/* New Logo Preview */}
        {showNewLogo && (
          <Paper
            p="md"
            withBorder
            style={{
              borderRadius: "8px",
              backgroundColor: "var(--light-blue-bg)",
              border: "1px solid var(--light-blue-text)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Image
              src={previewUrl || ""}
              alt="New logo preview"
              radius="md"
              fit="cover"
              style={{
                width: size,
                height: size,
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />
            {uploadedMedia && (
              <Group gap="xs" mt="sm" justify="center">
                <Box
                  style={{
                    backgroundColor: "var(--success-color)",
                    borderRadius: "50%",
                    padding: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Check size={12} color="white" />
                </Box>
                <Text size="sm" c="green" fw={500}>
                  Uploaded successfully
                </Text>
              </Group>
            )}
            <Button
              variant="subtle"
              size="xs"
              mt="sm"
              leftSection={<Crop size={14} />}
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled || uploading}
            >
              Change Logo
            </Button>
          </Paper>
        )}

        {/* Upload Button (when no logo) */}
        {!showCurrentLogo && !showNewLogo && !uploading && (
          <Paper
            p="md"
            withBorder
            style={{
              borderRadius: "8px",
              backgroundColor: "var(--light-gray-bg)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor: disabled ? "not-allowed" : "pointer",
              transition: "all 0.2s ease",
            }}
            onClick={() => !disabled && fileInputRef.current?.click()}
          >
            <Box
              style={{
                width: size,
                height: size,
                borderRadius: "8px",
                backgroundColor: "var(--button-secondary-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px dashed var(--border-color)",
              }}
            >
              <Camera size={32} color="var(--muted-text)" />
            </Box>
            <Button
              variant="subtle"
              size="xs"
              mt="sm"
              leftSection={<Upload size={14} />}
              disabled={disabled}
            >
              Upload Logo
            </Button>
            <Text size="xs" c="dimmed" ta="center" mt={4}>
              Square image recommended
            </Text>
          </Paper>
        )}

        {/* Error message */}
        {error && (
          <Text size="xs" c="red">
            {error}
          </Text>
        )}
      </Stack>

      {/* Crop Modal */}
      <Modal
        opened={cropModalOpen}
        onClose={handleCancelCrop}
        title={<Text fw={700}>Crop Logo</Text>}
        centered
        size="md"
        radius="lg"
      >
        <Stack gap="md">
          <Text size="sm" c="dimmed">
            Drag to reposition and use the slider to zoom. The logo will be
            cropped to a square.
          </Text>

          <Box
            style={{
              position: "relative",
              width: "100%",
              height: 300,
              backgroundColor: "#1a1a1a",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            {imageSrc && (
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
                cropShape="rect"
                showGrid={true}
              />
            )}
          </Box>

          <Group justify="space-between" align="center">
            <Text size="sm">Zoom</Text>
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              style={{ width: "70%" }}
            />
          </Group>

          <Group justify="flex-end" gap="xs" mt="md">
            <Button
              variant="outline"
              onClick={handleCancelCrop}
              style={{ borderRadius: "7px" }}
            >
              Cancel
            </Button>
            <Button onClick={handleCropConfirm} style={{ borderRadius: "7px" }}>
              Crop & Upload
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
};

export default LogoUploader;
