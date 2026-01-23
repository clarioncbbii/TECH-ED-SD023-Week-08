//TODO: Create a form component

import { db } from "@/utils/dbConnection";
import { revalidatePath } from "next/cache";
import DeleteButton from "./DeleteButton";

export default function CommentsForm({ animeId }) {
  async function handleSubmit(rawFormData) {
    "use server";
    console.log(rawFormData);

    const { visitorName, visitorComment } = Object.fromEntries(rawFormData);

    //insert rawFormData in the database
    db.query(
      `INSERT INTO comments (visitor_name, visitor_comment, anime_id) VALUES ($1, $2, $3)`,
      [visitorName, visitorComment, animeId],
    );

    //revalidate the data on the page
    revalidatePath(`/all-animes/${animeId}`);
  }

  return (
    <>
      <form action={handleSubmit}>
        <label htmlFor="visitorName">Name: </label>
        <input type="text" name="visitorName" maxLength={255} required />

        <label htmlFor="visitorComment">Comment: </label>
        <input type="text" name="visitorComment" maxLength={255} required />

        <button className="bg-amber-600">SUBMIT</button>
      </form>
    </>
  );
}
