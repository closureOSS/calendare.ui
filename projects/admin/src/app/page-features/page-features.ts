import { Component } from '@angular/core';
import { ViewVersion } from '../view-version/view-version';

@Component({
  selector: 'cal-page-features',
  imports: [
    ViewVersion,
  ],
  host: {
    class: 'block sm:p-4',
  },
  templateUrl: './page-features.html',
})
export class PageFeatures {

}
