import { Component, Input } from '@angular/core';
import { Album } from '../../model/album.model';

@Component({
  selector: 'app-album-list',
  standalone: false,
  templateUrl: './album-list.component.html',
  styleUrl: './album-list.component.scss',
})
export class AlbumListComponent {
  @Input() albums: Album[];
}
