export const toolIds = ['figma', 'codex', 'github'] as const;
export type Tool = typeof toolIds[number];
