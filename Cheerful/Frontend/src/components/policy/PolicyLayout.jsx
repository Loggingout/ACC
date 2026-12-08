
import { useMemo } from "react";

const toId = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function PolicyLayout({
  title,
  lastUpdated,
  sections,
}) {
  const sectionIds = useMemo(
    () =>
      sections.map(({ heading }) => ({
        heading,
        id: toId(heading),
      })),
    [sections],
  );

  return (
    <section className="w-full min-h-screen bg-white text-black overflow-x-hidden">
      {/* Policy Hero */}
      <header
        className="
          relative isolate
          w-full
          min-h-[220px] sm:min-h-[260px] lg:min-h-[300px]
          flex flex-col items-center justify-center
          overflow-hidden
          text-center text-white
          bg-gradient-to-br from-orange-500 via-purple-500 to-purple-800
          px-5 sm:px-8
          py-12 sm:py-16
        "
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 6% 100%, 0 88%)",
        }}
      >
        {/* Decorative gradient accents */}
        <div className="absolute inset-0 -z-10 bg-black/10" />

        <div
          className="
            absolute -top-24 -right-16
            w-72 h-72 sm:w-96 sm:h-96
            rounded-full
            bg-orange-300/20
            blur-3xl
            pointer-events-none
          "
        />

        <div
          className="
            absolute -bottom-32 -left-20
            w-72 h-72 sm:w-96 sm:h-96
            rounded-full
            bg-purple-950/30
            blur-3xl
            pointer-events-none
          "
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold text-white/80 mb-3">
            Policies & Information
          </p>

          <h1
            className="
              text-3xl sm:text-4xl md:text-5xl lg:text-6xl
              font-bold
              leading-tight
              tracking-tight
              break-words
              drop-shadow-lg
            "
          >
            {title}
          </h1>

          {lastUpdated && (
            <p className="mt-4 text-xs sm:text-sm text-white/80">
              Last updated: {lastUpdated}
            </p>
          )}

          <div className="w-16 h-1 rounded-full bg-orange-300 mx-auto mt-6" />
        </div>
      </header>

      {/* Policy Content */}
      <div
        className="
          w-full max-w-7xl
          mx-auto
          px-4 sm:px-6 lg:px-10
          py-10 sm:py-14 lg:py-16
        "
      >
        <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)] gap-8 lg:gap-12 xl:gap-16 items-start">

          {/* Table of Contents */}
          <aside
            className="
              min-w-0
              lg:sticky lg:top-8
              lg:self-start
            "
          >
            <nav
              aria-label="Table of contents"
              className="
                w-full
                rounded-xl
                bg-gray-50
                border border-gray-200
                p-4 sm:p-5
              "
            >
              <div className="mb-4">
                <p className="text-sm font-bold text-gray-900">
                  Table of Contents
                </p>

                <div className="w-8 h-1 rounded-full bg-gradient-to-r from-orange-500 to-purple-600 mt-2" />
              </div>

              <ul
                className="
                  flex flex-row lg:flex-col
                  gap-2
                  overflow-x-auto lg:overflow-visible
                  pb-1 lg:pb-0
                  scrollbar-thin
                "
              >
                {sectionIds.map(({ heading, id }, index) => (
                  <li
                    key={id}
                    className="shrink-0 lg:shrink"
                  >
                    <a
                      href={`#${id}`}
                      className="
                        group
                        flex items-center gap-2
                        px-3 py-2
                        rounded-md
                        text-xs sm:text-sm
                        text-gray-600
                        whitespace-nowrap
                        hover:text-orange-600
                        hover:bg-orange-50
                        transition-all duration-200
                      "
                    >
                      <span
                        className="
                          text-[10px]
                          font-semibold
                          text-purple-400
                          group-hover:text-orange-500
                          transition-colors
                        "
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span>{heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Article Content */}
          <main className="min-w-0 w-full max-w-4xl">
            <div className="space-y-10 sm:space-y-12 lg:space-y-14">
              {sections.map(
                ({ heading, paragraphs, items }, index) => (
                  <article
                    key={heading}
                    id={toId(heading)}
                    className="
                      min-w-0
                      scroll-mt-8
                      pb-8 sm:pb-10
                      border-b border-gray-200
                      last:border-b-0
                      last:pb-0
                    "
                  >
                    {/* Section Number */}
                    <p className="text-xs font-bold tracking-[0.15em] text-orange-500 mb-2">
                      SECTION {String(index + 1).padStart(2, "0")}
                    </p>

                    {/* Section Heading */}
                    <h2
                      className="
                        text-xl sm:text-2xl lg:text-3xl
                        font-bold
                        leading-snug
                        text-purple-800
                        break-words
                        mb-5
                      "
                    >
                      {heading}
                    </h2>

                    {/* Paragraphs */}
                    {paragraphs?.length > 0 && (
                      <div className="space-y-4 mb-5">
                        {paragraphs.map((text, paragraphIndex) => (
                          <p
                            key={`${heading}-paragraph-${paragraphIndex}`}
                            className="
                              text-sm sm:text-base
                              text-gray-600
                              leading-7
                              break-words
                            "
                          >
                            {text}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Section Items */}
                    {items?.length > 0 && (
                      <ul className="space-y-3 pl-1">
                        {items.map((item, itemIndex) => (
                          <li
                            key={`${heading}-item-${itemIndex}`}
                            className="
                              flex items-start gap-3
                              text-sm sm:text-base
                              text-gray-600
                              leading-7
                              break-words
                            "
                          >
                            <span
                              aria-hidden="true"
                              className="
                                mt-[10px]
                                w-1.5 h-1.5
                                shrink-0
                                rounded-full
                                bg-gradient-to-br
                                from-orange-500
                                to-purple-600
                              "
                            />

                            <span className="min-w-0">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ),
              )}
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
