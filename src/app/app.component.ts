import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { GameServiceService } from './game-service.service';
import { GameModele } from './gameModel';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    FormsModule,
    RouterLink,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'game';

  public game: GameModele[]   = [];
  public rechercheText : string = '';

    favCount = 0;



 constructor (private gameservice: GameServiceService ){}

  ngOnInit(): void {
    this.gameservice.getGames().subscribe(data =>{
    this.game = data.results;

     // console.log('donnée stocker dans le componant: ', this.game);

     this.gameservice.favoris$.subscribe(favs =>{

      this.favCount = favs.length;
     })

    })


  }

   onSearch(){

this.gameservice.getGames(this.rechercheText).subscribe(data =>{
  this.game = data.results
})

    }




}

