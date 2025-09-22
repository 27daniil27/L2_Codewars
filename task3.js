function whatCentury(year)
{
let suffix = "th";
let century = Math.ceil(year / 100);
if(century < 11 || century > 13){
    if(century % 10 == 1){suffix = "st";}
    else if(century % 10 == 2){suffix = "nd";}
    else if(century % 10 == 3) suffix = "rd";
}

return (century + suffix);
}