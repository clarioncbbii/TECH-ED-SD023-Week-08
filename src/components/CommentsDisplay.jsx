// //static route --> "/all-anime"

// import Link from "next/link";
// import { db } from "@/utils/dbConnection.js";
// import Image from "next/image";
// import AnimeCompilationAllAnimes from "@/../public/assets/anime-compilation-allAnimes.png";

// //TODO: Render a list of all comments
// export default async function AllAnimesPage({ searchParams }) {
//   //*searchParams is async
//   const queryString = await searchParams;
//   //no use of useEffect or state, as we are in the server - these are client-side
//   const { rows } = await db.query(`SELECT * FROM anime`);
//   console.log(rows);

//   //TODO: sort users in alphabetical order
//   //*sorting logic --> this logic sorts our users in alphabetical order
//   if (queryString.sort === "desc") {
//     rows.sort((a, b) => {
//       return b.anime_name.localeCompare(a.anime_name);
//     });
//   } else if (queryString.sort === "asc") {
//     rows.sort((a, b) => {
//       return a.anime_name.localeCompare(b.anime_name);
//     });
//   }

//   return (
//     <>
//       <div>
//         <Image
//           src={AnimeCompilationAllAnimes}
//           alt={"Anime compilation poster"}
//           height={720}
//           width={720}
//           placeholder="blur"
//         />
//       </div>
//       {/* ====================================================================================== */}
//       <h1>ALL ANIMES</h1>{" "}
//       <Link className="text-purple-600" href={"/all-animes?sort=asc"}>
//         ASC
//       </Link>{" "}
//       <Link className="text-purple-600" href={"/all-animes?sort=desc"}>
//         DESC
//       </Link>{" "}
//       {/* ====================================================================================== */}
//       {rows.map((anime) => {
//         return (
//           <div key={anime.id}>
//             <Link href={`/all-animes/${anime.id}`} className="text-blue-600">
//               {anime.anime_name} ({anime.year}) by {anime.studio}
//             </Link>
//           </div>
//         );
//       })}
//     </>
//   );
// }

//! NEST DELETE BUTTON HERE
//   <DeleteButton />
