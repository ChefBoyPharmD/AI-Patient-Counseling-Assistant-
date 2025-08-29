
import React from 'react';

const iconProps = {
  className: "w-5 h-5",
  viewBox: "0 0 20 20",
  fill: "currentColor"
};

export const SearchIcon = () => (
  <svg {...iconProps} className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
);

export const PlayIcon = () => (
    <svg {...iconProps}><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" /></svg>
);

export const PauseIcon = () => (
    <svg {...iconProps}><path fillRule="evenodd" d="M8.5 4.5a.5.5 0 00-.5.5v10a.5.5 0 001 0V5a.5.5 0 00-.5-.5zm4 0a.5.5 0 00-.5.5v10a.5.5 0 001 0V5a.5.5 0 00-.5-.5z" clipRule="evenodd" /></svg>
);

export const StopIcon = () => (
    <svg {...iconProps}><path d="M5.5 5.5A.5.5 0 016 5h8a.5.5 0 01.5.5v8a.5.5 0 01-.5.5H6a.5.5 0 01-.5-.5v-8z" /></svg>
);

export const PlusIcon = () => (
    <svg {...iconProps}><path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" /></svg>
);

export const MinusIcon = () => (
    <svg {...iconProps}><path d="M5.25 10a.75.75 0 01.75-.75h8.5a.75.75 0 010 1.5H6a.75.75 0 01-.75-.75z" /></svg>
);


export const LoadingSpinner = () => (
  <svg className="animate-spin h-8 w-8 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const BotIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className || "w-8 h-8 text-orange-400"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM7.07 18.28c.43-.43.66-1 .66-1.57 0-.57-.23-1.14-.66-1.57-.43-.43-1-.66-1.57-.66-.57 0-1.14.23-1.57.66-.86.86-.86 2.29 0 3.14.43.43 1 .66 1.57.66.57 0 1.14-.23 1.57-.66zm9.86 0c.86.86 2.29.86 3.14 0 .43-.43.66-1 .66-1.57 0-.57-.23-1.14-.66-1.57-.43-.43-1-.66-1.57-.66-.57 0-1.14.23-1.57.66-.43.43-.66 1-.66 1.57s.23 1.14.66 1.57zM12 18c-2.21 0-4-1.79-4-4h8c0 2.21-1.79 4-4 4zm-4-6c0-1.1.9-2 2-2s2 .9 2 2H8zm8 0c0-1.1.9-2 2-2s2 .9 2 2h-4z"/>
    </svg>
);

export const DocumentIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className || "w-8 h-8 text-orange-400"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 2c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6H6zm8 7h-2V4h2v5zm4 7H8v-2h10v2zm0-4H8v-2h10v2z"/>
    </svg>
);