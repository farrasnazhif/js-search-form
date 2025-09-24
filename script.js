const postCodeData = {
  "Jawa Timur": {
    Surabaya: {
      Sukolilo: "60111",
      Tegalsari: "60262",
    },
    Malang: {
      Klojen: "65111",
      Lowokwaru: "65141",
    },
  },
  "DKI Jakarta": {
    "Jakarta Selatan": {
      "Kebayoran Baru": "12120",
      Pancoran: "12780",
    },
    "Jakarta Timur": {
      Cakung: "13910",
      Matraman: "13110",
    },
  },
};

const provinceSelect = document.getElementById("province");
const citySelect = document.getElementById("city");
const districtSelect = document.getElementById("district");
const resultBox = document.getElementById("result");
const form = document.getElementById("postCodeForm");

function resetSelect(selectElement, placeholder) {
  selectElement.innerHTML = `<option value="">-- ${placeholder} --</option>`;
}

function createSelect(selectElement, options) {
  options.forEach((item) => {
    const opt = document.createElement("option");
    opt.value = item;
    opt.textContent = item;
    selectElement.appendChild(opt);
  });
}

provinceSelect.addEventListener("change", () => {
  resetSelect(citySelect, "Select City/Regency");
  resetSelect(districtSelect, "Select District");

  if (provinceSelect.value) {
    const cities = Object.keys(postCodeData[provinceSelect.value]);
    createSelect(citySelect, cities);
  }
});

citySelect.addEventListener("change", () => {
  resetSelect(districtSelect, "Select District");

  if (provinceSelect.value && citySelect.value) {
    const districts = Object.keys(
      postCodeData[provinceSelect.value][citySelect.value]
    );
    createSelect(districtSelect, districts);
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const province = provinceSelect.value;
  const city = citySelect.value;
  const district = districtSelect.value;

  if (province && city && district) {
    const postalCode = postCodeData[province][city][district];
    resultBox.innerHTML = `
      <h3>Search Result</h3>
      <p>Postal Code for <b>${district}</b>, ${city}, ${province} is 
      <span style="color:#e91e63;font-weight:bold">${postalCode}</span></p>
    `;
  } else {
    resultBox.innerHTML = `
      <p style="color:red; text-align: center;">Please select Province, City/Regency, and District.</p>
    `;
  }
});
