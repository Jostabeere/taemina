import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MagicType } from '../../models/magic/MagicType';
import { MagicService } from '../../service/MagicService';
import { Specialization } from '../../models/Specialization';

import { MatTooltipModule, TooltipComponent } from '@angular/material/tooltip';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-character-icon',
  templateUrl: './character-icon.component.html',
  styleUrls: ['./character-icon.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIcon, MatTooltipModule],
})
export class CharacterIconComponent implements OnInit {
  @Input() magicType!: MagicType;

  specialization: Specialization | undefined;

  constructor(private magicService: MagicService) {}

  async ngOnInit(): Promise<void> {
    this.specialization = await this.magicService.getSpecializationByMagic(
      this.magicType,
    );
  }
}
