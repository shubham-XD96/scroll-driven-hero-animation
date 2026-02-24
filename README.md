Scroll-Driven Hero Section Animation — Project Brief
Objective
The goal of this assignment is to evaluate your understanding of frontend animations, scroll-based interactions, and smooth UI behavior using modern web technologies. You are required to recreate a hero section animation inspired by the given reference, focusing on motion quality, smoothness, and interaction logic.

The final output should be a fully functional, responsive hero section that animates on page load and responds to scroll with a smooth, progress‑driven motion.

Reference
Live Demo: https://paraschaturvedi.github.io/car-scroll-animation
Study the scroll‑based movement of the visual element (the car) and the overall premium feel of the animations.

Functional Requirements
1. Hero Section Layout
The hero section must occupy exactly the first screen (100vh), i.e., “above the fold”.

Headline: Display a letter‑spaced headline exactly as:
W E L C O M E I T Z F I Z Z
(Spacing between letters and words should be clearly visible; feel free to use CSS letter-spacing and word-spacing.)

Statistics: Below the headline, show at least three impact metrics (e.g., “95% – Customer Satisfaction”, “2.5x – Faster Delivery”, “100+ – Projects Delivered”). Each statistic must include a percentage (or number) and a short description.

The layout should be visually balanced and responsive (mobile, tablet, desktop). Use Tailwind CSS for styling.

2. Initial Load Animation
On page load, the headline should appear with a smooth, premium animation — e.g., a gentle fade‑in combined with a slight vertical movement (staggered by word or letter is a plus).

Immediately after the headline, the three statistics should animate in one by one with a subtle delay between them.

All animations must feel fluid and not abrupt. Use GSAP for these intro animations.

3. Scroll‑Based Animation (Core Feature)
The hero section must contain a main visual element (an image / illustration / object). You may choose any appropriate asset (e.g., a car, a product image, or an abstract shape) that suits the design.

As the user scrolls down the page, this visual element should move smoothly based on the scroll progress. The movement can be a translation (horizontal, vertical, or both), a rotation, or a scale — as long as it is clearly tied to scroll.

The animation must be progress‑driven, not time‑based. For example:

At scroll position 0 (top), the element starts at position A.

At scroll position where the hero section leaves the viewport (or at a predefined end point), the element reaches position B.

The motion should be continuous and follow the scroll direction (forward/backward).

Use GSAP ScrollTrigger (or a combination of ScrollTrigger and scroll(update) with interpolation) to link the animation to scroll progress.

Apply easing or interpolation so the motion feels natural — avoid linear movements unless they fit the design.

4. Motion & Performance Guidelines
All animations must be smooth and performant (target 60fps).

Prefer transform properties (translate, scale, rotate) for moving elements — never animate top/left/width/height if avoidable.

Avoid heavy calculations or forced layout reflows inside scroll event handlers. Use GSAP’s ScrollTrigger which is optimised for performance.

Ensure the experience remains smooth even on slower devices.

Technical Stack (Mandatory)
HTML – Semantic structure.

CSS – Styling, with Tailwind CSS as the primary utility framework.

JavaScript – Logic and animations.

GSAP – For both initial load animations and scroll‑driven animation (ScrollTrigger).

React.js – The project must be built using React.js with functional components and hooks.

Optional (Plus Points)
Bootstrap – If you choose to use Bootstrap for layout help (in addition to Tailwind), it will be considered a plus, but not required.

Additional polish: subtle parallax effects, smooth scrolling of the whole page, or custom easing curves.

Responsiveness that goes beyond basic stacking.