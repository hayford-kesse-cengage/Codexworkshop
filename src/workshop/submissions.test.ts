import type { ComponentType } from 'react';
import { describe, expect, it } from 'vitest';

import { collectSubmissions, normalizeSubmissionPath } from './submissions';
import type { SubmissionModule } from './types';

const EmptyComponent = (() => null) as ComponentType;

describe('submission registry', () => {
  it('filters templates and sorts visible submissions by title', () => {
    const modules: Record<string, SubmissionModule> = {
      '../submissions/_template/ExampleFrame.tsx': {
        default: EmptyComponent,
        metadata: {
          title: 'Template',
          owner: 'Workshop',
          figmaUrl: 'https://www.figma.com/files/team',
          status: 'draft',
          isTemplate: true,
        },
      },
      '../submissions/hayford/course-card.tsx': {
        default: EmptyComponent,
        metadata: {
          title: 'Course Card',
          owner: 'Hayford Kesse',
          figmaUrl: 'https://www.figma.com/files/team',
          status: 'ready',
        },
      },
      '../submissions/hayford/account-alert.tsx': {
        default: EmptyComponent,
        metadata: {
          title: 'Account Alert',
          owner: 'Hayford Kesse',
          figmaUrl: 'https://www.figma.com/files/team',
          status: 'ready',
        },
      },
    };

    expect(collectSubmissions(modules).map((entry) => entry.metadata.title)).toEqual([
      'Account Alert',
      'Course Card',
    ]);
  });

  it('normalizes Vite glob paths to repo paths', () => {
    expect(normalizeSubmissionPath('../submissions/hayford/course-card.tsx')).toBe(
      'src/submissions/hayford/course-card.tsx',
    );
  });
});
