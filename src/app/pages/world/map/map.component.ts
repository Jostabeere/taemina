
import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
  ChangeDetectionStrategy
} from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PageContentHeaderComponent } from 'src/app/components/header/page-content-header/page-content-header.component';

@Component({
  standalone: true,
  imports: [MatTooltipModule, PageContentHeaderComponent],
  selector: 'app-map',
  templateUrl: './map.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./map.component.scss'],
})
export class MapComponent implements OnInit {
  result = '';

  @ViewChild('maptooltip', { static: false }) paragraph: ElementRef | undefined;
  @ViewChild('map') map: ElementRef | undefined;

  constructor() {}

  ngOnInit(): void {}

  ngAfterViewInit() {
    this.addOnClickListeners();
    if (this.paragraph != null) {
      this.paragraph.nativeElement.style.display = 'none';
    }
  }

  addOnClickListeners() {
    if (this.map != null) {
      const markTags = this.map.nativeElement.querySelectorAll('a');
      markTags.forEach((tag: HTMLElement) => {
        tag.addEventListener('click', (event) => {
          this.onMouseClick(event);
        });
      });
    }
  }

  @HostListener('click', ['$event'])
  onMouseClick(e: any): void {
    if (this.paragraph != null) {
      const title: string | null = this.getTitle(e);
      if (title != null) {
        this.paragraph.nativeElement.style.display = 'inline-block';
        this.paragraph.nativeElement.style.top = e.clientY - 75 + 'px';
        this.paragraph.nativeElement.style.left = e.clientX - 100 + 'px';
        this.result = title;
      } else {
        this.paragraph.nativeElement.style.display = 'none';
      }
    }
  }

  getTitle(e: any): string | null {
    const closestNode = e.target.closest('a');
    if (closestNode != null) {
      return closestNode.getAttribute('title');
    }
    return null;
  }
}
