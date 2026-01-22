"use client";

import { useState, useRef } from "react";
import { X, Upload, Loader2, File, FileText, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Attachment {
  id?: string;
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  type?: string;
}

interface FileAttachmentsProps {
  value?: Attachment[];
  onChange: (attachments: Attachment[]) => void;
  disabled?: boolean;
  maxFiles?: number;
  className?: string;
}

export function FileAttachments({
  value = [],
  onChange,
  disabled,
  maxFiles = 10,
  className,
}: FileAttachmentsProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (value.length + files.length > maxFiles) {
      setError(`Maximum ${maxFiles} fichiers autorisés`);
      return;
    }

    setError(null);
    setIsUploading(true);

    try {
      const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("type", "document");

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Erreur lors de l'upload");
        }

        return response.json();
      });

      const uploadedFiles = await Promise.all(uploadPromises);
      onChange([...value, ...uploadedFiles]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'upload");
      console.error("Upload error:", err);
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleRemove = (index: number) => {
    const newAttachments = value.filter((_, i) => i !== index);
    onChange(newAttachments);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith("image/")) return ImageIcon;
    if (mimeType === "application/pdf") return FileText;
    return File;
  };

  return (
    <div className={className}>
      <div className="space-y-2">
        {value.map((attachment, index) => {
          const Icon = getFileIcon(attachment.mimeType);
          return (
            <div key={index} className="flex items-center gap-2 rounded-lg border p-3">
              <Icon className="h-5 w-5 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{attachment.filename}</p>
                <p className="text-xs text-muted-foreground">{formatFileSize(attachment.size)}</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => handleRemove(index)}
                disabled={disabled}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          );
        })}
      </div>

      {value.length < maxFiles && (
        <div className="mt-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
            onChange={handleFileChange}
            disabled={disabled || isUploading}
            multiple
            className="hidden"
            id="file-attachments"
          />
          <label htmlFor="file-attachments">
            <div
              className={cn(
                "flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 transition-colors hover:border-primary",
                isUploading && "cursor-not-allowed opacity-50",
                error && "border-destructive"
              )}
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span className="text-sm">Upload en cours...</span>
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Ajouter des fichiers ({value.length}/{maxFiles})
                  </span>
                </>
              )}
            </div>
          </label>
          {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
        </div>
      )}
    </div>
  );
}
