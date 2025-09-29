export type Character = {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: { name: string; url: string };
    location: { name: string; url: string };
    image: string;
    episode: string[];
    url: string;
    created: string;
  };
  
  export type CharactersResponse = {
    info: {
      count: number;
      pages: number;
      next: string | null;
      prev: string | null;
    };
    results: Character[];
  };
  
  const API_BASE = 'https://rickandmortyapi.com/api';
  
  export async function fetchCharacters(page = 1): Promise<CharactersResponse> {
    const res = await fetch(`${API_BASE}/character?page=${page}`);
    if (!res.ok) throw new Error('Failed to fetch characters');
    return res.json();
  }
  
  export async function fetchCharacter(id: string | number): Promise<Character> {
    const res = await fetch(`${API_BASE}/character/${id}`);
    if (!res.ok) throw new Error('Failed to fetch character');
    return res.json();
  }
  
  export const queryKeys = {
    characters: (page: number | string) => ['characters', String(page)],
    character: (id: string | number) => ['character', String(id)],
  };
  