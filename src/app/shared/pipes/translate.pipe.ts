import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Pipe({
  name: 't',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform {
  private language = inject(LanguageService);

  transform(key: string): string {
    // Read signal so impure pipe stays in sync with language changes
    this.language.lang();
    return this.language.t(key);
  }
}
