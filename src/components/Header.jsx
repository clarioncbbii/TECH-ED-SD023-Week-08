import Link from "next/link";

export default function Header() {
  return (
    <>
      <h1>OHAYO OTAKU</h1>
      <nav>
        {/* static routes */}
        <Link href={"/"}>HOME</Link>
        <Link href={"/all-animes"}>ALL ANIMES</Link>
      </nav>
    </>
  );
}
