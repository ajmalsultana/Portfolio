const form = document.getElementById("contactForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

     emailjs.init({
  publicKey: "D9J4YN-tNzRwHxPzq",
});
    emailjs.sendForm(
        "service_ccb3vim",
        "template_gp1nddq",
        this
    )
   
    .then(() => {
        message.innerText = "Message sent successfully!";
        message.style.color = "green";
        form.reset();
    })
    .catch((error) => {
        message.innerText = "Failed to send message.";
        message.style.color = "red";
        console.error(error);
    });
});
emailjs.init("D9J4YN-tNzRwHxPzq");

    // Form submit
    function handleSubmit(e) {
      e.preventDefault();
      const status = document.getElementById('form-status');
      status.textContent = 'Sending...';
      emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.target)
        .then(() => { status.textContent = '✓ Message sent! I\'ll reply soon.'; e.target.reset(); })
        .catch(() => { status.textContent = '✗ Something went wrong. Please email me directly.'; });
    }

    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));

    // Typing effect for roles
    const roles = ['Full Stack Developer', 'MERN Stack Engineer', 'Frontend Developer', 'React Developer'];
    let ri = 0, ci = 0, deleting = false;
    const roleEl = document.getElementById('typed-role');
    function typeLoop() {
      const current = roles[ri];
      if (!deleting) {
        const text = current.slice(0, ++ci);
        roleEl.innerHTML = text + '<span class="cursor"></span>';
        if (ci === current.length) { deleting = true; setTimeout(typeLoop, 1800); return; }
      } else {
        const text = current.slice(0, --ci);
        roleEl.innerHTML = text + '<span class="cursor"></span>';
        if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
      }
      setTimeout(typeLoop, deleting ? 60 : 90);
    }
    typeLoop();


