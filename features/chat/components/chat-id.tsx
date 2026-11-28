"use client";

import { useParams } from "next/navigation";

export function ChatSlug() {
  const { id } = useParams<{ id: string }>();

  return (
    <>
      <div>Chat {id}</div>
    </>
  );
}
