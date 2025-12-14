export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Public admin layout: no auth enforcement here.
  // Protected routes use src/app/admin/(protected)/layout.tsx.
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
