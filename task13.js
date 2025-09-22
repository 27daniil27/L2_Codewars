function hexStringToRGB(hex) {
  hex = hex.replace("#", "")
  let rgb = [];
  for(let i = 0; i<6; i+=2){
    rgb.push(parseInt(hex[i] + hex[i + 1], 16));
  }
  return { r: rgb[0], g: rgb[1], b: rgb[2] };
}