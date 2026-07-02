import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { PageContentHeaderComponent } from 'src/app/components/header/page-content-header/page-content-header.component';
import { Specialization } from 'src/app/models/Specialization';
import { MagicService } from 'src/app/service/MagicService';

@Component({
  selector: 'app-sources',
  templateUrl: './sources.component.html',
  styleUrls: ['./sources.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatIcon, PageContentHeaderComponent],
})
export class SourcesComponent implements OnInit {
  specializations: Specialization[] = [];

  constructor(private magicService: MagicService) {}

  async ngOnInit(): Promise<void> {
    this.specializations = await this.magicService.getMagicData();
  }
}
