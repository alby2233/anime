import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) {}

  getAnime() {
    return this.http.get('https://api.jikan.moe/v4/anime');
  }
  getAnimeById(mal_id : number) {
    return this.http.get(`https://api.jikan.moe/v4/anime/${mal_id}`);
  } 
}