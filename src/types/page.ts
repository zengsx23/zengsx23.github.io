export interface BasePageConfig {
    type: 'about' | 'card' | 'text';
    title: string;
    description?: string;
}

export interface TextPageConfig extends BasePageConfig {
    type: 'text';
    source: string;
}

export interface CardItem {
    title: string;
    secondary_title?: string;
    subtitle?: string;
    authors?: string[];
    highlighted_author?: string;
    venue?: string;
    author_note?: string;
    date?: string;
    content?: string;
    tags?: string[];
    link?: string;
    arxiv?: string;
    code?: string;
    image?: string;
    image_alt?: string;
}

export interface CardPageConfig extends BasePageConfig {
    type: 'card';
    hoverable?: boolean;
    items: CardItem[];
}
