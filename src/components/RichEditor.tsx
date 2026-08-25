import { useEffect, useState } from 'react';
import { useEditor, EditorContent, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { FallbackImage } from './FallbackImage';

interface ProductImageOption {
  src: string;
  name: string;
  category: string;
}

interface RichEditorProps {
  value: string;
  onChange: (html: string) => void;
  productImages?: ProductImageOption[];
}

function Toolbar({
  editor,
  productImages,
}: {
  editor: Editor | null;
  productImages: ProductImageOption[];
}) {
  const [open, setOpen] = useState(false);
  if (!editor) return null;

  const insertImage = (src: string) => {
    editor.chain().focus().setImage({ src }).run();
    setOpen(false);
  };

  const toggle = (command: () => boolean) => (e: React.MouseEvent) => {
    e.preventDefault();
    command();
  };

  return (
    <div className="rich-editor-toolbar">
      <button
        type="button"
        className={editor.isActive('bold') ? 'active' : ''}
        onClick={toggle(() => editor.chain().focus().toggleBold().run())}
      >
        B
      </button>
      <button
        type="button"
        className={editor.isActive('italic') ? 'active' : ''}
        onClick={toggle(() => editor.chain().focus().toggleItalic().run())}
      >
        I
      </button>
      <button
        type="button"
        className={editor.isActive('heading', { level: 2 }) ? 'active' : ''}
        onClick={toggle(() => editor.chain().focus().toggleHeading({ level: 2 }).run())}
      >
        H2
      </button>
      <button
        type="button"
        className={editor.isActive('bulletList') ? 'active' : ''}
        onClick={toggle(() => editor.chain().focus().toggleBulletList().run())}
      >
        • List
      </button>
      <button
        type="button"
        className={editor.isActive('orderedList') ? 'active' : ''}
        onClick={toggle(() => editor.chain().focus().toggleOrderedList().run())}
      >
        1. List
      </button>
      <button
        type="button"
        className={editor.isActive('blockquote') ? 'active' : ''}
        onClick={toggle(() => editor.chain().focus().toggleBlockquote().run())}
      >
        Quote
      </button>

      <div className="rich-editor-image-menu">
        <button type="button" onClick={() => setOpen((v) => !v)}>
          + Image
        </button>
        {open && (
          <div className="rich-editor-image-popover">
            {productImages.length === 0 ? (
              <p className="card-text">Select related products below first.</p>
            ) : (
              productImages.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  className="rich-editor-image-option"
                  onClick={() => insertImage(img.src)}
                  title={img.name}
                >
                  <FallbackImage
                    src={img.src}
                    alt={img.name}
                    title={img.name}
                    category={img.category}
                    type="product"
                    className="card-image"
                  />
                  <span>{img.name}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function RichEditor({ value, onChange, productImages = [] }: RichEditorProps) {
  const editor = useEditor(
    {
      extensions: [
        StarterKit,
        Image.configure({ inline: true, allowBase64: false }),
      ],
      content: value,
      onUpdate({ editor: e }) {
        onChange(e.getHTML());
      },
    },
    []
  );

  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const current = editor.getHTML();
    if (current !== value) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [value, editor]);

  return (
    <div className="rich-editor">
      <Toolbar editor={editor} productImages={productImages} />
      <div className="rich-editor-content">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
