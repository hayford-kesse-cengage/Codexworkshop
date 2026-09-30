import {
  Accordion,
  AccordionButton,
  AccordionIconPosition,
  AccordionItem,
  AccordionPanel,
  Button,
  ButtonColor,
  ButtonSize,
  ButtonTextTransform,
  Card,
  CardBody,
  Heading,
  Hyperlink,
  HyperlinkIconPosition,
  Paragraph,
  Tab,
  TabPanel,
  TabPanelsContainer,
  Tabs,
  TabsBorderPosition,
  TabsContainer,
  TabsIconPosition,
  TabsTextTransform,
  Tooltip,
  TooltipPosition,
  TypographyColor,
  TypographyVisualStyle,
  magma,
  styled,
} from 'react-magma-dom';
import {
  AccountCircleIcon,
  ChevronRightIcon,
  DashboardIcon,
  HelpIcon,
  KeyboardArrowDownIcon,
  PeopleIcon,
  WarningIcon,
} from 'react-magma-icons';

import type { SubmissionMetadata } from '../../workshop/types';

export const metadata: SubmissionMetadata = {
  title: 'Instructor Insights Overview',
  owner: 'Hayford Kesse',
  figmaUrl: 'https://www.figma.com/design/PXeoizPCugucYFtBXRnkwz/Figma-Workshop?node-id=2-23267&m=dev',
  status: 'ready',
};

interface Insight {
  title: string;
  value: string;
  delta: string;
  deltaTone: 'success' | 'danger';
  hasHelp?: boolean;
  helpText?: string;
  lines: string[];
}

interface Student {
  name: string;
  note: string;
  score: string;
}

const insights: Insight[] = [
  {
    title: 'Assignment Submission',
    value: '82%',
    delta: '↓5',
    deltaTone: 'success',
    lines: [
      'Several quizzes had lower than average completion rates due to technical issues',
      'Reminders sent to students who missed quiz deadlines',
    ],
  },
  {
    title: 'Quiz Completion Rate',
    value: '68%',
    delta: '↑12',
    deltaTone: 'danger',
    hasHelp: true,
    helpText: 'Completion rate is calculated from submitted quizzes in the current section.',
    lines: [
      'Several quizzes had lower than average completion rates due to technical issues',
      'Reminders sent to students who missed quiz deadlines',
    ],
  },
  {
    title: 'Forum Participation',
    value: '54%',
    delta: '↑8',
    deltaTone: 'danger',
    hasHelp: true,
    helpText: 'Forum participation reflects recent student discussion activity.',
    lines: [
      'Active discussions around recent project topics',
      'New thread started by instructor to encourage peer feedback',
    ],
  },
];

const students: Student[] = [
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
  'Respiratory System – Gas Exchange',
  'Cardiovascular System – Blood Flow Pathway',
  'Nervous System – Action Potentials',
];

export default function SinglePage() {
  return (
    <PageFrame aria-labelledby="instructor-insights-heading">
      <ProductHeader>
        <ProductHeaderInner>
          <BrandLockup>
            <LogoMark />
            <Heading
              id="instructor-insights-heading"
              isInverse
              level={1}
              noMargins
              visualStyle={TypographyVisualStyle.headingSmall}
            >
              Figma Demo
            </Heading>
          </BrandLockup>

          <AccountMenu type="button" aria-label="Open account menu">
            <AccountCircleIcon color={magma.colors.neutral100} size={magma.iconSizes.small} />
            <KeyboardArrowDownIcon color={magma.colors.neutral100} size={magma.iconSizes.small} />
          </AccountMenu>
        </ProductHeaderInner>
      </ProductHeader>

      <CourseBar>
        <CourseName noMargins visualStyle={TypographyVisualStyle.bodySmall}>
          Anatomy and Physiology, Section A
        </CourseName>
      </CourseBar>

      <DashboardShell>
        <DashboardContent>
          <TabsContainer activeIndex={0}>
            <Tabs
              aria-label="Instructor insights views"
              borderPosition={TabsBorderPosition.bottom}
              iconPosition={TabsIconPosition.left}
              textTransform={TabsTextTransform.none}
            >
              <Tab icon={<DashboardIcon color={magma.colors.primary500} size={magma.iconSizes.small} />}>
                Dashboard
              </Tab>
              <Tab disabled icon={<PeopleIcon color={magma.colors.neutral500} size={magma.iconSizes.small} />}>
                Students
              </Tab>
            </Tabs>

            <TabPanelsContainer>
              <TabPanel>
                <DashboardSections>
                  <Panel aria-labelledby="top-insights-heading">
                    <PanelBody>
                      <PanelHeader>
                        <Heading
                          id="top-insights-heading"
                          level={2}
                          noMargins
                          visualStyle={TypographyVisualStyle.headingSmall}
                        >
                          Top Insights
                        </Heading>
                      </PanelHeader>

                      <CardGrid>
                        {insights.map((insight) => (
                          <InsightCard insight={insight} key={insight.title} />
                        ))}
                      </CardGrid>
                    </PanelBody>
                  </Panel>

                  <Panel aria-labelledby="struggling-students-heading">
                    <PanelBody>
                      <StudentsPanelHeader>
                        <Heading
                          id="struggling-students-heading"
                          level={2}
                          noMargins
                          visualStyle={TypographyVisualStyle.headingSmall}
                        >
                          Struggling Students
                        </Heading>

                        <ViewAllGroup>
                          <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                            Viewing 3 of 8&nbsp; |
                          </Paragraph>
                          <Hyperlink
                            hasUnderline={false}
                            icon={<ChevronRightIcon size={magma.iconSizes.small} />}
                            iconPosition={HyperlinkIconPosition.right}
                            to="#"
                          >
                            View all
                          </Hyperlink>
                        </ViewAllGroup>
                      </StudentsPanelHeader>

                      <CardGrid>
                        {students.map((student) => (
                          <StudentCard key={student.name} student={student} />
                        ))}
                      </CardGrid>
                    </PanelBody>
                  </Panel>

                  <Panel aria-labelledby="common-struggle-areas-heading">
                    <PanelBody>
                      <StrugglePanelHeader>
                        <Heading
                          id="common-struggle-areas-heading"
                          level={2}
                          noMargins
                          visualStyle={TypographyVisualStyle.headingSmall}
                        >
                          Common Struggle Areas
                        </Heading>

                        <Paragraph color={TypographyColor.subdued} noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                          Based on class performance over the last 7 days.
                        </Paragraph>
                      </StrugglePanelHeader>

                      <StruggleAccordion iconPosition={AccordionIconPosition.right} isMulti={false}>
                        {struggleAreas.map((area) => (
                          <AccordionItem key={area}>
                            <StruggleButton>{area}</StruggleButton>
                            <AccordionPanel />
                          </AccordionItem>
                        ))}
                      </StruggleAccordion>
                    </PanelBody>
                  </Panel>
                </DashboardSections>
              </TabPanel>
            </TabPanelsContainer>
          </TabsContainer>

          <Disclaimer noMargins visualStyle={TypographyVisualStyle.bodySmall}>
            Results provided by AI may not be accurate or complete. Please verify results for accuracy.{' '}
            <Hyperlink hasUnderline to="#">
              Report an issue
            </Hyperlink>
          </Disclaimer>
        </DashboardContent>
      </DashboardShell>
    </PageFrame>
  );
}

function InsightCard({ insight }: { insight: Insight }) {
  return (
    <MetricCard>
      <MetricCardBody>
        <InsightTitleRow>
          <Paragraph noMargins visualStyle={TypographyVisualStyle.bodyMedium}>
            {insight.title}
          </Paragraph>
          {insight.hasHelp && insight.helpText ? (
            <Tooltip content={insight.helpText} position={TooltipPosition.top}>
              <HelpTrigger type="button" aria-label={`${insight.title} details`}>
                <HelpIcon color={magma.colors.info500} size={magma.iconSizes.xSmall} />
              </HelpTrigger>
            </Tooltip>
          ) : null}
        </InsightTitleRow>

        <MetricValueRow>
          <MetricValue>{insight.value}</MetricValue>
          <MetricDelta tone={insight.deltaTone}>{insight.delta}</MetricDelta>
        </MetricValueRow>

        <CardDivider />

        <CardTextStack>
          {insight.lines.map((line) => (
            <Paragraph key={line} noMargins visualStyle={TypographyVisualStyle.bodyMedium}>
              {line}
            </Paragraph>
          ))}
        </CardTextStack>
      </MetricCardBody>
    </MetricCard>
  );
}

function StudentCard({ student }: { student: Student }) {
  return (
    <StudentPanel>
      <StudentCardBody>
        <StudentHeader>
          <Heading level={3} noMargins visualStyle={TypographyVisualStyle.headingXSmall}>
            {student.name}
          </Heading>
          <WarningIcon color={magma.colors.danger500} size={magma.iconSizes.small} title="Needs attention" />
        </StudentHeader>

        <Paragraph noMargins visualStyle={TypographyVisualStyle.bodyMedium}>
          {student.note}
        </Paragraph>

        <StudentFooter>
          <ScoreText>{student.score}</ScoreText>
          <ProfileButton
            color={ButtonColor.secondary}
            size={ButtonSize.small}
            textTransform={ButtonTextTransform.none}
          >
            View Profile
          </ProfileButton>
        </StudentFooter>
      </StudentCardBody>
    </StudentPanel>
  );
}

function LogoMark() {
  return (
    <LogoSvg aria-hidden="true" focusable="false" viewBox="0 0 20 19">
      <path
        d="M4.41129 4.82567L4.27379 4.1643V4.1643L4.19462 3.78161L3.6363 1.10492V1.10492L3.4988 0.44355C3.44463 0.187736 3.1863 -0.0119242 2.91964 0.000554567L0.394672 0.121182C0.130092 0.133661 -0.0428224 0.354119 0.00926028 0.609933L0.307173 2.04291V2.04291L1.08216 5.76574C1.13633 6.02155 1.38633 6.17337 1.63841 6.10266L4.04879 5.42465C4.30087 5.34978 4.46337 5.08148 4.41129 4.82567Z"
        transform="translate(10.764)"
      />
      <path
        d="M0.338896 3.35631L0.976388 3.58092V3.58092L1.34513 3.70987L3.93052 4.61874V4.61874L4.56801 4.84336C4.81592 4.93071 5.12009 4.81008 5.24717 4.57922L6.45132 2.35801C6.5784 2.12507 6.4784 1.86302 6.23257 1.77775L4.85134 1.29107V1.29107L1.25972 0.0265613C1.0118 -0.0607899 0.753475 0.0743965 0.684725 0.328131L0.0180672 2.73861C-0.0527652 2.99026 0.0909829 3.26896 0.338896 3.35631Z"
        transform="translate(11.164 12.888)"
      />
      <path
        d="M6.15411 1.46735L5.51245 1.24898V1.24898L5.14162 1.12419L2.5479 0.244438V0.244438L1.90625 0.0260598C1.65833 -0.0571319 1.35417 0.0655758 1.23125 0.298512L0.0521033 2.53221C-0.0708118 2.76722 0.0312702 3.0272 0.279184 3.11039L1.66667 3.58042V3.58042L5.27079 4.80334C5.5187 4.88653 5.77703 4.74926 5.8437 4.49553L6.48327 2.07673C6.54994 1.82716 6.40202 1.55263 6.15411 1.46735Z"
        transform="translate(2.39 1.452)"
      />
      <path
        d="M0.00963123 1.28603L0.147129 1.94741V1.94741L0.226295 2.33009L0.778371 5.00886V5.00886L0.91587 5.67023C0.967952 5.92605 1.22837 6.12571 1.49295 6.11323L4.02 5.99676C4.28458 5.98428 4.45749 5.7659 4.40541 5.51009L4.10958 4.07711V4.07711L3.34084 0.354287C3.28876 0.0984724 3.03876 -0.0533523 2.7846 0.0173606L0.372127 0.691213C0.12213 0.764006 -0.0424514 1.03022 0.00963123 1.28603Z"
        transform="translate(4.86 12.886)"
      />
      <path
        d="M3.59175 0.120041L3.07717 0.560957V0.560957L2.78134 0.814691L0.702202 2.59499V2.59499L0.187625 3.03591C-0.0102894 3.20645 -0.0602888 3.52882 0.0792928 3.75552L1.40636 5.90602C1.54594 6.13064 1.82094 6.17639 2.02093 6.00585L3.13342 5.05331V5.05331L6.02297 2.57835C6.22088 2.40781 6.23338 2.11664 6.04797 1.92946L4.28757 0.149158C4.10424 -0.0380229 3.78966 -0.0505016 3.59175 0.120041Z"
        transform="translate(0 7.524)"
      />
      <path
        d="M2.58573 5.98908L3.1003 5.54816V5.54816L3.39613 5.29443L5.47527 3.51413V3.51413L5.98985 3.07321C6.18776 2.90267 6.23776 2.5803 6.09818 2.3536L4.77112 0.2031C4.63153 -0.0215178 4.35654 -0.0672732 4.15654 0.10327L3.04405 1.05581V1.05581L0.156592 3.53284C-0.0413224 3.70339 -0.0538222 3.99456 0.131592 4.18174L1.89199 5.96204C2.07323 6.14714 2.38781 6.15962 2.58573 5.98908Z"
        transform="translate(13.822 5.685)"
      />
    </LogoSvg>
  );
}

const PageFrame = styled.main`
  min-width: 320px;
  min-height: 100vh;
  background: ${magma.colors.neutral200};
  color: ${magma.colors.neutral700};
  font-family: ${magma.bodyFont};
`;

const ProductHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 2;
  height: ${magma.spaceScale.spacing11};
  background: ${magma.colors.primary700};
  color: ${magma.colors.neutral100};
`;

const ProductHeaderInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: ${magma.spaceScale.spacing03} ${magma.spaceScale.spacing06};
`;

const BrandLockup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing03};
`;

const LogoSvg = styled.svg`
  display: block;
  width: 20px;
  height: 19px;
  fill: currentColor;
  flex: 0 0 auto;
`;

const AccountMenu = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
  min-width: ${magma.spaceScale.spacing09};
  min-height: ${magma.spaceScale.spacing09};
  justify-content: center;
  border: 0;
  border-radius: ${magma.borderRadiusSmall};
  background: transparent;
  color: ${magma.colors.neutral100};
  cursor: pointer;

  &:hover,
  &:focus {
    background: color-mix(in srgb, ${magma.colors.neutral100} 12%, transparent);
  }

  &:focus {
    outline: ${magma.spaceScale.spacing01} solid ${magma.colors.focusInverse};
    outline-offset: ${magma.spaceScale.spacing01};
  }
`;

const CourseBar = styled.div`
  position: sticky;
  top: ${magma.spaceScale.spacing11};
  z-index: 2;
  display: flex;
  align-items: center;
  min-height: calc(${magma.spaceScale.spacing08} + ${magma.spaceScale.spacing02});
  padding: ${magma.spaceScale.spacing03} ${magma.spaceScale.spacing06};
  border-bottom: 1px solid ${magma.colors.neutral300};
  background: ${magma.colors.neutral100};
`;

const CourseName = styled(Paragraph)`
  color: ${magma.colors.neutral700};
  font-weight: 700;
`;

const DashboardShell = styled.div`
  display: flex;
  justify-content: center;
  padding: ${magma.spaceScale.spacing04} ${magma.spaceScale.spacing06}
    ${magma.spaceScale.spacing12};
`;

const DashboardContent = styled.div`
  width: 100%;
  max-width: 1280px;

  [role='tablist'] {
    width: calc(
      100% - ${magma.spaceScale.spacing04} - ${magma.spaceScale.spacing03} -
        ${magma.spaceScale.spacing04} - ${magma.spaceScale.spacing03}
    );
    margin-left: calc(${magma.spaceScale.spacing04} + ${magma.spaceScale.spacing03});
    margin-right: calc(${magma.spaceScale.spacing04} + ${magma.spaceScale.spacing03});
    overflow-x: auto;
    border-bottom: 1px solid ${magma.colors.neutral300};
  }

  [role='tab'] {
    white-space: nowrap;
  }

  [role='tabpanel'] {
    padding-top: ${magma.spaceScale.spacing05};
  }
`;

const DashboardSections = styled.div`
  display: grid;
  gap: ${magma.spaceScale.spacing05};
`;

const Panel = styled(Card)`
  && {
    width: 100%;
    box-shadow: none;
  }
`;

const PanelBody = styled(CardBody)`
  && {
    display: grid;
    gap: ${magma.spaceScale.spacing05};
    padding: ${magma.spaceScale.spacing05};
  }
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing05};
  width: 100%;

  @media (max-width: ${magma.breakpoints.medium}px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const StrugglePanelHeader = styled(PanelHeader)`
  && {
    gap: ${magma.spaceScale.spacing02};
  }
`;

const StudentsPanelHeader = styled(PanelHeader)`
  && {
    align-items: center;
    flex-direction: row;
  }

  @media (max-width: ${magma.breakpoints.small}px) {
    && {
      align-items: flex-start;
      flex-direction: column;
    }
  }
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${magma.spaceScale.spacing05};
  width: 100%;

  @media (max-width: ${magma.breakpoints.large}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${magma.breakpoints.medium}px) {
    grid-template-columns: 1fr;
  }
`;

const MetricCard = styled(Card)`
  && {
    min-height: 247px;
    box-shadow: none;
  }
`;

const MetricCardBody = styled(CardBody)`
  && {
    display: grid;
    align-content: start;
    gap: ${magma.spaceScale.spacing05};
    height: 100%;
    padding: ${magma.spaceScale.spacing05};
  }
`;

const InsightTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
`;

const HelpTrigger = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${magma.spaceScale.spacing06};
  height: ${magma.spaceScale.spacing06};
  padding: 0;
  border: 0;
  border-radius: ${magma.spaceScale.spacing06};
  background: transparent;
  cursor: pointer;

  &:focus {
    outline: ${magma.spaceScale.spacing01} solid ${magma.colors.focus};
    outline-offset: ${magma.spaceScale.spacing01};
  }
`;

const MetricValueRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing03};
`;

const MetricValue = styled.span`
  color: ${magma.colors.neutral700};
  font-size: ${magma.typeScale.size09.fontSize};
  font-weight: 600;
  line-height: ${magma.typeScale.size09.lineHeight};
`;

const MetricDelta = styled.span<{ tone: 'success' | 'danger' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${magma.spaceScale.spacing07};
  min-height: ${magma.spaceScale.spacing06};
  padding: 0 ${magma.spaceScale.spacing02};
  border-radius: ${magma.spaceScale.spacing06};
  background: ${(props) => (props.tone === 'success' ? magma.colors.success200 : magma.colors.danger200)};
  color: ${(props) => (props.tone === 'success' ? magma.colors.success700 : magma.colors.danger700)};
  font-size: ${magma.typeScale.size02.fontSize};
  font-weight: 700;
  line-height: ${magma.typeScale.size02.lineHeight};
`;

const CardDivider = styled.div`
  height: 1px;
  background: ${magma.colors.neutral300};
`;

const CardTextStack = styled.div`
  display: grid;
  gap: ${magma.spaceScale.spacing03};
`;

const ViewAllGroup = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${magma.spaceScale.spacing05};
  color: ${magma.colors.neutral500};
  white-space: nowrap;

  @media (max-width: ${magma.breakpoints.medium}px) {
    justify-content: flex-start;
  }
`;

const StudentPanel = styled(Card)`
  && {
    min-height: 192px;
    box-shadow: none;
  }
`;

const StudentCardBody = styled(CardBody)`
  && {
    display: grid;
    grid-template-rows: auto 1fr auto;
    gap: ${magma.spaceScale.spacing05};
    height: 100%;
    padding: ${magma.spaceScale.spacing05};
  }
`;

const StudentHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing04};
`;

const StudentFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing05};
  padding-top: ${magma.spaceScale.spacing05};
  border-top: 1px solid ${magma.colors.neutral300};
`;

const ScoreText = styled.span`
  color: ${magma.colors.neutral700};
  font-size: ${magma.typeScale.size02.fontSize};
  font-weight: 700;
  line-height: ${magma.typeScale.size02.lineHeight};
`;

const ProfileButton = styled(Button)`
  min-height: ${magma.spaceScale.spacing07};
  padding: ${magma.spaceScale.spacing02} ${magma.spaceScale.spacing03};
  border-color: ${magma.colors.neutral300};
  background: ${magma.colors.neutral100};
  color: ${magma.colors.neutral700};
  font-size: ${magma.typeScale.size01.fontSize};
  line-height: ${magma.typeScale.size01.lineHeight};

  &:hover,
  &:focus {
    background: ${magma.colors.neutral200};
    color: ${magma.colors.neutral700};
  }
`;

const StruggleAccordion = styled(Accordion)`
  width: 100%;
`;

const StruggleButton = styled(AccordionButton)`
  && {
    display: flex;
    align-items: center;
    min-height: ${magma.spaceScale.spacing11};
    padding: ${magma.spaceScale.spacing04} ${magma.spaceScale.spacing05};
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size03.fontSize};
    font-weight: 500;
    line-height: ${magma.typeScale.size03.lineHeight};
  }

  > div:last-child {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const Disclaimer = styled(Paragraph)`
  display: block;
  margin-top: ${magma.spaceScale.spacing05};
  color: ${magma.colors.neutral500};
  text-align: center;
`;
