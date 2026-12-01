export interface Personagem {
  name: string;
  height: string;
  gender: string;
  url: string;
}

  
  export interface PersonagemListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Personagem[];
  }