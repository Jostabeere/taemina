import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Looks } from '../../../models/character/Looks';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-looks-card',
  templateUrl: './looks-card.component.html',
  styleUrls: ['./looks-card.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIcon],
})
export class LooksCardComponent implements OnInit {
  @Input() looks!: Looks;
  @Input() symbol: String | undefined = '';

  constructor() {}

  ngOnInit(): void {}
}
