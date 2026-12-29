import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import BackButton from "components/BackButton";
import ImageGrid from "components/ImageGrid";
import Img from "components/Img";
import YouTube from "components/YouTube";
import Link from "next/link";
import { getPostContent, parsePostDate, slugify } from "../../lib/posts";

const options = {
  mdxOptions: {
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [rehypeHighlight, rehypeKatex],
  },
};

const components = {
  ImageGrid,
  Img,
  YouTube,
};

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const { frontMatter, content } = getPostContent(slug);

  return (
    <article>
      <BackButton />
      <div className="mb-10 border-b-2 border-dotted border-blue-300">
        <div className="text-4xl font-bold break-words">
          {frontMatter.title}
        </div>
        <div className="microsoftFont my-4 flex flex-row gap-3">
          <span className="flex shrink-0 items-center">
            <svg
              className="mr-1 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {parsePostDate(frontMatter.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            })}
          </span>
          <div className="flex flex-wrap gap-2">
            {(frontMatter.Tags ?? []).map((el: string) => {
              return (
                <Link
                  href={`/blog/tag/${slugify(el)}`}
                  className="bg-indigo-400/30 px-[0.35rem] py-[0.375rem] transition-colors hover:bg-indigo-400/50"
                  key={el}
                >
                  #{el}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="postContent">
        <MDXRemote source={content} options={options} components={components} />
      </div>
    </article>
  );
}
