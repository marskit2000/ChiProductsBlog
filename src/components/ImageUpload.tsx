import { useEffect, useState } from 'react';
import { uploadImage } from '../api/storageApi';
import { FallbackImage } from './FallbackImage';

interface ImageUploadProps {
  value: string;
  folder: 'products' | 'blogs';
  title: string;
  category: string;
  onChange: (url: string) => void;
}

export function ImageUpload({ value, folder, title, category, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (preview?.startsWith('blob:')) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file.');
      return;
    }

    if (preview?.startsWith('blob:')) {
      URL.revokeObjectURL(preview);
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setUploading(true);
    setUploadError(null);

    try {
      const url = await uploadImage(file, folder);
      onChange(url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (preview?.startsWith('blob:')) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }
    onChange(e.target.value);
  };

  const previewSrc = preview ?? value;

  return (
    <div className="image-upload">
      <div className="image-upload-preview">
        <FallbackImage
          src={previewSrc}
          alt={title || 'Preview'}
          title={title}
          category={category}
          type={folder === 'products' ? 'product' : 'blog'}
          className="card-image"
        />
      </div>

      <label className="form-label" htmlFor={`${folder}-image-file`}>Upload image</label>
      <input
        id={`${folder}-image-file`}
        type="file"
        accept="image/*"
        className="form-input"
        onChange={handleFileChange}
      />

      <label className="form-label" htmlFor={`${folder}-image-url`}>Or image URL</label>
      <input
        id={`${folder}-image-url`}
        type="url"
        className="form-input"
        value={value}
        onChange={handleUrlChange}
        placeholder="https://..."
      />

      {uploading && <p className="card-text" style={{ marginTop: 'var(--space-sm)' }}>Uploading…</p>}
      {uploadError && (
        <p className="card-text" style={{ color: 'var(--color-danger)', marginTop: 'var(--space-sm)' }}>
          {uploadError}
        </p>
      )}
    </div>
  );
}
