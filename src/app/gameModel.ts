export interface GameModele {
  id: number;
  name: string;
  background_image: string;
  released: string;
  metacritic: number;

}

export interface APIResponse {
  results: GameModele[];
}
