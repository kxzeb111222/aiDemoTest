import { DatePipe } from '@angular/common';
import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';

@Component({
    selector: 'ra-ai-result',
    templateUrl: './aiResult.component.html',
    styleUrls: ['./aiResult.component.scss'],
    providers: [DatePipe],
})

export class AIResultComponent implements OnInit, AfterViewInit, OnDestroy {

    constructor(
        public datePipe: DatePipe,
    ) {

    }

    ngOnInit(): void {
        
    }

    ngAfterViewInit(): void {
        
    }

    ngOnDestroy(): void {
        
    }
}