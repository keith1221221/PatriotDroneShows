import Link from "next/link";

// Seasonal notice. Edit or remove here to update every page that shows it.
export default function JulyDatesNotice({ showLink = true }: { showLink?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-white/20 bg-gray-900 p-6 text-center">
      <p className="font-orbitron text-lg sm:text-xl font-bold text-white">
        Now booking Friday, July 2 and Saturday, July 3, 2027
      </p>
      <p className="mt-2 text-gray-300 leading-relaxed">
        Open the holiday weekend with a drone show for your community.
      </p>
      {showLink && (
        <Link href="/contact" className="mt-3 inline-block text-white font-semibold underline underline-offset-4 hover:text-gray-300 transition">
          Ask about July 2 or July 3
        </Link>
      )}
    </div>
  );
}
