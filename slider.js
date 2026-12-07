// =====================================================
// Bangali Tech - হোম পেজ স্লাইডার (slider.js)
// =====================================================

// 👇 ব্যানারের ছবি এখানে দিন। image এ ছবির লিংক, link এ ক্লিক করলে কোথায় যাবে (না চাইলে "" রাখুন)
// image ফাঁকা থাকলে নিচের নমুনা ব্যানার দেখাবে।
const BANNERS = [
    { image: "https://bangali-tech.github.io/pictures/banner1.jpg", link: "https://bangali-tech.github.io/hot-deals/", alt: "" },
    { image: "https://bangali-tech.github.io/pictures/banner2.jpg", link: "https://bangali-tech.github.io/hot-deals/", alt: "" },
    { image: "https://bangali-tech.github.io/pictures/banner3.jpg", link: "https://bangali-tech.github.io/desktop-pc/", alt: "" },
    // নতুন ব্যানার যোগ করতে এই লাইনটা কপি করে নিচে বসান আর নাম/লিংক বদলান:
    // { image: "https://bangali-tech.github.io/pictures/banner2.jpg", link: "", alt: "অফার ২" },
];

// 👇 কত মিলিসেকেন্ড পর পর ছবি বদলাবে (1000 = ১ সেকেন্ড)
const INTERVAL = 2000;

const SAMPLES = [
    { bg: "linear-gradient(110deg,#09142b,#0d4c8b)", t: "সেরা দামে সেরা ইলেকট্রনিক্স গ্যাজেট", s: "মোবাইল, কম্পিউটার ও আধুনিক সব পণ্যের সমাহার", btn: "প্রোডাক্ট দেখুন", link: "#products", deco: "🛍️" },
    { bg: "linear-gradient(110deg,#4a1d96,#7c3aed)", t: "নতুন ল্যাপটপ এসেছে", s: "আপনার বাজেটে সেরা পারফরম্যান্স", btn: "ল্যাপটপ দেখুন", link: "https://bangali-tech.github.io/laptops/", deco: "💻" },
    { bg: "linear-gradient(110deg,#7f1d1d,#ea580c)", t: "গেমিং এক্সেসরিজ", s: "মাউস, কিবোর্ড, হেডসেট একসাথে", btn: "দেখে নিন", link: "https://bangali-tech.github.io/gaming-accessories/", deco: "🎮" },
    { bg: "linear-gradient(110deg,#064e3b,#059669)", t: "১০০% জেনুইন পণ্য", s: "ওয়ারেন্টিসহ বিশ্বস্ত গ্যাজেট সাপ্লায়ার", btn: "", link: "", deco: "✅" },
    { bg: "linear-gradient(110deg,#0c4a6e,#0891b2)", t: "সারা দেশে ডেলিভারি", s: "ঘরে বসেই অর্ডার করুন, আমরা পৌঁছে দেব", btn: "", link: "", deco: "🚚" }
];

const slidesEl = document.getElementById("slides");
const dotsEl = document.getElementById("dots");
const slider = document.getElementById("slider");

if (slidesEl) {
    const hasImages = BANNERS.some((b) => b.image);

    slidesEl.innerHTML = hasImages
        ? BANNERS.filter((b) => b.image).map((b) =>
            `<${b.link ? `a href="${b.link}"` : "div"} class="slide"><img src="${b.image}" alt="${b.alt || ""}"></${b.link ? "a" : "div"}>`).join("")
        : SAMPLES.map((x) => {
            const tag = x.link ? `a href="${x.link}"` : "div";
            const end = x.link ? "a" : "div";
            return `<${tag} class="slide sample" style="background:${x.bg}"><span class="deco">${x.deco}</span><h2>${x.t}</h2><p>${x.s}</p>${x.btn ? `<span class="sbtn">${x.btn}</span>` : ""}</${end}>`;
        }).join("");

    const count = slidesEl.children.length;
    let index = 0;
    let timer = null;

    dotsEl.innerHTML = Array.from({ length: count }, (_, i) => `<button data-i="${i}" aria-label="ছবি ${i + 1}"></button>`).join("");

    function show(i) {
        index = (i + count) % count;
        slidesEl.style.transform = `translateX(-${index * 100}%)`;
        dotsEl.querySelectorAll("button").forEach((d, k) => d.classList.toggle("active", k === index));
    }

    function start() { stop(); if (count > 1) timer = setInterval(() => show(index + 1), INTERVAL); }
    function stop() { clearInterval(timer); }

    document.getElementById("s-prev").addEventListener("click", () => { show(index - 1); start(); });
    document.getElementById("s-next").addEventListener("click", () => { show(index + 1); start(); });
    dotsEl.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { show(Number(b.dataset.i)); start(); } });

    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);

    // ফোনে সোয়াইপ
    let x0 = null;
    slider.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    slider.addEventListener("touchend", (e) => {
        if (x0 !== null) {
            const dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
            x0 = null;
        }
        start();
    });

    if (count <= 1) document.querySelectorAll(".s-arrow, .dots").forEach((el) => (el.style.display = "none"));
    show(0);
    start();
}
