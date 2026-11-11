import { useState } from "react";

import { ImageId } from "@/types/global.type";

export function useImagePreview() {
  const images = [
    {
      id: "teras-tengah",
      src: "teras-luar-1.webp",
      alt: "teras-tengah",
      caption: "Teras Bagian Tengah",
    },
    {
      id: "kamar",
      src: "kamar-1.webp",
      alt: "bagian kamar",
      caption: "Bagian Kamar",
    },
    {
      id: "teras-kanan",
      src: "teras-kanan-1.webp",
      alt: "teras bagian kanan",
      caption: "Teras Bagian Kanan",
    },
    {
      id: "tampilan-depan",
      src: "bagian-depan-3.webp",
      alt: "tampilan dari depan pondok alam sejati",
      caption: "Tampak Depan",
    },
  ];

  const [imageId, setImageId] = useState<ImageId>("teras-tengah");
  const currentImage = images.find((i) => i.id === imageId) || images[0];

  const changeCurrentImage = (selectedImageId: ImageId) => {
    setImageId(selectedImageId);
  };

  return { imageId, currentImage, changeCurrentImage, images };
}
