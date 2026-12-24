import { VStack, type VStackProps } from '@/components/ui/layout';
import type { MessageCatalog } from '@/i18n/messages';
import { cn } from '@/lib/utils';

import { releaseCategories } from '../domains/update.model';

import styles from './update-filter.module.css';

/** 안쪽의 `data-filterable` 가운데 고른 종류의 `data-category`가 없는 것을 숨긴다. */
export function FilterableUpdates({ className, ...props }: VStackProps) {
  return <VStack className={cn(styles['changelog'], className)} {...props} />;
}

export interface UpdateFilterProps {
  labels: Pick<MessageCatalog['patchNotes'], 'filterLabel' | 'filterAll' | 'categories'>;
}

export function UpdateFilter({ labels }: UpdateFilterProps) {
  return (
    <fieldset className="-ml-3.5 flex flex-wrap gap-1">
      <legend className="sr-only">{labels.filterLabel}</legend>
      <FilterOption value="all" label={labels.filterAll} defaultChecked />
      {releaseCategories.map((category) => (
        <FilterOption key={category} value={category} label={labels.categories[category]} />
      ))}
    </fieldset>
  );
}

interface FilterOptionProps {
  value: string;
  label: string;
  defaultChecked?: boolean;
}

function FilterOption({ value, label, defaultChecked = false }: FilterOptionProps) {
  return (
    <label className="relative inline-flex min-h-11 cursor-pointer items-center rounded-md px-3.5 text-label font-semibold text-muted-foreground select-none hover:text-foreground has-checked:bg-accent has-checked:text-accent-foreground has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring">
      <input
        type="radio"
        name="update-type"
        value={value}
        defaultChecked={defaultChecked}
        className="absolute inset-0 cursor-pointer opacity-0"
      />
      {label}
    </label>
  );
}
