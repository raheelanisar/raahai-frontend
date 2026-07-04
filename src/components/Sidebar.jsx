import {
  FaHome,
  FaComments,
  FaMap,
  FaUser,
  FaCog,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-72 bg-blue-700 text-white p-8">

      <h1 className="text-3xl font-bold mb-12">
        RaahAI
      </h1>

      <ul className="space-y-8">

        <li className="flex items-center gap-4 cursor-pointer hover:text-blue-200">
          <FaHome />
          Dashboard
        </li>

        <li className="flex items-center gap-4 cursor-pointer hover:text-blue-200">
          <FaComments />
          AI Chat
        </li>

        <li className="flex items-center gap-4 cursor-pointer hover:text-blue-200">
          <FaMap />
          Roadmap
        </li>

        <li className="flex items-center gap-4 cursor-pointer hover:text-blue-200">
          <FaUser />
          Portfolio
        </li>

        <li className="flex items-center gap-4 cursor-pointer hover:text-blue-200">
          <FaCog />
          Settings
        </li>

      </ul>

    </div>
  );
}