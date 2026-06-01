import {
  Badge,
  BadgeColor,
  Button,
  ButtonColor,
  ButtonTextTransform,
  Card,
  CardBody,
  CardHeading,
  Grid,
  GridItem,
  Heading,
  Hyperlink,
  Paragraph,
  TypographyVisualStyle,
} from 'react-magma-dom';

import { submissions } from './workshop/submissions';
import { figmaWorkshopUrl, workshopSteps } from './workshop/workshopPlan';

export function App() {
  return (
    <div className="app-shell">
      <header className="workshop-header">
        <div className="content-container">
          <div className="workshop-header__content">
            <div>
              <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                Figma MCP + React Magma + Codex
              </Paragraph>
              <Heading level={1} visualStyle={TypographyVisualStyle.headingXLarge}>
                Build Your React Magma Page
              </Heading>
              <Paragraph visualStyle={TypographyVisualStyle.bodyLarge}>
                Open your own Workshop 1 Figma page, ask Codex to read your
                selected final frame through Figma MCP, and ship one
                single-page React Magma implementation.
              </Paragraph>
            </div>
            <div className="workshop-header__actions">
              <Hyperlink styledAs="Button" to={figmaWorkshopUrl} opensInNewTab>
                Figma Workshop
              </Hyperlink>
              <Hyperlink
                styledAs="Button"
                color={ButtonColor.secondary}
                to="https://react-magma.cengage.com/version/4.14.0/"
                opensInNewTab
              >
                React Magma Docs
              </Hyperlink>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section-band">
          <div className="content-container">
            <div className="section-heading">
              <div>
                <Heading level={2} visualStyle={TypographyVisualStyle.headingMedium}>
                  Workshop Flow
                </Heading>
                <Paragraph noMargins>
                  Everyone starts from the final frame on their own Workshop 1
                  Figma page and builds a complete single page with React Magma
                  components.
                </Paragraph>
              </div>
              <Button
                color={ButtonColor.primary}
                textTransform={ButtonTextTransform.none}
                onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              >
                View submissions
              </Button>
            </div>

            <Grid gridTemplateColumns="repeat(auto-fit, minmax(260px, 1fr))" gridGap="var(--magma-space-06)">
              {workshopSteps.map((step, index) => (
                <GridItem key={step.id}>
                  <Card hasDropShadow className="workflow-card">
                    <CardHeading headingLevel={3}>{step.title}</CardHeading>
                    <CardBody>
                      <div className="card-stack">
                        <span className="step-marker">Step {index + 1}</span>
                        <Paragraph noMargins>{step.description}</Paragraph>
                        {step.code ? (
                          <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                            <code>{step.code}</code>
                          </Paragraph>
                        ) : null}
                        {step.href && step.actionLabel ? (
                          <Hyperlink to={step.href} opensInNewTab>
                            {step.actionLabel}
                          </Hyperlink>
                        ) : null}
                      </div>
                    </CardBody>
                  </Card>
                </GridItem>
              ))}
            </Grid>
          </div>
        </section>

        <section className="section-band section-band--muted" aria-labelledby="submission-heading">
          <div className="content-container">
            <div className="section-heading">
              <div>
                <Heading id="submission-heading" level={2} visualStyle={TypographyVisualStyle.headingMedium}>
                  Submission Gallery
                </Heading>
                <Paragraph noMargins>
                  Each attendee page under <code>src/submissions</code> appears
                  here automatically.
                </Paragraph>
              </div>
              <Badge color={BadgeColor.secondary}>{submissions.length} ready</Badge>
            </div>

            {submissions.length > 0 ? (
              <Grid gridTemplateColumns="repeat(auto-fit, minmax(320px, 1fr))" gridGap="var(--magma-space-06)">
                {submissions.map(({ Component, metadata, path }) => (
                  <GridItem key={path}>
                    <article className="submission-panel">
                      <div className="submission-panel__meta">
                        <div>
                          <Heading level={3} visualStyle={TypographyVisualStyle.headingSmall}>
                            {metadata.title}
                          </Heading>
                          <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                            {metadata.owner}
                          </Paragraph>
                        </div>
                        <Badge color={BadgeColor.success}>{metadata.status}</Badge>
                      </div>
                      <div className="submission-panel__preview">
                        <Component />
                      </div>
                    </article>
                  </GridItem>
                ))}
              </Grid>
            ) : (
              <div className="empty-state">
                <Heading level={3} visualStyle={TypographyVisualStyle.headingSmall}>
                  No React Magma pages yet
                </Heading>
                <Paragraph>
                  Copy the template into your own folder, remove
                  <code> isTemplate: true</code>, then ask Codex to implement
                  the selected frame from your Figma page in that file.
                </Paragraph>
                <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                  Start from <code>src/submissions/_template/SinglePage.tsx</code>.
                </Paragraph>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
