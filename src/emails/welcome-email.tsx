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

interface WelcomeEmailProps {
  userName: string;
  organizationName: string;
  organizationUrl: string;
  inviterName: string;
}

export default function WelcomeEmail({
  userName,
  organizationName,
  organizationUrl,
  inviterName,
}: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Heading style={heading}>Bienvenue sur {organizationName}!</Heading>

            <Text style={paragraph}>Bonjour {userName},</Text>

            <Text style={paragraph}>
              {inviterName} vous a invité à rejoindre <strong>{organizationName}</strong> sur notre
              plateforme.
            </Text>

            <Text style={paragraph}>Cette plateforme vous permet de :</Text>

            <ul style={list}>
              <li>Consulter les actualités et annonces</li>
              <li>Découvrir les événements à venir</li>
              <li>Accéder à l'annuaire des lieux</li>
              <li>Recevoir des alertes importantes</li>
              <li>Collaborer avec les autres membres</li>
            </ul>

            <Button style={button} href={organizationUrl}>
              Accéder à la plateforme
            </Button>

            <Hr style={hr} />

            <Text style={footer}>
              Si vous avez des questions, n'hésitez pas à contacter l'équipe de {organizationName}.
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

const heading = {
  fontSize: "28px",
  letterSpacing: "-0.5px",
  lineHeight: "1.3",
  fontWeight: "600",
  color: "#1f2937",
  margin: "32px 0",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "1.6",
  color: "#374151",
  margin: "16px 0",
};

const list = {
  fontSize: "16px",
  lineHeight: "1.6",
  color: "#374151",
  margin: "16px 0",
  paddingLeft: "20px",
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

const hr = {
  borderColor: "#e5e7eb",
  margin: "26px 0",
};

const footer = {
  color: "#6b7280",
  fontSize: "14px",
  lineHeight: "20px",
  margin: "24px 0 0",
};
