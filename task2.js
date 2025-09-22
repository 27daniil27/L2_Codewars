function ipv4Parser(ip, mask){
    let IPArr = ip.split(".");
    let maskArr = mask.split(".");
    let networkBlock = [], hostIdentifier = [];
    for(let i = 0; i < IPArr.length; i++){
        networkBlock[i] = Number(IPArr[i]) & Number(maskArr[i]);
        hostIdentifier[i] = Number(IPArr[i]) -  networkBlock[i];
    }
    return [networkBlock.join("."), hostIdentifier.join(".")];
};