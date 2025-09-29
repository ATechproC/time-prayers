import axios from "axios";

let currentDate = new Date();
document.querySelector(".date > p").innerHTML = currentDate.toDateString();
let country = "Morocco";
let city = "Berrechid";
let month = currentDate.getMonth() + 1;
let year = currentDate.getFullYear();


let url = `https://api.aladhan.com/v1/calendarByCity?city=${city}&country=${country}&month=${month}&year=${year}&method=2`;

async function fetchData(url) {
    try {
        let { data } = await axios.get(url);
        document.querySelector(".content").style.display = "block";
        results = data.data;
        timePrayer(results);
    } catch (err) {
        alert(err)
    }
}

// change prayers time based the chosen city from Morocco : 

document.querySelector("select").onchange = async function () {
    city = this.value;
    await fetchData(`https://api.aladhan.com/v1/calendarByCity?city=${city}&country=${country}&month=${month}&year=${year}&method=2`);
}

// request using api : 

fetchData(url);

// show prayers : 

function showPrayers(data) {
    let content = "";
    let prayers = ["fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
    for (let i = 0; i < data.length; i++) {
        if (i === currentDate.getDate() - 1) {
            for (let j = 0; j < prayers.length; j++) {
                content += `
                    <div>
                        <p class="prayer_name">${prayers[j]}</p>
                        <p class="time">${data[i][j]}</p>
                    </div>
                    <hr>
                `
            }
        }
    };
    document.querySelector(".item").innerHTML = content;
    let prayersContainer = document.querySelectorAll(".time");
    let nextTimePrayersIndex  = nextTimePrayers(prayersContainer);
    document.querySelectorAll(".item div")[nextTimePrayersIndex].classList.add("nextTime")
}

// nextTimePrayers : 

function nextTimePrayers(prayersContainer) {
    let prayersArr = [];
    let s;
    for (let i = 0; i < prayersContainer.length; i++) {
        if (parseFloat(prayersContainer[i].innerText) - currentDate.getHours() >= 0) {
            prayersArr[prayersArr.length] = [prayersContainer[i].innerText, i];
        }
    }
    s = prayersArr[0][1];
    let nextTime = prayersContainer[s].innerText;
    if (parseFloat(nextTime) === currentDate.getHours()) {
        if (parseInt(nextTime[3] + nextTime[4]) - currentDate.getMinutes() <= 0) {
            s += 1;
        }
        if (s > 5) {
            s = 0;
        }
    }
    return s;
}

// destructuring just prayers from data return form api :  

function timePrayer(results) {
    let newTab = [];
    for (let i = 0; i < results.length; i++) {
        let { timings: { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha } } = results[i];
        newTab[newTab.length] = [Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha];
    }
    showPrayers(givePrayersTime(results, newTab));
}

// return just times all days of the current month : 

function givePrayersTime(results, newTab) {
    let data = [];
    for (let k = 0; k < results.length; k++) {
        let newTab1 = [];
        for (let i = 0; i < newTab[k].length; i++) {
            strTab = [];
            for (let j = 0; j < newTab[k][i].length; j++) {
                strTab[strTab.length] = newTab[k][i][j];
            }
            strTab.length = 5;
            newTab1[newTab1.length] = strTab.join("");
        }
        data[data.length] = newTab1;
    }
    return data;
}

