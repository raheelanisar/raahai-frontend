export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold text-blue-400">
          RaahAI
        </h2>

        <p className="mt-4 text-gray-400">
          Confused Student se Confident Youth Leader banane wala
          Multi-Agent AI Co-Pilot.
        </p>

        <div className="flex justify-center gap-8 mt-8">
          <a href="#" className="hover:text-blue-400">
            Home
          </a>

          <a href="#" className="hover:text-blue-400">
            Features
          </a>

          <a href="#" className="hover:text-blue-400">
            Contact
          </a>
        </div>

        <hr className="my-8 border-gray-700" />

        <p className="text-gray-500 text-sm">
          © 2026 RaahAI. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}