import { afterNextRender, DestroyRef, Directive, effect, ElementRef, inject, output, signal } from '@angular/core';

@Directive({
  selector: '[resizer]',
})
export class ResizeObserverService {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly resized = output<DOMRect>();
  readonly size = signal<ResizeObserverEntry | undefined>(undefined);

  constructor() {
    afterNextRender(() => {
      const target = this.element.nativeElement;
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          this.size.set(entry);
        }
      });

      observer.observe(target);

      this.destroyRef.onDestroy(() => {
        observer.unobserve(target);
        observer.disconnect();
      });
    });

    effect(() => {
      const entry = this.size();
      if (entry) {
        const box = entry.contentBoxSize[0];
        if (box) {
          this.resized.emit(new DOMRect(0, 0, box.inlineSize, box.blockSize));
        }
      }
    });
  }
}
