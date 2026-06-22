import { useMemo, useRef, useState } from "react";
import Image from "@tiptap/extension-image";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { collectImages } from "../utils/editorContent.js";
import { getDropPositionInContent } from "../utils/editorDrop.js";
import { buildImageNodes, getImageFiles, hasFileDrag, readFiles } from "../utils/editorMedia.js";

export function useTiptapDiaryEditor({ initialContent, onChange }) {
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

  async function appendImagesToEnd(files, editorInstance, editorWidth = editorInstance?.view.dom.clientWidth ?? 560) {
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

  const editor = useEditor({
    extensions,
    content: initialContent,
    editorProps: {
      attributes: {
        class: "tiptap-prosemirror",
        "aria-label": "일기 내용"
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

  function handleMediaChange(event) {
    const files = getImageFiles(event.target.files);
    event.target.value = "";
    insertImagesAtCursor(files);
  }

  function openMediaPicker() {
    fileInputRef.current?.click();
  }

  function setImageWidth(ratio) {
    if (!editor) return;
    const editorWidth = Math.max(260, editor.view.dom.clientWidth - 64);
    editor.chain().focus().updateAttributes("image", { width: Math.round(editorWidth * ratio), height: null }).run();
  }

  return {
    editor,
    fileInputRef,
    hasEditor: Boolean(editor),
    isImageSelected: editor?.isActive("image") ?? false,
    handleDragOver,
    handleEditorDrop,
    handleMediaChange,
    openMediaPicker,
    setImageWidth
  };
}
