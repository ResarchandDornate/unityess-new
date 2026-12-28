import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "../blogPosts";
import { isNewsPost } from "../postUrl";
import PostDetailView, { buildPostMetadata } from "../PostDetailView";

export function generateStaticParams() {
  return getAllPosts()
    .filter((post) => !isNewsPost(post))
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || isNewsPost(post)) return {};
  return buildPostMetadata(post);
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || isNewsPost(post)) notFound();
  return <PostDetailView post={post} />;
}
