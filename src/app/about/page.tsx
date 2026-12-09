import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Giới thiệu</h1>
      <p className="mt-2">Trang này tương ứng với đường dẫn /about.</p>
      <Link href="/"> QUAY VỀ TRÀNG CHỦ</Link>
    </main>
  );
}