import { uploadImage } from '../api/storageApi';
import { FallbackImage } from './FallbackImage';

const MAX_GALLERY = 3;

interface ImageGalleryUploadProps {
  images: string[];
  title: string;
  category: string;
  onChange: (images: string[]) => void;
}

export function ImageGalleryUpload({ images, title, category, onChange }: ImageGalleryUploadProps) {
  const handleFileChange = async (index: number, file: File | null) => {
    if (!file) return;
    try {
      const url = await uploadImage(file, 'products');
      const next = [...images];
      next[index] = url;
      onChange(next);
    } catch (err) {
      console.error('Gallery upload failed:', err);
    }
  };

  const handleUrlChange = (index: number, url: string) => {
    const next = [...images];
    next[index] = url;
    onChange(next);
  };

  const addSlot = () => {
    if (images.length < MAX_GALLERY) {
      onChange([...images, '']);
    }
  };

  const removeSlot = (index: number) => {
    const next = [...images];
    next.splice(index, 1);
    onChange(next);
  };

  const allSlots = [...images, ...Array(MAX_GALLERY - images.length).fill('')].slice(0, MAX_GALLERY);

  return (
    <div className="image-gallery-upload">
      <p className="form-label" style={{ marginBottom: 'var(--space-sm)' }}>
        Additional product images ({images.length}/{MAX_GALLERY})
      </p>
      <div className="image-gallery-slots">
        {allSlots.map((url, index) => (
          <div key={index} className="image-gallery-slot">
            <div className="image-gallery-preview">
              <FallbackImage
                src={url}
                alt={`${title} ${index + 1}`}
                title={title}
                category={category}
                type="product"
                className="card-image"
              />
            </div>
            <input
              type="file"
              accept="image/*"
              className="form-input"
              onChange={(e) => handleFileChange(index, e.target.files?.[0] ?? null)}
            />
            <input
              type="url"
              className="form-input"
              value={url}
              onChange={(e) => handleUrlChange(index, e.target.value)}
              placeholder="Or paste image URL"
            />
            {url && (
              <button type="button" className="btn btn-danger btn-sm" onClick={() => removeSlot(index)}>
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
      {images.length < MAX_GALLERY && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={addSlot}>
          + Add image
        </button>
      )}
    </div>
  );
}
