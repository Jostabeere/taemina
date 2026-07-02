import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Specialization } from '../../models/Specialization';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-specialization-icon',
  templateUrl: './specialization-icon.component.html',
  styleUrls: ['./specialization-icon.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIcon],
})
export class SpecializationIconComponent implements OnInit {
  @Input() specialization!: Specialization;
  @Input() showLabel: boolean = false;

  constructor() {}

  ngOnInit(): void {}
}
