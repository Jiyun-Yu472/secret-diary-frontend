export function escapeHtml(value) {
  return `${value ?? ""}`
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function textToHtml(content) {
  const paragraphs = `${content ?? ""}`
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) {
    return "<p></p>";
  }

  return paragraphs.map((part) => `<p>${escapeHtml(part).replace(/\n/g, "<br>")}</p>`).join("");
}

export function blocksToHtml(blocks) {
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

export function collectImages(node, result = []) {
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
