import PhotoSlot from "@/components/ui/PhotoSlot";
import { getSiteSettings } from "@/sanity/queries";

export default async function ContactDetails() {
  const { openingHours, address, phone } = await getSiteSettings();

  return (
    <div>
      <dl className="mb-6 flex flex-col gap-5">
        <div>
          <dt className="font-medium text-ink">Visit</dt>
          <dd>{address}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Call or message</dt>
          <dd>{phone}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Hours</dt>
          <dd>
            <ul>
              {openingHours.map((row) => (
                <li key={row.days}>
                  {row.days}: {row.time}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <PhotoSlot
        label="Map"
        className="aspect-video w-full max-w-md rounded-[24px_70px_24px_70px]"
      />
    </div>
  );
}
