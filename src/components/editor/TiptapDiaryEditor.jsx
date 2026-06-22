import React, { useMemo, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import {
  Bold,
  Heading1,
  Heading2,
  ImagePlus,
  Italic,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Undo2
} from "lucide-react";

function escapeHtml(value) {
  return `${value ?? ""}`
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function textToHtml(content) {
  const paragraphs = `${content ?? ""}`
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) {
    return "<p></p>";
  }

  return paragraphs.map((part) => `<p>${escapeHtml(part).replace(/\n/g, "<br>")}</p>`).join("");
}

function blocksToHtml(blocks) {
  return blocks
    .map((block) => {
      if (block.type === "media" && block.media?.src) {
        return `<img src="${escapeHtml(block.media.src)}" alt="${escapeHtml(block.media.name)}" title="${escapeHtml(
          block.media.name
        )}" width="560">`;
      }

      return textToHtml(block.text);
    })
    .join("");
}

export function getEditorHtmlFromEntry(entry) {
  if (entry.html) {
    return entry.html;
  }

  if (Array.isArray(entry.blocks) && entry.blocks.length > 0) {
    return blocksToHtml(entry.blocks);
  }

  return textToHtml(entry.content);
}

function collectImages(node, result = []) {
  if (!node) return result;

  if (node.type === "image" && node.attrs?.src) {
    result.push({
      id: `${node.attrs.src}-${result.length}`,
      name: node.attrs.title || node.attrs.alt || "diary-media",
      type: "image/*",
      src: node.attrs.src,
      width: node.attrs.width ?? null,
      height: node.attrs.height ?? null
    });
  }

  if (Array.isArray(node.content)) {
    node.content.forEach((child) => collectImages(child, result));
  }

  return result;
}

function isImageFile(file) {
  return file.type.startsWith("image/") || /\.(gif|png|jpe?g|webp|bmp|avif)$/i.test(file.name);
}

function getImageFiles(fileList) {
  return Array.from(fileList ?? []).filter(isImageFile);
}

function hasFileDrag(event) {
  return Array.from(event.dataTransfer?.types ?? []).includes("Files");
}

function readFiles(files) {
  return Promise.all(
    files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve({
              name: file.name,
              type: file.type || "image/*",
              src: reader.result
            });
          reader.readAsDataURL(file);
        })
    )
  );
}

function buildImageNodes(media, editorWidth) {
  const imageWidth = Math.min(560, Math.max(260, editorWidth - 64));

  return media.map((item) => ({
    type: "image",
    attrs: {
      src: item.src,
      alt: item.name,
      title: item.name,
      width: imageWidth
    }
  }));
}

function isEmptyTextBlock(element) {
  return (
    element.matches("p, h1, h2, li, blockquote") &&
    element.textContent.trim().length === 0 &&
    !element.querySelector("img, [data-resize-container]")
  );
}

function getWrittenContentBottom(root) {
  const contentElements = Array.from(
    root.querySelectorAll("p, h1, h2, li, blockquote, img, [data-resize-container]")
  ).filter((element) => !isEmptyTextBlock(element));

  if (contentElements.length === 0) {
    return null;
  }

  return Math.max(...contentElements.map((element) => element.getBoundingClientRect().bottom));
}

function getDropPositionInContent(view, event) {
  const target = event.target instanceof Element ? event.target : null;

  if (target && !view.dom.contains(target)) {
    return null;
  }

  const textBlock = target?.closest("p, h1, h2, li, blockquote");
  if (textBlock && view.dom.contains(textBlock) && isEmptyTextBlock(textBlock)) {
    return null;
  }

  const writtenContentBottom = getWrittenContentBottom(view.dom);
  if (writtenContentBottom == null || event.clientY > writtenContentBottom + 8) {
    return null;
  }

  return (
    view.posAtCoords({
      left: event.clientX,
      top: event.clientY
    })?.pos ?? null
  );
}

function ToolbarButton({ active = false, disabled = false, label, onClick, children }) {
  return (
    <button
      className={`editor-tool-button ${active ? "active" : ""}`}
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function TiptapDiaryEditor({ initialContent, onChange }) {
  const fileInputRef = useRef(null);
  const [, rerender] = useState(0);

  const extensions = useMemo(
    () => [
      StarterKit.configure({
        heading: {
          levels: [1, 2]
        }
      }),
      Image.configure({
        allowBase64: true,
        resize: {
          enabled: true,
          directions: ["top-left", "top-right", "bottom-left", "bottom-right"],
          minWidth: 120,
          minHeight: 80,
          alwaysPreserveAspectRatio: true
        }
      })
    ],
    []
  );

  const editor = useEditor({
    extensions,
    content: initialContent,
    editorProps: {
      attributes: {
        class: "tiptap-prosemirror",
        "aria-label": "diary content"
      },
      handleDrop: (view, event) => {
        const imageFiles = getImageFiles(event.dataTransfer?.files);
        if (imageFiles.length === 0) return false;

        event.preventDefault();
        event.stopPropagation();
        insertDroppedImages(imageFiles, editor, view.dom.clientWidth, getDropPositionInContent(view, event));
        return true;
      }
    },
    onSelectionUpdate: () => rerender((value) => value + 1),
    onUpdate: ({ editor: currentEditor }) => {
      rerender((value) => value + 1);
      onChange({
        html: currentEditor.getHTML(),
        content: currentEditor.getText({ blockSeparator: "\n\n" }),
        media: collectImages(currentEditor.getJSON())
      });
    }
  });

  async function insertImagesAtCursor(files) {
    if (!editor || files.length === 0) return;

    const media = await readFiles(files);
    editor.chain().focus().insertContent(buildImageNodes(media, editor.view.dom.clientWidth)).run();
  }

  async function appendImagesToEnd(files, editorInstance = editor, editorWidth = editor?.view.dom.clientWidth ?? 560) {
    if (!editorInstance || files.length === 0) return;

    const media = await readFiles(files);
    editorInstance.chain().focus("end").insertContent(buildImageNodes(media, editorWidth)).run();
  }

  async function insertDroppedImages(files, editorInstance, editorWidth, position) {
    if (!editorInstance || files.length === 0) return;

    if (position == null) {
      appendImagesToEnd(files, editorInstance, editorWidth);
      return;
    }

    const media = await readFiles(files);
    editorInstance.chain().focus().insertContentAt(position, buildImageNodes(media, editorWidth)).run();
  }

  function handleDragOver(event) {
    if (!hasFileDrag(event) && getImageFiles(event.dataTransfer?.files).length === 0) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  }

  function handleEditorDrop(event) {
    const imageFiles = getImageFiles(event.dataTransfer?.files);
    if (imageFiles.length === 0) return;

    event.preventDefault();
    event.stopPropagation();
    insertDroppedImages(
      imageFiles,
      editor,
      editor?.view.dom.clientWidth ?? 560,
      editor ? getDropPositionInContent(editor.view, event) : null
    );
  }

  async function handleMediaChange(event) {
    const files = getImageFiles(event.target.files);
    event.target.value = "";
    insertImagesAtCursor(files);
  }

  function setImageWidth(ratio) {
    if (!editor) return;
    const editorWidth = Math.max(260, editor.view.dom.clientWidth - 64);
    editor.chain().focus().updateAttributes("image", { width: Math.round(editorWidth * ratio), height: null }).run();
  }

  const hasEditor = Boolean(editor);
  const isImageSelected = editor?.isActive("image") ?? false;

  return (
    <div className="tiptap-editor" onDragOver={handleDragOver} onDrop={handleEditorDrop}>
      <input
        ref={fileInputRef}
        className="media-input"
        type="file"
        accept="image/*,.gif"
        multiple
        onChange={handleMediaChange}
      />

      <div className="tiptap-toolbar" aria-label="diary editor toolbar">
        <ToolbarButton
          label="Heading 1"
          active={editor?.isActive("heading", { level: 1 })}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          <Heading1 size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Heading 2"
          active={editor?.isActive("heading", { level: 2 })}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Bold"
          active={editor?.isActive("bold")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Italic"
          active={editor?.isActive("italic")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Bullet list"
          active={editor?.isActive("bulletList")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Ordered list"
          active={editor?.isActive("orderedList")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Quote"
          active={editor?.isActive("blockquote")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote size={16} />
        </ToolbarButton>
        <span className="toolbar-divider" aria-hidden="true" />
        <ToolbarButton label="Insert image or GIF" disabled={!hasEditor} onClick={() => fileInputRef.current?.click()}>
          <ImagePlus size={16} />
        </ToolbarButton>
        <ToolbarButton label="Image small" disabled={!isImageSelected} onClick={() => setImageWidth(0.45)}>
          45
        </ToolbarButton>
        <ToolbarButton label="Image medium" disabled={!isImageSelected} onClick={() => setImageWidth(0.7)}>
          70
        </ToolbarButton>
        <ToolbarButton label="Image large" disabled={!isImageSelected} onClick={() => setImageWidth(1)}>
          100
        </ToolbarButton>
        <span className="toolbar-spacer" />
        <ToolbarButton label="Undo" disabled={!hasEditor} onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 size={16} />
        </ToolbarButton>
        <ToolbarButton label="Redo" disabled={!hasEditor} onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 size={16} />
        </ToolbarButton>
      </div>

      <div className="tiptap-surface">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
