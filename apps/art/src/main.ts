import "./style.css";
import ids from "./artworks.json";

const img = document.querySelector<HTMLImageElement>("#art")!;

const id = ids[Math.floor(Math.random() * ids.length)];

const { data } = (await (
  await fetch(
    `https://api.artic.edu/api/v1/artworks/${id}?fields=title,artist_display,image_id,color`,
  )
).json()) as {
  data: {
    title: string;
    artist_display: string;
    image_id: string;
    color: { h: number; s: number; l: number } | null;
  };
};

const widths = [843, 1200, 1686, 3000];
const width = widths.find((w) => w >= innerWidth * devicePixelRatio) ?? 3000;

if (data.color) {
  const { h, s, l } = data.color;
  img.style.backgroundColor = `hsl(${h} ${s}% ${l}%)`;
}

img.src = `https://www.artic.edu/iiif/2/${data.image_id}/full/${width},/0/default.jpg`;
img.alt = `${data.title}, ${data.artist_display}`;
