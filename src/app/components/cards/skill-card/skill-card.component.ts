import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Skill } from '../../../models/Skill';
import { MagicType } from '../../../models/magic/MagicType';
import { MagicService } from '../../../service/MagicService';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatListModule } from '@angular/material/list';

import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-skill-card',
  templateUrl: './skill-card.component.html',
  styleUrls: ['./skill-card.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatDividerModule, MatTooltipModule, MatListModule, MatIconModule],
})
export class SkillCardComponent implements OnInit {
  @Input() skills!: Skill[];
  private iconCache: Map<MagicType, string> = new Map();

  constructor(private magicService: MagicService) {}

  ngOnInit(): void {
    // Icons werden derzeit nicht geladen
  }

  getIcon(magicType: any): string {
    // Placeholder - würde von MagicService geladen
    return '';
  }
}
