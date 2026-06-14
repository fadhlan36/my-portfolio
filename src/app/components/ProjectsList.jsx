"use client";

import { projects } from "@/data/data";
import Link from "next/link";

export default function ProjectsList() {
  return (
    <section id="projects" className="mt-10 scroll-mt-14 flex flex-col gap-4">
      <div className="flex items-end justify-between">
        <h2 className="text-xl font-medium before:content-['>'] before:mr-1">
          Projects
        </h2>

        <Link
          href="/projects"
          className="text-sm underline hover:text-base-content/80"
        >
          See All
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.pinProjects.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="
                            group
                            border
                            border-base-content/20
                            rounded-2xl
                            overflow-hidden
                            transition-all
                            duration-300
                            hover:border-base-content/60
                            hover:-translate-y-1
                        "
          >
            {item.image && (
              <div className="aspect-video overflow-hidden border-b border-base-content/10">
                <img
                  src={item.image}
                  alt={`${item.title} preview`}
                  className="
                                        w-full
                                        h-full
                                        object-cover
                                        transition-transform
                                        duration-300
                                        group-hover:scale-105
                                    "
                />
              </div>
            )}

            <div className="p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-lg">{item.title}</h3>

                <svg
                  focusable="false"
                  preserveAspectRatio="xMidYMid meet"
                  fill="currentColor"
                  width="16"
                  height="16"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:rotate-45"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10 6L10 8 22.59 8 6 24.59 7.41 26 24 9.41 24 22 26 22 26 6 10 6z" />
                </svg>
              </div>

              <p
                className="mt-2 text-sm text-base-content/70"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="
                                            text-xs
                                            border
                                            border-base-content/20
                                            rounded-md
                                            px-3
                                            py-1
                                            text-base-content/70
                                        "
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
