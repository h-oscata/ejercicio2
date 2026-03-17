import React, { useState } from "react";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  isLocked?: boolean;
  index: number;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  children,
  defaultOpen = false,
  isLocked = false,
  index,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  console.log(index);
  const handleToggle = () => {
    if (!isLocked) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div
      className={`border border-blue-500 rounded-lg px-4 shadow cursor-pointer ${isLocked ? "opacity-60 cursor-not-allowed" : ""}`}
    >
      <button
        type="button"
        className={`flex w-full items-center justify-between py-2.5 text-left transition-all focus:outline-none ${
          isLocked ? "cursor-not-allowed" : "hover:text-blue-600"
        }`}
        onClick={handleToggle}
        aria-expanded={isOpen}
        disabled={isLocked}
      >
        <div className="flex items-center gap-3">
          <span className="text-lg text-gray-900">
            <strong>Tema {index}</strong>- {title}
          </span>
          {isLocked && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          )}
        </div>
        <span
          className={`text-2xl font-extrabold transition-transform duration-200 ${isOpen && !isLocked ? "rotate-180" : ""}`}
        >
          {isLocked ? (
            <span className="text-gray-700 ">+</span>
          ) : isOpen ? (
            <span className="inline-block transform transition-all duration-200 text-sky-900">
              −
            </span>
          ) : (
            <span className="inline-block transform transition-all duration-200 text-sky-600">
              +
            </span>
          )}
        </span>
      </button>
      {!isLocked && (
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="pb-6 text-gray-600 leading-relaxed">{children}</div>
          </div>
        </div>
      )}
    </div>
  );
};

interface AccordionProps {
  children: React.ReactNode;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`w-full max-w-3xl mx-auto space-y-4 ${className}`}>
      {children}
    </div>
  );
};
