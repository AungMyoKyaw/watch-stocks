import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import 'rxjs/add/operator/map';

import * as io from 'socket.io-client';

@Injectable()
export class ChartService {
  recentStock: string[];
  private socket: SocketIOClient.Socket;

  constructor(private http: Http) {
    this.socket = io.connect('/');
  }

  stockData(symbol: string, period: string) {
    const url = `/api/finance/${symbol}?period=${period}`;
    return this.http.get(url)
      .map(res => res.json());
  }

  removeFromRecentList(sym: string) {
    this.socket.emit('rm_from_r_s', sym);
  }

  addToRecentStockSym(sym: string) {
    this.socket.emit('add_to_r_s', sym);
  }

  removeSliently(sym: string) {
    this.socket.emit('rm_sliently', sym);
  }

  randomColor(): string {
    const color = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F'];
    let toReturn = '#';
    for (let i = 0; i < 6; i++) {
      toReturn += color[Math.floor(Math.random() * 16)];
    }
    return toReturn;
  }

}
