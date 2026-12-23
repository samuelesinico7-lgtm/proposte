export default function (el: HTMLElement) { new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { el.classList.add('su'); o.disconnect(); } }, { threshold: .3 }).observe(el); }
