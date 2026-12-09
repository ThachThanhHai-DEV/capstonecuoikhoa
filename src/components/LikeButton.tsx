// src/components/LikeButton.tsx
"use client";

import { useState } from "react";

export function LikeButton({ initialLikes = 0 }: { initialLikes?: number }) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <button
      type="button"
      onClick={() => setLikes((prev) => prev + 1)}
      className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500 cursor-pointer"
    >
      ❤️ Thích ({likes})
    </button>
  );
}