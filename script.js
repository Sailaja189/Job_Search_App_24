async function searchJobs(){

    let key = document.getElementById("key").value;
    let box = document.getElementById("jobs");

    box.innerHTML = "Loading...";

    try{
        let url = "https://remotive.com/api/remote-jobs";
        if(key) url += "?search=" + key;

        let res = await fetch(url);
        let data = await res.json();

        box.innerHTML = "";

        data.jobs.slice(0,8).forEach(j=>{
            box.innerHTML += `
                <div class="job">
                    <h4>${j.title}</h4>
                    <p>${j.company_name}</p>
                    <a href="${j.url}" target="_blank">Apply</a>
                </div>
            `;
        });

    }catch{
        box.innerHTML = "Error loading jobs";
    }
}