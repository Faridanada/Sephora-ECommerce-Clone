function openMenu(){
	var menu = document.getElementById("sideMenu");
	menu.style.width = "250px";
}

function closeMenu(){
	var menu = document.getElementById("sideMenu");
	menu.style.width = "0";
}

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

setInterval(next,4000);


function myfunction() {
  var input, filter, ul, li, a, i;
  input = document.getElementById("mysearch");
  filter = input.value.toUpperCase();
  ul = document.getElementById("sideMenu");
  li = ul.getElementsByTagName("li");
  for (i = 0; i < li.length; i++) {
    a = li[i].getElementsByTagName("a")[0];
    if (a.innerHTML.toUpperCase().indexOf(filter) > -1) {
      li[i].style.display = "";
    } else {
      li[i].style.display = "none";
    }
  }
}









