import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { BRAND_NAME, SITE_URL } from "@/lib/brand";

export interface NewsletterEmailProps {
  subject: string;
  previewText?: string;
  headline: string;
  bodyParagraphs: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  unsubscribeUrl: string;
  brandName?: string;
  siteUrl?: string;
}

export function NewsletterEmail({
  subject,
  previewText,
  headline,
  bodyParagraphs,
  ctaLabel,
  ctaUrl,
  unsubscribeUrl,
  brandName = BRAND_NAME,
  siteUrl = SITE_URL,
}: NewsletterEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>{previewText || subject}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Link href={siteUrl} style={brandLink}>
              {brandName}
            </Link>
          </Section>

          <Section style={card}>
            <Heading style={h1}>{headline}</Heading>

            {bodyParagraphs.map((paragraph, idx) => (
              <Text key={idx} style={text}>
                {paragraph}
              </Text>
            ))}

            {ctaLabel && ctaUrl ? (
              <Section style={buttonWrap}>
                <Button href={ctaUrl} style={button}>
                  {ctaLabel}
                </Button>
              </Section>
            ) : null}
          </Section>

          <Hr style={hr} />

          <Section style={footer}>
            <Text style={footerText}>
              You received this email because you subscribed on{" "}
              <Link href={siteUrl} style={footerLink}>
                {brandName}
              </Link>
              .
            </Text>
            <Text style={footerText}>
              <Link href={unsubscribeUrl} style={footerLink}>
                Unsubscribe
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f4f5f6",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  padding: "24px 0",
};

const container = {
  margin: "0 auto",
  maxWidth: "560px",
  padding: "0 16px",
};

const header = {
  padding: "8px 0 16px",
};

const brandLink = {
  color: "#18181b",
  fontSize: "16px",
  fontWeight: "700",
  textDecoration: "none",
};

const card = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  border: "1px solid #e4e4e7",
  padding: "28px 24px",
};

const h1 = {
  color: "#18181b",
  fontSize: "22px",
  fontWeight: "700",
  lineHeight: "1.3",
  margin: "0 0 16px",
};

const text = {
  color: "#3f3f46",
  fontSize: "15px",
  lineHeight: "1.6",
  margin: "0 0 14px",
};

const buttonWrap = {
  paddingTop: "8px",
};

const button = {
  backgroundColor: "#c25e37",
  borderRadius: "10px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "14px",
  fontWeight: "600",
  padding: "12px 20px",
  textDecoration: "none",
};

const hr = {
  borderColor: "#e4e4e7",
  margin: "24px 0 16px",
};

const footer = {
  padding: "0 4px",
};

const footerText = {
  color: "#71717a",
  fontSize: "13px",
  lineHeight: "1.5",
  margin: "0 0 6px",
};

const footerLink = {
  color: "#52525b",
  textDecoration: "underline",
};

export default NewsletterEmail;
