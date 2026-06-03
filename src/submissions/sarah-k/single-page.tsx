import { useState } from 'react';
import {
  Accordion,
  AccordionButton,
  AccordionIconPosition,
  AccordionItem,
  AccordionPanel,
  Badge,
  BadgeColor,
  BadgeVariant,
  Button,
  ButtonColor,
  ButtonShape,
  ButtonSize,
  ButtonTextTransform,
  ButtonVariant,
  Card,
  CardBody,
  CardHeading,
  Grid,
  GridItem,
  Heading,
  Hyperlink,
  HyperlinkIconPosition,
  Paragraph,
  Tab,
  TabPanel,
  TabPanelsContainer,
  Tabs,
  TabsAlignment,
  TabsBorderPosition,
  TabsContainer,
  TabsIconPosition,
  TabsOrientation,
  TabsTextTransform,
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

const figmaUrl =
  'https://www.figma.com/design/PXeoizPCugucYFtBXRnkwz/Figma-Workshop?node-id=65-494&t=OePQis0xpjY8Cutv-1';

export const metadata: SubmissionMetadata = {
  title: 'Instructor Insights Overview',
  owner: 'Sarah K',
  figmaUrl,
  status: 'ready',
};

const insights = [
  {
    title: 'Assignment Submission',
    value: '82%',
    delta: '+5',
    deltaColor: BadgeColor.success,
    hasHelp: false,
    body:
      'Several quizzes had lower than average completion rates due to technical issues',
    note: 'Reminders sent to students who missed quiz deadlines',
  },
  {
    title: 'Quiz Completion Rate',
    value: '68%',
    delta: '+12',
    deltaColor: BadgeColor.danger,
    hasHelp: true,
    body:
      'Several quizzes had lower than average completion rates due to technical issues',
    note: 'Reminders sent to students who missed quiz deadlines',
  },
  {
    title: 'Forum Participation',
    value: '54%',
    delta: '+8',
    deltaColor: BadgeColor.danger,
    hasHelp: true,
    body: 'Active discussions around recent project topics',
    note: 'New thread started by instructor to encourage peer feedback',
  },
];

const students = [
  {
    name: 'Sophia Martinez',
    summary: 'Completed all assignments',
    score: '92% score',
  },
  {
    name: 'Liam Johnson',
    summary: 'Late submission on 2 assignments',
    score: '78% score',
  },
  {
    name: 'Emma Chen',
    summary: 'Excelling in class participation',
    score: '88% score',
  },
];

const struggleAreas = [
  {
    title: 'Respiratory System - Gas Exchange',
    detail:
      'Students are missing questions that connect alveoli structure to oxygen and carbon dioxide transfer.',
  },
  {
    title: 'Cardiovascular System - Blood Flow Pathway',
    detail:
      'Learners need more practice tracing blood flow through the heart, lungs, and body systems.',
  },
  {
    title: 'Nervous System - Action Potentials',
    detail:
      'The most common errors are around depolarization, repolarization, and the role of ion channels.',
  },
];

export default function SinglePage() {
  const [expandedStruggleAreas, setExpandedStruggleAreas] = useState<number[]>([]);

  function handleStruggleAreaChange(index: number) {
    setExpandedStruggleAreas((currentIndices) =>
      currentIndices.includes(index)
        ? currentIndices.filter((currentIndex) => currentIndex !== index)
        : [...currentIndices, index]
    );
  }

  return (
    <DashboardPage aria-labelledby="instructor-insights-heading">
      <TopHeader>
        <BrandCluster>
          <BrandMark aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </BrandMark>
          <Heading
            id="instructor-insights-heading"
            isInverse
            level={2}
            noMargins
            visualStyle={TypographyVisualStyle.headingSmall}
          >
            Figma Demo
          </Heading>
        </BrandCluster>
        <Button
          aria-label="Open account menu"
          color={ButtonColor.subtle}
          isInverse
          shape={ButtonShape.fill}
          textTransform={ButtonTextTransform.none}
          variant={ButtonVariant.link}
        >
          <IconStack>
            <AccountCircleIcon color={magma.colors.neutral100} size={20} />
            <KeyboardArrowDownIcon color={magma.colors.neutral100} size={18} />
          </IconStack>
        </Button>
      </TopHeader>

      <CourseBar>
        <Paragraph
          color={TypographyColor.default}
          noMargins
          visualStyle={TypographyVisualStyle.bodySmall}
        >
          Anatomy and Physiology, Section A
        </Paragraph>
      </CourseBar>

      <DashboardContent>
        <TabsContainer>
          <StyledTabs
            alignment={TabsAlignment.left}
            aria-label="Instructor insights sections"
            borderPosition={TabsBorderPosition.bottom}
            iconPosition={TabsIconPosition.left}
            orientation={TabsOrientation.horizontal}
            textTransform={TabsTextTransform.none}
          >
            <Tab icon={<DashboardIcon color={magma.colors.primary500} size={20} />}>
              Dashboard
            </Tab>
            <Tab icon={<PeopleIcon color={magma.colors.neutral500} size={20} />}>
              Students
            </Tab>
          </StyledTabs>

          <TabPanelsContainer>
            <TabPanel>
              <ContentStack>
                <SectionCard>
                  <SectionCardHeader>
                    <CardHeading headingLevel={3}>Top Insights</CardHeading>
                  </SectionCardHeader>
                  <CardBody>
                    <ThreeColumnGrid>
                      {insights.map((insight) => (
                        <GridItem key={insight.title}>
                          <InsightCard>
                            <CardBody>
                              <InsightHeadingRow>
                                <Paragraph
                                  noMargins
                                  visualStyle={TypographyVisualStyle.bodyMedium}
                                >
                                  {insight.title}
                                </Paragraph>
                                {insight.hasHelp ? (
                                  <HelpIcon
                                    color={magma.colors.info500}
                                    size={16}
                                    title={`${insight.title} information`}
                                  />
                                ) : null}
                              </InsightHeadingRow>
                              <MetricRow>
                                <MetricText>{insight.value}</MetricText>
                                <Badge
                                  color={insight.deltaColor}
                                  variant={BadgeVariant.label}
                                >
                                  {insight.delta}
                                </Badge>
                              </MetricRow>
                              <CardDivider />
                              <Paragraph
                                noMargins
                                visualStyle={TypographyVisualStyle.bodySmall}
                              >
                                {insight.body}
                              </Paragraph>
                              <Paragraph
                                noBottomMargin
                                visualStyle={TypographyVisualStyle.bodySmall}
                              >
                                {insight.note}
                              </Paragraph>
                            </CardBody>
                          </InsightCard>
                        </GridItem>
                      ))}
                    </ThreeColumnGrid>
                  </CardBody>
                </SectionCard>

                <SectionCard>
                  <SectionCardHeader>
                    <CardHeading headingLevel={3}>Struggling Students</CardHeading>
                    <ViewAllCluster>
                      <Paragraph
                        color={TypographyColor.subdued}
                        noMargins
                        visualStyle={TypographyVisualStyle.bodySmall}
                      >
                        Viewing 3 of 8 |
                      </Paragraph>
                      <Hyperlink
                        hasUnderline={false}
                        icon={<ChevronRightIcon size={18} />}
                        iconPosition={HyperlinkIconPosition.right}
                        to="#"
                      >
                        View all
                      </Hyperlink>
                    </ViewAllCluster>
                  </SectionCardHeader>
                  <CardBody>
                    <ThreeColumnGrid>
                      {students.map((student) => (
                        <GridItem key={student.name}>
                          <StudentCard>
                            <CardBody>
                              <StudentHeader>
                                <Heading
                                  level={4}
                                  noMargins
                                  visualStyle={TypographyVisualStyle.heading2XSmall}
                                >
                                  {student.name}
                                </Heading>
                                <WarningIcon
                                  color={magma.colors.danger500}
                                  size={18}
                                  title={`${student.name} alert`}
                                />
                              </StudentHeader>
                              <Paragraph
                                noMargins
                                visualStyle={TypographyVisualStyle.bodySmall}
                              >
                                {student.summary}
                              </Paragraph>
                              <StudentDivider />
                              <StudentFooter>
                                <ScoreText>{student.score}</ScoreText>
                                <Button
                                  color={ButtonColor.secondary}
                                  size={ButtonSize.small}
                                  textTransform={ButtonTextTransform.none}
                                >
                                  View Profile
                                </Button>
                              </StudentFooter>
                            </CardBody>
                          </StudentCard>
                        </GridItem>
                      ))}
                    </ThreeColumnGrid>
                  </CardBody>
                </SectionCard>

                <SectionCard>
                  <SectionCardHeader>
                    <CardHeading headingLevel={3}>Common Struggle Areas</CardHeading>
                    <Paragraph
                      color={TypographyColor.subdued}
                      noMargins
                      visualStyle={TypographyVisualStyle.bodySmall}
                    >
                      Based on class performance over the last 7 days.
                    </Paragraph>
                  </SectionCardHeader>
                  <CardBody>
                    <StyledAccordion
                      iconPosition={AccordionIconPosition.right}
                      index={expandedStruggleAreas}
                      isMulti
                      onExpandedChange={handleStruggleAreaChange}
                    >
                      {struggleAreas.map((area, index) => (
                        <AccordionItem index={index} key={area.title}>
                          <AccordionButton>{area.title}</AccordionButton>
                          <AccordionPanel>
                            <Paragraph
                              noMargins
                              visualStyle={TypographyVisualStyle.bodySmall}
                            >
                              {area.detail}
                            </Paragraph>
                          </AccordionPanel>
                        </AccordionItem>
                      ))}
                    </StyledAccordion>
                  </CardBody>
                </SectionCard>

                <Disclaimer>
                  <Paragraph
                    color={TypographyColor.subdued}
                    noMargins
                    visualStyle={TypographyVisualStyle.bodySmall}
                  >
                    Results provided by AI may not be accurate or complete. Please
                    verify results for accuracy.{' '}
                    <Hyperlink to={figmaUrl}>Report an issue</Hyperlink>
                  </Paragraph>
                </Disclaimer>
              </ContentStack>
            </TabPanel>

            <TabPanel>
              <SectionCard>
                <CardBody>
                  <Paragraph noMargins>
                    Student roster details are available from the Students tab.
                  </Paragraph>
                </CardBody>
              </SectionCard>
            </TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      </DashboardContent>
    </DashboardPage>
  );
}

const DashboardPage = styled.main`
  min-height: 100%;
  overflow: hidden;
  background: ${magma.colors.neutral200};
  color: ${magma.colors.neutral700};
  font-family: ${magma.bodyFont};
`;

const TopHeader = styled.header`
  display: flex;
  min-height: calc(
    ${magma.spaceScale.spacing06} +
      ${magma.spaceScale.spacing06} +
      ${magma.spaceScale.spacing03}
  );
  align-items: center;
  justify-content: space-between;
  padding: ${magma.spaceScale.spacing03}
    ${magma.spaceScale.spacing06};
  background: ${magma.colors.primary700};
`;

const BrandCluster = styled.div`
  display: flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing03};
  color: ${magma.colors.neutral100};
`;

const BrandMark = styled.span`
  position: relative;
  display: inline-grid;
  width: ${magma.iconSizes.small}px;
  height: ${magma.iconSizes.small}px;
  grid-template-columns: repeat(2, 1fr);
  gap: ${magma.spaceScale.spacing01};
  color: currentColor;

  span {
    display: block;
    border-radius: 50%;
    background: currentColor;
  }

  span:nth-of-type(2),
  span:nth-of-type(3) {
    transform: scale(0.72);
  }
`;

const IconStack = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
`;

const CourseBar = styled.div`
  display: flex;
  min-height: calc(
    ${magma.spaceScale.spacing06} +
      ${magma.spaceScale.spacing04}
  );
  align-items: center;
  padding: ${magma.spaceScale.spacing03}
    ${magma.spaceScale.spacing06};
  border-bottom: 1px solid ${magma.colors.border};
  background: ${magma.colors.neutral100};

  p {
    font-weight: 700;
  }
`;

const DashboardContent = styled.div`
  display: flex;
  justify-content: center;
  padding: ${magma.spaceScale.spacing04}
    ${magma.spaceScale.spacing06}
    ${magma.spaceScale.spacing12};
`;

const StyledTabs = styled(Tabs)`
  border-bottom-color: ${magma.colors.border};
  margin-left: ${magma.spaceScale.spacing05};

  button {
    min-height: ${magma.spaceScale.spacing08};
  }
`;

const ContentStack = styled.div`
  display: grid;
  width: min(100%, 1280px);
  gap: ${magma.spaceScale.spacing05};
  margin: 0 auto;
`;

const SectionCard = styled(Card)`
  overflow: hidden;
  border-color: ${magma.colors.border};
  background: ${magma.colors.neutral100};
  box-shadow: none;

  > div {
    padding-top: ${magma.spaceScale.spacing04};
  }
`;

const SectionCardHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing03}
    ${magma.spaceScale.spacing05};
  padding: ${magma.spaceScale.spacing05}
    ${magma.spaceScale.spacing05} 0;

  h3 {
    margin: 0;
    color: ${magma.colors.neutral700};
  }
`;

const ThreeColumnGrid = styled(Grid)`
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${magma.spaceScale.spacing05};

  @media (max-width: ${magma.breakpoints.large}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${magma.breakpoints.medium}px) {
    grid-template-columns: 1fr;
  }
`;

const InsightCard = styled(Card)`
  height: 100%;
  border-color: ${magma.colors.border};
  box-shadow: none;

  > div {
    display: flex;
    min-height: 220px;
    flex-direction: column;
  }
`;

const InsightHeadingRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
`;

const MetricRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing03};
  margin-top: ${magma.spaceScale.spacing02};
`;

const MetricText = styled.span`
  color: ${magma.colors.neutral700};
  font-size: ${magma.typeScale.size08.fontSize};
  font-weight: 700;
  line-height: ${magma.typeScale.size08.lineHeight};
`;

const CardDivider = styled.div`
  height: 1px;
  margin: ${magma.spaceScale.spacing04} 0;
  background: ${magma.colors.border};
`;

const ViewAllCluster = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: ${magma.spaceScale.spacing03};
`;

const StudentCard = styled(Card)`
  height: 100%;
  border-color: ${magma.colors.border};
  box-shadow: none;

  > div {
    display: flex;
    min-height: 140px;
    flex-direction: column;
  }
`;

const StudentHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing04};
  margin-bottom: ${magma.spaceScale.spacing03};
`;

const StudentDivider = styled.div`
  height: 1px;
  margin: auto 0 ${magma.spaceScale.spacing04};
  background: ${magma.colors.border};
`;

const StudentFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing03};
`;

const ScoreText = styled.span`
  color: ${magma.colors.neutral700};
  font-size: ${magma.typeScale.size02.fontSize};
  font-weight: 700;
  line-height: ${magma.typeScale.size02.lineHeight};
`;

const StyledAccordion = styled(Accordion)`
  border-top: 1px solid ${magma.colors.border};

  > div {
    border-bottom: 1px solid ${magma.colors.border};
  }

  button {
    padding-right: ${magma.spaceScale.spacing05};
    padding-left: ${magma.spaceScale.spacing05};
    color: ${magma.colors.neutral700};
    font-weight: 500;
  }
`;

const Disclaimer = styled.div`
  display: flex;
  justify-content: center;
  padding-top: ${magma.spaceScale.spacing02};
  text-align: center;

  a {
    font-size: inherit;
    line-height: inherit;
  }
`;
