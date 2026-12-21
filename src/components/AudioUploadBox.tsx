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
        className={`group cursor-pointer rounded-2xl border-2 border-dashed transition-all text-center ${
          compact ? 'p-5' : 'p-7 sm:p-9'
        } ${
          dragging
            ? 'border-[#00F5A0] bg-[#00F5A0]/[0.12] dark:bg-[#00F5A0]/15'
            : 'border-[#00A66C]/35 dark:border-[#00F5A0]/40 bg-[#F2FBF7] dark:bg-[#001A17] hover:border-[#00A66C] dark:hover:border-[#00F5A0]'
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
        <div className="w-12 h-12 mx-auto rounded-full bg-[#00A66C]/15 dark:bg-[#00F5A0]/15 border border-[#00A66C]/30 dark:border-[#00F5A0]/45 text-[#008C5C] dark:text-[#00F5A0] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-[0_0_20px_-6px_rgba(0,245,160,0.45)]">
          <Upload className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm sm:text-base font-bold text-[#002420] dark:text-white">
          {multiple
            ? 'Drop audio files here or click to browse'
            : selectedFile
              ? 'Drop another audio file to replace'
              : 'Drop an audio file here or click to browse'}
        </p>
        <p className="mt-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]">
          {supportedLabel} · Max {formatBytes(maxBytes)}
        </p>
        <p className="mt-1 text-[11px] font-medium text-[#008C5C] dark:text-[#16E6E0]">
          Processed locally in your browser — your audio never leaves this device.
        </p>
      </div>

      {isLoading && (
        <div className="rounded-xl border border-[#00A66C]/25 dark:border-[#00F5A0]/35 bg-white dark:bg-[#00231F] px-4 py-3 flex items-center gap-3 text-sm text-[#002420] dark:text-white">
          <span className="w-4 h-4 rounded-full border-2 border-[#00F5A0] border-t-transparent animate-spin shrink-0" />
          <span>{progressText || 'Decoding audio locally in your browser...'}</span>
        </div>
      )}

      {selectedFile && !multiple && (
        <div className="rounded-xl border border-[#00A66C]/25 dark:border-[#00F5A0]/35 bg-white dark:bg-[#00231F] px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <FileAudio className="w-5 h-5 text-[#008C5C] dark:text-[#00F5A0] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#002420] dark:text-white truncate">
                {selectedFile.name}
              </p>
              <p className="text-xs font-mono text-[#1B544B] dark:text-[#D8F5EE]">
                {formatBytes(selectedFile.size)} · {selectedFile.type || 'audio'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!isLoading && !displayError && (
              <CheckCircle2 className="w-4 h-4 text-[#00A66C] dark:text-[#00F5A0]" aria-label="File loaded" />
            )}
            {onClear && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClear();
                }}
                aria-label="Remove selected file"
                className="p-1.5 rounded-lg text-[#1B544B] hover:text-red-500 dark:text-[#D8F5EE] dark:hover:text-red-400 transition-colors cursor-pointer"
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
          className="rounded-xl border border-red-300 dark:border-red-800/70 bg-red-50 dark:bg-red-950/40 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800 dark:text-red-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{displayError}</span>
        </div>
      )}
    </div>
  );
}
