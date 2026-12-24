'use client';

import { useState } from 'react';

import { PawCheck } from '@/components/marketing/paw-check-list';
import { SketchCard } from '@/components/sketch/sketch-card';
import { HStack } from '@/components/ui/layout';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { AiExample } from '@/i18n/messages/home';

export interface AiExamplePickerProps {
  label: string;
  examples: readonly AiExample[];
}

/** 말한 문장을 고르면 날짜와 시간이 채워진 할 일을 보여 준다. */
export function AiExamplePicker({ label, examples }: AiExamplePickerProps) {
  const [index, setIndex] = useState(0);
  const example = examples[index];
  return (
    <SketchCard className="max-w-xl p-5">
      <RadioGroup
        aria-label={label}
        value={index}
        onValueChange={setIndex}
        className="flex flex-wrap gap-2"
      >
        {examples.map((item, value) => (
          <RadioGroupItem
            key={item.input}
            value={value}
            className="inline-flex min-h-11 items-center sketch-button bg-secondary px-3.5 font-display text-[1.375rem] leading-none font-bold text-secondary-foreground data-checked:bg-accent data-checked:text-accent-foreground"
          >
            {item.input}
          </RadioGroupItem>
        ))}
      </RadioGroup>
      {example && (
        <HStack
          render={<p aria-live="polite" />}
          align="center"
          wrap="wrap"
          className="mt-4 gap-x-3 gap-y-2 text-title font-bold"
        >
          <PawCheck />
          {example.title}
          <span className="rounded-md bg-accent px-3 py-0.5 text-label text-accent-foreground">
            {example.date}
          </span>
          <span className="rounded-md bg-accent px-3 py-0.5 text-label text-accent-foreground">
            {example.time}
          </span>
        </HStack>
      )}
    </SketchCard>
  );
}
