import type { ReactNode } from 'react';

import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonTextTransform,
  Card,
  CardBody,
  Heading,
  Hyperlink,
  Paragraph,
  TypographyVisualStyle,
  magma,
} from 'react-magma-dom';

import type { SubmissionMetadata } from '../../workshop/types';

export const metadata: SubmissionMetadata = {
  title: 'Instructor Insights',
  owner: 'Magma',
  figmaUrl: 'https://www.figma.com/design/PXeoizPCugucYFtBXRnkwz/Figma-Workshop?node-id=2-23267&p=f&t=BaPPV1F11loX5TK7-11',
  status: 'ready',
};

type IconName =
  | 'account'
  | 'chevronDown'
  | 'chevronRight'
  | 'dashboard'
  | 'help'
  | 'people'
  | 'warning';

interface SvgIconProps {
  color?: string;
  name: IconName;
  size?: number;
  title?: string;
}

const iconPaths: Record<IconName, string> = {
  account:
    'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3Zm0 17c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08s5.97 1.09 6 3.08C16.71 20.72 14.5 22 12 22Z',
  chevronDown: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41Z',
  chevronRight: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6Z',
  dashboard: 'M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z',
  help:
    'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm1 17h-2v-2h2v2Zm2.07-7.75-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25Z',
  people:
    'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3Zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z',
  warning: 'M1 21h22L12 2 1 21Zm12-3h-2v-2h2v2Zm0-4h-2v-4h2v4Z',
};

const insightCards = [
  {
    title: 'Assignment Submission',
    value: '82%',
    delta: '+5',
    deltaTone: 'success',
    descriptions: [
      'Several quizzes had lower than average completion rates due to technical issues',
      'Reminders sent to students who missed quiz deadlines',
    ],
  },
  {
    title: 'Quiz Completion Rate',
    value: '68%',
    delta: '+12',
    deltaTone: 'danger',
    hasHelp: true,
    descriptions: [
      'Several quizzes had lower than average completion rates due to technical issues',
      'Reminders sent to students who missed quiz deadlines',
    ],
  },
  {
    title: 'Forum Participation',
    value: '54%',
    delta: '+8',
    deltaTone: 'danger',
    hasHelp: true,
    descriptions: [
      'Active discussions around recent project topics',
      'New thread started by instructor to encourage peer feedback',
    ],
  },
] as const;

const studentCards = [
  {
    name: 'Sophia Martinez',
    note: 'Completed all assignments',
    score: '92% score',
  },
  {
    name: 'Liam Johnson',
    note: 'Late submission on 2 assignments',
    score: '78% score',
  },
  {
    name: 'Emma Chen',
    note: 'Excelling in class participation',
    score: '88% score',
  },
];

const struggleAreas = [
  'Respiratory System \u2013 Gas Exchange',
  'Cardiovascular System \u2013 Blood Flow Pathway',
  'Nervous System \u2013 Action Potentials',
];

const dashboardCss = `
  .insights-page {
    min-height: 100%;
    background: ${magma.colors.neutral200};
    color: ${magma.colors.neutral700};
    font-family: ${magma.bodyFont};
    letter-spacing: 0;
  }

  .insights-topbar {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 56px;
    padding: ${magma.spaceScale.spacing03} ${magma.spaceScale.spacing06};
    background: ${magma.colors.primary700};
    color: ${magma.colors.neutral100};
  }

  .insights-brand {
    display: inline-flex;
    align-items: center;
    gap: ${magma.spaceScale.spacing03};
    color: ${magma.colors.neutral100};
    font-size: ${magma.typeScale.size05.fontSize};
    font-weight: 600;
    line-height: ${magma.typeScale.size05.lineHeight};
  }

  .insights-brand svg {
    flex: 0 0 auto;
  }

  .insights-account-button,
  .insights-tab,
  .struggle-row {
    border: 0;
    background: transparent;
    font: inherit;
  }

  .insights-account-button {
    display: inline-flex;
    align-items: center;
    gap: ${magma.spaceScale.spacing03};
    min-height: 40px;
    min-width: 96px;
    justify-content: center;
    padding: ${magma.spaceScale.spacing03} ${magma.spaceScale.spacing05};
    border-radius: ${magma.borderRadius};
    color: ${magma.colors.neutral100};
    cursor: pointer;
  }

  .insights-account-button:hover {
    background: color-mix(in srgb, ${magma.colors.neutral100} 12%, transparent);
  }

  .insights-account-button:focus-visible,
  .insights-tab:focus-visible,
  .struggle-row:focus-visible {
    outline: 2px solid ${magma.colors.focusInverse};
    outline-offset: 2px;
  }

  .course-strip {
    position: sticky;
    top: 56px;
    z-index: 2;
    min-height: 36px;
    padding: ${magma.spaceScale.spacing03} ${magma.spaceScale.spacing06};
    border-bottom: 1px solid ${magma.colors.border};
    background: ${magma.colors.neutral100};
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size02.fontSize};
    font-weight: 700;
    letter-spacing: ${magma.typeScale.size02.letterSpacing};
    line-height: ${magma.typeScale.size02.lineHeight};
  }

  .insights-dashboard {
    display: flex;
    justify-content: center;
    padding: ${magma.spaceScale.spacing04} ${magma.spaceScale.spacing06} ${magma.spaceScale.spacing12};
  }

  .insights-content {
    display: grid;
    width: min(100%, 1280px);
    gap: ${magma.spaceScale.spacing05};
  }

  .insights-tabs {
    display: flex;
    overflow-x: auto;
    border-bottom: 1px solid ${magma.colors.border};
  }

  .insights-tab {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${magma.spaceScale.spacing03};
    min-height: 44px;
    padding: ${magma.spaceScale.spacing04} ${magma.spaceScale.spacing05};
    color: ${magma.colors.neutral600};
    cursor: pointer;
    font-size: ${magma.typeScale.size02.fontSize};
    font-weight: 500;
    letter-spacing: ${magma.typeScale.size02.letterSpacing};
    line-height: ${magma.typeScale.size02.lineHeight};
    white-space: nowrap;
  }

  .insights-tab[aria-selected='true'] {
    color: ${magma.colors.primary};
  }

  .insights-tab[aria-selected='true']::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: ${magma.spaceScale.spacing02};
    border-radius: 999px;
    background: ${magma.colors.primary};
    content: '';
  }

  .dashboard-stack {
    display: grid;
    gap: ${magma.spaceScale.spacing05};
  }

  .dashboard-panel {
    display: grid;
    gap: ${magma.spaceScale.spacing05};
    padding: ${magma.spaceScale.spacing05};
    border: 1px solid ${magma.colors.border};
    border-radius: ${magma.borderRadius};
    background: ${magma.colors.neutral100};
  }

  .panel-header,
  .students-panel-header,
  .struggle-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${magma.spaceScale.spacing05};
  }

  .panel-heading {
    margin: 0;
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${magma.spaceScale.spacing05};
  }

  .metric-card,
  .student-card {
    height: 100%;
  }

  .metric-card > div,
  .student-card > div {
    height: 100%;
  }

  .metric-card-content {
    display: grid;
    min-height: 192px;
    align-content: start;
    gap: ${magma.spaceScale.spacing04};
  }

  .metric-title-row,
  .metric-value-row,
  .student-heading-row,
  .student-footer {
    display: flex;
    align-items: center;
    gap: ${magma.spaceScale.spacing02};
  }

  .metric-title-row {
    min-height: 24px;
  }

  .metric-value-row {
    gap: ${magma.spaceScale.spacing03};
  }

  .metric-title,
  .student-name,
  .score-label,
  .struggle-title {
    color: ${magma.colors.neutral700};
    font-weight: 600;
  }

  .metric-value {
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size09.fontSize};
    font-weight: 600;
    line-height: ${magma.typeScale.size09.lineHeight};
  }

  .delta-pill {
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    padding: 0 ${magma.spaceScale.spacing02};
    border-radius: 999px;
    font-size: ${magma.typeScale.size01.fontSize};
    font-weight: 700;
    letter-spacing: ${magma.typeScale.size01.letterSpacing};
    line-height: ${magma.typeScale.size02.lineHeight};
  }

  .delta-pill--success {
    background: ${magma.colors.success200};
    color: ${magma.colors.success700};
  }

  .delta-pill--danger {
    background: ${magma.colors.danger200};
    color: ${magma.colors.danger700};
  }

  .metric-divider,
  .student-divider {
    height: 1px;
    background: ${magma.colors.border};
  }

  .metric-descriptions {
    display: grid;
    gap: ${magma.spaceScale.spacing03};
  }

  .students-panel-header {
    flex-wrap: wrap;
  }

  .view-all-row {
    display: inline-flex;
    align-items: center;
    gap: ${magma.spaceScale.spacing05};
    color: ${magma.colors.neutral600};
    font-size: ${magma.typeScale.size02.fontSize};
    letter-spacing: ${magma.typeScale.size02.letterSpacing};
    line-height: ${magma.typeScale.size02.lineHeight};
  }

  .view-all-link,
  .report-link {
    display: inline-flex;
    align-items: center;
    gap: ${magma.spaceScale.spacing03};
  }

  .student-card-content {
    display: grid;
    min-height: 144px;
    grid-template-rows: auto 1fr auto;
    gap: ${magma.spaceScale.spacing04};
  }

  .student-heading-row {
    justify-content: space-between;
    align-items: flex-start;
  }

  .student-footer {
    justify-content: space-between;
  }

  .profile-button {
    min-height: 28px;
    padding: 0 ${magma.spaceScale.spacing03};
    font-size: ${magma.typeScale.size01.fontSize};
    letter-spacing: ${magma.typeScale.size01.letterSpacing};
  }

  .struggle-panel {
    display: grid;
    gap: ${magma.spaceScale.spacing05};
  }

  .struggle-header {
    align-items: flex-start;
  }

  .struggle-list {
    display: grid;
  }

  .struggle-row {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: ${magma.spaceScale.spacing05};
    min-height: 48px;
    padding: ${magma.spaceScale.spacing04} ${magma.spaceScale.spacing05};
    border-top: 1px solid ${magma.colors.border};
    color: ${magma.colors.neutral700};
    cursor: pointer;
    text-align: left;
  }

  .struggle-row:first-child {
    border-top: 0;
  }

  .struggle-row:hover {
    background: ${magma.colors.neutral200};
  }

  .insights-disclaimer {
    display: flex;
    justify-content: center;
    color: ${magma.colors.neutral600};
    text-align: center;
  }

  .insights-disclaimer p {
    max-width: 100%;
  }

  @media (max-width: 900px) {
    .card-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .insights-topbar,
    .course-strip,
    .insights-dashboard {
      padding-right: ${magma.spaceScale.spacing04};
      padding-left: ${magma.spaceScale.spacing04};
    }

    .insights-topbar {
      align-items: flex-start;
      flex-direction: column;
      gap: ${magma.spaceScale.spacing03};
    }

    .course-strip {
      top: 88px;
    }

    .panel-header,
    .struggle-header {
      align-items: flex-start;
      flex-direction: column;
    }

    .view-all-row {
      align-items: flex-start;
      flex-direction: column;
      gap: ${magma.spaceScale.spacing03};
    }

    .student-footer {
      align-items: flex-start;
      flex-direction: column;
    }
  }
`;

function SvgIcon({ color = 'currentColor', name, size = 20, title }: SvgIconProps) {
  return (
    <svg
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill={color}
      focusable="false"
      height={size}
      role={title ? 'img' : undefined}
      viewBox="0 0 24 24"
      width={size}
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function LogoMark() {
  return (
    <svg aria-hidden="true" focusable="false" height="20" viewBox="0 0 24 24" width="20">
      <path
        d="M10.7 2.5 13 4.8l-2.3 2.3-2.3-2.3 2.3-2.3Zm7.4 7.4 2.3 2.3-2.3 2.3-2.3-2.3 2.3-2.3ZM4.6 9.9l2.3 2.3-2.3 2.3-2.3-2.3 2.3-2.3Zm6.1 7 2.3 2.3-2.3 2.3-2.3-2.3 2.3-2.3Zm.1-7.2h4.4v4.4h-4.4V9.7Z"
        fill={magma.colors.neutral100}
      />
    </svg>
  );
}

interface TabButtonProps {
  icon: IconName;
  isSelected?: boolean;
  children: ReactNode;
}

function TabButton({ children, icon, isSelected = false }: TabButtonProps) {
  const color = isSelected ? magma.colors.primary : magma.colors.neutral600;

  return (
    <button aria-selected={isSelected} className="insights-tab" role="tab" type="button">
      <SvgIcon color={color} name={icon} size={20} />
      <span>{children}</span>
    </button>
  );
}

interface DeltaPillProps {
  tone: 'danger' | 'success';
  value: string;
}

function DeltaPill({ tone, value }: DeltaPillProps) {
  return <span className={`delta-pill delta-pill--${tone}`}>{value}</span>;
}

interface InsightCardProps {
  descriptions: readonly string[];
  delta: string;
  deltaTone: 'danger' | 'success';
  hasHelp?: boolean;
  title: string;
  value: string;
}

function InsightCard({ descriptions, delta, deltaTone, hasHelp, title, value }: InsightCardProps) {
  return (
    <Card className="metric-card" hasDropShadow>
      <CardBody>
        <div className="metric-card-content">
          <div className="metric-title-row">
            <span className="metric-title">{title}</span>
            {hasHelp ? <SvgIcon color={magma.colors.info500} name="help" size={18} title={`${title} details`} /> : null}
          </div>
          <div className="metric-value-row">
            <span className="metric-value">{value}</span>
            <DeltaPill tone={deltaTone} value={delta} />
          </div>
          <div className="metric-divider" />
          <div className="metric-descriptions">
            {descriptions.map((description) => (
              <Paragraph key={description} noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                {description}
              </Paragraph>
            ))}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

interface StudentCardProps {
  name: string;
  note: string;
  score: string;
}

function StudentCard({ name, note, score }: StudentCardProps) {
  return (
    <Card className="student-card" hasDropShadow>
      <CardBody>
        <div className="student-card-content">
          <div className="student-heading-row">
            <div>
              <Heading className="panel-heading" level={4} visualStyle={TypographyVisualStyle.headingXSmall}>
                {name}
              </Heading>
              <Paragraph noMargins>{note}</Paragraph>
            </div>
            <SvgIcon color={magma.colors.danger500} name="warning" size={20} title="Needs attention" />
          </div>
          <div className="student-divider" />
          <div className="student-footer">
            <span className="score-label">{score}</span>
            <Button
              className="profile-button"
              color={ButtonColor.secondary}
              size={ButtonSize.small}
              textTransform={ButtonTextTransform.none}
            >
              View Profile
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export default function SinglePage() {
  return (
    <main className="insights-page" aria-labelledby="insights-heading">
      <style>{dashboardCss}</style>

      <header className="insights-topbar">
        <div className="insights-brand">
          <LogoMark />
          <span>Figma Demo</span>
        </div>
        <button className="insights-account-button" type="button">
          <SvgIcon name="account" size={24} title="Account" />
          <SvgIcon name="chevronDown" size={24} title="Open account menu" />
        </button>
      </header>

      <div className="course-strip">Anatomy and Physiology, Section A</div>

      <div className="insights-dashboard">
        <div className="insights-content">
          <nav aria-label="Instructor insights views" className="insights-tabs" role="tablist">
            <TabButton icon="dashboard" isSelected>
              Dashboard
            </TabButton>
            <TabButton icon="people">Students</TabButton>
          </nav>

          <div className="dashboard-stack">
            <section aria-labelledby="insights-heading" className="dashboard-panel">
              <div className="panel-header">
                <Heading
                  className="panel-heading"
                  id="insights-heading"
                  level={2}
                  visualStyle={TypographyVisualStyle.headingSmall}
                >
                  Top Insights
                </Heading>
              </div>
              <div className="card-grid">
                {insightCards.map((card) => (
                  <InsightCard key={card.title} {...card} />
                ))}
              </div>
            </section>

            <section aria-labelledby="students-heading" className="dashboard-panel">
              <div className="students-panel-header">
                <Heading
                  className="panel-heading"
                  id="students-heading"
                  level={2}
                  visualStyle={TypographyVisualStyle.headingSmall}
                >
                  Struggling Students
                </Heading>
                <div className="view-all-row">
                  <span>Viewing 3 of 8&nbsp; |</span>
                  <Hyperlink className="view-all-link" to="#">
                    View all
                    <SvgIcon name="chevronRight" size={20} />
                  </Hyperlink>
                </div>
              </div>
              <div className="card-grid">
                {studentCards.map((student) => (
                  <StudentCard key={student.name} {...student} />
                ))}
              </div>
            </section>

            <section aria-labelledby="struggles-heading" className="dashboard-panel struggle-panel">
              <div className="struggle-header">
                <Heading
                  className="panel-heading"
                  id="struggles-heading"
                  level={2}
                  visualStyle={TypographyVisualStyle.headingSmall}
                >
                  Common Struggle Areas
                </Heading>
                <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                  Based on class performance over the last 7 days.
                </Paragraph>
              </div>
              <div className="struggle-list">
                {struggleAreas.map((area) => (
                  <button aria-expanded="false" className="struggle-row" key={area} type="button">
                    <span className="struggle-title">{area}</span>
                    <SvgIcon name="chevronDown" size={24} />
                  </button>
                ))}
              </div>
            </section>

            <div className="insights-disclaimer">
              <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                Results provided by AI may not be accurate or complete. Please verify results for accuracy.{' '}
                <Hyperlink className="report-link" to="#">
                  Report an issue
                </Hyperlink>
              </Paragraph>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
