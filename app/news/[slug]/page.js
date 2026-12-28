import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "../../blog/blogPosts";
import { isNewsPost } from "../../blog/postUrl";
import PostDetailView, { buildPostMetadata } from "../../blog/PostDetailView";

export function generateStaticParams() {
  return getAllPosts()
    .filter((post) => isNewsPost(post))
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || !isNewsPost(post)) return {};
  return buildPostMetadata(post);
}

export default async function NewsPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || !isNewsPost(post)) notFound();
  return <PostDetailView post={post} />;
}
