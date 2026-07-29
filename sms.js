function display() {
    let name=document.getElementById("name").value.trim()
    let age=Number(document.getElementById("age").value.trim())
    let course=document.getElementById('course').value

    if(name==""){
        alert("Enter a name...")
        return
    }

    if(age<=0) {
        alert("Enter a valid age....")
        return
    }


    if(course==""){
        alert("Select Course")
                return
    }

            document.getElementById('tab').innerHTML+=`
            
            <tr>
                <td>${name}</td>
                <td>${age}</td>
                <td>${course}</td>
                <td><button onclick="del(this)">Delete</button></td>
            </tr>
            `
}

function del(btn){
    btn.parentElement.parentElement.remove()
}