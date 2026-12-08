export type Character = {
    id: number,
    name: string,
    image: string,
    status: string;
    species: string;
    gender: string;
    origin: { name: string };
    location: { name: string };
    isFavorite?: boolean;
}

export type Pagination = {
    prev?: string | number | null;
    next?: string | number | null;
    pages?: number;
}