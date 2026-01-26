//dynamic route --> "/posts/:postId"

import Image from "next/image";
import { db } from "@/utils/dbConnection.js";
import CommentsForm from "@/components/CommentsForm";
import CommentsDisplay from "@/components/CommentsDisplay";

//TODO: Render each post individually and the comments related to it
//* You can organise this page in the way that works for you (components, separating concerns, having all code in here...)
//-individual post content
//-comments form to submit comments
//-render a list of all comments connected to this particular post
//-add a delete button to each comment

export default async function AnimeIdPage({ params }) {
  // const userIdParams = await params.userId
  const { animeId } = await params;
  const { rows } = await db.query(`SELECT * FROM anime WHERE id = $1`, [
    animeId,
  ]);
  console.log(rows);

  // wrangle the data
  const { id, anime_name, studio, year, synopsis, image_url } = rows[0];

  return (
    <>
      <h1>
        {anime_name} ({year})
      </h1>
      <h2>by {studio}</h2>
      <h3>{synopsis}</h3>
      <Image
        src={image_url}
        alt={`Image of ${anime_name}`}
        height={720}
        width={720}
      />

      <CommentsForm />
      {/* we pass the prop in the place we declare it to the component we want it to be used by */}
      <CommentsDisplay animeId={animeId} />
    </>
  );
}
