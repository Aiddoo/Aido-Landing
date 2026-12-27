'use client';

import { useState } from 'react';

import { PawCheck, PawCheckList } from '@/components/marketing/paw-check-list';
import { SketchCard } from '@/components/sketch/sketch-card';
import { Box, HStack } from '@/components/ui/layout';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { AiExample } from '@/i18n/messages/home';

export interface AiExamplePickerProps {
  /** 고르기 위에 보이는 안내 */
  title: string;
  label: string;
  examples: readonly AiExample[];
}

/** 말한 문장을 고르면 날짜와 하위 할 일까지 나뉜 할 일을 보여 준다. */
export function AiExamplePicker({ title, label, examples }: AiExamplePickerProps) {
  const [index, setIndex] = useState(0);
  const example = examples[index];
  return (
    <SketchCard className="max-w-xl p-5">
      <p className="mb-3 text-label font-bold">{title}</p>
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
            className="inline-flex min-h-11 items-center sketch-button bg-secondary px-3.5 py-1.5 text-left font-display text-[1.375rem] leading-tight font-bold text-secondary-foreground data-checked:bg-accent data-checked:text-accent-foreground"
          >
            {item.input}
          </RadioGroupItem>
        ))}
      </RadioGroup>
      {example && (
        <Box aria-live="polite" data-slot="ai-example-result" className="mt-5">
          <HStack
            render={<p />}
            align="center"
            wrap="wrap"
            className="gap-x-3 gap-y-2 text-title font-bold"
          >
            <PawCheck />
            {example.title}
            {example.schedule.map((value) => (
              <span
                key={value}
                className="rounded-md bg-accent px-3 py-0.5 text-label text-accent-foreground"
              >
                {value}
              </span>
            ))}
          </HStack>
          {example.subTodos.length > 0 && (
            <PawCheckList items={example.subTodos} className="mt-3 ml-9 gap-2 font-semibold" />
          )}
        </Box>
      )}
    </SketchCard>
  );
}
