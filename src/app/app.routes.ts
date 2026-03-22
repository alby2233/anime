import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Anime } from './anime/anime';
import { Animedetails } from './animedetails/animedetails';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'contact',component:Contact},
    {path:'anime',component:Anime},
    {path:'anime/:mal_id',component:Animedetails}
];
