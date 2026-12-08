
'use client';

import React, { useState, useRef, useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Check, CheckCircleIcon } from 'lucide-react';
import usePopClose from '@/hooks/usePopClose';

// Interfaces
export interface OptionType {
  value: string;
  label: string;
  priority?: string;
}

interface OptionCardProps {
  selectedValue: OptionType;
  onChange: (obj: OptionType) => void;
  options: OptionType[];
  placeholder?: string;
  disabled?: boolean;
}

export default function Optioncard({ selectedValue, onChange, options, placeholder = 'Select an option', disabled = false }: OptionCardProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const listId = useId();

  usePopClose(isOpen, setIsOpen, containerRef);

  const selectedOption = options.find(
    (option) => option.value === selectedValue?.value
  );

  const handleSelect = (option: OptionType) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">

      {/* TRIGGER */}
      <button
        type="button"
        disabled={disabled}
        aria-label="Select an option"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`group flex h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 bg-white text-sm font-medium text-gray-800 shadow-sm outline-none transition-all duration-200
          ${isOpen
            ? 'border-gray-400 ring-4 ring-gray-100'
            : 'border-gray-200 hover:border-gray-300'
          }
          ${disabled
            ? 'cursor-not-allowed opacity-50'
            : 'cursor-pointer'
          }
          focus-visible:ring-4 focus-visible:ring-gray-100
        `}
      >
        <span className={`truncate ${selectedOption ? 'text-gray-900' : 'text-gray-400'}`}>
          {selectedOption?.label || placeholder}
        </span>
        <ChevronDown
          size={17}
          strokeWidth={1.8}
          className={`shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-gray-800' : ''}`}
        />
      </button>

      {/* DROPDOWN */}
      <AnimatePresence>
        {isOpen && !disabled && (
          <motion.div
            id={listId}
            initial={{ opacity: 0, y: -7, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28, mass: 0.7 }}
            style={{ transformOrigin: 'top center' }}
            role="listbox"
            aria-label="Available options"
            className="absolute left-0 top-full z-50 text-sm mt-2 w-full min-w-45 overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 shadow-2xl"
          >
            {/* OPTIONS */}
            <div className="max-h-fit">
              {options.length > 0 ? (
                options.map((option, index) => {
                  const isSelected = selectedValue?.value === option.value;
                  return (
                    <motion.button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.12, delay: index * 0.025, ease: 'easeOut' }}
                      whileTap={{ scale: 1.05 }}
                      onClick={() => handleSelect(option)}
                      className={`group/option flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm
                        ${isSelected
                          ? 'bg-gray-100 text-gray-950'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-950'
                        }
                      `}
                    >
                      <span className="min-w-0 truncate font-medium">
                        {option.label}
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        {/* PRIORITY BADGE */}
                        {option.priority && (
                          <span className="rounded-md border border-gray-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-500">
                            {option.priority}
                          </span>
                        )}
                        {/* SELECTED INDICATOR */}
                        {isSelected && (
                          <CheckCircleIcon size={15} strokeWidth={2.5} className="text-gray-900" />
                        )}
                      </span>
                    </motion.button>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center gap-1 px-3 py-7 text-centers">
                  <span className="text-sm font-medium text-gray-500">
                    No options available
                  </span>
                  <span className="text-xs text-gray-400">
                    There are no options to display.
                  </span>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
