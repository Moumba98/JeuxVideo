import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { APIResponse, GameModele } from './gameModel';

@Injectable({
  providedIn: 'root'
})
export class GameServiceService {

    private baseUrl = 'https://api.rawg.io/api';
    private apiKey = '0fd40cac91da4c5ab88e86854084270b';

  constructor(private http : HttpClient) { }

  getGames(nomDuJeu: string = ''): Observable<APIResponse>{

   // return this.http.get<APIResponse>(`${this.baseUrl}/games?key=${this.apiKey}`);

   let url = `${this.baseUrl}/games?key=${this.apiKey}`;

   if (nomDuJeu !== '') {
    url += `&search=${nomDuJeu}`;
  }

  return this.http.get<APIResponse>(url);

  }

  getGameDetails(id: string): Observable<any> {
  return this.http.get(`${this.baseUrl}/games/${id}?key=${this.apiKey}`);
}

//liste des favoris

private favoris: GameModele[] = [];
private favorisSubject = new BehaviorSubject<GameModele[]>([]);

public favoris$ = this.favorisSubject.asObservable();

mesFavori(jeu: any) {
    const index = this.favoris.findIndex(g => g.id === jeu.id);
    if (index > -1) {
      this.favoris.splice(index, 1); // On retire si déjà présent
    } else {
      this.favoris.push(jeu); // On ajoute sinon
    }
    // On diffuse la mise à jour
    this.favorisSubject.next([...this.favoris]);
  }



}
