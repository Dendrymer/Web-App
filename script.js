    function addMovie() {
    var movieTitle = document.getElementById("inputTitle").value;
    var movieYear = document.getElementById("inputYear").value;
    var movieActors = document.getElementById("inputActors").value;
    
    if (movieTitle==""){
        alert("Movie title cannot be empty");
    }
    if (movieYear==""){
        alert("Movie year cannot be empty");
    }
    if (movieTitle==""){
        alert("Movie actors cannot be empty");
    }
    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("li").appendChild(li);

    var movieTitle = document.getElementById("inputTitle").value = "";
    var movieYear = document.getElementById("inputYear").value = "";
    var movieActors = document.getElementById("inputActors").value = "";
    }

    function Delete() {
        var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");

        for (let i = 0; i <= checkedBoxes.length; i++)
            {
            document.getElementById("li").removeChild(checkedBoxes[i].parentNode);
            }
        
    }