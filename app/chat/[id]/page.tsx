import ChatInput from "@/features/chat/components/chat-input";
import ChatSlug from "@/features/chat/components/chat-id";

export default function ChatId() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        <ChatSlug />
      </div>
      <div className="sticky bottom-4 flex justify-center">
        <ChatInput />
      </div>
    </div>
  );
}
