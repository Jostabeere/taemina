
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatCard } from '@angular/material/card';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatCard],
})
export class CardComponent implements OnInit {
  @Input() heading: string = '';

  constructor() {}

  ngOnInit(): void {}
}
