import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GameServiceService } from '../game-service.service';


@Component({
  selector: 'app-game-detail',
  standalone: true,
  imports: [
    RouterLink,
  ],
  templateUrl: './game-detail.component.html',
  styleUrl: './game-detail.component.css'
})
export class GameDetailComponent implements OnInit {

  game : any ;

  constructor (
    private route : ActivatedRoute,
    private gameService: GameServiceService
  ){}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id){
          this.gameService.getGameDetails(id).subscribe(data =>{
            this.game =data;
          })
      }


  }

addToFavorites() {
  this.gameService.mesFavori(this.game)
}


}
