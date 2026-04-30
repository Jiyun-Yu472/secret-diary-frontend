import React from "react";

const mediaTokenPattern = /\[\[media:([^\]]+)\]\]/g;

export function DiaryContentPreview({ content, media }) {
  const parts = parseContent(content);
  const mediaById = new Map(media.map((item) => [item.id, item]));

  if (parts.length === 0) {
    return null;
  }

  return (
    <section className="content-preview" aria-label="본문 미리보기">
      <span>본문 미리보기</span>
      <div className="content-preview-body">
        {parts.map((part, index) => {
          if (part.type === "media") {
            const item = mediaById.get(part.id);
            if (!item) return null;

            return (
              <figure className="inline-media-preview" key={`${part.id}-${index}`}>
                <img src={item.src} alt={item.name} />
                <figcaption>{item.name}</figcaption>
              </figure>
            );
          }

          return part.text
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((paragraph, paragraphIndex) => (
              <p key={`text-${index}-${paragraphIndex}`}>{paragraph}</p>
            ));
        })}
      </div>
    </section>
  );
}

function parseContent(content) {
  if (!content?.trim()) return [];

  const parts = [];
  let lastIndex = 0;

  for (const match of content.matchAll(mediaTokenPattern)) {
    if (match.index > lastIndex) {
      parts.push({
        type: "text",
        text: content.slice(lastIndex, match.index).trim()
      });
    }

    parts.push({
      type: "media",
      id: match[1]
    });

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    parts.push({
      type: "text",
      text: content.slice(lastIndex).trim()
    });
  }

  return parts.filter((part) => part.type === "media" || part.text);
}
