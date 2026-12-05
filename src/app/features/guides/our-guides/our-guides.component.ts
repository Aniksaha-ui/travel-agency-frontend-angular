import { CommonModule } from '@angular/common';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { Component, OnInit } from '@angular/core';
import { GuideService } from '@core/services/guide.service';

@Component({
  imports: [CommonModule, SkeletonComponent],
  selector: 'app-our-guides',
  templateUrl: './our-guides.component.html',
  styleUrls: ['./our-guides.component.css'],
})
export class OurGuidesComponent implements OnInit {
  guides: any[] = [];
  isLoading = true;

  constructor(private guideService: GuideService) {}

  ngOnInit(): void {
    this.getAllGuides();
  }

  getAllGuides() {
    this.isLoading = true;
    this.guideService.getGuides().subscribe(
      (res: any) => {
        if (res && res.data && res.data.data) {
          this.guides = res.data.data;
        }
        this.isLoading = false;
      },
      () => (this.isLoading = false),
    );
  }
}
