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

export interface LoginAlertEmailProps {
  email: string;
  deviceLabel: string;
  ipHashPrefix: string;
  signedInAtIso: string;
  adminAuditUrl: string;
  brandName?: string;
  siteUrl?: string;
}

export function LoginAlertEmail({
  email,
  deviceLabel,
  ipHashPrefix,
  signedInAtIso,
  adminAuditUrl,
  brandName = BRAND_NAME,
  siteUrl = SITE_URL,
}: LoginAlertEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>New admin sign-in detected for {email}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Link href={siteUrl} style={brandLink}>
              {brandName} Security
            </Link>
          </Section>

          <Section style={card}>
            <Heading style={h1}>New admin sign-in detected</Heading>

            <Text style={text}>
              Your admin account ({email}) signed in from a device or network we
              have not seen before.
            </Text>

            <Section style={detailsBox}>
              <Text style={detailRow}>
                <strong>Device:</strong> {deviceLabel}
              </Text>
              <Text style={detailRow}>
                <strong>Time (UTC):</strong> {signedInAtIso}
              </Text>
              <Text style={detailRow}>
                <strong>Network fingerprint:</strong> {ipHashPrefix}
              </Text>
            </Section>

            <Text style={text}>
              If this was you, no action is needed. If you do not recognize this
              sign-in, review your audit log and rotate your password and 2FA
              settings immediately.
            </Text>

            <Section style={buttonWrap}>
              <Button href={adminAuditUrl} style={button}>
                Review Audit Log
              </Button>
            </Section>
          </Section>

          <Hr style={hr} />

          <Section style={footer}>
            <Text style={footerText}>
              Automated security notice from{" "}
              <Link href={siteUrl} style={footerLink}>
                {brandName}
              </Link>
              .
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

const detailsBox = {
  backgroundColor: "#f4f4f5",
  borderRadius: "12px",
  padding: "14px 16px",
  margin: "0 0 16px",
};

const detailRow = {
  color: "#27272a",
  fontSize: "14px",
  lineHeight: "1.5",
  margin: "0 0 4px",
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
  margin: "0",
};

const footerLink = {
  color: "#52525b",
  textDecoration: "underline",
};

export default LoginAlertEmail;
