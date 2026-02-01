const cocktails = {
    "pina-colada": {
        name: "Pina Colada",
        recipe: `
            <p><strong>Ингредиенты:</strong></p>
            <ul>
                <li>Белый ром — 40 мл</li>
                <li>Сироп кокос — 30 мл</li>
                <li>Сливки 11% — 50 мл</li>
                <li>Сок ананас — 100 мл</li>
            </ul>
            <em>Метод: Шейк</em>
            <em>Украшение: Ананас</em>
            <em>Бокал: Харрикейн</em>
        `,
        taste: "<p><strong>Описание:</strong> Сливочно-тропический</p><p><strong>Вкус:</strong> Сладкий</p>",
        photo: ""
    },

    "paloma": {
        name: "Paloma",
        recipe: `
            <p><strong>Ингредиенты:</strong></p>
            <ul>
                <li>Текила — 40 мл</li>
                <li>Супер джус лайм — 15 мл</li>
                <li>Сироп гранат — 15 мл</li>
                <li>Грейпфрут сода — доверху</li>
            </ul>
            <em>Метод: Билд</em>
            <em>Украшение: Лайм/Грейпфрут</em>
            <em>Бокал: Хайбол</em>
        `,
        taste: "<p><strong>Описание:</strong> Кисло-сладкий газированный с лёгкой горечью грейпфрута</p><p><strong>Вкус:</strong> Кисло-сладкий, горький</p>",
        photo: ""
    },

    "cosmopolitan": {
        name: "Cosmopolitan",
        recipe: `
            <p><strong>Ингредиенты:</strong></p>
            <ul>
                <li>Водка — 40 мл</li>
                <li>Трипл сек — 20 мл</li>
                <li>Супер джус лайм — 30 мл</li>
                <li>Клюквенный морс — 30 мл</li>
                <li>Сироп сахар — 10 мл</li>
            </ul>
            <em>Метод: Шейк</em>
            <em>Украшение: Лайм</em>
            <em>Бокал: Шале</em>
        `,
        taste: "<p><strong>Описание:</strong>Кислый крепкий с горчинкой</p><p><strong>Вкус:</strong>Кислый, горький</p>",
        photo: ""
    }
};

const select = document.getElementById("cocktails-select");
const nameEl = document.querySelector(".cocktail-info__name");
const recipeEl = document.querySelector(".cocktail-info__recipe");
const tasteEl = document.querySelector(".cocktail-info__taste");
const photoEl = document.querySelector(".cocktail-info__photo");

nameEl.innerHTML = "Выбери коктейль 👆";

select.addEventListener("change", () => {
    if (!select.value) {
        nameEl.innerHTML = "Выбери коктейль 👆";
        recipeEl.innerHTML = "";
        tasteEl.innerHTML = "";
        photoEl.src = "";
    } else {
        const cocktail = cocktails[select.value];
        nameEl.innerHTML = cocktail.name;
        recipeEl.innerHTML = cocktail.recipe;
        tasteEl.innerHTML = cocktail.taste;
        photoEl.src = cocktail.photo;
    }
});
