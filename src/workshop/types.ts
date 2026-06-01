import type { ComponentType } from 'react';

export type TargetComplexity = 'easy' | 'medium' | 'stretch';
export type SubmissionStatus = 'draft' | 'ready' | 'needs-review';

export interface WorkshopTarget {
  id: string;
  title: string;
  description: string;
  complexity: TargetComplexity;
  figmaUrl: string;
  suggestedFile: string;
}

export interface SubmissionMetadata {
  title: string;
  owner: string;
  figmaUrl: string;
  status: SubmissionStatus;
  isTemplate?: boolean;
}

export interface SubmissionModule {
  default: ComponentType;
  metadata: SubmissionMetadata;
}

export interface SubmissionEntry {
  Component: ComponentType;
  metadata: SubmissionMetadata;
  path: string;
}
