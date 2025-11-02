import React from "react";

const Tabs = ({ tabs, onTabClick, activeTab }) => {
  return (
    <div className="flex space-x-4 border-b">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabClick(tab.id)}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === tab.id
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-600"
          }`}
        >
          {tab.title}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
