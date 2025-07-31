var path = document.getElementById("path");
const output_ls = document.getElementById("output_ls");
const result_ls = document.getElementById("result_ls");
const ls = document.getElementById("ls");
var fs_items = [];
fs_items_reload();


function ls_run() {
    /* global cockpit */
    cockpit.spawn(["ls", "-a", path.value])
            .stream(ls_output)
            .then(ls_success)
            .catch(ls_fail);

    result_ls.textContent = "";
    output_ls.textContent = "";
}


function ls_success() {
    result_ls.style.color = "green";
    result_ls.textContent = "success";
}


function ls_fail() {
    result_ls.style.color = "red";
    result_ls.textContent = "fail";
}


function ls_output(data) {
    var separateLines = data.split(/\r?\n|\r|\n/g);
    // console.log(separateLines);
    var content = ""
    separateLines.forEach(element => {
        content += make_fs_item(element);
    });

    let list = ` <ul> ${content} </ul>`;
    output_ls.innerHTML = list;
    fs_items_reload();
}



// Connect the button to starting the "ping" process

ls.addEventListener("click", ls_run);

function fs_items_reload ()
{
    for (var i = 0; i< fs_items.length; i++)
    {
        fs_items[i].removeEventListener("click", fs_element_clickHandler);
    }
    fs_items = document.getElementsByClassName("fs_element");
    for (var i = 0; i< fs_items.length; i++)
    {
        fs_items[i].addEventListener("click", fs_element_clickHandler);
    }
}

// Send a 'init' message.  This tells integration tests that we are ready to go
cockpit.transport.wait(function() { });


function make_fs_item (element)
{
    let text = `<li class='fs_element'>${element}</li>`;
    return text;
}

function fs_element_clickHandler()
{
    console.log(this.innerHTML);
    path.value = path.value + `${this.innerHTML}/`;
    ls_run();
}