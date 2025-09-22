function hasTwoCubeSums(n){
    let a ,b,c,d;
    for(let i = 1; i<= Math.cbrt(n); i++){
        for(let j = 1; j<= Math.cbrt(n); j++){
        if((Math.pow(i,3) + Math.pow(j,3)) === n && i != j){
            a = i; b = j;
        }
    }
    }
    for(let i = 1; i<=Math.cbrt(n); i++){
        for(let j = 1; j<=Math.cbrt(n); j++){
         if((Math.pow(i,3) + Math.pow(j,3)) === n && i != a && j != b && i!=j  && i != b && j != a){
            c = i; d = j;
        }
        }
    }
    if(d == undefined){
        return false;
    }
    else return true;
}