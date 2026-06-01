import type { WorkshopTarget } from './types';

export const workshopTargets: WorkshopTarget[] = [
  {
    id: 'course-card',
    title: 'Course Card',
    description: 'A compact course summary with status, instructor, and one primary action.',
    complexity: 'easy',
    figmaUrl: 'https://www.figma.com/files/team',
    suggestedFile: 'src/submissions/<your-name>/course-card.tsx',
  },
  {
    id: 'account-alert',
    title: 'Account Alert',
    description: 'A focused notification area with a clear message and next action.',
    complexity: 'easy',
    figmaUrl: 'https://www.figma.com/files/team',
    suggestedFile: 'src/submissions/<your-name>/account-alert.tsx',
  },
  {
    id: 'assignment-summary',
    title: 'Assignment Summary',
    description: 'A small dashboard panel showing due date, status, and progress.',
    complexity: 'medium',
    figmaUrl: 'https://www.figma.com/files/team',
    suggestedFile: 'src/submissions/<your-name>/assignment-summary.tsx',
  },
  {
    id: 'empty-state',
    title: 'Review Empty State',
    description: 'An empty state that helps a user recover and continue.',
    complexity: 'medium',
    figmaUrl: 'https://www.figma.com/files/team',
    suggestedFile: 'src/submissions/<your-name>/review-empty-state.tsx',
  },
  {
    id: 'filter-toolbar',
    title: 'Filter Toolbar',
    description: 'A toolbar with multiple controls and responsive wrapping.',
    complexity: 'stretch',
    figmaUrl: 'https://www.figma.com/files/team',
    suggestedFile: 'src/submissions/<your-name>/filter-toolbar.tsx',
  },
  {
    id: 'progress-snapshot',
    title: 'Progress Snapshot',
    description: 'A summary view combining labels, metrics, and supporting actions.',
    complexity: 'stretch',
    figmaUrl: 'https://www.figma.com/files/team',
    suggestedFile: 'src/submissions/<your-name>/progress-snapshot.tsx',
  },
];
