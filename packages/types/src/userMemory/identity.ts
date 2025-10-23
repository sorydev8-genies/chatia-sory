import { z } from 'zod';

export interface UserMemoryIdentity {
  createdAt: Date;
  description?: string | null;
  descriptionVector?: number[] | null;
  episodicDate?: Date | null;
  extractedLabels?: unknown;
  id: string;
  labels?: unknown;
  relationship?: string | null;
  role?: string | null;
  type?: string | null;
  updatedAt?: Date | null;
  userMemoryId?: string | null;
}

export interface NewUserMemoryIdentity {
  description?: string;
  episodicDate?: string;
  extractedLabels?: string[];
  labels?: Record<string, any>;
  relationship?: string;
  role?: string;
  type?: string;
  userMemoryId?: string;
}

export interface UpdateUserMemoryIdentity {
  description?: string;
  episodicDate?: string;
  extractedLabels?: string[];
  labels?: Record<string, any>;
  relationship?: string;
  role?: string;
  type?: string;
}

export const CreateUserMemoryIdentitySchema = z.object({
  description: z.string().optional(),
  episodicDate: z.string().optional(),
  extractedLabels: z.array(z.string()).optional(),
  labels: z.record(z.any()).optional(),
  relationship: z.string().optional(),
  role: z.string().optional(),
  type: z.string().optional(),
  userMemoryId: z.string().optional(),
});

export const UpdateUserMemoryIdentitySchema = z.object({
  description: z.string().optional(),
  episodicDate: z.string().optional(),
  extractedLabels: z.array(z.string()).optional(),
  labels: z.record(z.any()).optional(),
  relationship: z.string().optional(),
  role: z.string().optional(),
  type: z.string().optional(),
});
