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
import { workshopTargets } from './workshop/targets';

export function App() {
  return (
    <div className="app-shell">
      <header className="workshop-header">
        <div className="content-container">
          <div className="workshop-header__content">
            <div>
              <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                React Magma + Figma + Codex
              </Paragraph>
              <Heading level={1} visualStyle={TypographyVisualStyle.headingXLarge}>
                From Frame to PR
              </Heading>
              <Paragraph visualStyle={TypographyVisualStyle.bodyLarge}>
                Pick a target frame, implement it in an isolated submission file,
                and open a focused pull request.
              </Paragraph>
            </div>
            <div className="workshop-header__actions">
              <Hyperlink styledAs="Button" to="https://react-magma.cengage.com/version/4.14.0/" opensInNewTab>
                React Magma Docs
              </Hyperlink>
              <Hyperlink styledAs="Button" color={ButtonColor.secondary} to="https://github.com/hayford-kesse-cengage/Codexworkshop" opensInNewTab>
                GitHub Repo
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
                  Workshop Targets
                </Heading>
                <Paragraph noMargins>
                  Facilitators can replace these placeholders with real Figma
                  frames in <code>src/workshop/targets.ts</code>.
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
              {workshopTargets.map((target) => (
                <GridItem key={target.id}>
                  <Card hasDropShadow className="target-card">
                    <CardHeading headingLevel={3}>{target.title}</CardHeading>
                    <CardBody>
                      <div className="card-stack">
                        <Badge color={badgeColorForComplexity(target.complexity)}>
                          {target.complexity}
                        </Badge>
                        <Paragraph noMargins>{target.description}</Paragraph>
                        <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                          Suggested file: <code>{target.suggestedFile}</code>
                        </Paragraph>
                        <Hyperlink to={target.figmaUrl} opensInNewTab>
                          Open Figma frame
                        </Hyperlink>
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
                  Files under <code>src/submissions</code> appear here automatically.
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
                  No attendee submissions yet
                </Heading>
                <Paragraph>
                  Copy the template into your own folder, remove
                  <code> isTemplate: true</code>, and the gallery will pick it up.
                </Paragraph>
                <Paragraph noMargins visualStyle={TypographyVisualStyle.bodySmall}>
                  Start from <code>src/submissions/_template/ExampleFrame.tsx</code>.
                </Paragraph>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function badgeColorForComplexity(complexity: string) {
  if (complexity === 'easy') {
    return BadgeColor.success;
  }

  if (complexity === 'stretch') {
    return BadgeColor.primary;
  }

  return BadgeColor.secondary;
}
