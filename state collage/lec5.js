let url = "http://universities.hipolabs.com/search?name=india";
let input;
let collagename
let btn = document.querySelector("button");

btn.addEventListener("click" , ()=>{
    input = document.querySelector("input").value
        console.log(input); 
            document.querySelector('ul').innerHTML = " ";
                callApi()
})

let apiRES;

// api work
async function callApi(){
   try{ let apiData = await axios.get(url);
        apiRES = apiData.data;
            // console.log(apiRES);
                statecall(); 
   }

   catch{
        console.log("API - error 404 ");
    }
}

// state call 
async function statecall(){
    try{  
         for (let i = 0; i < apiRES.length; i++) {
            if (apiRES[i]["state-province"] == input) {
                let clg = await apiRES[i]
                collagename = clg.name
                insertli() 
            }
         }
    }

    catch{
        console.log(' State call error 404');
    }
}

async function insertli(){
    try {
        let li = document.createElement("li");
        let ul = document.querySelector("ul");
        li.innerText = collagename;
        ul.appendChild(li);
    } 
    
    catch (error) {
         console.log("collage append error-404");
    }
}

// // apiRES.data[22]["state-province"]  
// len = apiRES.data.length;
// Gujarat