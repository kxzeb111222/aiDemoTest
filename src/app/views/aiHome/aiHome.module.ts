import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AIHomeComponent } from './aiHome.component';
import { ShareModule } from '../../share.nodule';

const routes: Routes = [
    {
        path: '',
        component: AIHomeComponent,
    },
];

@NgModule({
    declarations: [ AIHomeComponent ],
    imports: [
        CommonModule,
        ShareModule,
        RouterModule.forChild(routes),
    ],
})

export class AIHomeModule {  }