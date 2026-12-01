'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { CardPageConfig } from '@/types/page';
import { getMessages } from '@/lib/i18n/messages';

const markdownComponents = {
    p: ({ children }: React.ComponentProps<'p'>) => <p className="mb-3 last:mb-0">{children}</p>,
    ul: ({ children }: React.ComponentProps<'ul'>) => <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>,
    ol: ({ children }: React.ComponentProps<'ol'>) => <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>,
    li: ({ children }: React.ComponentProps<'li'>) => <li className="mb-1">{children}</li>,
    a: ({ ...props }) => (
        <a
            {...props}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm"
        />
    ),
    blockquote: ({ children }: React.ComponentProps<'blockquote'>) => (
        <blockquote className="border-l-4 border-accent/50 pl-4 italic my-4 text-neutral-600 dark:text-neutral-500">
            {children}
        </blockquote>
    ),
    strong: ({ children }: React.ComponentProps<'strong'>) => <strong className="font-semibold text-primary">{children}</strong>,
    em: ({ children }: React.ComponentProps<'em'>) => <em className="italic">{children}</em>,
    code: ({ children }: React.ComponentProps<'code'>) => (
        <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[0.95em]">{children}</code>
    ),
};

export default function CardPage({ config, embedded = false, locale = 'en' }: { config: CardPageConfig; embedded?: boolean; locale?: string }) {
    const messages = getMessages(locale);
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
        >
            <div className={embedded ? "mb-4" : "mb-8"}>
                <h1 className={`${embedded ? "text-2xl" : "text-4xl"} font-serif font-bold text-primary mb-4`}>{config.title}</h1>
                {config.description && (
                    <div className={`${embedded ? "text-base" : "text-lg"} text-neutral-600 dark:text-neutral-500 max-w-2xl leading-relaxed`}>
                        <ReactMarkdown components={markdownComponents}>
                            {config.description}
                        </ReactMarkdown>
                    </div>
                )}
            </div>

            <div className={`grid ${embedded ? "gap-4" : "gap-6"}`}>
                {config.items.map((item, index) => {
                    const cardText = (
                        <>
                            {item.link && (
                                <span className="absolute right-3 top-3 translate-y-1 rounded-full bg-primary px-2.5 py-1 text-[0.7rem] font-medium text-background opacity-0 shadow-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                                    {messages.cards.clickToVisit}
                                </span>
                            )}
                            <div className={`flex justify-between items-start ${item.secondary_title ? "mb-1" : "mb-2"}`}>
                                <h3 className={`${embedded ? "text-lg" : "text-xl"} font-semibold leading-snug text-primary`}>
                                    {item.title}
                                </h3>
                                {item.date && (
                                    <span className="shrink-0 whitespace-nowrap text-sm text-neutral-500 font-medium bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded">
                                        {item.date}
                                    </span>
                                )}
                            </div>
                            {item.secondary_title && (
                                <p className="mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                                    {item.secondary_title}
                                </p>
                            )}
                            {item.subtitle && (
                                <p className={`${embedded ? "text-sm" : "text-base"} text-accent font-medium mb-3`}>{item.subtitle}</p>
                            )}
                            {item.authors && item.authors.length > 0 && (
                                <div className="mb-3">
                                    <p className={`${embedded ? "text-sm" : "text-base"} leading-relaxed text-neutral-600 dark:text-neutral-400`}>
                                        {item.authors.map((author, authorIndex) => (
                                            <span key={author}>
                                                <span className={author === item.highlighted_author ? "font-semibold text-accent" : ""}>
                                                    {author}
                                                </span>
                                                {authorIndex < item.authors!.length - 1 ? ', ' : ''}
                                            </span>
                                        ))}
                                    </p>
                                    {item.venue && (
                                        <p className={`${embedded ? "text-sm" : "text-base"} mt-1 font-medium italic text-neutral-700 dark:text-neutral-300`}>
                                            {item.venue}
                                        </p>
                                    )}
                                    {item.author_note && (
                                        <p className="mt-1 text-xs italic text-neutral-500">{item.author_note}</p>
                                    )}
                                </div>
                            )}
                            {item.content && (
                                <div className={`${embedded ? "text-sm" : "text-base"} text-neutral-600 dark:text-neutral-500 leading-relaxed`}>
                                    <ReactMarkdown
                                        components={{
                                            ...markdownComponents,
                                            p: ({ children }) => <p className="line-clamp-2">{children}</p>,
                                        }}
                                    >
                                        {item.content}
                                    </ReactMarkdown>
                                </div>
                            )}
                            {item.tags && (
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="text-xs text-neutral-500 bg-neutral-50 dark:bg-neutral-800/50 px-2 py-1 rounded border border-neutral-100 dark:border-neutral-800">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </>
                    );
                    const cardContent = item.image ? (
                        <div className="grid gap-4 sm:grid-cols-[minmax(0,30%)_minmax(0,1fr)] sm:items-center sm:gap-5">
                            <div className="relative mx-auto aspect-[2.2] w-full max-w-96">
                                <Image src={item.image} alt={item.image_alt ?? ''} fill className="object-contain" sizes="(max-width: 639px) 90vw, 300px" />
                            </div>
                            <div className="min-w-0">{cardText}</div>
                        </div>
                    ) : cardText;
                    const cardClassName = `group relative block bg-white dark:bg-neutral-900 ${embedded ? "p-4" : "p-6"} rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 transition-all duration-200`;
                    const passiveHoverClassName = config.hoverable
                        ? 'hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg'
                        : '';
                    const motionProps = {
                        initial: { opacity: 0, y: 20 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.4, delay: 0.1 * index },
                    };

                    if (item.link) {
                        return (
                            <motion.a
                                key={index}
                                {...motionProps}
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${messages.cards.clickToVisit}: ${item.title}`}
                                className={`${cardClassName} cursor-pointer hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg focus-visible:-translate-y-0.5 focus-visible:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40`}
                            >
                                {cardContent}
                            </motion.a>
                        );
                    }

                    return (
                        <motion.div key={index} {...motionProps} className={`${cardClassName} ${passiveHoverClassName}`}>
                            {cardContent}
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
