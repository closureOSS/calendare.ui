import { Directive } from '@angular/core';
import { BrnNavigationMenuLink } from '@spartan-ng/brain/navigation-menu';
import { classes } from '@spartan-ng/helm/utils';

@Directive({
  selector: 'a[hlmTabNavigationMenuLink]',
  exportAs: 'hlmTabNavigationMenuLink',
  hostDirectives: [{ directive: BrnNavigationMenuLink, inputs: ['active'] }],
  host: {
    'data-slot': 'navigation-menu-link',
  },
})
export class HlmTabNavigationMenuLink {
  constructor() {
    classes(
      () =>
        "data-[active=true]:focus:bg-sidebar-accent data-[active=true]:hover:bg-sidebar-accent data-[active=true]:bg-sidebar-accent border-b-2 border-transparent data-[active=true]:border-sidebar-foreground focus-visible:ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus:bg-sidebar-accent data-[disabled=true]:text-muted-foreground/60 data-[disabled=true]:bg-transparent flex items-center gap-3 rounded-t p-2 px-6 text-sm transition-all outline-none focus-visible:ring-3 focus-visible:outline-1 [&_ng-icon:not([class*='text-'])]:text-[length:--spacing(4)]",
    );
  }
}
