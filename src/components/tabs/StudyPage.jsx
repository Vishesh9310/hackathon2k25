import React from "react";
import { Link } from "react-router-dom";
import { subjects } from "./subject";

const StudyPage = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">📚 BCA Subjects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjects.map((subject) => (
          <Link
            key={subject.id}
            to={`/subject/${subject.id}`}
            className="p-6 bg-white shadow-md rounded-xl hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold">{subject.name}</h2>
            <p className="text-gray-500 mt-2">{subject.lectures.length} Lectures</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StudyPage;
