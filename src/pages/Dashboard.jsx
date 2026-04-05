import { useState } from "react";
import {
  FiBox,
  FiCpu,
  FiBook,
  FiUpload,
  FiSettings,
  FiDatabase,
  FiPlay,
  FiBriefcase,
  FiLayers,
  FiKey,
  FiUser,
  FiLink,
} from "react-icons/fi";

import KnowledgeBase from "../components/KnowledgeBase";

export default function Dashboard() {
  const [selected, setSelected] = useState("Knowledge Base");

  const sections = [
    {
      title: "MY PROJECTS",
      items: [
        { name: "Agents", icon: <FiCpu /> },
        { name: "AI Models", icon: <FiBox /> },
        { name: "Library", icon: <FiBook /> },
      ],
    },
    {
      title: "ORCHESTRATOR",
      items: [
        { name: "Published", icon: <FiUpload /> },
        { name: "Machines", icon: <FiSettings /> },
        { name: "Queues", icon: <FiLayers /> },
        { name: "Triggers", icon: <FiPlay /> },
        { name: "Jobs", icon: <FiBriefcase /> },
        { name: "Executions", icon: <FiCpu /> },
        { name: "Vault", icon: <FiDatabase /> },
        { name: "Knowledge Base", icon: <FiBook /> },
        { name: "Key Store", icon: <FiKey /> },
      ],
    },
    {
      title: "ADMIN",
      items: [
        { name: "Tenant", icon: <FiUser /> },
        { name: "Integrations", icon: <FiLink /> },
      ],
    },
  ];

  return (
    <div className="flex h-screen">
      <div className="w-64 flex-shrink-0 border-r p-2 pt-4">
        {sections.map((section) => (
          <div key={section.title} className="mb-3">
            <h3 className="text-xs font-semibold text-gray-400 mb-2 pt-2">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li
                  key={item.name}
                  onClick={() => setSelected(item.name)}
                  className={`relative flex items-center gap-3 text-base px-3 py-1 rounded-md cursor-pointer ${
                    selected === item.name
                      ? "text-[#5348d9ff] bg-[#efe9f8]"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {selected === item.name && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[1.5px] h-4 bg-black rounded"></span>
                  )}

                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <KnowledgeBase />
    </div>
  );
}
