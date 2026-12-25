import { computed, inject, type ComputedRef, type InjectionKey } from "vue";

export interface FieldContext {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

export const fieldKey: InjectionKey<ComputedRef<FieldContext>> = Symbol("hm-field");

/** Connects a control to the label and message of the surrounding `HmField`. */
export function useFieldAttrs() {
  const field = inject(fieldKey, null);
  return computed(() =>
    field
      ? {
          id: field.value.id,
          "aria-describedby": field.value.describedBy,
          "aria-invalid": field.value.invalid || undefined,
          required: field.value.required || undefined,
        }
      : {},
  );
}
