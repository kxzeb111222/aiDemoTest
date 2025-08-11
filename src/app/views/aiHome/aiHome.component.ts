import { DatePipe } from '@angular/common';
import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';

@Component({
    selector: 'ra-ai-home',
    templateUrl: './aiHome.component.html',
    styleUrls: ['./aiHome.component.scss'],
    providers: [DatePipe],
})

export class AIHomeComponent implements OnInit, AfterViewInit, OnDestroy {

    aiInputValue: string = '';

    timelistener: any = '';

    aiResult: Array<any> = [
        `阿斯顿发生地方撒旦\n法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨sdfasdfasdfsdfsdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasf丰的算法阿斯顿发生地方撒sdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasdafasdfsdfdsfasdfdsfsadfasdfadsfasdfasdafasdfsdfdsfasdfdsfsadfasdfadsfasdfa旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法`,
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
        "阿斯顿发生地方撒旦法师打发是打发代发神鼎飞丹砂法师法师的的说法手动蝶阀胜多负少发撒代发代发是的范德萨发生大发大沙发山东发斯蒂芬是的发顺丰的算法",
    ];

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

    aiInputChange(event: any) {
        this.antiInputClear();
        this.timelistener = setTimeout(() => {
            console.log('aiInputChange===================');
            console.log(event);
        }, 800);
    }

    antiInputClear() {
        if(this.timelistener && this.timelistener !== '') {
            clearTimeout(this.timelistener)
        }
    }
}