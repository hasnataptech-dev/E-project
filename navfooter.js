document.addEventListener("DOMContentLoaded", function () {

    // NAVBAR
    var navbar = document.getElementById("navbar");

    if (navbar) {
        navbar.innerHTML = `
           <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
  <div class="nav-logo">
            <img src="./images/website logo.png" class="logo">
            <div class="nav-text">
            <h5 class="tag">Noble Chronicles</h5>
            <p>Noble Science Stories</p>
            </div>
        </div>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarScroll">
    <li class="nav-item"><a class="navbar-link" href="index.html">Home</a></li> 
    <li class="nav-item"><a class="navbar-link" href="biography.html">Biography</a></li> 
    <li class="nav-item"><a class="navbar-link" href="awards-research.html">Awards & Research</a></li>
    <li class="nav-item"><a class="navbar-link" href="books.html">Books & Works</a></li>
    <li class="nav-item"><a class="navbar-link" href="education.html">Education & Career</a></li>
    <li class="nav-item"><a class="navbar-link" href="gallery.html">Gallery</a></li>
    <li class="nav-item"><a class="navbar-link" href="contact.html">Contact</a></li>
    <li class="nav-item"><a class="navbar-link" href="sitemap.html">References & Sitemap</a></li> 
    <li class="nav-item visitor-box"> 
            <i class="bi bi-people-fill"></i>
        <span id="visitorCount">Visitor Count:0</span>
            </li>
    </div>
  </div>
</nav>`;
    }

    // VISITOR COUNTER
    (function () {

        var STORAGE_KEY = 'marie_curie_bio_visits';
        var SESSION_KEY = 'marie_curie_bio_session_active';

        function updateVisitorCounter() {

            var countEl = document.getElementById('visitorCount');

            if (!countEl) return;

            try {
                var count = parseInt(
                    localStorage.getItem(STORAGE_KEY), 10
                ) || 0;

                if (sessionStorage.getItem(SESSION_KEY) !== 'true') {
                    count++;

                    localStorage.setItem(STORAGE_KEY, count);
                    sessionStorage.setItem(SESSION_KEY, 'true');
                }

                countEl.textContent =
                    'Visitor Count: ' + count.toLocaleString();

            } catch (error) {
                countEl.textContent = 'Visitor Count: 1';
            }
        }
        updateVisitorCounter();
    })();
});










var footerr=
document.getElementById("footer");
footer.innerHTML=`
<div id="ticker">
        <marquee id="tickerText" scrollamount="6">
            Loading Date, Time & Location...
        </marquee>
    </div>

<section class="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
    <div class="me-5 d-none d-lg-block">
      <span>Get connected with us on social networks:</span>
    </div>
    <div>
      <a href="" class="me-4 text-reset">
        <i class="fab fa-facebook-f"></i>
      </a>
      <a href="" class="me-4 text-reset">
        <i class="fab fa-twitter"></i>
      </a>
      <a href="" class="me-4 text-reset">
        <i class="fab fa-google"></i>
      </a>
      <a href="" class="me-4 text-reset">
        <i class="fab fa-instagram"></i>
      </a>
      <a href="" class="me-4 text-reset">
        <i class="fab fa-linkedin"></i>
      </a>
      <a href="" class="me-4 text-reset">
        <i class="fab fa-github"></i>
      </a>
    </div>
  </section>
  <section class="footer">
    <div class="container text-center text-md-start mt-5">
      <div class="row mt-3">
        <div class="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
          <h6 class="text-uppercase fw-bold mb-4">
            <i class="fas me-3"></i>Noble Chronicles
          </h6>
          <p>
            Noble Science Stories . Educational website
          </p>
        </div>
        <div class="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
          <h6 class="text-uppercase fw-bold mb-4">
            Explore
          </h6>
          <p>
            <a href="biography.html" class="text-reset">Nobel Prize Winners</a>
          </p>
          <p>
            <a href="education.html" class="text-reset">Education & Career</a>
          </p>
          <p>
            <a href="books.html" class="text-reset">Books & Works</a>
          </p>
          <p>
            <a href="awards-research" class="text-reset">Awards & Research</a>
          </p>
        </div>
        <div class="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
          <h6 class="text-uppercase fw-bold mb-4">
            Useful links
          </h6>
          <p>
            <a href="gallery.html" class="text-reset">Gallery</a>
          </p>
          <p>
            <a href="sitemap.html" class="text-reset">References & Sitemap</a>
          </p>
          <p>
            <a href="contact.html" class="text-reset">Contact</a>
          </p>
        </div>
        <!-- Grid column -->

        <!-- Grid column -->
        <div class="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
          <!-- Links -->
          <h6 class="text-uppercase fw-bold mb-4">Contact</h6>
          <p><i class="fas fa-home me-3"></i> Karachi, Khi 10012, Pakistan</p>
          <p>
            <i class="fas fa-envelope me-3"></i>
            info@example.com
          </p>
          <p><i class="fas fa-phone me-3"></i> + 01 234 567 88</p>
          <p><i class="fas fa-print me-3"></i> + 01 234 567 89</p>
        </div>
      </div>
    </div>
  </section>
  <div class="text-center p-4" style="background-color: rgba(0, 0, 0, 0.05);">
    © 2026 Copyright:
    <a class="text-reset fw-bold" href="https://NobelChronicles.com/">NobelChronicles.com</a>
  </div>`


  function updateTicker() {
  let now = new Date();
  let dateStr = now.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  const timeStr = now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const location = window.userLocation || 'Location unavailable';
  document.getElementById('tickerText').textContent =
    `LIVE UPDATE . Date:${dateStr} | Time:${timeStr} | Location:${location}`;
}

async function fetchLocation() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    if (data.city && data.country_name) {
      window.userLocation = `${data.city}, ${data.country_name}`;
    }
  } catch (error) {
    window.userLocation = Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  updateTicker();
}

fetchLocation();
setInterval(updateTicker, 1000);
