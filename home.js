var counter = 1;

function next(){
	var slideshow = document.getElementById("slideshow");
	if(counter != 3){
		counter++;
	}
	else {
		counter = 1;
	}
	slideshow.src = "image/"+counter+".jpg";
}

function prev(){
	var slideshow = document.getElementById("slideshow");
	if(counter != 1){
		counter--;
	}
	else {
		counter = 3;
	}
	slideshow.src = "image/"+counter+".jpg";
}

setInterval(next,2000);