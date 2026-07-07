import Layout from "../components/Layout";
import { lessons } from "../data/lessons";
import { Link } from "react-router-dom";

export default function Lessons() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">
        الدروس
      </h1>

      {lessons.map((lesson) => (
        <div
          key={lesson.id}
          className="bg-white p-4 rounded shadow mb-4"
        >
          <h2 className="text-xl font-bold mb-2">
            {lesson.title}
          </h2>

          <p className="mb-3">
            {lesson.explanation}
          </p>

          <pre className="bg-gray-100 p-3 rounded overflow-auto">
            {lesson.content}
          </pre>

          <div className="bg-yellow-100 p-3 rounded mt-3">
            <strong>التحدي:</strong>

            <p className="mt-2">
              {lesson.challenge}
            </p>

            <Link
              to={`/student?lesson=${lesson.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded inline-block mt-3"
            >
              ابدأ التحدي
            </Link>
          </div>
        </div>
      ))}
    </Layout>
  );
}