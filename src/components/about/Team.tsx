import TeamCard from "@/components/about/TeamCard";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getTeamMembers } from "@/sanity/queries";

export default async function Team() {
  const teamMembers = await getTeamMembers();
  return (
    <Section tone="cream">
      <Container>
        <SectionHeading
          script="Our team"
          title="Meet your stylists"
          align="center"
          className="mb-10 md:mb-14"
        />
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {teamMembers.map((member, index) => (
            <li key={index}>
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
