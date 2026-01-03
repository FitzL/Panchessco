
document.getElementById('case-button').addEventListener('click', openCase);
let multi = 1;
let knivesData;

console.log(window.location)

async function loadCase(caseName) {
  const response = await fetch(`/public/Kyu/data/${caseName}`);

  const data = await response.json();
  return data;
}

async function loadKnife(ids) {
  if (!knivesData) {
    const response = await fetch("/public/Kyu/data/knives/knives.json");
    const data = await response.json();

    knivesData = Object.fromEntries(
      data.map(item => [item.id, item])
    );
  }

  let knife = knivesData[`${ids[(Math.floor((Math.random()) * ids.length))]}`];

  return knife
}

async function openCase() {

  multi = 1;
  let caseName = document.getElementById('case-select').value;

  const selectedCase = await loadCase(caseName);
  const length = selectedCase.length;
  let pattern = "";
  let stattrak = false;
  let souvenir = false;

  let weapon = selectedCase[Math.floor((Math.random()) * length)];

  console.log(weapon)

  if (weapon.type === "knife") {
    weapon = await loadKnife(weapon.ids);

    let check = Math.floor((Math.random()) * 1000000);

    if (check === 0) {
      weapon.name = weapon.name.slice(1).trim();
      multi += 10
    }
  }

  let displayName = weapon.name;

  let float = getFloat(weapon);

  if (weapon.pattern === true) {
    pattern = getPattern(weapon);

    if (pattern[1]) displayName += ` ${pattern[1]} Tier ${pattern[2]}`;
  }

  if (weapon.stattrak === true) {
    stattrak = (Math.floor((Math.random()) * 100)) <= 10;

    if (stattrak) {
      displayName += " - StatTrak™";

      if (weapon.type === "knife") {
        multi -= 0.05;
      } else {
        multi += 0.3;
      }
    }
  }

  if (weapon.souvenir === true) {
    souvenir = (Math.floor((Math.random()) * 100)) <= 10;

    if (souvenir) {
      displayName += " - Souvenir";
      multi += 0.5;
    }
  }

  const finalPrice = priceModifiers(weapon.price, float[1]);

  document.getElementById('state').innerHTML = float[0];
  document.getElementById('float').innerHTML = float[1];
  if (pattern[0]) {
    document.getElementById('pattern').innerHTML = pattern[0];
  } else {
    document.getElementById('pattern').innerHTML = "";
  }
  document.getElementById('main-container').style.color = colors[weapon.grade];
  document.getElementById('label-case').innerHTML = displayName;
  document.getElementById('price').innerHTML = "$" + finalPrice;
}

function getFloat(weapon) {
  const floatNames = ["Factory New", "Minimal Wear", "Field Tested", "Well Worn", "Battle Scarred"];
  const floats = [0.07, 0.15, 0.38, 0.45, 1];
  let floatMult = 0.5;

  let num = Math.random() * (weapon.max_float - weapon.min_float) + weapon.min_float;
  num = num.toFixed(9);
  let numReal = parseFloat(num);

  const result = [];

  for (let i = 0; i < (floats.length); i++) {
    if (numReal <= floats[i]) {
      result.push(floatNames[i]);
      result.push(num);
      break;
    }
    floatMult /= 2;
  }

  multi += floatMult;

  return result;
}

function getPattern(weapon) {
  let pattern = Math.floor(Math.random() * 1000);
  let specialPattern = [pattern];
  let patternMult = 0;

  for (const special of weapon.specials) {
    patternMult = special.mult;
    for (let tier = 0; tier < special.seeds.length; tier++) {
      if (special.seeds[tier].includes(pattern)) {
        specialPattern.push(
          special.name,
          (tier + 1),
        );
        break;
      }
      patternMult -= special.decay;
    }

    if (specialPattern.length > 1) break;
  }

  if (specialPattern.length > 1) {
    multi += patternMult;
  }

  return specialPattern;
}

function priceModifiers(price, float) {

  const floatSplit = float.split('.');
  const floatDecimal = floatSplit[1];

  let floatMult = 0.1;
  for (let i = 2; i < floatDecimal.length; i++) {
    if (floatDecimal[i] === '0' && floatDecimal[0] === '0') {
      floatMult += floatMult;
    } else {
      break;
    }
  }

  if (floatDecimal[1] === '0' && floatDecimal[0] === '0') {
    multi += floatMult;
  }

  let finalPrice = (price * multi).toFixed(2);

  return finalPrice;
}

const colors = {
  "contraband": "#FFA500",
  "rare": "#FFD700",
  "covert": "#FF0000",
  "classified": "#ff289eff",
  "restricted": "#970097ff",
  "milspec": "#2626fdff",
  "industrial": "#72c9e6ff",
  "consumer": "#c9dce2ff"
}
/*
document.getElementById("input").addEventListener("change", (e) => {
    const files = Array.from(e.target.files).map(f => f.name);

    let html = '';

    for (let file of files) {
        file = file.split('.');
        html += `<option value='${file[0]}'>${file[0]}</option>`
    }

    document.getElementById('case-select').innerHTML = html;
});

    */