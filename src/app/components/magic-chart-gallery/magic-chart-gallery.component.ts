import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import * as d3 from 'd3-shape';
import { ChartData } from '../../models/charts/ChartData';
import { ChartValue } from '../../models/charts/ChartValue';
import { GalleryData } from '../../models/charts/GalleryData';
import { MagicService } from '../../service/MagicService';

import { NgxEchartsModule } from 'ngx-echarts';
import { SpecializationIconComponent } from '../specialization-icon/specialization-icon.component';

@Component({
  selector: 'app-magic-chart-gallery',
  templateUrl: './magic-chart-gallery.component.html',
  styleUrls: ['./magic-chart-gallery.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [NgxEchartsModule, SpecializationIconComponent],
})
export class MagicChartGalleryComponent implements OnInit {
  data: GalleryData[] = [];

  // options
  legend: boolean = true;
  showLabels: boolean = true;
  animations: boolean = true;
  xAxis: boolean = true;
  yAxis: boolean = false;
  polarShape = d3.curveLinearClosed;

  // ECharts option helper
  getChartOptions(galleryData: GalleryData) {
    const values = galleryData.chartData.series.map((v: any) => v.value);
    const indicators = galleryData.chartData.series.map((v: any) => ({ name: v.name, max: Math.max(...values, 10) }));

    return {
      title: { text: galleryData.specialization.name },
      tooltip: {},
      radar: { indicator: indicators },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: values,
              name: galleryData.specialization.name,
            },
          ],
        },
      ],
    };
  }

  constructor(private magicService: MagicService) {}

  onSelect(event: any) {}

  async ngOnInit(): Promise<void> {
    this.data = await this.getSpecializationData();
  }

  async getSpecializationData(): Promise<GalleryData[]> {
    let data: GalleryData[] = [];
    const specializationData = await this.magicService.getMagicData();

    specializationData.forEach((spec: any) => {
      const chartData: ChartData = new ChartData(spec.name, [
        new ChartValue('Angriff', spec.offensive),
        new ChartValue('Verteidigung', spec.defensive),
        new ChartValue('Unterstützung', spec.support),
        new ChartValue('Prestige', spec.prestige),
      ]);
      const galleryData: GalleryData = new GalleryData(spec, chartData);

      data.push(galleryData);
    });

    return data;
  }
}
