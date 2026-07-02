import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Trait } from '../../../models/character/Trait';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-traits-card',
  templateUrl: './traits-card.component.html',
  styleUrls: ['./traits-card.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIcon],
})
export class TraitsCardComponent implements OnInit {
  @Input() traits!: Trait[];

  constructor() {}

  ngOnInit(): void {}
}
