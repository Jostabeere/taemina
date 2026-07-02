import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { PageContentHeaderComponent } from 'src/app/components/header/page-content-header/page-content-header.component';
import { FactTableComponent } from 'src/app/components/table/fact-table/fact-table.component';
import { Fact } from 'src/app/models/facts/Fact';
import { FiguresOfSpeechService } from 'src/app/service/FiguresOfSpeechService';

@Component({
  selector: 'app-mage',
  templateUrl: './mage.component.html',
  styleUrls: ['./mage.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatListModule, FactTableComponent, PageContentHeaderComponent],
})
export class MageComponent implements OnInit {
  months: string[] = [
    "Huftier 'Dyresper balbae' (Januar)",
    "Nager 'Alieshper balbae' (Februar)",
    "Fisch 'Bokomper balbae' (März)",
    "Fledermaus 'Suleshiper balbae' (April)",
    "Vogel 'Budashaper balbae' (Mai)",
    "Amphibie 'Koleoper balbae' (Juni)",
    "Katze 'Goyomper balbae' (Juli)",
    "Reptil 'Koleshper balbae' (August)",
    "Fuchs 'Kemenper balbae' (September)",
    "Wolf 'Meolemper balbae' (Oktober)",
    "Insekt 'Quolishper balbae' (November)",
    "Bär 'Bamalper balbae' (Dezember)",
  ];

  facts: Fact[] = [];

  constructor(private figuresOfSpeechService: FiguresOfSpeechService) {}

  async ngOnInit(): Promise<void> {
    const figuresOfSpeech = await this.figuresOfSpeechService.getAll();
    this.facts = figuresOfSpeech as Fact[];
  }
}
