import Layout from "../components/Layout";
import SqlEditor from "../components/SqlEditor";

export default function Student() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-4">
        مختبر SQL
      </h1>

      <SqlEditor />
    </Layout>
  );
}