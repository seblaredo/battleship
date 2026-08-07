import { Gameboard } from "./Gameboard.js";

class Player{
    constructor(type){
        this.board = new Gameboard();
        this.type = type;
    }
}

export {Player};