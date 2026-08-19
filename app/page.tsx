import { HomePage } from "@/pages-lib/HomePage";
import { buildJsonLd } from "@/util/jsonLd";

export default function Page() {
  // Sunucuda gömülen JSON-LD. `src`'li bir script etiketi veri bloğu sayılır ve
  // Google yalnızca satır içi metni okur — bu yüzden HTML'e gömülüyor.
  const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <HomePage />
    </>
  );
}
