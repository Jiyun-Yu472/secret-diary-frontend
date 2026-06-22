import React, { useRef } from "react";
import { ImagePlus, X } from "lucide-react";

export function MediaAttachmentPanel({ media, onInsertMedia, onRemoveMedia }) {
  const inputRef = useRef(null);

  function readFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
        resolve({
          id: `${file.name}-${file.lastModified}-${id}`,
          name: file.name,
          type: file.type,
          src: reader.result
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleFiles(event) {
    const files = Array.from(event.target.files ?? []).filter((file) => file.type.startsWith("image/"));
    if (files.length === 0) return;

    const nextMedia = await Promise.all(files.map(readFile));
    onInsertMedia(nextMedia);
    event.target.value = "";
  }

  return (
    <section className="media-panel" aria-label="미디어 삽입">
      <div className="media-toolbar">
        <span>미디어</span>
        <button className="media-add-button" type="button" onClick={() => inputRef.current?.click()}>
          <ImagePlus size={17} />
          커서 위치에 삽입
        </button>
        <input ref={inputRef} className="media-input" type="file" accept="image/*,.gif" multiple onChange={handleFiles} />
      </div>

      {media.length > 0 && (
        <div className="media-strip" aria-label="삽입한 미디어 목록">
          {media.map((item) => (
            <figure className="media-chip" key={item.id}>
              <img src={item.src} alt={item.name} />
              <figcaption>{item.name}</figcaption>
              <button type="button" onClick={() => onRemoveMedia(item.id)} aria-label={`${item.name} 삭제`}>
                <X size={14} />
              </button>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
