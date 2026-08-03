function nav(page, name) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove('active'));
    const Activepage = document.querySelector(page);
    Activepage.classList.add('active');


    const items = document.querySelectorAll('.nav-item');
    items.forEach(n => n.classList.remove('active'));
    const button = document.getElementById(name);
    if (button) {
        button.classList.add('active');
    }

    document.getElementById('main').scrollTop = 0;
}

function filter(genre) {

    nav(".playlist_page", "playlist");

    // 3. Scroll to the specific genre section if it's not "songs" (All)
    if (genre !== 'songs') {
        const section = document.getElementById(genre);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        const mainContainer = document.getElementById('main');
        mainContainer.scrollTop = 0;
    }
};

function toggle() {
    const body = document.getElementById("body");
    const Icon = document.getElementById("theme-icon");
    if (body.classList.contains("light-mode")) {
        body.classList.remove("light-mode");
        Icon.classList.replace("fa-moon", "fa-sun");
    } else {
        body.classList.add("light-mode");
        Icon.classList.replace("fa-sun", "fa-moon");
    }
};