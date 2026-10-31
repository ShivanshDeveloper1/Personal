"use client";

import { FaPhone } from "react-icons/fa";

interface CallButtonProps {
  phoneNumber: string;
}

export default function CallButton({ phoneNumber }: CallButtonProps) {
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <a
        href={`tel:${phoneNumber}`}
        aria-label="Call Shivansh"
        className="flex items-center justify-center rounded-full bg-blue-600 p-4 text-white shadow-xl transition-transform duration-200 hover:scale-110 hover:bg-blue-700 active:scale-95"
      >
        <FaPhone size={24} />
      </a>
    </div>
  );
}