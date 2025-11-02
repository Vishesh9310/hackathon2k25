import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { subjects } from "./subject";
import Tabs from "./Tabs";

const SubjectDetail = () => {
  const { id } = useParams();
  const subject = subjects.find((s) => s.id === id);

  const [activeTab, setActiveTab] = useState(subject?.lectures[0].id || 1);

  if (!subject) return <div className="p-6">❌ Subject not found</div>;

  const activeLecture = subject.lectures.find((lec) => lec.id === activeTab);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/" className="text-blue-500 underline mb-4 block">⬅ Back</Link>
      <h1 className="text-2xl font-bold mb-4">{subject.name}</h1>

      <Tabs
        tabs={subject.lectures.map((lec) => ({ id: lec.id, title: lec.title }))}
        onTabClick={setActiveTab}
        activeTab={activeTab}
      />

      <div className="mt-6 p-4 bg-gray-50 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-2">{activeLecture?.title}</h2>
        <p className="text-gray-700">{activeLecture?.content}</p>
      </div>
    </div>
  );
};

export default SubjectDetail;
