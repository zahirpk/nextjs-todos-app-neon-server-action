"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
export async function createPost(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  await prisma.user.create({
    data: {
      name,
      email,
    },
  });
  revalidatePath("/");
}
export async function updatePost(formData: FormData) {
  const userid = formData.get("id") as string;
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
    if (!userid) {
    throw new Error('Missing id')
  }
  console.log(userid.normalize, email)
  await prisma.user.update({
    where: { id :Number(userid)},
    data: {
      name,
      email,
    },
  });
  revalidatePath("/");
}
export async function deletePost(id: number) {
  await prisma.user.delete({
    where: { id },
  });
  revalidatePath("/");
}
export async function getPosts() {
  return await prisma.user.findMany({
    orderBy: { id: "desc" },
  });
}
