import type { ChangeEvent } from 'react';
import { useState } from 'react';

import {
  AIButton,
  AIButtonSize,
  AIButtonTextTransform,
  Button,
  ButtonColor,
  ButtonIconPosition,
  ButtonShape,
  ButtonSize,
  ButtonTextTransform,
  ButtonVariant,
  Card,
  CardHeading,
  Heading,
  IconButton,
  Input,
  InputSize,
  Paragraph,
  ProgressBar,
  ProgressBarColor,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableHeaderCellScope,
  TableRow,
  Tag,
  TagColor,
  TagSize,
  TypographyVisualStyle,
  magma,
  styled,
} from 'react-magma-dom';
import {
  AccessTimeIcon,
  AddIcon,
  ArrowBackIcon,
  ArrowForwardIcon,
  AutoAwesomeIcon,
  AutoStoriesIcon,
  CalendarTodayIcon,
  CancelIcon,
  CheckCircleIcon,
  ChecklistIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandMoreIcon,
  FlagIcon,
  FormatSizeIcon,
  HelpIcon,
  ListIcon,
  LogoutIcon,
  MenuBookIcon,
  PrintIcon,
  SchoolIcon,
  SearchIcon,
  SettingsAccessibilityIcon,
  StarIcon,
  ThumbDownAltIcon,
  ThumbUpAltIcon,
  TranslateIcon,
  VideocamIcon,
  VolumeUpIcon,
} from 'react-magma-icons';

import type { SubmissionMetadata } from '../../workshop/types';
import mindTapLogo from './cengage-mindtap-logo.png';
import railBongoIcon from './rail-bongo.png';
import railFlashcardsIcon from './rail-flashcards.png';
import railGlossaryIcon from './rail-glossary.png';
import railNotesIcon from './rail-notes.png';
import railProgressIcon from './rail-progress.png';

export const metadata: SubmissionMetadata = {
  title: 'Student Assistant Concept Check',
  owner: 'Nicole Meza',
  figmaUrl:
    'https://www.figma.com/design/AeKz05nyuXL1n1PPiKQQTy/WebAssign---Consolidation-to-MAST?node-id=1043-14956&t=PoPLYT3iegKVU6h9-4',
  status: 'ready',
};

interface RailIconProps {
  color?: string;
  size?: number;
}

interface RailAssetIconProps extends RailIconProps {
  src: string;
}

function RailAssetIcon({ size = 32, src }: RailAssetIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <image width="32" height="32" preserveAspectRatio="none" href={src} xlinkHref={src} />
    </svg>
  );
}

function MyContentIcon({ size = 32 }: RailIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" fill="url(#my-content-icon-pattern)" />
      <defs>
        <pattern
          id="my-content-icon-pattern"
          patternContentUnits="objectBoundingBox"
          width="1"
          height="1"
        >
          <use xlinkHref="#my-content-icon-image" transform="scale(0.015625)" />
        </pattern>
        <image
          id="my-content-icon-image"
          width="64"
          height="64"
          preserveAspectRatio="none"
          xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAdJJREFUeNrsm89KAlEUxs9Mpi0iwgjyASL6Qy1qYduIoG0vEOG+aFe4tzbRCzSv0DYIlyEGCQUGQrRpo+YfQiUly+kcMaiIqUjF5nwffAzMXO7w/e4998xmDNu2SbNMUi4A0A7A0+4J56zrVb5Y7ECbp06zQ1eh6ZNe3wGdCE+tOa3/UAKBDu7YAM6AXj8DPotr1vjjmWL/awAcAG0QAACgd2XMHiXlOs7eZy+zh1yeucSOsnfYN3IITrDj7GEliy4LvMZeYgelBCKKwr+XZI6YrW2vVSumgpp30iDaIAAAAAAAAAAAAAAAAAAAAAAAAAAAAACok6ebLwvaF7T7ckgjVPzyeYH8tNe3TXFjwZ07wCm8SJ7JmK6WQKP+1LWXOYX/zZh2qVGvk1nLZ9XWfy2fIbOYTKgFINnNyt0tFS7P1YWXzJK92QVyiTOq5tLkn5mngdExMj39rgzdeK5TLZdprryE/9AG5cbbzY5p/WfDUtYBPoRcCSBb9X075r7qdS+ArdikY8D0o482Y1NdBWB4FzdslAAAAAAAAAAA6AVQUpy/IgCiigGcCoAw+0FheMkcFgApdpB9zC4rCF5uZZXMKQM/TqILAAAAAAAA6NWrAAMA8uV4cGiFncgAAAAASUVORK5CYII="
        />
      </defs>
    </svg>
  );
}

function MyNotesIcon(props: RailIconProps) {
  return <RailAssetIcon {...props} src={railNotesIcon} />;
}

function BongoIcon(props: RailIconProps) {
  return <RailAssetIcon {...props} src={railBongoIcon} />;
}

function GlossaryIcon(props: RailIconProps) {
  return <RailAssetIcon {...props} src={railGlossaryIcon} />;
}

function FlashcardsIcon(props: RailIconProps) {
  return <RailAssetIcon {...props} src={railFlashcardsIcon} />;
}

function ProgressIcon(props: RailIconProps) {
  return <RailAssetIcon {...props} src={railProgressIcon} />;
}

const resourceActions = [
  { label: 'Read it', Icon: AutoStoriesIcon },
  { label: 'Watch it', Icon: VideocamIcon },
  { label: 'Master it', Icon: SchoolIcon },
];

const lrnoPageNumbers = [1, 2, 3];

const toolRailItems = [
  { label: 'My Content', Icon: MyContentIcon },
  { label: 'My Notes', Icon: MyNotesIcon },
  { label: 'Bongo', Icon: BongoIcon },
  { label: 'Glossary', Icon: GlossaryIcon },
  { label: 'Flashcards', Icon: FlashcardsIcon },
  { label: 'Progress', Icon: ProgressIcon },
];

const answerInputWidth = magma.spaceScale.spacing11;
const answerDividerWidth = magma.spaceScale.spacing12;
const readItPageParam = 'read-it';
const activityOverviewPageParam = 'activity-overview';

const initialAnswerValues = {
  whole: '',
  numerator: '',
  denominator: '',
};

const correctAnswerValues = {
  whole: '4',
  numerator: '2',
  denominator: '7',
};

const overviewStats = [
  { label: 'Due date (EST)', value: '11/26/2026 @ 11:59 PM', Icon: CalendarTodayIcon },
  { label: 'Time limit', value: '1 hour', Icon: AccessTimeIcon },
  { label: 'Final score (Best)', value: '--', Icon: StarIcon },
  { label: 'Attempts', value: '4', Icon: ChecklistIcon },
  { label: 'Points Possible', value: '10', Icon: AddIcon },
  { label: 'Grading policy', value: 'Counts toward grade', Icon: CheckCircleIcon },
];

const overviewAttemptRows = [
  { attempt: '1', hasStartAction: true },
  { attempt: '2', hasStartAction: false },
  { attempt: '3', hasStartAction: false },
  { attempt: '4', hasStartAction: false },
];

type AnswerField = keyof typeof initialAnswerValues;
type AnswerFeedback = 'idle' | 'incorrect' | 'correct';

export default function SinglePage() {
  if (isReadItPage()) {
    return <ReadItPage />;
  }

  if (isActivityOverviewPage()) {
    return <ActivityOverviewPage />;
  }

  return <QuestionPrototype />;
}

function QuestionPrototype() {
  const [answerValues, setAnswerValues] = useState(initialAnswerValues);
  const [answerFeedback, setAnswerFeedback] = useState<AnswerFeedback>('idle');
  const isCheckAnswerActive =
    answerValues.whole.trim().length > 0 &&
    answerValues.numerator.trim().length > 0 &&
    answerValues.denominator.trim().length > 0;
  const hasAnswerFeedback = answerFeedback !== 'idle';
  const isCorrectAnswer =
    answerValues.whole.trim() === correctAnswerValues.whole &&
    answerValues.numerator.trim() === correctAnswerValues.numerator &&
    answerValues.denominator.trim() === correctAnswerValues.denominator;

  const handleAnswerChange =
    (field: AnswerField) =>
    (event: ChangeEvent<HTMLInputElement>): void => {
      setAnswerFeedback('idle');
      setAnswerValues((currentValues) => ({
        ...currentValues,
        [field]: event.target.value,
      }));
    };

  const handleCheckAnswer = (): void => {
    if (!isCheckAnswerActive) {
      return;
    }

    setAnswerFeedback(isCorrectAnswer ? 'correct' : 'incorrect');
  };

  return (
    <MindTapFrame aria-labelledby="activity-title">
      <ProductHeader>
        <BrandLockup>
          <LogoImage alt="Cengage MindTap" src={mindTapLogo} />
        </BrandLockup>
        <TopActions>
          <AIButton
            leadingIcon={<AutoAwesomeIcon />}
            leftColor={magma.colors.primary500}
            rightColor={magma.colors.success500}
            size={AIButtonSize.small}
            textTransform={AIButtonTextTransform.none}
          >
            Student Assistant
          </AIButton>
          <SearchCue>
            <SearchIcon color={magma.colors.success500} size={18} />
            <span>Search this course</span>
          </SearchCue>
          <IconButton
            aria-label="Help"
            color={ButtonColor.subtle}
            icon={<HelpIcon />}
            shape={ButtonShape.round}
            size={ButtonSize.small}
          />
        </TopActions>
      </ProductHeader>

      <PageColumns>
        <MainColumn>
          <ActivityBar>
            <BackButton
              color={ButtonColor.subtle}
              icon={<ChevronLeftIcon />}
              iconPosition={ButtonIconPosition.left}
              isInverse
              onClick={navigateToActivityOverview}
              size={ButtonSize.small}
              textTransform={ButtonTextTransform.uppercase}
              variant={ButtonVariant.link}
            >
              Back to activity overview
            </BackButton>
            <ActivityDivider />
            <ActivityTitle
              id="activity-title"
              isInverse
              level={2}
              visualStyle={TypographyVisualStyle.heading2XSmall}
            >
              Chapter 02 Concept Check 1: Fractions
            </ActivityTitle>
          </ActivityBar>

          <DetailBar>
            <ActivityDetailsButton
              color={ButtonColor.subtle}
              icon={<ExpandMoreIcon color={magma.colors.primary500} size={20} />}
              iconPosition={ButtonIconPosition.right}
              size={ButtonSize.small}
              textTransform={ButtonTextTransform.uppercase}
              variant={ButtonVariant.link}
            >
              Activity Details
            </ActivityDetailsButton>
          </DetailBar>

          <Workspace className={hasAnswerFeedback ? 'has-feedback' : undefined}>
            <QuestionArea>
              <QuestionPanel>
                <ProgressHeader>
                  <Paragraph noMargins visualStyle={TypographyVisualStyle.bodyMedium}>
                    1 of 3
                  </Paragraph>
                  <Separator aria-hidden="true" />
                  <Paragraph noMargins visualStyle={TypographyVisualStyle.bodyMedium}>
                    1 Point
                  </Paragraph>
                </ProgressHeader>
                <ProgressBar
                  aria-label="Question progress"
                  color={ProgressBarColor.primary}
                  height={8}
                  percentage={25}
                />

                <QuestionText noMargins>
                  Convert the improper fraction to a whole or mixed number. (Enter your answer as a
                  simplified mixed number.)
                </QuestionText>

                <MathWork aria-label="Convert thirty sevenths into a mixed number">
                  <ProblemFraction>
                    <Fraction>
                      <span>30</span>
                      <FractionLine aria-hidden="true" />
                      <span>7</span>
                    </Fraction>
                  </ProblemFraction>

                  <AnswerRow>
                    <AnswerInput>
                      <Input
                        inputSize={InputSize.medium}
                        isLabelVisuallyHidden
                        labelText="Whole number"
                        onChange={handleAnswerChange('whole')}
                        value={answerValues.whole}
                        width={answerInputWidth}
                      />
                    </AnswerInput>
                    <Fraction>
                      <AnswerInput $hasBottomPadding $isStacked>
                        <Input
                          inputSize={InputSize.medium}
                          isLabelVisuallyHidden
                          labelText="Numerator"
                          onChange={handleAnswerChange('numerator')}
                          value={answerValues.numerator}
                          width={answerInputWidth}
                        />
                      </AnswerInput>
                      <AnswerFractionLine aria-hidden="true" />
                      <AnswerInput $isStacked>
                        <Input
                          inputSize={InputSize.medium}
                          isLabelVisuallyHidden
                          labelText="Denominator"
                          onChange={handleAnswerChange('denominator')}
                          value={answerValues.denominator}
                          width={answerInputWidth}
                        />
                      </AnswerInput>
                    </Fraction>
                  </AnswerRow>
                </MathWork>

                <CheckAnswerRow>
                  <Button
                    color={ButtonColor.subtle}
                    disabled={!isCheckAnswerActive}
                    onClick={handleCheckAnswer}
                    size={ButtonSize.medium}
                    textTransform={ButtonTextTransform.uppercase}
                    variant={ButtonVariant.solid}
                  >
                    Check answer
                  </Button>
                </CheckAnswerRow>
              </QuestionPanel>

              <QuestionToolbar aria-label="Question tools">
                <IconButton
                  aria-label="Checklist"
                  color={ButtonColor.subtle}
                  icon={<ChecklistIcon />}
                  size={ButtonSize.small}
                  variant={ButtonVariant.link}
                />
                <IconButton
                  aria-label="Accessibility settings"
                  color={ButtonColor.subtle}
                  icon={<SettingsAccessibilityIcon />}
                  size={ButtonSize.small}
                  variant={ButtonVariant.link}
                />
                <IconButton
                  aria-label="Flag question"
                  color={ButtonColor.subtle}
                  icon={<FlagIcon />}
                  size={ButtonSize.small}
                  variant={ButtonVariant.link}
                />
                <ToolbarSpacer />
                <IconButton
                  aria-label="Collapse tools"
                  color={ButtonColor.subtle}
                  icon={<ChevronLeftIcon />}
                  size={ButtonSize.small}
                  variant={ButtonVariant.link}
                />
              </QuestionToolbar>
            </QuestionArea>

            {answerFeedback === 'correct' ? (
              <CorrectFeedbackCard />
            ) : answerFeedback === 'incorrect' ? (
              <IncorrectFeedbackCard />
            ) : (
              <ResourcesCardPanel />
            )}

            <LrnoPagination />
          </Workspace>
        </MainColumn>

        <ToolRail aria-label="Course tools">
          {toolRailItems.map(({ label, Icon }) => (
            <RailButton key={label} aria-label={label} title={label}>
              <Icon size={32} />
            </RailButton>
          ))}
        </ToolRail>
      </PageColumns>
    </MindTapFrame>
  );
}

function ActivityOverviewPage() {
  return (
    <MindTapFrame aria-labelledby="overview-title">
      <OverviewProductHeader>
        <BrandLockup>
          <LogoImage alt="Cengage MindTap" src={mindTapLogo} />
        </BrandLockup>
        <OverviewTopActions>
          <SearchCue>
            <SearchIcon color={magma.colors.success500} size={18} />
            <span>Search this course</span>
          </SearchCue>
          <IconButton
            aria-label="Help"
            color={ButtonColor.subtle}
            icon={<HelpIcon />}
            shape={ButtonShape.round}
            size={ButtonSize.small}
          />
        </OverviewTopActions>
      </OverviewProductHeader>

      <PageColumns>
        <MainColumn>
          <ActivityBar>
            <BackButton
              color={ButtonColor.subtle}
              icon={<ChevronLeftIcon />}
              iconPosition={ButtonIconPosition.left}
              isInverse
              size={ButtonSize.small}
              textTransform={ButtonTextTransform.uppercase}
              variant={ButtonVariant.link}
            >
              Back to Learning Path
            </BackButton>
            <ActivityDivider />
            <OverviewActivityTitle
              id="overview-title"
              isInverse
              level={1}
              visualStyle={TypographyVisualStyle.heading2XSmall}
            >
              Chapter 02 Concept Check 1: Fractions
            </OverviewActivityTitle>
          </ActivityBar>

          <OverviewBody>
            <OverviewContent>
              <OverviewHeading level={2} visualStyle={TypographyVisualStyle.headingSmall}>
                Activity Overview
              </OverviewHeading>

              <OverviewStatsCard aria-label="Activity details">
                {overviewStats.map(({ Icon, label, value }) => (
                  <OverviewStat key={label}>
                    <Icon color={magma.colors.info500} size={32} />
                    <OverviewStatText>
                      <OverviewStatLabel noMargins>{label}</OverviewStatLabel>
                      <OverviewStatValue noMargins>{value}</OverviewStatValue>
                    </OverviewStatText>
                  </OverviewStat>
                ))}
              </OverviewStatsCard>

              <OverviewTableWrap>
                <OverviewTable aria-label="Attempt overview">
                  <TableHead>
                    <TableRow>
                      <OverviewHeaderCell scope={TableHeaderCellScope.col}>
                        Attempt (of #)
                      </OverviewHeaderCell>
                      <OverviewHeaderCell scope={TableHeaderCellScope.col}>
                        Submitted on
                      </OverviewHeaderCell>
                      <OverviewHeaderCell scope={TableHeaderCellScope.col}>
                        Status
                      </OverviewHeaderCell>
                      <OverviewHeaderCell scope={TableHeaderCellScope.col}>
                        Score
                      </OverviewHeaderCell>
                      <OverviewHeaderCell scope={TableHeaderCellScope.col}>
                        Actions
                      </OverviewHeaderCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {overviewAttemptRows.map(({ attempt, hasStartAction }) => (
                      <TableRow key={attempt}>
                        <OverviewCell>{attempt}</OverviewCell>
                        <OverviewCell>--</OverviewCell>
                        <OverviewCell>--</OverviewCell>
                        <OverviewCell>--</OverviewCell>
                        {hasStartAction ? (
                          <OverviewCell>
                            <OverviewStartButton
                              color={ButtonColor.primary}
                              onClick={navigateToQuestionPage}
                              size={ButtonSize.small}
                              textTransform={ButtonTextTransform.uppercase}
                              variant={ButtonVariant.solid}
                            >
                              Start
                            </OverviewStartButton>
                          </OverviewCell>
                        ) : (
                          <OverviewCell>--</OverviewCell>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </OverviewTable>
              </OverviewTableWrap>
            </OverviewContent>
          </OverviewBody>
        </MainColumn>

        <ToolRail aria-label="Course tools">
          {toolRailItems.map(({ label, Icon }) => (
            <RailButton key={label} aria-label={label} title={label}>
              <Icon size={32} />
            </RailButton>
          ))}
        </ToolRail>
      </PageColumns>
    </MindTapFrame>
  );
}

function LrnoPagination() {
  return (
    <PaginationBar aria-label="Question navigation">
      <LrnoPreviousButton
        aria-label="Previous question"
        color={ButtonColor.subtle}
        icon={<ArrowBackIcon color={magma.colors.primary500} />}
        size={ButtonSize.medium}
      />
      {lrnoPageNumbers.map((pageNumber) => {
        const isSelected = pageNumber === 1;

        return (
          <LrnoPageButton
            key={pageNumber}
            aria-current={isSelected ? 'page' : undefined}
            className={isSelected ? 'is-selected' : undefined}
            color={ButtonColor.subtle}
            size={ButtonSize.medium}
            textTransform={ButtonTextTransform.none}
            variant={ButtonVariant.link}
          >
            {pageNumber}
          </LrnoPageButton>
        );
      })}
      <LrnoNextButton
        color={ButtonColor.primary}
        icon={<ArrowForwardIcon color={magma.colors.neutral100} />}
        iconPosition={ButtonIconPosition.right}
        size={ButtonSize.medium}
        textTransform={ButtonTextTransform.uppercase}
      >
        Next
      </LrnoNextButton>
    </PaginationBar>
  );
}

function ResourcesCardPanel() {
  return (
    <ResourcesCard>
      <ResourcesContent>
        <ResourcesHeading headingLevel={3}>Resources</ResourcesHeading>
        <CompactCardBody>
          <ResourcesRow>
            <ResourceButtonGroup>
              {resourceActions.map(({ label, Icon }) => (
                <IconButton
                  key={label}
                  color={ButtonColor.subtle}
                  icon={<Icon />}
                  iconPosition={ButtonIconPosition.left}
                  onClick={label === 'Read it' ? openReadItPage : undefined}
                  size={ButtonSize.small}
                  textTransform={ButtonTextTransform.none}
                >
                  {label}
                </IconButton>
              ))}
            </ResourceButtonGroup>
            <IconButton
              color={ButtonColor.secondary}
              icon={<AutoAwesomeIcon />}
              iconPosition={ButtonIconPosition.left}
              size={ButtonSize.small}
              textTransform={ButtonTextTransform.none}
            >
              Ask Student assistant
            </IconButton>
          </ResourcesRow>
        </CompactCardBody>
      </ResourcesContent>
    </ResourcesCard>
  );
}

function IncorrectFeedbackCard() {
  return (
    <FeedbackCard aria-live="polite">
      <FeedbackContent>
        <FeedbackQuestionLabel noMargins visualStyle={TypographyVisualStyle.bodyXSmall}>
          Question 1 of 3
        </FeedbackQuestionLabel>

        <FeedbackBody>
          <FeedbackTitleRow>
            <CancelIcon color={magma.colors.danger500} size={20} />
            <FeedbackTitle noMargins visualStyle={TypographyVisualStyle.bodySmall}>
              Hmm, not quite.
            </FeedbackTitle>
          </FeedbackTitleRow>

          <FeedbackCopy noMargins visualStyle={TypographyVisualStyle.bodySmall}>
            Recall that an improper fraction occurs when the numerator is greater than or equal to
            the denominator.
          </FeedbackCopy>

          <FeedbackCopy noMargins visualStyle={TypographyVisualStyle.bodySmall}>
            To convert an improper fraction to a mixed number first divide the numerator by the
            denominator.
          </FeedbackCopy>

          <FeedbackCopy noMargins visualStyle={TypographyVisualStyle.bodySmall}>
            If there is no remainder, the improper fraction becomes a whole number. If there is a
            remainder, then a mixed number will result in the following form where the divisor of the
            mixed number will be the denominator from the original improper fraction.
          </FeedbackCopy>

          <MixedNumberExample aria-label="Mixed number form">
            <span>whole number</span>
            <ExampleFraction>
              <span>remainder</span>
              <ExampleFractionLine aria-hidden="true" />
              <span>divisor</span>
            </ExampleFraction>
          </MixedNumberExample>

          <FeedbackCitationTag
            color={TagColor.default}
            icon={<MenuBookIcon />}
            labelText="Chapter 2. Fractions plus 1"
            size={TagSize.small}
          >
            Chapter 2. Fractions +1
          </FeedbackCitationTag>
        </FeedbackBody>

        <FeedbackDivider />

        <FeedbackFooter>
          <FeedbackRating aria-label="Rate this response">
            <IconButton
              aria-label="Helpful response"
              color={ButtonColor.subtle}
              icon={<ThumbUpAltIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
            <IconButton
              aria-label="Not helpful response"
              color={ButtonColor.subtle}
              icon={<ThumbDownAltIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
          </FeedbackRating>

          <FeedbackActions>
            <ResourceButtonGroup>
              {resourceActions.map(({ label, Icon }) => (
                <IconButton
                  key={label}
                  color={ButtonColor.subtle}
                  icon={<Icon />}
                  iconPosition={ButtonIconPosition.left}
                  onClick={label === 'Read it' ? openReadItPage : undefined}
                  size={ButtonSize.small}
                  textTransform={ButtonTextTransform.none}
                >
                  {label}
                </IconButton>
              ))}
            </ResourceButtonGroup>
            <IconButton
              color={ButtonColor.secondary}
              icon={<AutoAwesomeIcon />}
              iconPosition={ButtonIconPosition.left}
              size={ButtonSize.small}
              textTransform={ButtonTextTransform.none}
            >
              Ask Student assistant
            </IconButton>
          </FeedbackActions>
        </FeedbackFooter>
      </FeedbackContent>
    </FeedbackCard>
  );
}

function CorrectFeedbackCard() {
  return (
    <FeedbackCard aria-live="polite">
      <FeedbackContent>
        <FeedbackQuestionLabel noMargins visualStyle={TypographyVisualStyle.bodyXSmall}>
          Question 1 of 3
        </FeedbackQuestionLabel>

        <FeedbackBody>
          <FeedbackTitleRow>
            <CheckCircleIcon color={magma.colors.success500} size={20} />
            <FeedbackTitle noMargins visualStyle={TypographyVisualStyle.bodySmall}>
              Yes, That's right!
            </FeedbackTitle>
          </FeedbackTitleRow>

          <FeedbackCopy noMargins visualStyle={TypographyVisualStyle.bodySmall}>
            You correctly converted the improper fraction to a mixed number.
          </FeedbackCopy>

          <FeedbackCitationTag
            color={TagColor.default}
            icon={<MenuBookIcon />}
            labelText="Chapter 2. Fractions plus 1"
            size={TagSize.small}
          >
            Chapter 2. Fractions +1
          </FeedbackCitationTag>
        </FeedbackBody>

        <FeedbackDivider />

        <FeedbackFooter>
          <FeedbackRating aria-label="Rate this response">
            <IconButton
              aria-label="Helpful response"
              color={ButtonColor.subtle}
              icon={<ThumbUpAltIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
            <IconButton
              aria-label="Not helpful response"
              color={ButtonColor.subtle}
              icon={<ThumbDownAltIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
          </FeedbackRating>

          <FeedbackActions>
            <ResourceButtonGroup>
              {resourceActions.map(({ label, Icon }) => (
                <IconButton
                  key={label}
                  color={ButtonColor.subtle}
                  icon={<Icon />}
                  iconPosition={ButtonIconPosition.left}
                  onClick={label === 'Read it' ? openReadItPage : undefined}
                  size={ButtonSize.small}
                  textTransform={ButtonTextTransform.none}
                >
                  {label}
                </IconButton>
              ))}
            </ResourceButtonGroup>
            <IconButton
              color={ButtonColor.secondary}
              icon={<AutoAwesomeIcon />}
              iconPosition={ButtonIconPosition.left}
              size={ButtonSize.small}
              textTransform={ButtonTextTransform.none}
            >
              Ask Student assistant
            </IconButton>
          </FeedbackActions>
        </FeedbackFooter>
      </FeedbackContent>
    </FeedbackCard>
  );
}

function ReadItPage() {
  return (
    <ReaderFrame aria-label="Chapter 2 Fractions reader">
      <ReaderNavigation aria-label="Reader navigation">
        <ReaderNavButton aria-label="Expand navigation" title="Expand navigation">
          <ChevronRightIcon color={magma.colors.tertiary500} size={20} />
          <ChevronRightIcon color={magma.colors.tertiary500} size={20} />
        </ReaderNavButton>
        <ReaderNavButton aria-label="Sign out" title="Sign out">
          <LogoutIcon color={magma.colors.tertiary500} size={20} />
        </ReaderNavButton>
      </ReaderNavigation>

      <ReaderApp>
        <ReaderHeader>
          <BrandLockup>
            <LogoImage alt="Cengage MindTap" src={mindTapLogo} />
          </BrandLockup>
          <TopActions>
            <SearchCue>
              <SearchIcon color={magma.colors.success500} size={18} />
              <span>Search this course</span>
            </SearchCue>
            <IconButton
              aria-label="Help"
              color={ButtonColor.subtle}
              icon={<HelpIcon />}
              shape={ButtonShape.round}
              size={ButtonSize.small}
            />
          </TopActions>
        </ReaderHeader>

        <ReaderChapterBar>
          <ReaderChapterTitle noMargins visualStyle={TypographyVisualStyle.bodyMedium}>
            Chapter 2: Fractions
          </ReaderChapterTitle>
          <IconButton
            aria-label="Close reader"
            color={ButtonColor.subtle}
            icon={<CloseIcon />}
            size={ButtonSize.small}
            variant={ButtonVariant.link}
          />
        </ReaderChapterBar>

        <ReaderToolbar aria-label="Reader tools">
          <IconButton
            aria-label="Table of contents"
            color={ButtonColor.subtle}
            icon={<ListIcon />}
            size={ButtonSize.small}
            variant={ButtonVariant.link}
          />
          <ReaderToolbarActions>
            <IconButton
              aria-label="Read aloud"
              color={ButtonColor.subtle}
              icon={<VolumeUpIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
            <IconButton
              aria-label="Translate"
              color={ButtonColor.subtle}
              icon={<TranslateIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
            <IconButton
              aria-label="Text size"
              color={ButtonColor.subtle}
              icon={<FormatSizeIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
            <IconButton
              aria-label="Bookmark"
              color={ButtonColor.subtle}
              icon={<MenuBookIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
            <IconButton
              aria-label="Print"
              color={ButtonColor.subtle}
              icon={<PrintIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
            <IconButton
              aria-label="Reader help"
              color={ButtonColor.subtle}
              icon={<HelpIcon />}
              size={ButtonSize.small}
              variant={ButtonVariant.link}
            />
          </ReaderToolbarActions>
        </ReaderToolbar>

        <ReaderBody>
          <ReaderPageTurn aria-label="Previous reader page">
            <ChevronLeftIcon color={magma.colors.neutral700} size={44} />
          </ReaderPageTurn>

          <ReaderSection>
            <ReaderTitleRow>
              <ReaderSectionLabel noMargins>Section I</ReaderSectionLabel>
              <ReaderHeading level={1} visualStyle={TypographyVisualStyle.headingMedium}>
                Understanding and Working with Fractions
              </ReaderHeading>
            </ReaderTitleRow>
            <ReaderArticle>
              <p>
                <ReaderLeadText>Fractions</ReaderLeadText> are a mathematical way of expressing a
                part of a whole thing. The word fraction comes from a Latin word meaning
                &ldquo;break.&rdquo; Fractions result from breaking a unit into a number of equal
                parts. This concept is used quite commonly in business. We may look at sales for the
                year or reduce prices by for a sale. A new production machine in your company may be
                times faster than the old one, or you might want to cut yards of fabric from a roll
                of material.
              </p>
              <p>
                Just like whole numbers, fractions can be added, subtracted, multiplied, divided,
                and even combined with whole numbers. This chapter introduces you to the various
                types of fractions and shows you how they are used in the business world.
              </p>
            </ReaderArticle>
          </ReaderSection>

          <ReaderPageTurn aria-label="Next reader page">
            <ChevronRightIcon color={magma.colors.neutral700} size={44} />
          </ReaderPageTurn>
        </ReaderBody>

        <ReaderProgressFooter aria-label="Reader progress">
          <ReaderProgressTrack>
            <ReaderProgressFill />
            <ReaderProgressDot />
          </ReaderProgressTrack>
        </ReaderProgressFooter>
      </ReaderApp>

      <ToolRail aria-label="Course tools">
        {toolRailItems.map(({ label, Icon }) => (
          <RailButton key={label} aria-label={label} title={label}>
            <Icon size={32} />
          </RailButton>
        ))}
      </ToolRail>
    </ReaderFrame>
  );
}

function isReadItPage(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  return new URLSearchParams(window.location.search).get('page') === readItPageParam;
}

function isActivityOverviewPage(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  return new URLSearchParams(window.location.search).get('page') === activityOverviewPageParam;
}

function openReadItPage(): void {
  if (typeof window === 'undefined') {
    return;
  }

  const readItUrl = new URL(window.location.href);
  readItUrl.searchParams.set('page', readItPageParam);
  window.open(readItUrl.toString(), '_blank', 'noopener,noreferrer');
}

function navigateToActivityOverview(): void {
  if (typeof window === 'undefined') {
    return;
  }

  const overviewUrl = new URL(window.location.href);
  overviewUrl.searchParams.set('page', activityOverviewPageParam);
  window.location.assign(overviewUrl.toString());
}

function navigateToQuestionPage(): void {
  if (typeof window === 'undefined') {
    return;
  }

  const questionUrl = new URL(window.location.href);
  questionUrl.searchParams.delete('page');
  window.location.assign(questionUrl.toString());
}

const ReaderFrame = styled.main`
  display: grid;
  min-height: 100vh;
  grid-template-columns: ${magma.spaceScale.spacing12} minmax(0, 1fr) 40px;
  overflow: hidden;
  background: ${magma.colors.neutral100};
  color: ${magma.colors.neutral700};
  font-family: ${magma.bodyFont};

  @media (max-width: ${magma.breakpoints.medium}px) {
    grid-template-columns: minmax(0, 1fr);
    overflow: auto;
  }
`;

const ReaderNavigation = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${magma.colors.primary700};

  @media (max-width: ${magma.breakpoints.medium}px) {
    display: none;
  }
`;

const ReaderNavButton = styled.button`
  display: inline-flex;
  width: 100%;
  min-height: ${magma.spaceScale.spacing12};
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-bottom: 1px solid ${magma.colors.primary400};
  background: ${magma.colors.primary600};
  color: ${magma.colors.tertiary500};
  cursor: pointer;

  svg + svg {
    margin-left: -${magma.spaceScale.spacing04};
  }
`;

const ReaderApp = styled.div`
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
`;

const ReaderHeader = styled.header`
  display: flex;
  min-height: 43px;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing04};
  padding: 0 ${magma.spaceScale.spacing03};
  border-bottom: 1px solid ${magma.colors.border};
  background: ${magma.colors.neutral100};

  @media (max-width: ${magma.breakpoints.medium}px) {
    align-items: flex-start;
    flex-direction: column;
    padding: ${magma.spaceScale.spacing03};
  }
`;

const ReaderChapterBar = styled.div`
  display: flex;
  min-height: 42px;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${magma.spaceScale.spacing05};
  border-bottom: 1px solid ${magma.colors.border};
  background: ${magma.colors.neutral200};
`;

const ReaderChapterTitle = styled(Paragraph)`
  color: ${magma.colors.neutral700};
`;

const ReaderToolbar = styled.div`
  display: flex;
  min-height: 42px;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${magma.spaceScale.spacing05};
  border-bottom: 1px solid ${magma.colors.border};
  background: ${magma.colors.neutral100};
`;

const ReaderToolbarActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
`;

const ReaderBody = styled.section`
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: 70px minmax(0, 1fr) 70px;
  align-items: center;
  gap: ${magma.spaceScale.spacing14};
  min-height: 0;
  background: ${magma.colors.neutral100};

  @media (max-width: ${magma.breakpoints.large}px) {
    gap: ${magma.spaceScale.spacing06};
  }

  @media (max-width: ${magma.breakpoints.medium}px) {
    grid-template-columns: minmax(0, 1fr);
    padding: ${magma.spaceScale.spacing06};
  }
`;

const ReaderPageTurn = styled.button`
  display: inline-grid;
  width: 70px;
  height: 70px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 0 ${magma.borderRadius} ${magma.borderRadius} 0;
  background: ${magma.colors.neutral200};
  cursor: pointer;

  &:last-of-type {
    border-radius: ${magma.borderRadius};
  }

  @media (max-width: ${magma.breakpoints.medium}px) {
    display: none;
  }
`;

const ReaderSection = styled.article`
  width: min(100%, 800px);
  align-self: start;
  justify-self: center;
  padding: ${magma.spaceScale.spacing08} ${magma.spaceScale.spacing03};
`;

const ReaderTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing05};
  margin-bottom: ${magma.spaceScale.spacing05};

  @media (max-width: ${magma.breakpoints.medium}px) {
    align-items: flex-start;
    flex-direction: column;
    gap: ${magma.spaceScale.spacing02};
  }
`;

const ReaderSectionLabel = styled(Paragraph)`
  && {
    color: ${magma.colors.neutral500};
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size06.lineHeight};
    white-space: nowrap;
  }
`;

const ReaderHeading = styled(Heading)`
  && {
    margin: 0;
    color: ${magma.colors.primary600};
    font-size: 22px;
    font-weight: 400;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size06.lineHeight};
  }
`;

const ReaderArticle = styled.div`
  color: ${magma.colors.neutral700};
  font-family: ${magma.bodyNarrativeFont};
  font-size: ${magma.typeScale.size03.fontSize};
  line-height: ${magma.typeScale.size03.lineHeight};

  p {
    margin: 0 0 ${magma.spaceScale.spacing04};
  }
`;

const ReaderLeadText = styled.span`
  color: ${magma.colors.primary500};
`;

const ReaderProgressFooter = styled.footer`
  padding: ${magma.spaceScale.spacing03};
  border-top: 1px solid ${magma.colors.border};
  background: ${magma.colors.neutral100};
`;

const ReaderProgressTrack = styled.div`
  display: flex;
  height: 5px;
  align-items: center;
  overflow: hidden;
  border-radius: 9999px;
  background: ${magma.colors.neutral200};
  box-shadow: inset 0 0 2px rgba(0, 0, 0, 0.35);
`;

const ReaderProgressFill = styled.span`
  width: 79px;
  height: 5px;
  border-radius: 9999px 0 0 9999px;
  background: ${magma.colors.info600};
`;

const ReaderProgressDot = styled.span`
  width: ${magma.spaceScale.spacing03};
  height: ${magma.spaceScale.spacing03};
  flex: 0 0 auto;
  border-radius: 50%;
  background: ${magma.colors.info600};
`;

const MindTapFrame = styled.main`
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  border: 1px solid ${magma.colors.border};
  border-radius: 0;
  background: ${magma.colors.neutral100};
  color: ${magma.colors.neutral700};
  font-family: ${magma.bodyFont};

  @media (max-width: ${magma.breakpoints.medium}px) {
    min-height: auto;
  }
`;

const ProductHeader = styled.header`
  display: flex;
  min-height: calc(${magma.spaceScale.spacing09} + ${magma.spaceScale.spacing02});
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing04};
  padding: 0 ${magma.spaceScale.spacing03};
  border-bottom: 1px solid ${magma.colors.border};
  background: ${magma.colors.neutral100};

  @media (max-width: ${magma.breakpoints.medium}px) {
    align-items: flex-start;
    flex-direction: column;
    padding: ${magma.spaceScale.spacing03};
  }
`;

const BrandLockup = styled.div`
  display: inline-flex;
  align-items: center;
  min-width: 0;
`;

const LogoImage = styled.img`
  display: block;
  width: 182px;
  max-width: 100%;
  height: auto;
`;

const TopActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing06};

  @media (max-width: ${magma.breakpoints.small}px) {
    flex-wrap: wrap;
    gap: ${magma.spaceScale.spacing03};
  }
`;

const SearchCue = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
  color: ${magma.colors.neutral500};
  font-size: ${magma.typeScale.size02.fontSize};
  line-height: ${magma.typeScale.size02.lineHeight};
`;

const OverviewProductHeader = styled(ProductHeader)`
  min-height: calc(${magma.spaceScale.spacing09} + ${magma.spaceScale.spacing02});
`;

const OverviewTopActions = styled(TopActions)`
  gap: ${magma.spaceScale.spacing05};
`;

const PageColumns = styled.div`
  display: grid;
  min-height: calc(
    100vh - (${magma.spaceScale.spacing09} + ${magma.spaceScale.spacing02})
  );
  grid-template-columns: minmax(0, 1fr) 40px;

  @media (max-width: ${magma.breakpoints.medium}px) {
    min-height: auto;
    grid-template-columns: minmax(0, 1fr);
  }
`;

const MainColumn = styled.div`
  min-width: 0;
  background: ${magma.colors.neutral100};
`;

const ActivityBar = styled.section`
  display: flex;
  height: calc(${magma.spaceScale.spacing08} + ${magma.spaceScale.spacing02});
  align-items: center;
  justify-content: flex-start;
  gap: ${magma.spaceScale.spacing03};
  background: ${magma.colors.primary600};
  color: ${magma.colors.neutral100};

  h2 {
    margin: 0;
    color: ${magma.colors.neutral100};
    font-size: ${magma.typeScale.size03.fontSize};
    line-height: ${magma.typeScale.size03.lineHeight};
  }

  @media (max-width: ${magma.breakpoints.medium}px) {
    height: auto;
    align-items: flex-start;
    flex-direction: column;
    padding: ${magma.spaceScale.spacing02} ${magma.spaceScale.spacing03};
  }
`;

const BackButton = styled(IconButton)`
  min-height: 30px;
  color: ${magma.colors.tertiary500};
`;

const ActivityDivider = styled.span`
  width: 1px;
  align-self: stretch;
  background: ${magma.colors.primary300};

  @media (max-width: ${magma.breakpoints.medium}px) {
    display: none;
  }
`;

const ActivityTitle = styled(Heading)`
  && {
    margin: 0;
    border: 0;
    color: ${magma.colors.neutral100};
    font-size: ${magma.typeScale.size03.fontSize};
    font-weight: 400;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size03.lineHeight};
    text-transform: none;
  }
`;

const OverviewActivityTitle = styled(ActivityTitle)`
  && {
    font-weight: 500;
  }
`;

const DetailBar = styled.div`
  display: flex;
  height: calc(${magma.spaceScale.spacing09} + ${magma.spaceScale.spacing02});
  align-items: center;
  justify-content: flex-end;
  padding: 0 ${magma.spaceScale.spacing05};
  border-bottom: 1px solid ${magma.colors.border};
`;

const ActivityDetailsButton = styled(IconButton)`
  && {
    height: calc(${magma.spaceScale.spacing07} + ${magma.spaceScale.spacing02});
    min-height: calc(${magma.spaceScale.spacing07} + ${magma.spaceScale.spacing02});
    padding: calc(${magma.spaceScale.spacing03} - ${magma.spaceScale.spacing01})
      ${magma.spaceScale.spacing03};
    border-radius: ${magma.borderRadius};
    color: ${magma.colors.primary500};
    font-size: ${magma.typeScale.size01.fontSize};
    font-weight: 500;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size01.lineHeight};
  }

  &&:hover,
  &&:focus {
    color: ${magma.colors.primary600};
  }

  span {
    gap: ${magma.spaceScale.spacing02};
    padding: 0;
  }
`;

const Workspace = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${magma.spaceScale.spacing05};
  max-width: ${magma.breakpoints.large}px;
  margin: 0 auto;
  padding: ${magma.spaceScale.spacing04} 0 ${magma.spaceScale.spacing10};

  &.has-feedback {
    max-width: ${magma.breakpoints.large}px;
  }

  @media (max-width: ${magma.breakpoints.large}px) {
    max-width: none;
    padding: ${magma.spaceScale.spacing04};
  }
`;

const OverviewBody = styled.section`
  display: flex;
  min-height: calc(
    100vh - (${magma.spaceScale.spacing09} + ${magma.spaceScale.spacing02}) -
      (${magma.spaceScale.spacing08} + ${magma.spaceScale.spacing02})
  );
  justify-content: center;
  padding: calc(
      ${magma.spaceScale.spacing13} + ${magma.spaceScale.spacing05} +
        ${magma.spaceScale.spacing01}
    )
    ${magma.spaceScale.spacing06} ${magma.spaceScale.spacing12};

  @media (max-width: ${magma.breakpoints.medium}px) {
    min-height: auto;
    padding: ${magma.spaceScale.spacing08} ${magma.spaceScale.spacing04};
  }
`;

const OverviewContent = styled.div`
  display: flex;
  width: 100%;
  max-width: ${magma.breakpoints.large}px;
  flex-direction: column;
  align-items: center;
`;

const OverviewHeading = styled(Heading)`
  && {
    margin: 0 0 ${magma.spaceScale.spacing05};
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size05.fontSize};
    font-weight: 600;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size05.lineHeight};
    text-align: center;
  }
`;

const OverviewStatsCard = styled(Card)`
  &&& {
    display: flex;
    max-width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: ${magma.spaceScale.spacing05};
    margin-bottom: ${magma.spaceScale.spacing10};
    padding: ${magma.spaceScale.spacing05};
    border-color: ${magma.colors.neutral300};
    border-radius: ${magma.borderRadius};
    background: ${magma.colors.neutral100};
    box-shadow: none;
  }
`;

const OverviewStat = styled.div`
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: ${magma.spaceScale.spacing03};

  &:not(:last-child) {
    padding-right: ${magma.spaceScale.spacing05};
    border-right: 1px solid ${magma.colors.neutral300};
  }

  @media (max-width: ${magma.breakpoints.medium}px) {
    width: 100%;
    padding-right: 0;
    border-right: 0;
  }
`;

const OverviewStatText = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
`;

const OverviewStatLabel = styled(Paragraph)`
  && {
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size01.fontSize};
    font-weight: 400;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size01.lineHeight};
  }
`;

const OverviewStatValue = styled(Paragraph)`
  && {
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size01.fontSize};
    font-weight: 600;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size01.lineHeight};
    white-space: nowrap;
  }
`;

const OverviewTableWrap = styled.div`
  width: min(100%, calc(${magma.breakpoints.medium}px + ${magma.spaceScale.spacing03}));
  overflow-x: auto;
`;

const OverviewTable = styled(Table)`
  && {
    width: 100%;
    min-width: calc(${magma.breakpoints.medium}px + ${magma.spaceScale.spacing03});
    border-collapse: collapse;
    background: ${magma.colors.neutral100};
    color: ${magma.colors.neutral700};
    table-layout: fixed;
  }
`;

const OverviewHeaderCell = styled(TableHeaderCell)`
  &&& {
    height: calc(${magma.spaceScale.spacing09} + ${magma.spaceScale.spacing03});
    padding: 0 ${magma.spaceScale.spacing04};
    border-bottom: ${magma.spaceScale.spacing01} solid ${magma.colors.neutral300};
    border-radius: 0;
    background: ${magma.colors.neutral200};
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size02.fontSize};
    font-weight: 600;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size02.lineHeight};
    text-align: left;
  }
`;

const OverviewCell = styled(TableCell)`
  && {
    height: calc(${magma.spaceScale.spacing09} + ${magma.spaceScale.spacing03});
    padding: 0 ${magma.spaceScale.spacing04};
    border-bottom: 1px solid ${magma.colors.neutral300};
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size02.fontSize};
    font-weight: 400;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size02.lineHeight};
    vertical-align: middle;
  }
`;

const OverviewStartButton = styled(Button)`
  && {
    width: 100%;
    min-width: 100%;
  }

  span {
    width: 100%;
    justify-content: center;
  }
`;

const QuestionArea = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 40px;
  gap: ${magma.spaceScale.spacing04};

  @media (max-width: ${magma.breakpoints.small}px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const QuestionPanel = styled.section`
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: ${magma.spaceScale.spacing04};
`;

const ProgressHeader = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing03};
`;

const Separator = styled.span`
  width: 1px;
  height: ${magma.spaceScale.spacing05};
  background: ${magma.colors.border};
`;

const QuestionText = styled(Paragraph)`
  color: ${magma.colors.neutral700};
  line-height: 30px;
`;

const MathWork = styled.div`
  display: grid;
  width: min(100%, 260px);
  grid-template-columns: 80px 120px;
  row-gap: ${magma.spaceScale.spacing06};
  align-items: center;
  margin-top: ${magma.spaceScale.spacing04};
  margin-left: ${magma.spaceScale.spacing08};

  @media (max-width: ${magma.breakpoints.small}px) {
    margin-left: 0;
  }
`;

const ProblemFraction = styled.div`
  grid-column: 2;
  justify-self: center;
`;

const Fraction = styled.div`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
  color: ${magma.colors.neutral700};
  font-size: ${magma.typeScale.size03.fontSize};
  line-height: ${magma.typeScale.size03.lineHeight};
`;

const FractionLine = styled.span`
  display: block;
  width: 100%;
  min-width: ${magma.spaceScale.spacing05};
  height: 1px;
  background: ${magma.colors.neutral700};
`;

const AnswerFractionLine = styled(FractionLine)`
  width: ${answerDividerWidth};
  min-width: ${answerDividerWidth};
`;

const AnswerRow = styled.div`
  display: contents;
`;

interface AnswerInputContainerProps {
  $hasBottomPadding?: boolean;
  $isStacked?: boolean;
}

const AnswerInput = styled.div<AnswerInputContainerProps>`
  padding-bottom: ${({ $hasBottomPadding }) =>
    $hasBottomPadding ? magma.spaceScale.spacing03 : 0};
  padding-left: ${({ $isStacked }) => ($isStacked ? magma.spaceScale.spacing03 : 0)};

  && input {
    height: ${magma.spaceScale.spacing08};
    padding-right: ${magma.spaceScale.spacing02};
    padding-left: ${magma.spaceScale.spacing02};
    text-align: center;
  }
`;

const CheckAnswerRow = styled.div`
  display: flex;
  justify-content: flex-end;
  padding-top: ${magma.spaceScale.spacing02};
`;

const QuestionToolbar = styled.aside`
  display: flex;
  min-height: 232px;
  flex-direction: column;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
  padding: ${magma.spaceScale.spacing03} 0;
  background: ${magma.colors.neutral200};

  @media (max-width: ${magma.breakpoints.small}px) {
    min-height: auto;
    flex-direction: row;
    justify-content: center;
  }
`;

const ToolbarSpacer = styled.span`
  flex: 1 1 auto;

  @media (max-width: ${magma.breakpoints.small}px) {
    display: none;
  }
`;

const ResourcesCard = styled(Card)`
  width: 100%;
  border-color: ${magma.colors.border};
  box-shadow: none;
`;

const ResourcesContent = styled.div`
  padding: ${magma.spaceScale.spacing06};
`;

const ResourcesHeading = styled(CardHeading)`
  && {
    margin: 0;
    padding: 0 0 ${magma.spaceScale.spacing06};
    font-size: ${magma.typeScale.size02.fontSize};
    font-weight: 500;
    letter-spacing: ${magma.typeScale.size02.letterSpacing};
    line-height: ${magma.typeScale.size02.lineHeight};
  }
`;

const CompactCardBody = styled.div`
  padding: 0;
  font-family: ${magma.bodyFont};
`;

const ResourcesRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing04};

  @media (max-width: ${magma.breakpoints.medium}px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const ResourceButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${magma.spaceScale.spacing02};
`;

const FeedbackCard = styled(Card)`
  width: 100%;
  border-color: ${magma.colors.border};
  box-shadow: none;
`;

const FeedbackContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${magma.spaceScale.spacing05};
  padding: ${magma.spaceScale.spacing06};
`;

const FeedbackQuestionLabel = styled(Paragraph)`
  color: ${magma.colors.neutral700};
`;

const FeedbackBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${magma.spaceScale.spacing05};
`;

const FeedbackTitleRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing03};
`;

const FeedbackTitle = styled(Paragraph)`
  && {
    color: ${magma.colors.neutral700};
    font-weight: 500;
  }
`;

const FeedbackCopy = styled(Paragraph)`
  color: ${magma.colors.neutral700};
`;

const FeedbackCitationTag = styled(Tag)`
  align-self: flex-start;
  width: 179px;
  max-width: 100%;
`;

const MixedNumberExample = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${magma.spaceScale.spacing04};
  width: 100%;
  padding: ${magma.spaceScale.spacing04} ${magma.spaceScale.spacing05};
  border-radius: ${magma.borderRadius};
  background: ${magma.colors.neutral200};
  color: ${magma.colors.neutral700};
  font-size: ${magma.typeScale.size02.fontSize};
  letter-spacing: ${magma.typeScale.size02.letterSpacing};
  line-height: ${magma.typeScale.size02.lineHeight};

  @media (max-width: ${magma.breakpoints.small}px) {
    flex-wrap: wrap;
  }
`;

const ExampleFraction = styled.div`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
`;

const ExampleFractionLine = styled(FractionLine)`
  width: ${magma.spaceScale.spacing12};
  min-width: ${magma.spaceScale.spacing12};
  margin: ${magma.spaceScale.spacing01} 0;
  background: ${magma.colors.neutral500};
`;

const FeedbackDivider = styled.hr`
  width: 100%;
  margin: 0;
  border: 0;
  border-top: 1px solid ${magma.colors.border};
`;

const FeedbackFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing05};

  @media (max-width: ${magma.breakpoints.medium}px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const FeedbackRating = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
`;

const FeedbackActions = styled.div`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: space-between;
  gap: ${magma.spaceScale.spacing04};

  @media (max-width: ${magma.breakpoints.medium}px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const PaginationBar = styled.nav`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${magma.spaceScale.spacing01};
  width: 100%;
  overflow-x: auto;
`;

const LrnoPreviousButton = styled(IconButton)`
  && {
    width: ${magma.spaceScale.spacing09};
    min-width: ${magma.spaceScale.spacing09};
    height: ${magma.spaceScale.spacing09};
    padding: 0;
    border: 1px solid ${magma.colors.primary300};
    border-radius: ${magma.borderRadius};
    background: ${magma.colors.neutral100};
    box-shadow: none;
    color: ${magma.colors.primary500};
  }

  &&:hover,
  &&:focus {
    background: ${magma.colors.primary100};
    color: ${magma.colors.primary500};
  }

  span {
    padding: 0;
  }
`;

const LrnoPageButton = styled(Button)`
  && {
    position: relative;
    width: ${magma.spaceScale.spacing09};
    min-width: ${magma.spaceScale.spacing09};
    height: ${magma.spaceScale.spacing09};
    padding: 0;
    border: 0;
    border-bottom: ${magma.spaceScale.spacing01} solid transparent;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    color: ${magma.colors.neutral700};
    font-size: ${magma.typeScale.size03.fontSize};
    font-weight: 500;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size03.lineHeight};
    text-decoration: none;
  }

  &&:hover,
  &&:focus {
    background: ${magma.colors.primary100};
    color: ${magma.colors.neutral700};
    text-decoration: none;
  }

  span {
    padding: 0;
  }

  &.is-selected {
    background: ${magma.colors.primary100};
    border-bottom-color: ${magma.colors.primary500};
  }

  &.is-selected::after {
    position: absolute;
    right: calc(50% - (${magma.spaceScale.spacing03} - ${magma.spaceScale.spacing01}) / 2);
    bottom: calc(-1 * (${magma.spaceScale.spacing03} - ${magma.spaceScale.spacing01}) / 2);
    width: calc(${magma.spaceScale.spacing03} - ${magma.spaceScale.spacing01});
    height: calc(${magma.spaceScale.spacing03} - ${magma.spaceScale.spacing01});
    transform: rotate(45deg);
    background: ${magma.colors.primary500};
    content: '';
  }
`;

const LrnoNextButton = styled(IconButton)`
  && {
    min-width: calc(${magma.spaceScale.spacing09} * 2 + ${magma.spaceScale.spacing01});
    height: ${magma.spaceScale.spacing09};
    padding: ${magma.spaceScale.spacing03};
    border: 0;
    border-radius: ${magma.borderRadius};
    background: ${magma.colors.primary500};
    box-shadow: none;
    color: ${magma.colors.neutral100};
    font-size: ${magma.typeScale.size03.fontSize};
    font-weight: 500;
    letter-spacing: 0;
    line-height: ${magma.typeScale.size03.lineHeight};
  }

  &&:hover,
  &&:focus {
    background: ${magma.colors.primary600};
    color: ${magma.colors.neutral100};
  }

  span {
    gap: ${magma.spaceScale.spacing03};
    padding: 0;
  }
`;

const ToolRail = styled.aside`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${magma.spaceScale.spacing04};
  padding: ${magma.spaceScale.spacing05} ${magma.spaceScale.spacing02};
  background: ${magma.colors.neutral600};

  @media (max-width: ${magma.breakpoints.medium}px) {
    flex-direction: row;
    justify-content: center;
  }
`;

const RailButton = styled.button`
  display: inline-grid;
  width: ${magma.iconSizes.large}px;
  height: ${magma.iconSizes.large}px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: ${magma.colors.tertiary500};
`;
