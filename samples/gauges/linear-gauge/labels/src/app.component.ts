import { AfterViewInit, Component, ViewChild, TemplateRef, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { IgxLinearGaugeComponent } from 'igniteui-angular-gauges';




@Component({
    standalone: false,
    selector: "app-root",
    styleUrls: ["./app.component.scss"],
    templateUrl: "./app.component.html",
    changeDetection: ChangeDetectionStrategy.OnPush
})


export class AppComponent implements AfterViewInit
{	
		
	@ViewChild("gauge", { static: true } )
	private gauge: IgxLinearGaugeComponent
		
	public constructor(private _detector: ChangeDetectorRef) 
	{
	}
	
	public ngAfterViewInit(): void
	{

	}
	

}

