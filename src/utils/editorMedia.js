export function isImageFile(file) {
  return file.type.startsWith("image/") || /\.(gif|png|jpe?g|webp|bmp|avif)$/i.test(file.name);
}

export function getImageFiles(fileList) {
  return Array.from(fileList ?? []).filter(isImageFile);
}

export function hasFileDrag(event) {
  return Array.from(event.dataTransfer?.types ?? []).includes("Files");
}

export function readFiles(files) {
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

export function buildImageNodes(media, editorWidth) {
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
