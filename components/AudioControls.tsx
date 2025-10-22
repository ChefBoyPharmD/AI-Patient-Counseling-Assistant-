import React from 'react';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { PlayIcon, PauseIcon, StopIcon, PlusIcon, MinusIcon } from './Icons';

interface AudioControlsProps {
  text: string;
  disabled?: boolean;
}

const ControlButton: React.FC<{
    onClick: () => void;
    disabled?: boolean;
    title: string;
    children: React.ReactNode;
}> = ({ onClick, disabled, title, children }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        title={title}
        aria-label={title}
        className="rounded-full p-2 text-gray-400 bg-gray-800 border border-gray-700 hover:bg-gray-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
        {children}
    </button>
);

export default function AudioControls({ text, disabled = false }: AudioControlsProps) {
  const { play, pause, resume, stop, isSpeaking, isPaused, rate, increaseRate, decreaseRate } = useSpeechSynthesis(text);

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Text-to-speech controls">
       <div className="flex items-center gap-1" role="group" aria-label="Playback speed controls">
        <ControlButton onClick={decreaseRate} disabled={disabled || rate <= 0.5} title="Decrease Speed">
          <MinusIcon />
        </ControlButton>
        <span className="text-xs font-mono w-10 text-center text-gray-400" aria-label={`Playback speed: ${rate.toFixed(1)} times`}>{rate.toFixed(1)}x</span>
        <ControlButton onClick={increaseRate} disabled={disabled || rate >= 2.0} title="Increase Speed">
          <PlusIcon />
        </ControlButton>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {!isSpeaking && !isPaused && (
        <ControlButton onClick={play} disabled={disabled} title="Play Audio">
            <PlayIcon />
        </ControlButton>
      )}
      {isSpeaking && !isPaused && (
        <ControlButton onClick={pause} disabled={disabled} title="Pause Audio">
            <PauseIcon />
        </ControlButton>
      )}
      {isPaused && (
        <ControlButton onClick={resume} disabled={disabled} title="Resume Audio">
            <PlayIcon />
        </ControlButton>
      )}
       {(isSpeaking || isPaused) && (
        <ControlButton onClick={stop} disabled={disabled} title="Stop Audio">
            <StopIcon />
        </ControlButton>
      )}
    </div>
  );
}