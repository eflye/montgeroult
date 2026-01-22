import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Hr,
  Heading,
} from "@react-email/components";

interface AlertEmailProps {
  organizationName: string;
  alertTitle: string;
  alertMessage: string;
  alertLevel: "INFO" | "URGENT" | "CRITICAL";
  organizationUrl: string;
}

export default function AlertEmail({
  organizationName,
  alertTitle,
  alertMessage,
  alertLevel,
  organizationUrl,
}: AlertEmailProps) {
  const levelColors = {
    INFO: "#3b82f6",
    URGENT: "#f59e0b",
    CRITICAL: "#ef4444",
  };

  const levelLabels = {
    INFO: "Information",
    URGENT: "Urgent",
    CRITICAL: "Critique",
  };

  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <div
              style={{
                ...levelBadge,
                backgroundColor: levelColors[alertLevel],
              }}
            >
              {levelLabels[alertLevel]}
            </div>

            <Heading style={heading}>{alertTitle}</Heading>

            <Text style={organizationText}>{organizationName}</Text>

            <Hr style={hr} />

            <Text style={message}>{alertMessage}</Text>

            <Button style={button} href={organizationUrl}>
              Voir sur la plateforme
            </Button>

            <Hr style={hr} />

            <Text style={footer}>
              Vous recevez cet email car vous êtes membre de {organizationName}.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const box = {
  padding: "0 48px",
};

const levelBadge = {
  display: "inline-block",
  padding: "6px 12px",
  borderRadius: "6px",
  color: "#ffffff",
  fontSize: "12px",
  fontWeight: "600",
  textTransform: "uppercase" as const,
  marginBottom: "16px",
};

const heading = {
  fontSize: "24px",
  letterSpacing: "-0.5px",
  lineHeight: "1.3",
  fontWeight: "600",
  color: "#1f2937",
  margin: "16px 0",
};

const organizationText = {
  fontSize: "14px",
  color: "#6b7280",
  margin: "0 0 16px",
};

const hr = {
  borderColor: "#e5e7eb",
  margin: "26px 0",
};

const message = {
  fontSize: "16px",
  lineHeight: "1.6",
  color: "#374151",
  margin: "16px 0",
};

const button = {
  backgroundColor: "#3b82f6",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "600",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "12px 20px",
  margin: "24px 0",
};

const footer = {
  color: "#6b7280",
  fontSize: "12px",
  lineHeight: "16px",
  margin: "24px 0 0",
};
