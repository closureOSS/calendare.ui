import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { matLeftPanelCloseOutline, matLeftPanelOpenOutline } from '@ng-icons/material-symbols/outline';
import { HlmButton, provideBrnButtonConfig } from '@spartan-ng/helm/button';
import { HlmSidebarService } from './hlm-sidebar.service';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[hlmSidebarTrigger]',
  exportAs: 'hlmSidebarTrigger',
  imports: [NgIcon],
  providers: [
    provideIcons({ matLeftPanelCloseOutline, matLeftPanelOpenOutline, }),
    provideBrnButtonConfig({ variant: 'ghost', size: 'icon-sm' }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: HlmButton, inputs: ['variant', 'size'] }],
  host: {
    'data-slot': 'sidebar-trigger',
    'data-sidebar': 'trigger',
    '(click)': '_onClick()',
  },
  template: `
    <ng-icon [name]="_sidebarService.state() === 'expanded' ? 'matLeftPanelCloseOutline' : 'matLeftPanelOpenOutline'" />
    <span class="sr-only">{{ srOnlyText() }}</span>
  `,
})
export class HlmSidebarTrigger {
  private readonly _sidebarService = inject(HlmSidebarService);

  public readonly srOnlyText = input<string>('Toggle Sidebar');

  protected _onClick(): void {
    this._sidebarService.toggleSidebar();
  }
}
