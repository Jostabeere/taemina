import { AfterViewInit, Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { DefinitionService } from 'src/app/service/DefinitionService';
import { DisplayElement } from 'src/app/models/DisplayElement';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';

import { PageContentHeaderComponent } from 'src/app/components/header/page-content-header/page-content-header.component';

@Component({
  standalone: true,
  imports: [
    MatGridListModule,
    MatFormFieldModule,
    MatTableModule,
    MatSortModule,
    PageContentHeaderComponent,
  ],
  selector: 'app-glossary',
  templateUrl: './glossary.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./glossary.component.scss'],
})
export class GlossaryComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['name', 'description'];
  definitions: DisplayElement[] = [];

  dataSource = new MatTableDataSource(this.definitions);

  @ViewChild(MatSort) sort: MatSort = new MatSort();

  constructor(
    private _liveAnnouncer: LiveAnnouncer,
    private definitionService: DefinitionService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.definitions = await this.definitionService.getAll();
    this.dataSource.data = this.definitions;
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }
}
