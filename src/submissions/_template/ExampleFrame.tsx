import {
  Badge,
  BadgeColor,
  Button,
  ButtonColor,
  ButtonTextTransform,
  Card,
  CardBody,
  CardHeading,
  Paragraph,
  TypographyVisualStyle,
} from 'react-magma-dom';

import type { SubmissionMetadata } from '../../workshop/types';

export const metadata: SubmissionMetadata = {
  title: 'Example Frame',
  owner: 'Your Name',
  figmaUrl: 'https://www.figma.com/files/team',
  status: 'draft',
  isTemplate: true,
};

export default function ExampleFrame() {
  return (
    <Card>
      <CardHeading headingLevel={3}>Example Frame</CardHeading>
      <CardBody>
        <div className="template-frame">
          <Badge color={BadgeColor.secondary}>Template</Badge>
          <Paragraph visualStyle={TypographyVisualStyle.bodyLarge}>
            Copy this file into your own folder, remove the template flag, and
            replace this content with the selected Figma frame.
          </Paragraph>
          <div className="template-frame__actions">
            <Button color={ButtonColor.primary} textTransform={ButtonTextTransform.none}>
              Primary action
            </Button>
            <Button color={ButtonColor.secondary} textTransform={ButtonTextTransform.none}>
              Secondary
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
