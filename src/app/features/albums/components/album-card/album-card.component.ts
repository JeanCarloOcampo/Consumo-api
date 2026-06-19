import { Component, Input } from '@angular/core';
import { Album } from '../../model/album.model';

@Component({
  selector: 'app-album-card',
  standalone: false,
  templateUrl: './album-card.component.html',
  styleUrl: './album-card.component.scss',
})
export class AlbumCardComponent {
  @Input() album: Album;
}
