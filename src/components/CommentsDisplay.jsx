//static route --> "/all-anime"

import Link from "next/link";
import { db } from "@/utils/dbConnection.js";
import DeleteButton from "./DeleteButton";

//TODO: Render a list of all comments
export default async function CommentsDisplay({ searchParams, animeId }) {
  //*searchParams is async
  const queryString = (await searchParams) || "newest";

  const { rows } = await db.query(
    `SELECT * FROM comments WHERE anime_id = $1`,
    [animeId],
  );
  console.log(rows);

  //! NOTESFOR FINISHING DELETE BUTTON:
  // have a component tree to know where things are nested and where its parents are
  // the goal is to get to the comment id for deletion
  //find where that information is located, before adding it to delete query

  const { commentId } = rows[0].id;

  //TODO: sort users from oldest to newest order
  //*sorting logic for comments not entirely working
  // if (queryString.sort === "newest") {
  //   rows.sort((a, b) => {
  //     return b.id - a.id;
  //   });
  // } else if (queryString.sort === "oldest") {
  //   rows.sort((a, b) => {
  //     return a.id - b.id;
  //   });
  // }

  async function deleteFunction() {
    "use server";

    const { rows } = await db.query(`DELETE FROM comments WHERE id = $1`, [
      commentId,
    ]);
    console.log(rows);
  }

  return (
    <>
      <h1>COMMENTS</h1>

      <Link
        className="text-purple-600"
        href={`/all-animes/${animeId}?sort=oldest`}
      >
        OLDEST FIRST
      </Link>

      <Link
        className="text-purple-600"
        href={`/all-animes/${animeId}?sort=newest`}
      >
        NEWEST FIRST
      </Link>

      {/* ====================================================================================== */}

      {rows.map((comment, index) => {
        return (
          <div key={index}>
            <p> {comment.visitor_name} </p>
            <p> {comment.visitor_comment} </p>
            <DeleteButton onDelete={deleteFunction} />
          </div>
        );
      })}
    </>
  );
}
