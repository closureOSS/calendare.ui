import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  imports: [
  ],
  selector: 'a9-tab-navigation-bar',
  host: {
    'class': 'relative block overflow-x-auto m-0 sticky top-0 z-3 @container bg-sidebar border-sidebar-accent border-1',
  },
  templateUrl: './tab-navigation-bar.html',
})
export class TabNavigationBar {
  inline = input<boolean>(false, { transform: booleanAttribute })
}
