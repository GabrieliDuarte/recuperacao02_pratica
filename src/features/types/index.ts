export interface Personagem {
    name: string;
    url: string;
  }
  
  export interface PersonagemListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Personagem[];
  }