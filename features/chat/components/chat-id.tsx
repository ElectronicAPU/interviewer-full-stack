"use client";

import { useParams } from "next/navigation";

export default function ChatSlug() {
  const { id } = useParams<{ id: string }>();

  return (
    <>
      <div>Chat {id}</div>
    </>
  );
}
