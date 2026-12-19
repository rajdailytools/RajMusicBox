import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, FileAudio, Upload, X } from 'lucide-react';
import {
  ACCEPTED_AUDIO_MIME,
  formatBytes,
  MAX_AUDIO_FILE_SIZE_BYTES,
  validateAudioFile,
} from '../utils/audioEngine';

interface AudioUploadBoxProps {
  onFileSelected: (file: File) => void;
  selectedFile?: File | null;
  onClear?: () => void;
  isLoading?: boolean;
  progressText?: string;
  error?: string | null;
  supportedLabel?: string;
  maxBytes?: number;
  multiple?: boolean;
  onMultipleFiles?: (files: File[]) => void;
  compact?: boolean;
}

export function AudioUploadBox({
  onFileSelected,
  selectedFile,
  onClear,
  isLoading = false,
  progressText,
  error,
  supportedLabel = 'WAV, MP3, OGG, FLAC, M4A, AAC, WebM (browser-decoded formats)',
  maxBytes = MAX_AUDIO_FILE_SIZE_BYTES,
  multiple = false,
  onMultipleFiles,
  compact = false,
}: AudioUploadBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setLocalError(null);

    if (multiple && onMultipleFiles) {
      const validFiles: File[] = [];
      for (const f of Array.from(fileList)) {
        const err = validateAudioFile(f, maxBytes);
        if (err) {
          setLocalError(`${f.name}: ${err}`);
          return;
        }
        validFiles.push(f);
      }
      onMultipleFiles(validFiles);
      return;
    }

    const file = fileList[0];
    const err = validateAudioFile(file, maxBytes);
    if (err) {
      setLocalError(err);
      return;
    }
    onFileSelected(file);
  };

  const displayError = error || localError;

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        aria-label="Upload audio file"
        className={`group cursor-pointer rounded-2xl border-2 border-dashed transition-colors text-center ${
          compact ? 'p-5' : 'p-7 sm:p-9'
        } ${
          dragging
            ? 'border-[#7C3AED] bg-[#7C3AED]/[0.08] dark:border-[#A855F7] dark:bg-[#A855F7]/15'
            : 'border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF]/70 dark:bg-[#140E24] hover:border-[#7C3AED] dark:hover:border-[#A855F7]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_AUDIO_MIME}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <div className="w-12 h-12 mx-auto rounded-2xl bg-[#7C3AED]/10 dark:bg-[#A855F7]/20 text-[#7C3AED] dark:text-[#A855F7] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
          <Upload className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm sm:text-base font-bold text-[#24133D] dark:text-[#F5F2FF]">
          {multiple
            ? 'Drop audio files here or click to browse'
            : selectedFile
              ? 'Drop another audio file to replace'
              : 'Drop an audio file here or click to browse'}
        </p>
        <p className="mt-1.5 text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
          {supportedLabel} · Max {formatBytes(maxBytes)}
        </p>
        <p className="mt-1 text-[11px] font-medium text-[#4C1D95] dark:text-[#06B6D4]">
          Processed locally in your browser — your audio never leaves this device.
        </p>
      </div>

      {isLoading && (
        <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-4 py-3 flex items-center gap-3 text-sm text-[#24133D] dark:text-[#F5F2FF]">
          <span className="w-4 h-4 rounded-full border-2 border-[#7C3AED] border-t-transparent animate-spin shrink-0" />
          <span>{progressText || 'Decoding audio locally in your browser...'}</span>
        </div>
      )}

      {selectedFile && !multiple && (
        <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <FileAudio className="w-5 h-5 text-[#7C3AED] dark:text-[#A855F7] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] truncate">
                {selectedFile.name}
              </p>
              <p className="text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2]">
                {formatBytes(selectedFile.size)} · {selectedFile.type || 'audio'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!isLoading && !displayError && (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-label="File loaded" />
            )}
            {onClear && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClear();
                }}
                aria-label="Remove selected file"
                className="p-1.5 rounded-lg text-[#5B4B75] hover:text-red-600 dark:text-[#B9ADD2] dark:hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {displayError && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800 dark:text-red-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{displayError}</span>
        </div>
      )}
    </div>
  );
}
