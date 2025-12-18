"use client";
import { useState } from "react";
import { UserTypes } from "../app/utils/Types";
import CustomButton from "../components/Button";
import { createPost, deletePost, updatePost } from "@/app/action/useraction";
import { User } from "lucide-react";
export default function Home({ posts }: { posts: UserTypes[] }) {
  const [editingPost, setEditingPost] = useState<UserTypes | null>(null);

  // handle edit click
  async function handleEdit(user: UserTypes) {
    setEditingPost(user);
  }

  async function handleDelete(id: number) {
    await deletePost(id);
  }

async function handleFormAction(formData: FormData) {
  if (editingPost) {
    formData.set("id", editingPost.id.toString())
    await updatePost(formData)
    setEditingPost(null)
  } else {
    await createPost(formData)
  }
}


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800 text-center">
        Full-Stack App with Server Actions

      </h1>
      <form
        action={handleFormAction}
        className="w-full sm:w-80 md:w-96 lg:w-100 mx-auto mt-6 space-y-4 p-6 bg-white rounded-xl shadow-md border"
      >
        <input type="hidden" name="id" value={editingPost?.id || ""} />
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border p-2 rounded-md w-full"
          defaultValue={editingPost?.name || ""}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 rounded-md w-full"
          defaultValue={editingPost?.email || ""}
          required
        />
        <CustomButton
          label={editingPost ? "Update Post" : "Create Post"}
          variant="create"
          onClick={async () => {
            console.log("Deleting...");
          }}
        />
      </form>
      {/* Posts List */}
      {posts.map((user) => (
        <div
          key={user.id}
          className="flex flex-col justify-between my-2 py-2 px-4 border rounded w-full h-auto shadow-lg sm:w-80 md:w-96 lg:w-100"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-gray-800 font-semibold text-lg">
                {user.name}
              </h2>
              <p className="text-gray-600 text-sm">{user.email}</p>
            </div>
            <div className="flex flex-col gap-1"></div>

            {/* start Delete and Update Button  */}

            <div className="flex flex-col gap-1">
              <CustomButton
                label="Edit Post"
                variant="edit"
                onClick={() => handleEdit(user)}
              />
              <CustomButton
                label="Delete Post"
                variant="delete"
                onClick={async () => {
                  await handleDelete(user.id);
                }}
              />
            </div>

            {/* end Delete and Update Button  */}
          </div>
        </div>
      ))}
    </div> // main dev
  );
}
