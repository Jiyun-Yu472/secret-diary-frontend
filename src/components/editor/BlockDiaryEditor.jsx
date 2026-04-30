import React, { useEffect, useRef, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function makeTextBlock(text = "") {
  return {
    id: makeId("text"),
    type: "text",
    text
  };
}

function makeMediaBlock(media) {
  return {
    id: makeId("media-block"),
    type: "media",
    media
  };
}

export function normalizeDiaryBlocks(entry) {
  if (Array.isArray(entry.blocks) && entry.blocks.length > 0) {
    return entry.blocks;
  }

  return [
    {
      id: `${entry.id}-text`,
      type: "text",
      text: entry.content ?? ""
    }
  ];
}

export function getBlocksText(blocks) {
  return blocks
    .filter((block) => block.type === "text")
    .map((block) => block.text.trim())
    .filter(Boolean)
    .join("\n\n");
}

export function getMediaFromBlocks(blocks) {
  return blocks.filter((block) => block.type === "media" && block.media).map((block) => block.media);
}

export function BlockDiaryEditor({ blocks, onChange, placeholder }) {
  const fileInputRef = useRef(null);
  const insertTargetRef = useRef(null);
  const focusBlockIdRef = useRef(null);
  const textRefs = useRef({});
  const [insertTarget, setInsertTarget] = useState(null);

  useEffect(() => {
    const blockId = focusBlockIdRef.current;
    if (!blockId) return;

    const textarea = textRefs.current[blockId];
    if (!textarea) return;

    textarea.focus();
    textarea.setSelectionRange(0, 0);
    focusBlockIdRef.current = null;
  }, [blocks]);

  function updateText(blockId, text) {
    onChange(blocks.map((block) => (block.id === blockId ? { ...block, text } : block)));
  }

  function rememberCursor(blockId, event) {
    const nextTarget = {
      blockId,
      start: event.currentTarget.selectionStart,
      end: event.currentTarget.selectionEnd
    };
    insertTargetRef.current = nextTarget;
    setInsertTarget(nextTarget);
  }

  function requestMediaInsert(target = insertTarget) {
    insertTargetRef.current = target;
    setInsertTarget(target);
    fileInputRef.current?.click();
  }

  function readFiles(files) {
    return Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                id: makeId("media"),
                name: file.name,
                type: file.type || "image/*",
                src: reader.result
              });
            reader.readAsDataURL(file);
          })
      )
    );
  }

  async function handleFileChange(event) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    const nextMedia = await readFiles(files);
    insertMediaBlocks(nextMedia);
  }

  function insertMediaBlocks(nextMedia) {
    const mediaBlocks = nextMedia.map(makeMediaBlock);
    const target = insertTargetRef.current;
    const targetIndex = blocks.findIndex((block) => block.id === target?.blockId && block.type === "text");

    if (targetIndex === -1) {
      const nextTextBlock = makeTextBlock();
      focusBlockIdRef.current = nextTextBlock.id;
      onChange([...blocks, ...mediaBlocks, nextTextBlock]);
      return;
    }

    const targetBlock = blocks[targetIndex];
    const start = target?.start ?? targetBlock.text.length;
    const end = target?.end ?? start;
    const beforeText = targetBlock.text.slice(0, start);
    const afterText = targetBlock.text.slice(end);
    const beforeBlock = beforeText ? [{ ...targetBlock, text: beforeText }] : [];
    const afterBlock = afterText ? [makeTextBlock(afterText)] : [makeTextBlock()];

    focusBlockIdRef.current = afterBlock[0].id;
    onChange([...blocks.slice(0, targetIndex), ...beforeBlock, ...mediaBlocks, ...afterBlock, ...blocks.slice(targetIndex + 1)]);
  }

  function removeBlock(blockId) {
    const nextBlocks = blocks.filter((block) => block.id !== blockId);
    onChange(nextBlocks.length > 0 ? nextBlocks : [makeTextBlock()]);
  }

  return (
    <div className="block-editor">
      <input
        ref={fileInputRef}
        className="media-input"
        type="file"
        accept="image/*,.gif"
        multiple
        onChange={handleFileChange}
      />

      <div className="block-toolbar">
        <button className="media-add-button" type="button" onClick={() => requestMediaInsert()}>
          <ImagePlus size={16} />
          커서 위치에 사진/GIF 넣기
        </button>
      </div>

      <div className="block-list">
        {blocks.map((block, index) =>
          block.type === "media" ? (
            <figure className="diary-media-block" key={block.id}>
              <div className="diary-media-frame">
                <img src={block.media.src} alt={block.media.name} />
              </div>
              <figcaption>
                <span>{block.media.name}</span>
                <button type="button" onClick={() => removeBlock(block.id)} aria-label="미디어 삭제">
                  <Trash2 size={16} />
                </button>
              </figcaption>
            </figure>
          ) : (
            <div className="text-block" key={block.id}>
              <textarea
                ref={(node) => {
                  if (node) {
                    textRefs.current[block.id] = node;
                  } else {
                    delete textRefs.current[block.id];
                  }
                }}
                value={block.text}
                onChange={(event) => updateText(block.id, event.target.value)}
                onFocus={(event) => rememberCursor(block.id, event)}
                onSelect={(event) => rememberCursor(block.id, event)}
                aria-label={`일기 문단 ${index + 1}`}
                placeholder={index === 0 ? placeholder : "이어서 적어보세요."}
              />
              <button
                className="inline-insert-button"
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => requestMediaInsert({ blockId: block.id, start: block.text.length, end: block.text.length })}
              >
                <Plus size={15} />
                여기 아래에 사진/GIF
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}
