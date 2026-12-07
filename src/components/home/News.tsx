import ReactMarkdown from 'react-markdown';

export interface NewsItem {
  date: string;
  content: string;
}

export default function News({ items }: { items: NewsItem[] }) {
  return (
    <ul className="news-list">
      {items.map((item) => (
        <li key={item.date + item.content}>
          <time dateTime={item.date}>{item.date}</time>
          <div>
            <ReactMarkdown components={{
              a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
            }}>{item.content}</ReactMarkdown>
          </div>
        </li>
      ))}
    </ul>
  );
}
