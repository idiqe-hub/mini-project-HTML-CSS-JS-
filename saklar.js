let currentPage = 0;
const slider = document.getElementById("slider");
const totalPages = slider.children.length;
const indicators = document.getElementById("indicators");

// buat titik sesuai jumlah page
for (let i = 0; i < totalPages; i++) {
  let dot = document.createElement("span");
  dot.classList = "w-3 h-3 rounded-full bg-gray-500 inline-block cursor-pointer transition";
  dot.addEventListener("click", () => {
    currentPage = i;
    updateSlide();
  });
  indicators.appendChild(dot);
}

function updateIndicators() {
  Array.from(indicators.children).forEach((dot, index) => {
    dot.classList = index === currentPage
      ? "w-3 h-3 rounded-full bg-white inline-block transition"
      : "w-3 h-3 rounded-full bg-gray-500 inline-block transition";
  });
}

function updateSlide() {
  slider.style.transform = `translateX(-${currentPage * 100}%)`;
  updateIndicators();
}

function nextSlide() {
  if (currentPage < totalPages - 1) {
    currentPage++;
    updateSlide();
  }
}

function prevSlide() {
  if (currentPage > 0) {
    currentPage--;
    updateSlide();
  }
}

// fungsi lampu
function saklar() {
  for (let i = 1; i <= 10; i++) {
    let toggle = document.getElementById(`default-toggle${i}`);
    let lampu = document.getElementById(`lampu${i}`);
    if (toggle && lampu) {
      lampu.src = toggle.checked ? "assets/images/on.gif" : "assets/images/off.gif";
    }
  }
}

//saklar ruangan
function saklarGrup(lampuIds, status) {
  lampuIds.forEach(id => {
    let toggle = document.getElementById(`default-toggle${id}`);
    let lampu = document.getElementById(`lampu${id}`);
    if (toggle && lampu) {
      toggle.checked = status;
      lampu.src = status ? "assets/images/on.gif" : "assets/images/off.gif";
    }
  });
}


// set indikator awal
updateIndicators();
