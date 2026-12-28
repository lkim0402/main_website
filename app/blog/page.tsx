import PostLink from "../../components/post/PostLink";
import PageTitle from "../../components/PageTitle";
import Subtitle from "components/SubTitle";
import Link from "next/link";
import { getAllPosts, getAllTags } from "../lib/posts";

export default async function Workshop() {
  const processedBlogs = getAllPosts();
  const recentBlogs = processedBlogs.slice(0, 10);

  const postCounts = processedBlogs.reduce(
    (acc, blog) => {
      const year = blog.actualDate.getFullYear().toString();
      acc[year] = (acc[year] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );
  const yearList = Object.keys(postCounts).sort(
    (a, b) => Number(b) - Number(a),
  );

  const tags = getAllTags();

  return (
    <div>
      <PageTitle
        title="Blogging"
        description="Posts about programming, reflections, and almost anything that's on my mind"
      />
      <Subtitle title="Most Recent" />
      <div>
        <div className="flex flex-col justify-center">
          <div className="flex flex-row"></div>
          <div>
            <ul className="">
              {recentBlogs.map((blog) => (
                <li key={blog.slug}>
                  <PostLink
                    path={blog.slug}
                    date={blog.formattedDate}
                    title={blog.meta.title}
                  ></PostLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="mt-6">
        <Subtitle title="By Tag" />
        <div className="microsoftFont flex flex-wrap gap-2 pl-3">
          <Link
            href="/blog/all"
            className="bg-indigo-400/30 px-2 py-1 transition-colors hover:bg-indigo-400/50"
          >
            All ({processedBlogs.length})
          </Link>
          {tags.map((tag) => (
            <Link
              key={tag.slug}
              href={`/blog/tag/${tag.slug}`}
              className="bg-indigo-400/30 px-2 py-1 transition-colors hover:bg-indigo-400/50"
            >
              #{tag.name} ({tag.count})
            </Link>
          ))}
        </div>
      </div>

      {/* Year */}
      <div className="mt-6">
        <Subtitle title="By Year" />
        <ul className="flex list-none flex-col gap-1 pl-3">
          {yearList.map((year) => (
            <li key={year}>
              <div className="origin-left font-normal text-gray-100 transition duration-300 ease-in-out hover:scale-101 hover:underline hover:decoration-dotted">
                <Link href={"/blog/archive/" + year + "/"}>
                  {year} ({postCounts[year]})
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
