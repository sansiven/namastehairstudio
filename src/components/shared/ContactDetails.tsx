import PhotoSlot from "@/components/ui/PhotoSlot";
import { openingHours, site } from "@/data/site";

// Address, phone, opening hours and a map placeholder.
export default function ContactDetails() {
  return (
    <div>
      <dl className="mb-6 flex flex-col gap-5">
        <div>
          <dt className="font-medium text-ink">Visit</dt>
          <dd>{site.address}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">Call or message</dt>
          <dd>{site.phone}</dd>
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
