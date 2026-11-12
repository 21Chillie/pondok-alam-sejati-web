import { useState } from "react";

import { ImageId } from "@/types/global.type";

export function useImagePreview() {
  const images = [
    {
      id: "teras-tengah",
      src: "/assets/images/teras-luar-1.webp",
      alt: "Teras bagian tengah",
      caption:
        "Area teras utama yang nyaman dan terbuka, cocok untuk bersantai sambil menikmati suasana lingkungan sekitar.",
      width: 1600,
      height: 2000,
    },
    {
      id: "kamar",
      src: "/assets/images/kamar-2.webp",
      alt: "Interior kamar",
      caption:
        "Interior kamar dengan suasana yang nyaman dan tertata rapi, dirancang untuk memberikan pengalaman istirahat yang tenang.",
      width: 1600,
      height: 2000,
    },
    {
      id: "teras-kanan",
      src: "/assets/images/teras-kanan-1.webp",
      alt: "Teras bagian kanan",
      caption:
        "Area teras samping yang memberikan ruang tambahan untuk bersantai dan menikmati suasana lingkungan.",
      width: 1600,
      height: 2000,
    },
    {
      id: "tampilan-depan",
      src: "/assets/images/bagian-depan-3.webp",
      alt: "Tampak depan",
      caption:
        "Tampilan depan yang memperlihatkan bagian eksterior bangunan dengan karakter desain yang sederhana dan menarik.",
      width: 1600,
      height: 2000,
    },
  ];

  const [imageId, setImageId] = useState<ImageId>("teras-tengah");
  const currentImage = images.find((i) => i.id === imageId) || images[0];

  const changeCurrentImage = (selectedImageId: ImageId) => {
    setImageId(selectedImageId);
  };

  return { imageId, currentImage, changeCurrentImage, images };
}
