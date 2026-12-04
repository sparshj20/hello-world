import Link from "next/link";
import PhotoCard, { PhotoData } from "@/components/PhotoCard";

// To add a photo: put the file in public/misc/photos/ and set src to "/misc/photos/<file name>".
const photos: PhotoData[] = [
  { id: 1, caption: "Place name", location: "Location", date: "Month Year", story: "A short story or feeling from this moment." },
  { id: 2, caption: "Place name", location: "Location", date: "Month Year", story: "A short story or feeling from this moment." },
  { id: 3, caption: "Place name", location: "Location", date: "Month Year" },
  { id: 4, caption: "Place name", location: "Location", date: "Month Year" },
  { id: 5, caption: "Place name", location: "Location", date: "Month Year" },
  { id: 6, caption: "Place name", location: "Location", date: "Month Year" },
];

export default function MiscPage() {
  return (
    <div className="max-w-2xl">
      <section>
        <h2 className="text-lg font-semibold mb-2">Experiments</h2>
        <ul className="list-disc pl-5">
          <li>
            <Link href="/misc/loop" className="text-link">
              Loop
            </Link>
            <span style={{ color: "var(--color-muted)" }}>: turns WhatsApp bug reports into GitHub issues</span>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold mb-4">Photography</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      </section>
    </div>
  );
}
