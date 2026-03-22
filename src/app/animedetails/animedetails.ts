import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-animedetails',
  imports: [CommonModule],
  templateUrl: './animedetails.html',
  styleUrl: './animedetails.css',
})
export class Animedetails {
  anime: any;
  id: number = 0;

  constructor(private apiService: ApiService,private route: ActivatedRoute,private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.id = this.route.snapshot.params['mal_id'];

    this.apiService.getAnimeById(this.id).subscribe((data: any) => {
      this.anime = data.data;
      this.cdr.detectChanges();
    });
  }
}
