// //TODO: Create a delete button for each comment
"use client";

export default function DeleteButton({ onDelete }) {
  return (
    <>
      <button onClick={onDelete}>DELETE</button>
    </>
  );
}

// }
//  async function deleteFunction() {
//     "use server";
//     const { rows } = await db.query(`DELETE * FROM comments WHERE id = $1`, [
//       commentId,
//     ]);
//     console.log(rows);
//   }

//   return (
//     <>
//       <button onClick={deleteFunction}>DELETE</button>
//     </>
//   );
// }
