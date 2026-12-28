import { notFound } from "next/navigation";
import PostLink from "components/post/PostLink";
import PageTitle from "components/PageTitle";
import BackButton from "components/BackButton";
import { getAllPosts, getAllTags, slugify } from "../../../lib/posts";

export function generateStaticParams() {
  return getAllTags().map(({ slug }) => ({ tag: slug }));
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag: tagSlug } = await params;
  const tag = getAllTags().find(({ slug }) => slug === tagSlug);
  if (!tag) notFound();

  const posts = getAllPosts().filter((blog) =>
    (blog.meta.Tags ?? []).some((t) => slugify(t) === tagSlug),
  );

  return (
    <div>
      <BackButton />
      <PageTitle
        title={`#${tag.name}`}
        description={`${tag.count} ${tag.count === 1 ? "post" : "posts"}`}
      />
      <div className="mb-5 border-b-2 border-dotted border-blue-300"></div>
      <ul>
        {posts.map((blog) => (
          <li key={blog.slug}>
            <PostLink
              path={blog.slug}
              date={blog.formattedDate}
              title={blog.meta.title}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
