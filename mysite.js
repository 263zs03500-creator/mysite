function omikuji() {
    let list = ["大吉", "中吉", "小吉", "吉", "末吉", "凶"];
    let num = Math.floor(Math.random() * list.length);
    document.getElementById("result").textContent = list[num];

    if (list[num] == "大吉") {
        document.body.classList.add("daikichi");
    } else {
        document.body.classList.remove("daikichi");
    }
}