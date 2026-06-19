declare type EnumValue<T extends Record<string, unknown>> = `${T[keyof T]}`;
