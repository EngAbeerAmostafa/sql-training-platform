import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div>
      <Sidebar />

      <main className="mr-64 p-8">
        {children}
      </main>
    </div>
  );
}