export function isNewsPost(post) {
  return post?.category === "Company News";
}

export function getPostHref(post) {
  return `${isNewsPost(post) ? "/news" : "/blog"}/${post.slug}/`;
}
