function bingo(ticket, win){
  let  provWin = 0;
  let askii;
    for(let i = 0; i < ticket.length; i++){
      for(let j = 0; j < ticket[i][0].length; j++){
        askii = ticket[i][0].charCodeAt(j);
        if(askii === ticket[i][1]){
          provWin++;
          break;
        }
      
      }
    }
return provWin >= win ? "Winner!" : "Loser!";
  }