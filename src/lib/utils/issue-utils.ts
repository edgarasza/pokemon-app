import { $ZodIssue } from 'zod/v4/core';

export const getErrorMessages = (issues: $ZodIssue[]) => issues.map((issue) => issue.message);
