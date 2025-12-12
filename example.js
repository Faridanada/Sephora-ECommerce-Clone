function exhange(money){
	var result = money.value;
	if(money.name=="usd"){
		result = result*50;
		document.forms[0].elements[1].value=result;
	}s
	else if(money.name=="egp"){
		result = result/50;
		document.forms[0].elements[0].value=result;
	}
	
}