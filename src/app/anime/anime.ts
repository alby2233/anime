import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../card/card';
import { ApiService } from '../api-service';

@Component({
  selector: 'app-anime',
  imports: [Card],
  templateUrl: './anime.html',
  styleUrl: './anime.css',
})
export class Anime {
  anime: any[] = [];
  constructor(private apiService: ApiService,private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.apiService.getAnime().subscribe((data: any) => {
      this.anime = data?.data ?? [];

       Promise.resolve().then(() => {
      this.cdr.detectChanges();
    });
    });
  }
}
