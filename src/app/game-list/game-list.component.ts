import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { GameModele } from '../gameModel';
import { GameServiceService } from '../game-service.service';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [RouterOutlet,
    FormsModule,
    RouterLink
  ],
  templateUrl: './game-list.component.html',
  styleUrl: './game-list.component.css'
})
export class GameListComponent implements OnInit {


  public game: GameModele[]   = [];
  public rechercheText : string = '';



 constructor (private gameservice: GameServiceService ){}

  ngOnInit(): void {
    this.gameservice.getGames().subscribe(data =>{
    this.game = data.results;

     // console.log('donnée stocker dans le componant: ', this.game);

    })


  }

   onSearch(){

this.gameservice.getGames(this.rechercheText).subscribe(data =>{
  this.game = data.results
})

    }
}
