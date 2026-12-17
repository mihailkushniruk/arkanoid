let btn_head = document.querySelector(".header-btn")
let main_btn = document.querySelector(".a-btn")

btn_head.addEventListener("click", function () {
    anime({
        targets: btn_head,
        scale: [
            { value: 1 },
            { value: .85 },
            { value: 1 },
        ],
        duration: 300,
        easing: "linear"
    })
})

main_btn.addEventListener("click", function () {
    anime({
        targets: main_btn,
        scale: [
            { value: 1 },
            { value: .85 },
            { value: 1 },
        ],
        duration: 300,
        easing: "linear"
    })
})