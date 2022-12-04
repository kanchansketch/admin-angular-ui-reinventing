import { Component, Input, OnInit } from '@angular/core';
import { CodingServiceService } from '../coding-service.service';
import { CompilerResponseDTO } from '../CompilerResponseDTO';

@Component({
  selector: 'app-coding',
  templateUrl: './coding.component.html',
  styleUrls: ['./coding.component.css']
})
export class CodingComponent implements OnInit {
  compilerResponseDTO={
    code:"",
    result:"",
    inputs:"",
    language:"java"
  }
  // @Input() public loading = new Array(4);
  constructor(private codeService:CodingServiceService) { }

  ngOnInit(): void {
  }

  run(){
    console.log(this.compilerResponseDTO.code);
    this.codeService.runCode(this.compilerResponseDTO).subscribe(data=>{
      this.compilerResponseDTO=data
    });
  }

  // onClick(idx: number) {

  //   if (!!this.loading[idx]) {
  //     clearTimeout(this.loading[idx]);
  //     this.loading[idx] = undefined;
  //   } else {
  //     this.loading[idx] = setTimeout(() => {
  //       this.loading[idx] = undefined;
  //     }, 3000);
  //   }
  // }
}
