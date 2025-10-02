function createMulti(){
            document.getElementById("ul").innerHTML = ""

    let input = Number(prompt("Select a number: "))
    for(let i = 1; i<11; i++){

        let item = document.createElement("li")
        item.innerHTML = `${input} * ${i} = ${input*i}`
        

        document.getElementById("ul").appendChild(item)
        
    }
}
