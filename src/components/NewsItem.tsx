import type { NewsItem as NewsItemType } from "../data/news";
import { resolveHtml } from "../utils/tense";

type Props = {
  item: NewsItemType;
};

export default function NewsItem({ item }: Props) {
  const html = resolveHtml(item.datetime, item.html, item.htmlPast);
  return (
    <li>
      <time dateTime={item.datetime}>{item.date}</time>
      <span className="category">{item.category}</span>
      <p dangerouslySetInnerHTML={{ __html: html }} />
    </li>
  );
}
