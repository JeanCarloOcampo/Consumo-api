import { ChangeDetectorRef, Component } from '@angular/core';
import { Album } from './features/albums/model/album.model';
import { AlbumsService } from './features/albums/services/albums.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent {

  albums: Album[] = [];

  constructor(
    private albumsService: AlbumsService,
    private cdr: ChangeDetectorRef,
  ) {}

  onClick() {
    this.albumsService.getAlbums().subscribe({
      next: (data) => {
        this.albums = data as Album[];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Falló, Revise:', err);
      },
      complete: () => {
        alert('Ok');
      },
    });
  }
}
