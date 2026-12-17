/** Admin bodies may be plain text or HTML; render markup when tags are present. */
export default function ArticleContent({ content = "" }) {
  const isHtml = /<\/?[a-z][\s\S]*>/i.test(content);

  if (!isHtml) {
    return (
      <div className="whitespace-pre-wrap break-words text-sm leading-7 text-ink/75">
        {content}
      </div>
    );
  }

  return (
    <div
      className="space-y-4 text-sm leading-relaxed text-ink/75 [&_a]:text-brand-600 [&_a]:underline [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink [&_img]:h-auto [&_img]:max-w-full [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-ink [&_table]:w-full [&_td]:break-words [&_th]:break-words [&_ul]:space-y-1"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
