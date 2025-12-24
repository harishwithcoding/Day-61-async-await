let prm = new Promise((res, rej) => {
    let num = Math.floor(Math.random() * 10);
    setTimeout(() => {
        if (num < 5) return res();
        else return rej();
    }, 2000);
})

prm.then(function () {
    // console.log("code run successfully");
})
    .catch(function () {
        // console.error("error h bhai...");

    })

fetch(`https://randomuser.me/api/`)
    .then(function (notReadableData) {
        // return notReadableData.json()
    })
    .then(function (realData) {
        // console.log(realData.results[0].name.first);

    })
    .catch(function (err) {
        // console.error("data not fetching...", err);

    })

async function abcd() {
    let row = await fetch('https://randomuser.me/api/')
    let data = await row.json();
    // console.log(data);
}
abcd()

function getNum() {
    return new Promise((res, rej) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10);
            if (num < 5) res(true);
            else rej(false);
        }, 2000);

    })

}

async function efgh() {
    let v = await getNum();
    console.log(v);

}
efgh();