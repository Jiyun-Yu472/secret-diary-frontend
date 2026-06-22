import React from "react";
import { EditorContent } from "@tiptap/react";
import { Bold, Heading1, Heading2, ImagePlus, Italic, List, ListOrdered, Quote, Redo2, Undo2 } from "lucide-react";
import { useTiptapDiaryEditor } from "../../hooks/useTiptapDiaryEditor.js";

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
  const {
    editor,
    fileInputRef,
    hasEditor,
    isImageSelected,
    handleDragOver,
    handleEditorDrop,
    handleMediaChange,
    openMediaPicker,
    setImageWidth
  } = useTiptapDiaryEditor({ initialContent, onChange });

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

      <div className="tiptap-toolbar" aria-label="일기 편집 도구">
        <ToolbarButton
          label="큰 제목"
          active={editor?.isActive("heading", { level: 1 })}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          <Heading1 size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="작은 제목"
          active={editor?.isActive("heading", { level: 2 })}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="굵게"
          active={editor?.isActive("bold")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="기울임"
          active={editor?.isActive("italic")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="글머리 목록"
          active={editor?.isActive("bulletList")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="번호 목록"
          active={editor?.isActive("orderedList")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="인용"
          active={editor?.isActive("blockquote")}
          disabled={!hasEditor}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote size={16} />
        </ToolbarButton>
        <span className="toolbar-divider" aria-hidden="true" />
        <ToolbarButton label="이미지 또는 GIF 삽입" disabled={!hasEditor} onClick={openMediaPicker}>
          <ImagePlus size={16} />
        </ToolbarButton>
        <ToolbarButton label="이미지 작게" disabled={!isImageSelected} onClick={() => setImageWidth(0.45)}>
          45
        </ToolbarButton>
        <ToolbarButton label="이미지 보통" disabled={!isImageSelected} onClick={() => setImageWidth(0.7)}>
          70
        </ToolbarButton>
        <ToolbarButton label="이미지 크게" disabled={!isImageSelected} onClick={() => setImageWidth(1)}>
          100
        </ToolbarButton>
        <span className="toolbar-spacer" />
        <ToolbarButton label="실행 취소" disabled={!hasEditor} onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 size={16} />
        </ToolbarButton>
        <ToolbarButton label="다시 실행" disabled={!hasEditor} onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 size={16} />
        </ToolbarButton>
      </div>

      <div className="tiptap-surface">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
