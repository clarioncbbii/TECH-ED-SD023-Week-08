//static route --> "/"
//! See data fetching demos from Monday/Tuesday (week 8)

import Image from "next/image";
// import AnimeCompilation from "@/../public/assets/anime-compilation-home.png";

export default function HomePage() {
  return (
    <>
      <section>
        {/* <Image
          src={AnimeCompilation}
          alt={"Anime compilation poster"}
          height={1280}
          width={720}
          placeholder="blur"
        /> */}
        <Image
          src={
            "https://static.crunchyroll.com/cr-acquisition/assets/img/start/hero/us-global/background-desktop.jpg"
          }
          alt={"rollercoaster"}
          width={2400}
          height={1789}
          placeholder="blur"
          blurDataURL="https://static.crunchyroll.com/cr-acquisition/assets/img/start/hero/us-global/background-desktop.jpg"
        />
      </section>

      <section>
        <h2>WHAT&apos;S YOUR FLAVOUR?</h2>
        <h3>OHAYO OTAKU</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi soluta
          quas obcaecati, et cupiditate aspernatur provident ratione aliquam
          fugit sunt officiis. Assumenda est iure maiores temporibus dolorum
          rerum explicabo deserunt?
        </p>
      </section>
    </>
  );
}
