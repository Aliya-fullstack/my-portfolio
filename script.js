
function toggleMenu() {
    const nav = document.getElementById("navMenu");
    nav.classList.toggle("show");
}
AOS.init();


        AOS.init();

        function animateLoader(progressId, textId, target) {
            const progressCircle = document.getElementById(progressId);
            const percentText = document.getElementById(textId);
            const radius = 65;
            const circleLength = 2 * Math.PI * radius;
            let current = 0;

            progressCircle.style.strokeDasharray = circleLength;
            const interval = setInterval(() => {
                if (current >= target) clearInterval(interval);
                else {
                    current++;
                    progressCircle.style.strokeDashoffset = circleLength - (circleLength * current) / 100;
                    percentText.textContent = current + "%";
                }
            }, 40);
        }


        animateLoader("progress-html", "percent-html", 90);
        animateLoader("progress-css", "percent-css", 95);
        animateLoader("progress-js", "percent-js", 83);
        animateLoader("progress-php", "percent-php", 80);
        animateLoader("progress-ps", "percent-ps", 92);
        animateLoader("progress-jq", "percent-jq", 88);

        


         const allImages = document.querySelectorAll(".webcover1 img, .webcover2 img, .webcover3 img");

    const overlay = document.getElementById("overlay");
    const overlayImg = document.getElementById("overlayImg");
    const closeBtn = document.getElementById("closeBtn");


    allImages.forEach(img => {
      img.addEventListener("click", () => {
        overlayImg.src = img.src;
        overlay.style.display = "flex";
      });
    });


    closeBtn.addEventListener("click", () => {
      overlay.style.display = "none";
    });

    overlay.addEventListener("click", e => {
      if (e.target === overlay) overlay.style.display = "none";
    });

     function animateFooterLines() {
      const windowBottom = window.innerHeight + window.scrollY;

      document.querySelectorAll('.footerline1, .footerline2').forEach(line => {
        const lineTop = line.getBoundingClientRect().top + window.scrollY;
        if (windowBottom > lineTop + 50) {
          line.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', animateFooterLines);
    window.addEventListener('load', animateFooterLines);