function upload_file(event)
{
    if (event) event.preventDefault();

    var regex_file = document.getElementById('regex_file');
    var status = document.getElementById('status');
    var result = document.getElementById('result');

    if (regex_file.files.length == 0)
        return false;

    var file = regex_file.files[0];
    var form_data = new FormData();
    form_data.append("regex_file", file);

    var xhttp = new XMLHttpRequest();
    xhttp.open('POST', './upload.php', true);

    xhttp.onload = function()
    {
        if (xhttp.status == 200)
        {
            var json_data = JSON.parse(this.responseText);

            // FILL IN YOUR CODE BELOW

            status.innerHTML = json_data.status_code;

            result.innerHTML = "";
            for (let i = 0; i < json_data.result_sets.length; i++) {
                result.innerHTML += (i + 1) + ": " + json_data.result_sets[i] + "<br>";
            }

            // FILL IN YOUR CODE ABOVE
        }
    };

    xhttp.send(form_data);
}

function match_pattern()
{
    var regex_file = document.getElementById('regex_file');
    var regex_text = document.getElementById('regex_text');
    var status = document.getElementById('status');
    var result = document.getElementById('result');

    if (regex_file.files.length == 0)
        return false;

    var xhttp = new XMLHttpRequest();
    xhttp.open('GET', './regex.php?filename=' + regex_file.files[0].name + '&pattern=' + regex_text.value, true);

    xhttp.onload = function()
    {
        if (xhttp.status == 200)
        {
            var json_data = JSON.parse(this.responseText);

            // FILL IN YOUR CODE BELOW

            status.innerHTML = json_data.status_code;

            result.innerHTML = "";
            for (let i = 0; i < json_data.result_sets.length; i++) {
                result.innerHTML += (i + 1) + ": " + json_data.result_sets[i] + "<br>";
            }

            // FILL IN YOUR CODE ABOVE
        }
    };

    xhttp.send();
}

function hide_unmatched_results()
{
    // leave empty
}

// FILL IN YOUR CODE BELOW

//  CRITICAL FIX: STOP FORM SUBMISSION
document.getElementById('regex_form').onsubmit = function(e) {
    e.preventDefault();
};

// bind upload button
document.getElementById('submit').onclick = function(e) {
    e.preventDefault();
    upload_file();
};

// FILL IN YOUR CODE ABOVE
