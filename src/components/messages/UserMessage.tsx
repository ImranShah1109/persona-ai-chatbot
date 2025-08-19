// components/messages/UserMessage.tsx

"use client";

import React from "react";

interface UserMessageProps {
  content: string;
}

const UserMessage: React.FC<UserMessageProps> = ({ content }) => {
  return (
    <div className="flex justify-end">
      <div className="bg-blue-500 text-white px-4 py-2 rounded-lg rounded-br-none text-sm max-w-xs md:max-w-md">
        {content}
      </div>
    </div>
  );
};

export default UserMessage;
