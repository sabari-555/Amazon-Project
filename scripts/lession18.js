
/*
//using xml
const xml = new XMLHttpRequest();
xml.addEventListener('load', () => {
    console.log(xml.response)
})
xml.open('GET', 'https://supersimplebackend.dev/greeting');
xml.send();
*/

/*
//using fetch
fetch('https://supersimplebackend.dev/greeting').then((response) => {
    return response.text();
}).then((data) => {
    console.log(data);
})
*/

/*
//using async await GET method
async function awaitExample() {
    try{
        const response = await fetch('https://supersimplebackend.dev');
        const data = await response.text();
        console.log(data);
    } catch(error) {
        console.log("unexpected error!");
    }
}
awaitExample();
*/

/*
//code for fetch POST method using aysnc await
async function awaitExample() {
    const myName = {
        name : "sabari"
    };
    try{
        const response = await fetch('https://supersimplebackend.dev/greeting', {
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(myName)
        });

        // parse the JSON
        const data = await response.text();
        console.log(data);
        
    } catch(error) {
        console.log("unexpected error!");
    }
}

awaitExample();

*/

/*
//this code is to fetch from amazon website but it blocks for security reason
// shows error : CORS
async function getAmazon() {
    try{
        const response = await fetch("https://amazon.com");
        const data = await response.text();
        console.log(data);
    } catch(error) {
        console.log("CORS Error, Your request has blocked by the backend");
    }
    

}

getAmazon();
*/

/*
async function postGreeting() {
    try{
        const response = await fetch('https://supersimplebackend.dev/greeting', {
            method : 'POST',
            headers : {
                'Content-Type' : 'Application/json'
            }
        })

        if(response.status >= 400){
            throw response;
        };

        const textMessage = await response.json();
        console.log(textMessage);

    } catch(error){
        if(error.status === 400){
            const errorMsg = await error.json();
            console.log(errorMsg);
        } else{
            console.log("network error, please try again")
        }
    }
}

postGreeting();
*/