import ReactMarkdown from 'react-markdown';

export default function About({ content, title }: { content: string; title?: string }) {
  return (
    <section aria-label={title} className="profile-bio">
      <ReactMarkdown>{content}</ReactMarkdown>
    </section>
  );
}
