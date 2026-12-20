/* GSAP optional animations */
(function () {
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const first = document.querySelector(".slide .txt");
  if (first) {
    gsap.from([...first.children, ".slide .art"], {
      y: 14,
      opacity: 0,
      duration: 0.45,
      stagger: 0.07,
      ease: "power2.out",
      clearProps: "all"
    });
  }

  if (!("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        gsap.from(e.target, {
          y: 12,
          opacity: 0,
          duration: 0.35,
          ease: "power1.out",
          clearProps: "all"
        });
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".card, .pcard").forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
  });
})();
