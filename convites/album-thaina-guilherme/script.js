"use strict";

const gallery = document.querySelector(".gallery");
const galleryStatus = document.querySelector(".gallery-status");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption span");
const lightboxDownload = lightbox.querySelector(".photo-download");
const closeButton = lightbox.querySelector(".lightbox-close");

function driveUrl(id) {
  const parameters = new URLSearchParams({ id, export: "download", confirm: "t" });
  return `https://drive.usercontent.google.com/download?${parameters}`;
}

function driveThumbnailUrl(id, width = 1600) {
  return `https://lh3.googleusercontent.com/d/${encodeURIComponent(id)}=w${width}`;
}

function openPhoto(photo) {
  lightboxImage.src = photo.full;
  lightboxImage.alt = photo.name;
  lightboxCaption.textContent = photo.name;
  lightboxDownload.href = photo.download;
  lightboxDownload.setAttribute("aria-label", `Baixar ${photo.name}`);
  lightbox.showModal();
}

function closeLightbox() {
  if (lightbox.open) lightbox.close();
}

function normalizePhoto(entry) {
  if (typeof entry === "string") {
    return {
      id: entry,
      name: entry,
      thumbnail: driveThumbnailUrl(entry, 500),
      full: driveThumbnailUrl(entry),
      download: driveUrl(entry),
    };
  }

  const id = String(entry.id || "").trim();
  const name = String(entry.name || id).trim();
  return {
    id,
    name,
    thumbnail: entry.thumbnail || driveThumbnailUrl(id, 500),
    full: entry.full || entry.src || driveThumbnailUrl(id),
    download: entry.download || driveUrl(id),
  };
}

function hiddenIdsFromCsv(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
  const header = (lines.shift() || "").trim().replace(/^"|"$/g, "");
  if (header.toLowerCase() !== "id") throw new Error("O CSV deve ter uma única coluna chamada id.");

  return lines.flatMap((line, index) => {
    const value = line.trim();
    if (!value) return [];
    const match = /^(?:"([a-zA-Z0-9_-]+)"|([a-zA-Z0-9_-]+))$/.exec(value);
    if (!match) throw new Error(`ID inválido no CSV, linha ${index + 2}.`);
    return [match[1] || match[2]];
  });
}

async function loadGallery() {
  galleryStatus.textContent = "Carregando fotos...";
  try {
    const response = await fetch("photos.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Nao foi possivel carregar photos.json (${response.status})`);

    const manifest = await response.json();
    const hiddenIds = new Set((manifest.hiddenIds || []).map((id) => String(id).trim()));
    if (manifest.hiddenCsvUrl) {
      const csvResponse = await fetch(manifest.hiddenCsvUrl, { cache: "no-store" });
      if (!csvResponse.ok) throw new Error(`Não foi possível carregar o CSV (${csvResponse.status}).`);
      hiddenIdsFromCsv(await csvResponse.text()).forEach((id) => hiddenIds.add(id));
    }
    const photos = (manifest.photos || [])
      .map(normalizePhoto)
      .filter((photo) => photo.id && !hiddenIds.has(photo.id));

    gallery.replaceChildren();

    if (!photos.length) {
      galleryStatus.textContent = "Nenhuma foto publicada no momento.";
      return;
    }

    galleryStatus.textContent = `${photos.length} ${photos.length === 1 ? "foto publicada" : "fotos publicadas"}`;

    for (const photo of photos) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "photo";
      button.setAttribute("aria-label", `Ampliar ${photo.name}`);

      const image = document.createElement("img");
      image.src = photo.thumbnail;
      image.alt = photo.name;
      image.loading = "lazy";
      image.decoding = "async";

      const icon = document.createElement("span");
      icon.className = "photo-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = '<svg><use href="#expand"/></svg>';

      button.append(image, icon);
      button.addEventListener("click", () => openPhoto(photo));
      gallery.append(button);
    }
  } catch (error) {
    galleryStatus.textContent = "Não foi possível carregar o álbum. Tente novamente mais tarde.";
    console.error(error);
  }
}

closeButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  lightboxImage.alt = "";
});
lightbox.addEventListener("click", (event) => {
  if (event.target !== lightbox) return;
  const bounds = lightbox.getBoundingClientRect();
  if (
    event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom
  ) {
    closeLightbox();
  }
});

loadGallery();
