'use client';

import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileCheck2,
  MinusCircle,
} from 'lucide-react';

type BadgeTone = 'success' | 'primary' | 'warning' | 'error' | 'neutral';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}

const TONE_MAP: Record<BadgeTone, { bg: string; text: string; border: string; Icon: React.ElementType }> = {
  success: {
    bg: 'bg-[#e6f6ef]',
    text: 'text-[#006242]',
    border: 'border-[#b7e4d1]',
    Icon: CheckCircle2,
  },
  primary: {
    bg: 'bg-[#eff4ff]',
    text: 'text-[#004ac6]',
    border: 'border-[#c8d8ff]',
    Icon: FileCheck2,
  },
  warning: {
    bg: 'bg-[#fef6e6]',
    text: 'text-[#9a5b00]',
    border: 'border-[#f4dbac]',
    Icon: Clock,
  },
  error: {
    bg: 'bg-[#ffdad6]/60',
    text: 'text-[#ba1a1a]',
    border: 'border-[#f4b8b2]',
    Icon: AlertCircle,
  },
  neutral: {
    bg: 'bg-[#eff4ff]',
    text: 'text-[#434655]',
    border: 'border-[#c3c6d7]',
    Icon: MinusCircle,
  },
};

export function StatusBadge({ label, tone = 'neutral' }: StatusBadgeProps) {
  const { bg, text, border, Icon } = TONE_MAP[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${bg} ${text} ${border}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
