import { NgModule } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { MatInputModule } from '@angular/material/input';

import { AIResultComponent } from '../app/components/aiResult/aiResult.component';

@NgModule({
    declarations: [
        AIResultComponent
    ],
    imports: [
        ReactiveFormsModule,
        FormsModule,
        CommonModule,
        RouterModule,
        MatInputModule,
    ],
    exports: [
        ReactiveFormsModule,
        FormsModule,
        RouterModule,
        AIResultComponent,
    ],
    providers: [
        DatePipe,
    ]
})

export class ShareModule {  }