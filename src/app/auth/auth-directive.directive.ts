import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Permission } from './auth.model';
import { AuthService } from './auth.service';

@Directive({
  selector: '[appAuthDirective]',
  standalone: true
})
export class AuthDirectiveDirective {

  user = input.required<Permission>({alias:'appAuthDirective'});
  private template = inject(TemplateRef);
  private container = inject(ViewContainerRef);
  private authService = inject(AuthService);

  constructor() { 
    effect(() => {
      if(this.user()===this.authService.activePermission()){
        this.container.createEmbeddedView(this.template);
      }
      else{
        this.container.clear();
      }
    })
  }

}
