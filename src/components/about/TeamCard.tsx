import PhotoSlot from "@/components/ui/PhotoSlot";
import type { TeamMember } from "@/data/team";

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article>
      <PhotoSlot
        label="Stylist photo"
        tone="light"
        className="shape-dome mb-5 aspect-[4/5] w-full"
      />
      <h3 className="font-display text-2xl font-semibold text-ink md:text-3xl">
        {member.name}
      </h3>
      <p className="mb-2 text-sm font-medium uppercase tracking-wider text-gold-text">
        {member.role}
      </p>
      <p>{member.bio}</p>
    </article>
  );
}
