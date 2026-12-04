import Link from "next/link";
import PhotoCard, { PhotoData } from "@/components/PhotoCard";

// To add a photo: put the file in public/misc/photos/ and set src to "/misc/photos/<file name>".
const photos: PhotoData[] = [
  { id: 1, src: "/misc/photos/pangong-lake.jpg", caption: "Pangong Lake", location: "Ladakh, India", date: "July 2026" },
  { id: 2, src: "/misc/photos/shyok-valley-harvest.jpg", caption: "Shyok Valley Harvest", location: "Ladakh, India", date: "July 2026" },
  { id: 3, src: "/misc/photos/shyok-footbridge.jpg", caption: "Shyok Valley Footbridge", location: "Ladakh, India", date: "July 2026" },
  { id: 4, src: "/misc/photos/shyok-river.jpg", caption: "Shyok River Rapids", location: "Ladakh, India", date: "July 2026" },
  { id: 5, src: "/misc/photos/mysore-palace.jpg", caption: "Mysore Palace at Night", location: "Karnataka, India", date: "November 2026" },
  { id: 6, src: "/misc/photos/water-lily.jpg", caption: "Purple Water Lily", location: "Bangkok, Thailand", date: "October 2025" },
  { id: 7, src: "/misc/photos/taj-great-gate.jpg", caption: "Great Gate, Taj Mahal", location: "Uttar Pradesh, India", date: "September 2023" },
  { id: 8, src: "/misc/photos/beach-sunset.jpg", caption: "Beach Sunset", location: "Bali, Indonesia", date: "August 2023" },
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
