//TODO: Create a delete button for each comment

export default async function DeleteButton({ params }) {
  // const userIdParams = await params.userId
  const { commentId } = await params;
  const { rows } = await db.query(`DELETE * FROM comments WHERE id = $1`, [
    commentsId,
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

      <section>{/* <h4>COMMENTS</h4> */}</section>
    </>
  );
}
