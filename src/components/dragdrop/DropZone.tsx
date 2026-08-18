import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

export interface DropZoneProps {
  onDrop: (files: File[]) => void;
  maxSize?: number;
  disabled?: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({
  onDrop,
  maxSize = 500 * 1024 * 1024, // 500MB
  disabled = false,
}) => {
  const onDropCallback = useCallback(
    (acceptedFiles: File[]) => {
      onDrop(acceptedFiles);
    },
    [onDrop]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject, open } = useDropzone({
    onDrop: onDropCallback,
    accept: {
      'model/vnd.vrm': ['.vrm'],
      'model/gltf+json': ['.gltf'],
      'model/gltf-binary': ['.glb'],
      'application/octet-stream': ['.fbx', '.bvh', '.vrma'],
    },
    maxSize,
    disabled,
    multiple: true,
  });

  // The root element is clickable by default (react-dropzone opens the file
  // picker on click). We keep that behaviour AND expose an explicit button so
  // users who can't drag-and-drop have an obvious way to browse.
  const handleBrowse = useCallback(
    (event: React.MouseEvent) => {
      event.stopPropagation();
      open();
    },
    [open]
  );

  return (
    <div
      {...getRootProps()}
      data-vrm-dropzone="true"
      className={`
        relative border-2 border-dashed rounded-lg transition-all duration-200
        ${isDragActive
          ? 'border-blue-500 bg-blue-500/10'
          : isDragReject
          ? 'border-red-500 bg-red-500/10'
          : 'border-gray-600 hover:border-gray-500 hover:bg-gray-800/50'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center p-12 text-center">
        {isDragActive ? (
          <>
            <svg className="w-12 h-12 text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-lg font-medium text-white">Drop your files here</p>
            <p className="text-sm text-gray-400 mt-1">
              {isDragReject ? 'Invalid file type' : 'Release to upload'}
            </p>
          </>
        ) : (
          <>
            <svg className="w-12 h-12 text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-lg font-medium text-white">
              拖拽文件到此处
            </p>
            <p className="text-sm text-gray-400 mt-1">
              或点击下方按钮选择文件
            </p>

            <button
              type="button"
              onClick={handleBrowse}
              disabled={disabled}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              选择文件
            </button>

            <p className="text-xs text-gray-500 mt-5">
              Supported: VRM, GLB, GLTF, FBX, BVH, VRMA
            </p>
            <p className="text-xs text-gray-500">
              Max size: {(maxSize / (1024 * 1024)).toFixed(0)}MB
            </p>
          </>
        )}
      </div>
    </div>
  );
};
