
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Character } from 'src/app/models/character/Character';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [],
})
export class AvatarComponent implements OnInit {
  @Input() image!: string | undefined;
  @Input() alternative: string | undefined = '';

  constructor() {}

  ngOnInit(): void {}
}
