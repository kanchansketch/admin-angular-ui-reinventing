import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CompilerResponseDTO } from './CompilerResponseDTO';

@Injectable({
  providedIn: 'root'
})
export class CodingServiceService {
  private baseurl="https://api.reinventing.in";
  constructor(private httpclient:HttpClient) { }
runCode(code:CompilerResponseDTO):Observable<any>{
  return this.httpclient.post(`${this.baseurl}/compile`,code);
}
}
