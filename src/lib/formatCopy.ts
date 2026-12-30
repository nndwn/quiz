export type CopyParams = Record<string, string | number>;

export function formatCopy(template : string, params?: CopyParams): string{
    if (!params) return template;
    return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (match, key: string) => {
        if (!Object.prototype.hasOwnProperty.call(params, key)) {
            return match;
        }
        const value = params[key];
        return value === undefined || value === null ? match : String(value);
    });
}