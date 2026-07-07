import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen p-4 fixed right-0 top-0">
      <h2 className="text-2xl font-bold mb-8">
        SQL Academy
      </h2>

      <nav className="flex flex-col gap-3">
        <Link to="/">الرئيسية</Link>
        <Link to="/lessons">
  الدروس
</Link>
        <Link to="/student">مختبر SQL</Link>
        <Link to="/teacher">لوحة المدرس</Link>
      </nav>
    </aside>
  );
}