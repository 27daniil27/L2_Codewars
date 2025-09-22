function findMissing (list){
    let newList = new Array(list.length + 1);
    newList[0] = list[0];
    let indexLostNum;

    let step = (list[list.length - 1] - list[0]) / list.length;

    for(let i = 1; i < newList.length; i++){
        newList[i] = newList[i - 1] + step;
    }

    for(let i = 0; i < list.length; i++){
        if(list[i] != newList[i]){
            indexLostNum = i;
            break;
        }
    }

    return newList[indexLostNum];
}