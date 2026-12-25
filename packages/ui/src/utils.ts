export const capitalize = (str: string): string => str[0]!.toUpperCase() + str.slice(1);
export const toPascalCase = (str: string): string => str.split("-").map(w => capitalize(w)).join("");
export const toKebabCase = (str: string): string => str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
export const toSnakeCase = (str: string): string => str.toLowerCase().replace(/[\s-]+/g, "_");

type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
export type KebabCase<S extends string> = S extends `${infer T}${infer U}` ? U extends `${Digit}${string}` ? T extends Digit ? `${Uncapitalize<T>}${KebabCase<U>}` : `${Uncapitalize<T>}-${KebabCase<U>}` : U extends Uncapitalize<U> ? `${Uncapitalize<T>}${KebabCase<U>}` : `${Uncapitalize<T>}-${KebabCase<U>}` : S;

export const when = <T>(condition: unknown, value: T): T | undefined =>  condition ? value : undefined;

export const inverseLerp = (a: number, b: number, v: number): number => a === b ? 0 : (v - a) / (b - a);