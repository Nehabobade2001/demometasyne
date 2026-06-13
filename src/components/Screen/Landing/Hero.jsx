// // // import { useEffect, useRef } from "react";

// // // export default function HeroSection() {
// // //   const canvasRef = useRef(null);

// // //   useEffect(() => {
// // //     const canvas = canvasRef.current;
// // //     if (!canvas) return;
// // //     const ctx = canvas.getContext("2d");
// // //     let animId, t = 0;

// // //     const resize = () => {
// // //       canvas.width = canvas.offsetWidth;
// // //       canvas.height = canvas.offsetHeight;
// // //       initNodes();
// // //     };

// // //     let nodes = [];
// // //     const initNodes = () => {
// // //       nodes = Array.from({ length: 130 }, () => ({
// // //         x: Math.random() * canvas.width,
// // //         y: Math.random() * canvas.height,
// // //         vx: (Math.random() - 0.5) * 0.55,
// // //         vy: (Math.random() - 0.5) * 0.55,
// // //         r: Math.random() * 2.2 + 0.5,
// // //         pulse: Math.random() * Math.PI * 2,
// // //       }));
// // //     };

// // //     // Floating dust particles
// // //     const dust = Array.from({ length: 60 }, () => ({
// // //       x: Math.random(),
// // //       y: Math.random(),
// // //       size: Math.random() * 1.2 + 0.3,
// // //       speed: Math.random() * 0.0002 + 0.0001,
// // //       opacity: Math.random() * 0.5 + 0.15,
// // //     }));

// // //     // Glowing orbs (big soft blobs)
// // //     const orbs = [
// // //       { cx: 0.15, cy: 0.65, rx: 0.28, ry: 0.22, color: "38,28,8" },
// // //       { cx: 0.82, cy: 0.72, rx: 0.30, ry: 0.25, color: "30,22,5" },
// // //       { cx: 0.50, cy: 0.90, rx: 0.55, ry: 0.20, color: "25,18,4" },
// // //       { cx: 0.10, cy: 0.30, rx: 0.22, ry: 0.18, color: "20,15,3" },
// // //       { cx: 0.88, cy: 0.25, rx: 0.20, ry: 0.16, color: "22,16,4" },
// // //     ];

// // //     resize();
// // //     window.addEventListener("resize", resize);

// // //     const draw = () => {
// // //       t += 0.012;
// // //       ctx.clearRect(0, 0, canvas.width, canvas.height);

// // //       // ── 1. Soft glowing orbs ──
// // //       orbs.forEach(o => {
// // //         const gx = o.cx * canvas.width;
// // //         const gy = o.cy * canvas.height;
// // //         const rx = o.rx * canvas.width;
// // //         const ry = o.ry * canvas.height;
// // //         const r = Math.max(rx, ry);
// // //         const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
// // //         grad.addColorStop(0,   `rgba(${o.color},0.38)`);
// // //         grad.addColorStop(0.5, `rgba(${o.color},0.15)`);
// // //         grad.addColorStop(1,   `rgba(${o.color},0)`);
// // //         ctx.save();
// // //         ctx.scale(rx / r, ry / r);
// // //         ctx.beginPath();
// // //         ctx.arc(gx * (r / rx), gy * (r / ry), r, 0, Math.PI * 2);
// // //         ctx.fillStyle = grad;
// // //         ctx.fill();
// // //         ctx.restore();
// // //       });

// // //       // ── 2. Diagonal shimmer rays ──
// // //       const numRays = 6;
// // //       for (let i = 0; i < numRays; i++) {
// // //         const xBase = ((i / numRays) + (t * 0.012)) % 1.4 - 0.2;
// // //         const x1 = xBase * canvas.width;
// // //         const y1 = 0;
// // //         const x2 = x1 + canvas.height * 0.55;
// // //         const y2 = canvas.height;
// // //         const grad = ctx.createLinearGradient(x1, y1, x2, y2);
// // //         grad.addColorStop(0,   "rgba(201,168,76,0)");
// // //         grad.addColorStop(0.4, `rgba(201,168,76,${0.04 + 0.02 * Math.sin(t + i)})`);
// // //         grad.addColorStop(1,   "rgba(201,168,76,0)");
// // //         ctx.beginPath();
// // //         ctx.moveTo(x1 - 40, y1);
// // //         ctx.lineTo(x1 + 40, y1);
// // //         ctx.lineTo(x2 + 40, y2);
// // //         ctx.lineTo(x2 - 40, y2);
// // //         ctx.closePath();
// // //         ctx.fillStyle = grad;
// // //         ctx.fill();
// // //       }

// // //       // ── 3. Animated network mesh ──
// // //       nodes.forEach((n) => {
// // //         n.x += n.vx;
// // //         n.y += n.vy;
// // //         if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
// // //         if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
// // //         n.pulse += 0.025;
// // //       });

// // //       for (let i = 0; i < nodes.length; i++) {
// // //         for (let j = i + 1; j < nodes.length; j++) {
// // //           const dx = nodes[i].x - nodes[j].x;
// // //           const dy = nodes[i].y - nodes[j].y;
// // //           const dist = Math.sqrt(dx * dx + dy * dy);
// // //           if (dist < 180) {
// // //             const alpha = 0.28 * (1 - dist / 180);
// // //             ctx.beginPath();
// // //             ctx.strokeStyle = `rgba(184,151,46,${alpha})`;
// // //             ctx.lineWidth = 0.7;
// // //             ctx.moveTo(nodes[i].x, nodes[i].y);
// // //             ctx.lineTo(nodes[j].x, nodes[j].y);
// // //             ctx.stroke();
// // //           }
// // //         }
// // //       }

// // //       // Node dots with pulse glow
// // //       nodes.forEach((n) => {
// // //         const glow = 0.5 + 0.5 * Math.sin(n.pulse);
// // //         // outer glow ring
// // //         const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
// // //         grad.addColorStop(0,   `rgba(201,168,76,${0.25 * glow})`);
// // //         grad.addColorStop(1,   "rgba(201,168,76,0)");
// // //         ctx.beginPath();
// // //         ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
// // //         ctx.fillStyle = grad;
// // //         ctx.fill();
// // //         // solid core
// // //         ctx.beginPath();
// // //         ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
// // //         ctx.fillStyle = `rgba(220,185,90,${0.5 + 0.4 * glow})`;
// // //         ctx.fill();
// // //       });

// // //       // ── 4. Floating dust ──
// // //       dust.forEach((d) => {
// // //         d.y -= d.speed;
// // //         if (d.y < 0) d.y = 1;
// // //         ctx.beginPath();
// // //         ctx.arc(d.x * canvas.width, d.y * canvas.height, d.size, 0, Math.PI * 2);
// // //         ctx.fillStyle = `rgba(220,185,90,${d.opacity * (0.6 + 0.4 * Math.sin(t + d.x * 10))})`;
// // //         ctx.fill();
// // //       });

// // //       // ── 5. Mountain-range silhouette at bottom (like the image) ──
// // //       const W = canvas.width, H = canvas.height;
// // //       ctx.beginPath();
// // //       ctx.moveTo(0, H);
// // //       // left mountain cluster
// // //       ctx.lineTo(0, H * 0.72);
// // //       ctx.lineTo(W * 0.06, H * 0.60);
// // //       ctx.lineTo(W * 0.12, H * 0.68);
// // //       ctx.lineTo(W * 0.18, H * 0.52);
// // //       ctx.lineTo(W * 0.25, H * 0.63);
// // //       ctx.lineTo(W * 0.32, H * 0.48);
// // //       ctx.lineTo(W * 0.38, H * 0.58);
// // //       // center peaks
// // //       ctx.lineTo(W * 0.44, H * 0.42);
// // //       ctx.lineTo(W * 0.50, H * 0.55);
// // //       ctx.lineTo(W * 0.56, H * 0.40);
// // //       ctx.lineTo(W * 0.62, H * 0.52);
// // //       // right cluster
// // //       ctx.lineTo(W * 0.68, H * 0.46);
// // //       ctx.lineTo(W * 0.74, H * 0.57);
// // //       ctx.lineTo(W * 0.80, H * 0.50);
// // //       ctx.lineTo(W * 0.87, H * 0.62);
// // //       ctx.lineTo(W * 0.93, H * 0.55);
// // //       ctx.lineTo(W, H * 0.68);
// // //       ctx.lineTo(W, H);
// // //       ctx.closePath();

// // //       const mGrad = ctx.createLinearGradient(0, H * 0.4, 0, H);
// // //       mGrad.addColorStop(0,   "rgba(20,30,50,0.0)");
// // //       mGrad.addColorStop(0.3, "rgba(15,22,40,0.55)");
// // //       mGrad.addColorStop(1,   "rgba(7,15,28,0.95)");
// // //       ctx.fillStyle = mGrad;
// // //       ctx.fill();

// // //       // mountain edge glow line
// // //       ctx.beginPath();
// // //       ctx.moveTo(0, H * 0.72);
// // //       ctx.lineTo(W * 0.06, H * 0.60);
// // //       ctx.lineTo(W * 0.12, H * 0.68);
// // //       ctx.lineTo(W * 0.18, H * 0.52);
// // //       ctx.lineTo(W * 0.25, H * 0.63);
// // //       ctx.lineTo(W * 0.32, H * 0.48);
// // //       ctx.lineTo(W * 0.38, H * 0.58);
// // //       ctx.lineTo(W * 0.44, H * 0.42);
// // //       ctx.lineTo(W * 0.50, H * 0.55);
// // //       ctx.lineTo(W * 0.56, H * 0.40);
// // //       ctx.lineTo(W * 0.62, H * 0.52);
// // //       ctx.lineTo(W * 0.68, H * 0.46);
// // //       ctx.lineTo(W * 0.74, H * 0.57);
// // //       ctx.lineTo(W * 0.80, H * 0.50);
// // //       ctx.lineTo(W * 0.87, H * 0.62);
// // //       ctx.lineTo(W * 0.93, H * 0.55);
// // //       ctx.lineTo(W, H * 0.68);
// // //       ctx.strokeStyle = "rgba(184,151,46,0.18)";
// // //       ctx.lineWidth = 1.2;
// // //       ctx.stroke();

// // //       animId = requestAnimationFrame(draw);
// // //     };
// // //     draw();

// // //     return () => {
// // //       cancelAnimationFrame(animId);
// // //       window.removeEventListener("resize", resize);
// // //     };
// // //   }, []);

// // //   return (
// // //     <section
// // //       className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
// // //       style={{ background: "linear-gradient(160deg,#020B1E 0%,#0a1422 45%,#061325 100%)" }}
// // //     >
// // //       {/* Animated canvas */}
// // //       <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }} />

// // //       {/* Soft center radial to keep text readable */}
// // //       <div
// // //         className="absolute inset-0 pointer-events-none"
// // //         style={{
// // //           zIndex: 1,
// // //           background:
// // //             "radial-gradient(ellipse 70% 50% at 50% 42%,rgba(2,11,30,0.18) 0%,rgba(2,11,30,0.72) 60%,rgba(2,11,30,0.96) 100%)",
// // //         }}
// // //       />

// // //       {/* Content */}
// // //       <div className="relative flex flex-col items-center text-center px-6 py-24 max-w-5xl w-full mx-auto" style={{ zIndex: 2 }}>

// // //         {/* Badge */}
// // //         <div className="flex items-center gap-4 mb-10" style={{ animation: "fadeUp 0.8s ease both" }}>
// // //           <span className="block h-px w-20" style={{ background: "linear-gradient(90deg,transparent,#b8962c)" }} />
// // //           <div className="flex items-center gap-3">
// // //             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
// // //               <circle cx="7.5" cy="15.5" r="5.5" /><path d="M21 2l-9.6 9.6M15.5 7.5l3 3" />
// // //             </svg>
// // //             <svg width="22" height="18" viewBox="0 0 36 28" fill="none">
// // //               <ellipse cx="20" cy="16" rx="10" ry="8" fill="#c9a84c" opacity="0.9"/>
// // //               <ellipse cx="20" cy="13" rx="7" ry="7" fill="#b8892a"/>
// // //               <circle cx="20" cy="13" r="5" fill="#c9a84c"/>
// // //               <ellipse cx="8" cy="17" rx="7" ry="5" fill="#c9a84c" opacity="0.85"/>
// // //               <circle cx="20" cy="11" r="3.5" fill="#e8c86a"/>
// // //               <ellipse cx="20" cy="20" rx="5" ry="3" fill="#b8892a"/>
// // //               <circle cx="18.5" cy="10.5" r="1" fill="#5a3800"/>
// // //               <circle cx="21.5" cy="10.5" r="1" fill="#5a3800"/>
// // //               <path d="M19 12.5 Q20 13.5 21 12.5" stroke="#5a3800" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
// // //             </svg>
// // //           </div>
// // //           <p className="text-xs font-semibold" style={{ fontFamily:"'Cinzel',serif", color:"#c9a84c", letterSpacing:"0.26em" }}>
// // //             PRIVATE CAPITAL INTELLIGENCE
// // //           </p>
// // //           <span className="block h-px w-20" style={{ background:"linear-gradient(90deg,#b8962c,transparent)" }} />
// // //         </div>

// // //         {/* Headline */}
// // //         <h1 className="mb-8 leading-[1.07] tracking-tight" style={{ animation:"fadeUp 0.8s 0.15s ease both", opacity:0 }}>
// // //           <span className="block">
// // //             <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontStyle:"italic", fontWeight:400, fontSize:"clamp(2.8rem,7vw,6rem)", color:"#c9a84c" }}>
// // //               Structured{" "}
// // //             </span>
// // //             <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:400, fontSize:"clamp(2.8rem,7vw,6rem)", color:"#e8e0d0" }}>
// // //               Financial
// // //             </span>
// // //           </span>
// // //           <span className="block" style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:300, fontSize:"clamp(2.6rem,6.5vw,5.6rem)", color:"#ccc4b4" }}>
// // //             Growth Through
// // //           </span>
// // //           <span className="block" style={{ fontFamily:"'Playfair Display',Georgia,serif", fontWeight:700, fontSize:"clamp(3.2rem,8.5vw,7.5rem)", color:"#f0ead8", letterSpacing:"-0.01em" }}>
// // //             Intelligence
// // //           </span>
// // //         </h1>

// // //         {/* Para 1 */}
// // //         <p className="max-w-2xl mx-auto mb-5 leading-relaxed" style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontSize:"clamp(1rem,1.6vw,1.12rem)", color:"#9a9082", fontWeight:300, animation:"fadeUp 0.8s 0.3s ease both", opacity:0 }}>
// // //           MetaSynexa Capital is a private portfolio intelligence framework designed to create a disciplined ecosystem for strategic capital participation through hybrid market intelligence, structured risk governance, and performance-focused portfolio management.
// // //         </p>

// // //         {/* Para 2 */}
// // //         <p className="max-w-2xl mx-auto mb-14 leading-relaxed" style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontSize:"clamp(1rem,1.6vw,1.12rem)", color:"#9a9082", fontWeight:300, animation:"fadeUp 0.8s 0.42s ease both", opacity:0 }}>
// // //           Built on a{" "}
// // //           <span style={{ color:"#c9a84c", textDecoration:"underline", textUnderlineOffset:"3px", textDecorationColor:"rgba(201,168,76,0.4)" }}>
// // //             Dual Intelligence Trading Architecture
// // //           </span>
// // //           , MetaSynexa Capital integrates human expertise and artificial intelligence to support smarter market participation, stronger decision-making, and more disciplined capital management across dynamic financial environments.
// // //         </p>

// // //         {/* CTAs */}
// // //         <div className="hero-cta-row" style={{ animation:"fadeUp 0.8s 0.55s ease both", opacity:0 }}>
// // //           {/* Primary with spinning conic ring + spotlight */}
// // //           <div className="hero-btn-wrap">
// // //             <span aria-hidden className="hero-btn-ring" />
// // //             <span aria-hidden className="hero-btn-halo" />
// // //             <button
// // //               className="hero-btn-primary"
// // //               onMouseMove={e => {
// // //                 const r = e.currentTarget.getBoundingClientRect();
// // //                 const x = ((e.clientX - r.left) / r.width) * 100;
// // //                 const y = ((e.clientY - r.top) / r.height) * 100;
// // //                 e.currentTarget.style.setProperty("--hmx", `${x}%`);
// // //                 e.currentTarget.style.setProperty("--hmy", `${y}%`);
// // //               }}
// // //             >
// // //               <span className="hero-btn-spot" aria-hidden />
// // //               <span className="hero-btn-label">Explore Capital Framework</span>
// // //               <span className="hero-btn-arrow" aria-hidden>
// // //                 <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
// // //                   <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
// // //                 </svg>
// // //               </span>
// // //             </button>
// // //           </div>

// // //           {/* Secondary */}
// // //           <button
// // //             className="hero-btn-secondary"
// // //             onMouseMove={e => {
// // //               const r = e.currentTarget.getBoundingClientRect();
// // //               const x = ((e.clientX - r.left) / r.width) * 100;
// // //               const y = ((e.clientY - r.top) / r.height) * 100;
// // //               e.currentTarget.style.setProperty("--hmx", `${x}%`);
// // //               e.currentTarget.style.setProperty("--hmy", `${y}%`);
// // //             }}
// // //           >
// // //             <span className="hero-btn-spot" aria-hidden />
// // //             <span className="hero-btn-label">Request Strategic Consultation</span>
// // //             <span className="hero-btn-arrow" aria-hidden>
// // //               <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
// // //                 <path d="M1 5h19m-5-4l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
// // //               </svg>
// // //             </span>
// // //           </button>
// // //         </div>
// // //       </div>

// // //       {/* Section corner ornaments */}
// // //       <span aria-hidden className="hero-corner hero-corner-tl" />
// // //       <span aria-hidden className="hero-corner hero-corner-tr" />
// // //       <span aria-hidden className="hero-corner hero-corner-bl" />
// // //       <span aria-hidden className="hero-corner hero-corner-br" />

// // //       {/* Scroll indicator */}
// // //       <div aria-hidden className="hero-scroll" style={{ zIndex: 3 }}>
// // //         <span className="hero-scroll-line" />
// // //         <span className="hero-scroll-text">SCROLL</span>
// // //       </div>

// // //       <style>{`
// // //         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400&family=Cinzel:wght@400;600&display=swap');
// // //         @property --hero-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

// // //         @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
// // //         @keyframes heroSpin { to { --hero-a: 360deg; } }
// // //         @keyframes heroScrollDrop { 0% { transform:scaleY(0); transform-origin: top; } 50% { transform:scaleY(1); transform-origin:top; } 51% { transform:scaleY(1); transform-origin:bottom; } 100% { transform:scaleY(0); transform-origin:bottom; } }
// // //         @keyframes heroCornerFade { from { opacity:0 } to { opacity:1 } }

// // //         /* CTA row */
// // //         .hero-cta-row {
// // //           display: flex; flex-wrap: wrap; gap: 18px; justify-content: center;
// // //         }

// // //         /* Primary wrap with spinning conic + halo */
// // //         .hero-btn-wrap {
// // //           position: relative; display: inline-block;
// // //           border-radius: 4px; padding: 1.5px;
// // //         }
// // //         .hero-btn-ring {
// // //           content:''; position:absolute; inset:-1px; border-radius:4px;
// // //           background: conic-gradient(from var(--hero-a),
// // //             transparent 0deg, rgba(212,175,55,.95) 50deg, rgba(244,197,66,.9) 90deg,
// // //             rgba(0,191,255,.55) 150deg, transparent 220deg);
// // //           animation: heroSpin 2.8s linear infinite;
// // //           pointer-events: none;
// // //         }
// // //         .hero-btn-halo {
// // //           content:''; position:absolute; inset:-6px; border-radius:6px;
// // //           background: conic-gradient(from var(--hero-a),
// // //             transparent 0deg, rgba(212,175,55,.35) 60deg,
// // //             rgba(0,191,255,.22) 140deg, transparent 220deg);
// // //           animation: heroSpin 2.8s linear infinite;
// // //           filter: blur(12px); pointer-events:none;
// // //         }

// // //         /* primary button */
// // //         .hero-btn-primary {
// // //           position: relative; z-index: 1; overflow: hidden;
// // //           display: inline-flex; align-items: center; gap: 12px;
// // //           padding: 14px 30px; border: none; border-radius: 3px;
// // //           background: linear-gradient(135deg, #b78f1c 0%, #D4AF37 45%, #F4C542 100%);
// // //           color: #020B1E;
// // //           font-family:'Cinzel',serif; font-weight: 600; font-size:.78rem;
// // //           letter-spacing: .16em; text-transform: uppercase; cursor: pointer;
// // //           transition: filter .25s ease, transform .25s ease, box-shadow .25s ease;
// // //           white-space: nowrap;
// // //           box-shadow: 0 4px 18px rgba(212,175,55,.25);
// // //         }
// // //         .hero-btn-primary:hover {
// // //           filter: brightness(1.1);
// // //           transform: translateY(-2px);
// // //           box-shadow: 0 8px 28px rgba(244,197,66,.45), 0 0 22px rgba(0,191,255,.18);
// // //         }
// // //         .hero-btn-primary .hero-btn-arrow {
// // //           display: inline-flex; color: #020B1E;
// // //           transform: translateX(0); transition: transform .35s ease;
// // //         }
// // //         .hero-btn-primary:hover .hero-btn-arrow { transform: translateX(6px); }

// // //         /* secondary button */
// // //         .hero-btn-secondary {
// // //           position: relative; overflow: hidden;
// // //           display: inline-flex; align-items: center; gap: 12px;
// // //           padding: 14px 30px; border-radius: 4px;
// // //           background: rgba(6,19,37,.4);
// // //           backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
// // //           border: 1px solid rgba(212,175,55,.32);
// // //           color: rgba(240,234,216,.85);
// // //           font-family:'Cinzel',serif; font-weight: 500; font-size:.78rem;
// // //           letter-spacing:.16em; text-transform: uppercase;
// // //           cursor: pointer; transition: all .3s ease; white-space: nowrap;
// // //         }
// // //         .hero-btn-secondary:hover {
// // //           border-color: rgba(0,191,255,.6);
// // //           color: #F0EAD8;
// // //           background: rgba(0,191,255,.08);
// // //           box-shadow: 0 0 22px rgba(0,191,255,.25);
// // //           transform: translateY(-2px);
// // //         }
// // //         .hero-btn-secondary .hero-btn-arrow {
// // //           display: inline-flex; color: #c9a84c;
// // //           transform: translateX(0); transition: transform .35s ease, color .3s ease;
// // //         }
// // //         .hero-btn-secondary:hover .hero-btn-arrow { transform: translateX(6px); color: #00BFFF; }

// // //         /* spotlight overlay (mouse-tracked) */
// // //         .hero-btn-spot {
// // //           position: absolute; inset: 0; pointer-events: none;
// // //           background: radial-gradient(140px circle at var(--hmx,50%) var(--hmy,50%),
// // //             rgba(240,234,216,.18), transparent 60%);
// // //           opacity: 0; transition: opacity .35s ease;
// // //         }
// // //         .hero-btn-primary:hover .hero-btn-spot,
// // //         .hero-btn-secondary:hover .hero-btn-spot { opacity: 1; }

// // //         .hero-btn-label { position: relative; z-index: 1; }

// // //         /* Section corner ornaments */
// // //         .hero-corner {
// // //           position: absolute; width: 28px; height: 28px; z-index: 3;
// // //           border-style: solid; border-width: 0;
// // //           border-color: rgba(212,175,55,.4);
// // //           animation: heroCornerFade 1.4s ease 1.2s both;
// // //           pointer-events: none;
// // //         }
// // //         .hero-corner-tl { top: 24px; left: 24px; border-top-width:1px; border-left-width:1px; }
// // //         .hero-corner-tr { top: 24px; right: 24px; border-top-width:1px; border-right-width:1px; }
// // //         .hero-corner-bl { bottom: 24px; left: 24px; border-bottom-width:1px; border-left-width:1px; }
// // //         .hero-corner-br { bottom: 24px; right: 24px; border-bottom-width:1px; border-right-width:1px; }

// // //         /* Scroll indicator */
// // //         .hero-scroll {
// // //           position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%);
// // //           display: flex; flex-direction: column; align-items: center; gap: 8px;
// // //           animation: fadeUp 1s 1.4s ease both; opacity: 0;
// // //         }
// // //         .hero-scroll-line {
// // //           width: 1px; height: 38px;
// // //           background: linear-gradient(180deg, transparent, rgba(212,175,55,.8), transparent);
// // //           animation: heroScrollDrop 2.4s ease-in-out infinite;
// // //         }
// // //         .hero-scroll-text {
// // //           font-family:'Cinzel',serif; font-size:.55rem; font-weight:600;
// // //           letter-spacing:.42em; color: rgba(201,168,76,.7);
// // //         }
// // //       `}</style>
// // //     </section>
// // //   );
// // // }

// // import { useEffect, useRef } from "react";

// // export default function HeroSection() {
// //   const canvasRef = useRef(null);

// //   useEffect(() => {
// //     const canvas = canvasRef.current;
// //     if (!canvas) return;
// //     const ctx = canvas.getContext("2d");
// //     let animId, t = 0;
// //     let nodes = [], dust = [], W, H;

// //     const orbs = [
// //       { cx: 0.12, cy: 0.68, rx: 0.22, ry: 0.18, color: "40,28,6" },
// //       { cx: 0.35, cy: 0.85, rx: 0.30, ry: 0.16, color: "28,20,4" },
// //       { cx: 0.14, cy: 0.28, rx: 0.18, ry: 0.14, color: "22,15,3" },
// //       { cx: 0.88, cy: 0.70, rx: 0.24, ry: 0.20, color: "0,20,45" },
// //       { cx: 0.65, cy: 0.88, rx: 0.30, ry: 0.15, color: "0,15,40" },
// //       { cx: 0.85, cy: 0.28, rx: 0.20, ry: 0.16, color: "0,18,42" },
// //     ];

// //     const resize = () => {
// //       W = canvas.width = canvas.offsetWidth;
// //       H = canvas.height = canvas.offsetHeight;
// //       initNodes();
// //     };

// //     const initNodes = () => {
// //       nodes = Array.from({ length: 140 }, () => ({
// //         x: Math.random() * W,
// //         y: Math.random() * H,
// //         vx: (Math.random() - 0.5) * 0.5,
// //         vy: (Math.random() - 0.5) * 0.5,
// //         r: Math.random() * 2 + 0.5,
// //         pulse: Math.random() * Math.PI * 2,
// //         side: Math.random() > 0.5 ? "gold" : "blue",
// //       }));
// //       dust = Array.from({ length: 55 }, () => ({
// //         x: Math.random(),
// //         y: Math.random(),
// //         size: Math.random() * 1.1 + 0.3,
// //         speed: Math.random() * 0.00018 + 0.00008,
// //         opacity: Math.random() * 0.45 + 0.12,
// //         side: Math.random() > 0.5 ? "gold" : "blue",
// //       }));
// //     };

// //     const draw = () => {
// //       t += 0.011;
// //       ctx.clearRect(0, 0, W, H);

// //       // Orbs
// //       orbs.forEach((o) => {
// //         const gx = o.cx * W, gy = o.cy * H;
// //         const rx = o.rx * W, ry = o.ry * H;
// //         const r = Math.max(rx, ry);
// //         const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
// //         g.addColorStop(0, `rgba(${o.color},0.42)`);
// //         g.addColorStop(0.55, `rgba(${o.color},0.16)`);
// //         g.addColorStop(1, `rgba(${o.color},0)`);
// //         ctx.save();
// //         ctx.scale(rx / r, ry / r);
// //         ctx.beginPath();
// //         ctx.arc(gx * (r / rx), gy * (r / ry), r, 0, Math.PI * 2);
// //         ctx.fillStyle = g;
// //         ctx.fill();
// //         ctx.restore();
// //       });

// //       // Shimmer rays
// //       for (let i = 0; i < 8; i++) {
// //         const xBase = ((i / 8) + t * 0.010) % 1.4 - 0.2;
// //         const x1 = xBase * W, y1 = 0;
// //         const x2 = x1 + H * 0.5, y2 = H;
// //         const isLeft = x1 < W * 0.5;
// //         const col = isLeft ? "201,168,76" : "0,191,255";
// //         const a = 0.035 + 0.018 * Math.sin(t + i);
// //         const g = ctx.createLinearGradient(x1, y1, x2, y2);
// //         g.addColorStop(0, `rgba(${col},0)`);
// //         g.addColorStop(0.45, `rgba(${col},${a})`);
// //         g.addColorStop(1, `rgba(${col},0)`);
// //         ctx.beginPath();
// //         ctx.moveTo(x1 - 35, y1);
// //         ctx.lineTo(x1 + 35, y1);
// //         ctx.lineTo(x2 + 35, y2);
// //         ctx.lineTo(x2 - 35, y2);
// //         ctx.closePath();
// //         ctx.fillStyle = g;
// //         ctx.fill();
// //       }

// //       // Move nodes
// //       nodes.forEach((n) => {
// //         n.x += n.vx; n.y += n.vy;
// //         if (n.x < 0 || n.x > W) n.vx *= -1;
// //         if (n.y < 0 || n.y > H) n.vy *= -1;
// //         n.pulse += 0.022;
// //       });

// //       // Edges
// //       for (let i = 0; i < nodes.length; i++) {
// //         for (let j = i + 1; j < nodes.length; j++) {
// //           const dx = nodes[i].x - nodes[j].x;
// //           const dy = nodes[i].y - nodes[j].y;
// //           const dist = Math.sqrt(dx * dx + dy * dy);
// //           if (dist < 170) {
// //             const alpha = 0.25 * (1 - dist / 170);
// //             const bothLeft = nodes[i].x < W * 0.52 && nodes[j].x < W * 0.52;
// //             const bothRight = nodes[i].x > W * 0.48 && nodes[j].x > W * 0.48;
// //             let color;
// //             if (bothLeft) color = `rgba(184,151,46,${alpha})`;
// //             else if (bothRight) color = `rgba(0,191,255,${alpha * 0.8})`;
// //             else color = `rgba(140,140,160,${alpha * 0.5})`;
// //             ctx.beginPath();
// //             ctx.strokeStyle = color;
// //             ctx.lineWidth = 0.7;
// //             ctx.moveTo(nodes[i].x, nodes[i].y);
// //             ctx.lineTo(nodes[j].x, nodes[j].y);
// //             ctx.stroke();
// //           }
// //         }
// //       }

// //       // Node dots
// //       nodes.forEach((n) => {
// //         const glow = 0.5 + 0.5 * Math.sin(n.pulse);
// //         const isLeft = n.x < W * 0.5;
// //         const c1 = isLeft ? "201,168,76" : "0,191,255";
// //         const c2 = isLeft ? "220,185,90" : "60,210,255";
// //         const og = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
// //         og.addColorStop(0, `rgba(${c1},${0.28 * glow})`);
// //         og.addColorStop(1, `rgba(${c1},0)`);
// //         ctx.beginPath();
// //         ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
// //         ctx.fillStyle = og;
// //         ctx.fill();
// //         ctx.beginPath();
// //         ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
// //         ctx.fillStyle = `rgba(${c2},${0.5 + 0.38 * glow})`;
// //         ctx.fill();
// //       });

// //       // Dust
// //       dust.forEach((d) => {
// //         d.y -= d.speed;
// //         if (d.y < 0) d.y = 1;
// //         const c = d.side === "gold" ? "220,185,90" : "0,191,255";
// //         ctx.beginPath();
// //         ctx.arc(d.x * W, d.y * H, d.size, 0, Math.PI * 2);
// //         ctx.fillStyle = `rgba(${c},${d.opacity * (0.6 + 0.4 * Math.sin(t + d.x * 8))})`;
// //         ctx.fill();
// //       });

// //       // Vertical split glow
// //       const sg = ctx.createLinearGradient(W / 2 - 1, 0, W / 2 + 1, 0);
// //       sg.addColorStop(0, "rgba(201,168,76,0)");
// //       sg.addColorStop(0.5, `rgba(120,160,200,${0.08 + 0.04 * Math.sin(t * 0.7)})`);
// //       sg.addColorStop(1, "rgba(0,191,255,0)");
// //       ctx.fillStyle = sg;
// //       ctx.fillRect(W / 2 - 60, 0, 120, H);

// //       // Mountain silhouette
// //       ctx.beginPath();
// //       ctx.moveTo(0, H);
// //       ctx.lineTo(0, H * 0.73);
// //       ctx.lineTo(W * 0.06, H * 0.62);
// //       ctx.lineTo(W * 0.12, H * 0.69);
// //       ctx.lineTo(W * 0.18, H * 0.54);
// //       ctx.lineTo(W * 0.25, H * 0.64);
// //       ctx.lineTo(W * 0.32, H * 0.50);
// //       ctx.lineTo(W * 0.38, H * 0.60);
// //       ctx.lineTo(W * 0.44, H * 0.44);
// //       ctx.lineTo(W * 0.50, H * 0.56);
// //       ctx.lineTo(W * 0.56, H * 0.42);
// //       ctx.lineTo(W * 0.62, H * 0.54);
// //       ctx.lineTo(W * 0.68, H * 0.48);
// //       ctx.lineTo(W * 0.74, H * 0.58);
// //       ctx.lineTo(W * 0.80, H * 0.52);
// //       ctx.lineTo(W * 0.87, H * 0.63);
// //       ctx.lineTo(W * 0.93, H * 0.56);
// //       ctx.lineTo(W, H * 0.70);
// //       ctx.lineTo(W, H);
// //       ctx.closePath();
// //       const mg = ctx.createLinearGradient(0, H * 0.4, 0, H);
// //       mg.addColorStop(0, "rgba(10,18,35,0.0)");
// //       mg.addColorStop(0.28, "rgba(6,14,28,0.55)");
// //       mg.addColorStop(1, "rgba(3,8,18,0.97)");
// //       ctx.fillStyle = mg;
// //       ctx.fill();

// //       // Mountain edge glow line
// //       ctx.beginPath();
// //       ctx.moveTo(0, H * 0.73);
// //       ctx.lineTo(W * 0.06, H * 0.62); ctx.lineTo(W * 0.12, H * 0.69);
// //       ctx.lineTo(W * 0.18, H * 0.54); ctx.lineTo(W * 0.25, H * 0.64);
// //       ctx.lineTo(W * 0.32, H * 0.50); ctx.lineTo(W * 0.38, H * 0.60);
// //       ctx.lineTo(W * 0.44, H * 0.44); ctx.lineTo(W * 0.50, H * 0.56);
// //       ctx.lineTo(W * 0.56, H * 0.42); ctx.lineTo(W * 0.62, H * 0.54);
// //       ctx.lineTo(W * 0.68, H * 0.48); ctx.lineTo(W * 0.74, H * 0.58);
// //       ctx.lineTo(W * 0.80, H * 0.52); ctx.lineTo(W * 0.87, H * 0.63);
// //       ctx.lineTo(W * 0.93, H * 0.56); ctx.lineTo(W, H * 0.70);
// //       ctx.strokeStyle = "rgba(100,140,200,0.12)";
// //       ctx.lineWidth = 1;
// //       ctx.stroke();

// //       animId = requestAnimationFrame(draw);
// //     };

// //     resize();
// //     window.addEventListener("resize", resize);
// //     draw();

// //     return () => {
// //       cancelAnimationFrame(animId);
// //       window.removeEventListener("resize", resize);
// //     };
// //   }, []);

// //   const trackMouse = (e) => {
// //     const r = e.currentTarget.getBoundingClientRect();
// //     const x = ((e.clientX - r.left) / r.width) * 100;
// //     const y = ((e.clientY - r.top) / r.height) * 100;
// //     e.currentTarget.style.setProperty("--hx", `${x}%`);
// //     e.currentTarget.style.setProperty("--hy", `${y}%`);
// //   };

// //   return (
// //     <section
// //       className="hero-wrap"
// //       style={{ position: "relative", width: "100%", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", background: "linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%)" }}
// //     >
// //       {/* Animated canvas */}
// //       <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }} />

// //       {/* Vignette overlay — uses MS bg-deep so it blends with neighboring sections */}
// //       <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "radial-gradient(ellipse 80% 60% at 50% 44%,rgba(2,11,30,0.05) 0%,rgba(2,11,30,0.35) 55%,rgba(2,11,30,0.7) 100%)", pointerEvents: "none" }} />

   

// //       {/* Left side — Human Intelligence */}
// //       <div style={{ position: "absolute", top: "36%", left: "4%", zIndex: 3, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, pointerEvents: "none", animation: "fadeUp 1s 0.6s ease both", opacity: 0 }}>
// //         <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.6rem,1.6vw,0.82rem)", fontWeight: 600, letterSpacing: "0.2em", color: "#c9a84c", lineHeight: 1.4 }}>
// //           Human<br />Intelligence
// //         </span>
// //         {[
// //           { icon: <><circle cx="12" cy="8" r="5"/><path d="M3 21c0-4.4 4-8 9-8s9 3.6 9 8"/></>, label: "Experience" },
// //           { icon: <><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></>, label: "Judgment" },
// //           { icon: <path d="M2 20l10-16 10 16H2z"/>, label: "Strategy" },
// //         ].map(({ icon, label }) => (
// //           <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.2vw,0.68rem)", letterSpacing: "0.14em", color: "rgba(220,185,90,0.7)" }}>
// //             <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.8">{icon}</svg>
// //             {label}
// //           </div>
// //         ))}
// //       </div>

// //       {/* Right side — Artificial Intelligence */}
// //       <div style={{ position: "absolute", top: "36%", right: "4%", zIndex: 3, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, pointerEvents: "none", animation: "fadeUp 1s 0.8s ease both", opacity: 0 }}>
// //         <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.6rem,1.6vw,0.82rem)", fontWeight: 600, letterSpacing: "0.2em", color: "#00bfff", textAlign: "right", lineHeight: 1.4 }}>
// //           Artificial<br />Intelligence
// //         </span>
// //         {[
// //           { icon: <path d="M18 20V10M12 20V4M6 20v-6"/>, label: "Data Analysis" },
// //           { icon: <><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></>, label: "Precision" },
// //           { icon: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>, label: "Automation" },
// //         ].map(({ icon, label }) => (
// //           <div key={label} style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 8, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.2vw,0.68rem)", letterSpacing: "0.14em", color: "rgba(0,191,255,0.7)" }}>
// //             <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00bfff" strokeWidth="1.8">{icon}</svg>
// //             {label}
// //           </div>
// //         ))}
// //       </div>

// //       {/* Main content */}
// //       <div style={{ position: "relative", zIndex: 4, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "100px 24px 120px", maxWidth: 960, width: "100%", margin: "0 auto" }}>

// //         {/* Brand badge */}
// //         <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36, animation: "fadeUp 0.9s 0.1s ease both", opacity: 0 }}>
// //           <span style={{ display: "block", height: 1, width: 60, background: "linear-gradient(90deg,transparent,#b8962c)" }} />
// //           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round">
// //             <circle cx="7.5" cy="15.5" r="5.5" /><path d="M21 2l-9.6 9.6M15.5 7.5l3 3" />
// //           </svg>
// //           <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.55rem,1.3vw,0.72rem)", fontWeight: 600, letterSpacing: "0.28em", color: "#c9a84c" }}>
// //             Private Capital Intelligence
// //           </span>
// //           <span style={{ display: "block", height: 1, width: 60, background: "linear-gradient(90deg,#b8962c,transparent)" }} />
// //         </div>

// //         {/* Tag pill */}
// //         <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", border: "1px solid rgba(0,191,255,0.3)", borderRadius: 100, background: "rgba(0,191,255,0.05)", fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.1vw,0.62rem)", letterSpacing: "0.2em", color: "rgba(0,191,255,0.8)", marginBottom: 22, animation: "fadeUp 0.9s 0.22s ease both", opacity: 0 }}>
// //           <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#00bfff", boxShadow: "0 0 6px #00bfff", display: "inline-block" }} />
// //           Human + AI &nbsp;|&nbsp; A Powerful Hybrid System
// //         </div>

// //         {/* Headline */}
// //         <h1 style={{ marginBottom: 28, animation: "fadeUp 0.9s 0.35s ease both", opacity: 0, lineHeight: 1.06, fontFamily: "'Playfair Display',Georgia,serif" }}>
// //           <span style={{ fontStyle: "italic", fontWeight: 400, color: "#c9a84c", fontSize: "clamp(2.4rem,6.5vw,5.2rem)", display: "block" }}>
// //             Structured{" "}
// //             <span style={{ fontStyle: "normal", color: "#ece5d5" }}>Financial</span>
// //           </span>
// //           <span style={{ fontWeight: 300, color: "#ccc3b0", fontSize: "clamp(2.1rem,5.5vw,4.4rem)", display: "block" }}>
// //             Growth Through
// //           </span>
// //           <span style={{ fontWeight: 700, color: "#f2ead8", fontSize: "clamp(2.8rem,7.5vw,6.5rem)", display: "block", letterSpacing: "-0.01em" }}>
// //             Intelligence
// //           </span>
// //         </h1>

// //         {/* Divider */}
// //         <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28, animation: "fadeUp 0.9s 0.46s ease both", opacity: 0, width: "100%", maxWidth: 560 }}>
// //           <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,transparent,rgba(201,168,76,0.35))" }} />
// //           <span style={{ fontFamily: "'Cinzel',serif", fontSize: "0.6rem", letterSpacing: "0.3em", color: "rgba(201,168,76,0.55)" }}>MetaSynexa Capital</span>
// //           <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,rgba(201,168,76,0.35),transparent)" }} />
// //         </div>

// //         {/* Hybrid chips */}
// //         <div style={{ display: "flex", gap: 12, marginBottom: 36, animation: "fadeUp 0.9s 0.52s ease both", opacity: 0, flexWrap: "wrap", justifyContent: "center" }}>
// //           <span style={{ padding: "7px 18px", borderRadius: 4, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.52rem,1.1vw,0.65rem)", letterSpacing: "0.18em", fontWeight: 600, background: "rgba(184,150,44,0.1)", border: "1px solid rgba(184,150,44,0.35)", color: "#c9a84c" }}>
// //             Human Intelligence
// //           </span>
// //           <span style={{ fontFamily: "'Cinzel',serif", color: "rgba(255,255,255,0.3)", fontSize: "1.1rem", alignSelf: "center" }}>+</span>
// //           <span style={{ padding: "7px 18px", borderRadius: 4, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.52rem,1.1vw,0.65rem)", letterSpacing: "0.18em", fontWeight: 600, background: "rgba(0,191,255,0.07)", border: "1px solid rgba(0,191,255,0.3)", color: "#00bfff" }}>
// //             Artificial Intelligence
// //           </span>
// //         </div>

// //         {/* Para 1 */}
// //         <p style={{ maxWidth: 660, margin: "0 auto 18px", lineHeight: 1.75, fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: "clamp(0.95rem,1.6vw,1.08rem)", color: "#8a8275", fontWeight: 300, animation: "fadeUp 0.9s 0.6s ease both", opacity: 0 }}>
// //           MetaSynexa Capital is a private portfolio intelligence framework designed to create a disciplined ecosystem for strategic capital participation through hybrid market intelligence, structured risk governance, and performance-focused portfolio management.
// //         </p>

// //         {/* Para 2 */}
// //         <p style={{ maxWidth: 660, margin: "0 auto 18px", lineHeight: 1.75, fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: "clamp(0.95rem,1.6vw,1.08rem)", color: "#8a8275", fontWeight: 300, animation: "fadeUp 0.9s 0.68s ease both", opacity: 0 }}>
// //           Built on a{" "}
// //           <span style={{ color: "#c9a84c", textDecoration: "underline", textUnderlineOffset: 3, textDecorationColor: "rgba(201,168,76,0.4)" }}>
// //             Dual Intelligence Trading Architecture
// //           </span>
// //           , MetaSynexa Capital integrates human expertise and artificial intelligence to support smarter market participation, stronger decision-making, and more disciplined capital management across dynamic financial environments.
// //         </p>

// //         {/* CTAs */}
// //         <div style={{ display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "center", animation: "fadeUp 0.9s 0.75s ease both", opacity: 0, marginTop: 14 }}>
// //           {/* Primary */}
// //           <div style={{ position: "relative", display: "inline-block", borderRadius: 4, padding: 1.5 }}>
// //             <span aria-hidden style={{ content: "", position: "absolute", inset: -1, borderRadius: 4, background: "conic-gradient(from var(--hero-a),transparent 0deg,rgba(212,175,55,0.9) 50deg,rgba(244,197,66,0.85) 90deg,rgba(0,191,255,0.5) 150deg,transparent 220deg)", animation: "heroSpin 2.8s linear infinite", pointerEvents: "none", display: "block" }} />
// //             <span aria-hidden style={{ position: "absolute", inset: -6, borderRadius: 6, background: "conic-gradient(from var(--hero-a),transparent 0deg,rgba(212,175,55,0.3) 60deg,rgba(0,191,255,0.2) 140deg,transparent 220deg)", animation: "heroSpin 2.8s linear infinite", filter: "blur(12px)", pointerEvents: "none", display: "block" }} />
// //             <button
// //               onMouseMove={trackMouse}
// //               style={{ position: "relative", zIndex: 1, overflow: "hidden", display: "inline-flex", alignItems: "center", gap: 12, padding: "15px 32px", border: "none", borderRadius: 3, background: "linear-gradient(135deg,#b78f1c 0%,#D4AF37 45%,#F4C542 100%)", color: "#020B1E", fontFamily: "'Cinzel',serif", fontWeight: 600, fontSize: "0.76rem", letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap", boxShadow: "0 4px 18px rgba(212,175,55,0.2)" }}
// //             >
// //               <span style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(130px circle at var(--hx,50%) var(--hy,50%),rgba(255,255,255,0.15),transparent 60%)", opacity: 0, transition: "opacity .35s" }} className="btn-spot" />
// //               <span style={{ position: "relative", zIndex: 1 }}>Explore Capital Framework</span>
// //               <svg width="20" height="9" viewBox="0 0 20 9" fill="none">
// //                 <path d="M1 4.5h17m-4-3.5 4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
// //               </svg>
// //             </button>
// //           </div>

// //           {/* Secondary */}
// //           <button
// //             onMouseMove={trackMouse}
// //             style={{ position: "relative", overflow: "hidden", display: "inline-flex", alignItems: "center", gap: 12, padding: "15px 32px", borderRadius: 4, background: "rgba(6,20,40,0.45)", backdropFilter: "blur(12px)", border: "1px solid rgba(0,191,255,0.28)", color: "rgba(200,220,240,0.88)", fontFamily: "'Cinzel',serif", fontWeight: 500, fontSize: "0.76rem", letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}
// //           >
// //             <span style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(130px circle at var(--hx,50%) var(--hy,50%),rgba(255,255,255,0.12),transparent 60%)" }} />
// //             <span style={{ position: "relative", zIndex: 1 }}>Apply With Confidence</span>
// //             <svg width="20" height="9" viewBox="0 0 20 9" fill="none">
// //               <path d="M1 4.5h17m-4-3.5 4 3.5-4 3.5" stroke="#00bfff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
// //             </svg>
// //           </button>
// //         </div>

// //         {/* Trust row */}
// //         <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 40, animation: "fadeUp 0.9s 0.9s ease both", opacity: 0, flexWrap: "wrap", justifyContent: "center" }}>
// //           {[
// //             { icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>, color: "rgba(201,168,76,0.5)", label: "Experience Meets Technology" },
// //             { icon: <><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></>, color: "rgba(0,191,255,0.4)", label: "Precision Meets Judgment" },
// //             { icon: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>, color: "rgba(201,168,76,0.5)", label: "Built for the Future of Finance" },
// //           ].map(({ icon, color, label }, i) => (
// //             <span key={i} style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "'Cinzel',serif", fontSize: "0.58rem", letterSpacing: "0.18em", color: "rgba(160,148,128,0.6)" }}>
// //               {i > 0 && <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(201,168,76,0.4)", display: "inline-block", marginRight: 14 }} />}
// //               <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">{icon}</svg>
// //               {label}
// //             </span>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Corners */}
// //       {[
// //         { top: 20, left: 20, borderTop: "1px solid rgba(212,175,55,0.35)", borderLeft: "1px solid rgba(212,175,55,0.35)" },
// //         { top: 20, right: 20, borderTop: "1px solid rgba(212,175,55,0.35)", borderRight: "1px solid rgba(212,175,55,0.35)" },
// //         { bottom: 20, left: 20, borderBottom: "1px solid rgba(212,175,55,0.35)", borderLeft: "1px solid rgba(212,175,55,0.35)" },
// //         { bottom: 20, right: 20, borderBottom: "1px solid rgba(212,175,55,0.35)", borderRight: "1px solid rgba(212,175,55,0.35)" },
// //       ].map((s, i) => (
// //         <span key={i} aria-hidden style={{ position: "absolute", width: 28, height: 28, zIndex: 5, pointerEvents: "none", animation: "cornerFade 1.4s ease 1.3s both", opacity: 0, ...s }} />
// //       ))}

// //       {/* Scroll indicator */}
// //       <div aria-hidden style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "fadeUp 1s 1.5s ease both", opacity: 0, zIndex: 5 }}>
// //         <span style={{ width: 1, height: 36, background: "linear-gradient(180deg,transparent,rgba(212,175,55,0.75),transparent)", animation: "scrollDrop 2.4s ease-in-out infinite", display: "block" }} />
// //         <span style={{ fontFamily: "'Cinzel',serif", fontSize: "0.52rem", fontWeight: 600, letterSpacing: "0.44em", color: "rgba(201,168,76,0.65)" }}>Scroll</span>
// //       </div>

// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400&family=Cinzel:wght@400;600&display=swap');
// //         @property --hero-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
// //         @keyframes fadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
// //         @keyframes heroSpin { to { --hero-a: 360deg; } }
// //         @keyframes scrollDrop {
// //           0%   { transform:scaleY(0); transform-origin:top; }
// //           50%  { transform:scaleY(1); transform-origin:top; }
// //           51%  { transform:scaleY(1); transform-origin:bottom; }
// //           100% { transform:scaleY(0); transform-origin:bottom; }
// //         }
// //         @keyframes cornerFade { from{opacity:0} to{opacity:1} }
// //         button:hover { filter: brightness(1.1); transform: translateY(-2px); }
// //         button { transition: all 0.25s ease; }
// //       `}</style>
// //     </section>
// //   );
// // }
// import { useEffect, useRef } from "react";

// export default function HeroSection() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     let animId, t = 0;
//     let nodes = [], dust = [], W, H;

//     const orbs = [
//       { cx: 0.12, cy: 0.68, rx: 0.22, ry: 0.18, color: "40,28,6" },
//       { cx: 0.35, cy: 0.85, rx: 0.30, ry: 0.16, color: "28,20,4" },
//       { cx: 0.14, cy: 0.28, rx: 0.18, ry: 0.14, color: "22,15,3" },
//       { cx: 0.88, cy: 0.70, rx: 0.24, ry: 0.20, color: "0,20,45" },
//       { cx: 0.65, cy: 0.88, rx: 0.30, ry: 0.15, color: "0,15,40" },
//       { cx: 0.85, cy: 0.28, rx: 0.20, ry: 0.16, color: "0,18,42" },
//     ];

//     const resize = () => {
//       W = canvas.width = canvas.offsetWidth;
//       H = canvas.height = canvas.offsetHeight;
//       initNodes();
//     };

//     const initNodes = () => {
//       nodes = Array.from({ length: 140 }, () => ({
//         x: Math.random() * W,
//         y: Math.random() * H,
//         vx: (Math.random() - 0.5) * 0.5,
//         vy: (Math.random() - 0.5) * 0.5,
//         r: Math.random() * 2 + 0.5,
//         pulse: Math.random() * Math.PI * 2,
//         side: Math.random() > 0.5 ? "gold" : "blue",
//       }));
//       dust = Array.from({ length: 55 }, () => ({
//         x: Math.random(),
//         y: Math.random(),
//         size: Math.random() * 1.1 + 0.3,
//         speed: Math.random() * 0.00018 + 0.00008,
//         opacity: Math.random() * 0.45 + 0.12,
//         side: Math.random() > 0.5 ? "gold" : "blue",
//       }));
//     };

//     const draw = () => {
//       t += 0.011;
//       ctx.clearRect(0, 0, W, H);

//       orbs.forEach((o) => {
//         const gx = o.cx * W, gy = o.cy * H;
//         const rx = o.rx * W, ry = o.ry * H;
//         const r = Math.max(rx, ry);
//         const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
//         g.addColorStop(0, `rgba(${o.color},0.42)`);
//         g.addColorStop(0.55, `rgba(${o.color},0.16)`);
//         g.addColorStop(1, `rgba(${o.color},0)`);
//         ctx.save();
//         ctx.scale(rx / r, ry / r);
//         ctx.beginPath();
//         ctx.arc(gx * (r / rx), gy * (r / ry), r, 0, Math.PI * 2);
//         ctx.fillStyle = g;
//         ctx.fill();
//         ctx.restore();
//       });

//       for (let i = 0; i < 8; i++) {
//         const xBase = ((i / 8) + t * 0.010) % 1.4 - 0.2;
//         const x1 = xBase * W, y1 = 0;
//         const x2 = x1 + H * 0.5, y2 = H;
//         const isLeft = x1 < W * 0.5;
//         const col = isLeft ? "201,168,76" : "0,191,255";
//         const a = 0.035 + 0.018 * Math.sin(t + i);
//         const g = ctx.createLinearGradient(x1, y1, x2, y2);
//         g.addColorStop(0, `rgba(${col},0)`);
//         g.addColorStop(0.45, `rgba(${col},${a})`);
//         g.addColorStop(1, `rgba(${col},0)`);
//         ctx.beginPath();
//         ctx.moveTo(x1 - 35, y1);
//         ctx.lineTo(x1 + 35, y1);
//         ctx.lineTo(x2 + 35, y2);
//         ctx.lineTo(x2 - 35, y2);
//         ctx.closePath();
//         ctx.fillStyle = g;
//         ctx.fill();
//       }

//       nodes.forEach((n) => {
//         n.x += n.vx; n.y += n.vy;
//         if (n.x < 0 || n.x > W) n.vx *= -1;
//         if (n.y < 0 || n.y > H) n.vy *= -1;
//         n.pulse += 0.022;
//       });

//       for (let i = 0; i < nodes.length; i++) {
//         for (let j = i + 1; j < nodes.length; j++) {
//           const dx = nodes[i].x - nodes[j].x;
//           const dy = nodes[i].y - nodes[j].y;
//           const dist = Math.sqrt(dx * dx + dy * dy);
//           if (dist < 170) {
//             const alpha = 0.25 * (1 - dist / 170);
//             const bothLeft = nodes[i].x < W * 0.52 && nodes[j].x < W * 0.52;
//             const bothRight = nodes[i].x > W * 0.48 && nodes[j].x > W * 0.48;
//             let color;
//             if (bothLeft) color = `rgba(184,151,46,${alpha})`;
//             else if (bothRight) color = `rgba(0,191,255,${alpha * 0.8})`;
//             else color = `rgba(140,140,160,${alpha * 0.5})`;
//             ctx.beginPath();
//             ctx.strokeStyle = color;
//             ctx.lineWidth = 0.7;
//             ctx.moveTo(nodes[i].x, nodes[i].y);
//             ctx.lineTo(nodes[j].x, nodes[j].y);
//             ctx.stroke();
//           }
//         }
//       }

//       nodes.forEach((n) => {
//         const glow = 0.5 + 0.5 * Math.sin(n.pulse);
//         const c1 = n.x < W * 0.5 ? "201,168,76" : "0,191,255";
//         const c2 = n.x < W * 0.5 ? "220,185,90" : "60,210,255";
//         const og = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
//         og.addColorStop(0, `rgba(${c1},${0.28 * glow})`);
//         og.addColorStop(1, `rgba(${c1},0)`);
//         ctx.beginPath();
//         ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
//         ctx.fillStyle = og;
//         ctx.fill();
//         ctx.beginPath();
//         ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(${c2},${0.5 + 0.38 * glow})`;
//         ctx.fill();
//       });

//       dust.forEach((d) => {
//         d.y -= d.speed;
//         if (d.y < 0) d.y = 1;
//         const c = d.side === "gold" ? "220,185,90" : "0,191,255";
//         ctx.beginPath();
//         ctx.arc(d.x * W, d.y * H, d.size, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(${c},${d.opacity * (0.6 + 0.4 * Math.sin(t + d.x * 8))})`;
//         ctx.fill();
//       });

//       const sg = ctx.createLinearGradient(W / 2 - 1, 0, W / 2 + 1, 0);
//       sg.addColorStop(0, "rgba(201,168,76,0)");
//       sg.addColorStop(0.5, `rgba(120,160,200,${0.08 + 0.04 * Math.sin(t * 0.7)})`);
//       sg.addColorStop(1, "rgba(0,191,255,0)");
//       ctx.fillStyle = sg;
//       ctx.fillRect(W / 2 - 60, 0, 120, H);

//       ctx.beginPath();
//       ctx.moveTo(0, H);
//       ctx.lineTo(0, H * 0.73);
//       ctx.lineTo(W * 0.06, H * 0.62);
//       ctx.lineTo(W * 0.12, H * 0.69);
//       ctx.lineTo(W * 0.18, H * 0.54);
//       ctx.lineTo(W * 0.25, H * 0.64);
//       ctx.lineTo(W * 0.32, H * 0.50);
//       ctx.lineTo(W * 0.38, H * 0.60);
//       ctx.lineTo(W * 0.44, H * 0.44);
//       ctx.lineTo(W * 0.50, H * 0.56);
//       ctx.lineTo(W * 0.56, H * 0.42);
//       ctx.lineTo(W * 0.62, H * 0.54);
//       ctx.lineTo(W * 0.68, H * 0.48);
//       ctx.lineTo(W * 0.74, H * 0.58);
//       ctx.lineTo(W * 0.80, H * 0.52);
//       ctx.lineTo(W * 0.87, H * 0.63);
//       ctx.lineTo(W * 0.93, H * 0.56);
//       ctx.lineTo(W, H * 0.70);
//       ctx.lineTo(W, H);
//       ctx.closePath();
//       const mg = ctx.createLinearGradient(0, H * 0.4, 0, H);
//       mg.addColorStop(0, "rgba(10,18,35,0.0)");
//       mg.addColorStop(0.28, "rgba(6,14,28,0.55)");
//       mg.addColorStop(1, "rgba(3,8,18,0.97)");
//       ctx.fillStyle = mg;
//       ctx.fill();

//       ctx.beginPath();
//       ctx.moveTo(0, H * 0.73);
//       ctx.lineTo(W * 0.06, H * 0.62); ctx.lineTo(W * 0.12, H * 0.69);
//       ctx.lineTo(W * 0.18, H * 0.54); ctx.lineTo(W * 0.25, H * 0.64);
//       ctx.lineTo(W * 0.32, H * 0.50); ctx.lineTo(W * 0.38, H * 0.60);
//       ctx.lineTo(W * 0.44, H * 0.44); ctx.lineTo(W * 0.50, H * 0.56);
//       ctx.lineTo(W * 0.56, H * 0.42); ctx.lineTo(W * 0.62, H * 0.54);
//       ctx.lineTo(W * 0.68, H * 0.48); ctx.lineTo(W * 0.74, H * 0.58);
//       ctx.lineTo(W * 0.80, H * 0.52); ctx.lineTo(W * 0.87, H * 0.63);
//       ctx.lineTo(W * 0.93, H * 0.56); ctx.lineTo(W, H * 0.70);
//       ctx.strokeStyle = "rgba(100,140,200,0.12)";
//       ctx.lineWidth = 1;
//       ctx.stroke();

//       animId = requestAnimationFrame(draw);
//     };

//     resize();
//     window.addEventListener("resize", resize);
//     draw();

//     return () => {
//       cancelAnimationFrame(animId);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   const trackMouse = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     const x = ((e.clientX - r.left) / r.width) * 100;
//     const y = ((e.clientY - r.top) / r.height) * 100;
//     e.currentTarget.style.setProperty("--hx", `${x}%`);
//     e.currentTarget.style.setProperty("--hy", `${y}%`);
//   };

//   // Reusable shimmer styles
//   const goldShimmer = {
//     display: "inline-block",
//     background: "linear-gradient(90deg,#a07020 0%,#c9a84c 25%,#f5d87a 50%,#c9a84c 75%,#a07020 100%)",
//     backgroundSize: "200% auto",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//     backgroundClip: "text",
//     animation: "goldShimmer 3s ease-in-out infinite",
//   };

//   const blueShimmer = {
//     display: "inline-block",
//     background: "linear-gradient(90deg,#0077aa 0%,#00bfff 30%,#7ee8ff 55%,#00bfff 75%,#0077aa 100%)",
//     backgroundSize: "200% auto",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//     backgroundClip: "text",
//     animation: "blueShimmer 3.5s ease-in-out infinite",
//   };

//   const dualShimmer = {
//     display: "inline-block",
//     background: "linear-gradient(90deg,#f2ead8 0%,#ffffff 15%,#f5d87a 32%,#c9a84c 45%,#00bfff 60%,#7ee8ff 75%,#f2ead8 100%)",
//     backgroundSize: "300% auto",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//     backgroundClip: "text",
//     animation: "intelligenceSweep 4s ease-in-out infinite",
//   };

//   // Subtle light-blue haze behind a headline line
//   const lineHaze = {
//     position: "absolute",
//     inset: "0 -12px",
//     borderRadius: 10,
//     background: "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(0,191,255,0.07) 0%, transparent 70%)",
//     pointerEvents: "none",
//   };

//   return (
//     <section
//       className="hero-wrap"
//       style={{
//         position: "relative",
//         width: "100%",
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         overflow: "hidden",
//         background: "linear-gradient(160deg,#020B1E 0%,#061325 45%,#020B1E 100%)",
//       }}
//     >
//       {/* Animated canvas */}
//       <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }} />

//       {/* Vignette overlay */}
//       <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "radial-gradient(ellipse 80% 60% at 50% 44%,rgba(2,11,30,0.05) 0%,rgba(2,11,30,0.35) 55%,rgba(2,11,30,0.7) 100%)", pointerEvents: "none" }} />

//       {/* Left side — Human Intelligence */}
//       <div style={{ position: "absolute", top: "36%", left: "4%", zIndex: 3, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, pointerEvents: "none", animation: "fadeUp 1s 0.6s ease both", opacity: 0 }}>
//         <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.6rem,1.6vw,0.82rem)", fontWeight: 600, letterSpacing: "0.2em", color: "#c9a84c", lineHeight: 1.4 }}>
//           Human<br />Intelligence
//         </span>
//         {[
//           { icon: <><circle cx="12" cy="8" r="5"/><path d="M3 21c0-4.4 4-8 9-8s9 3.6 9 8"/></>, label: "Experience" },
//           { icon: <><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></>, label: "Judgment" },
//           { icon: <path d="M2 20l10-16 10 16H2z"/>, label: "Strategy" },
//         ].map(({ icon, label }) => (
//           <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.2vw,0.68rem)", letterSpacing: "0.14em", color: "rgba(220,185,90,0.7)" }}>
//             <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.8">{icon}</svg>
//             {label}
//           </div>
//         ))}
//       </div>

//       {/* Right side — Artificial Intelligence */}
//       <div style={{ position: "absolute", top: "36%", right: "4%", zIndex: 3, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, pointerEvents: "none", animation: "fadeUp 1s 0.8s ease both", opacity: 0 }}>
//         <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.6rem,1.6vw,0.82rem)", fontWeight: 600, letterSpacing: "0.2em", color: "#00bfff", textAlign: "right", lineHeight: 1.4 }}>
//           Artificial<br />Intelligence
//         </span>
//         {[
//           { icon: <path d="M18 20V10M12 20V4M6 20v-6"/>, label: "Data Analysis" },
//           { icon: <><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></>, label: "Precision" },
//           { icon: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>, label: "Automation" },
//         ].map(({ icon, label }) => (
//           <div key={label} style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 8, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.2vw,0.68rem)", letterSpacing: "0.14em", color: "rgba(0,191,255,0.7)" }}>
//             <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00bfff" strokeWidth="1.8">{icon}</svg>
//             {label}
//           </div>
//         ))}
//       </div>

//       {/* Main content */}
//       <div style={{ position: "relative", zIndex: 4, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "100px 24px 120px", maxWidth: 960, width: "100%", margin: "0 auto" }}>

//         {/* Brand badge */}
//         <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36, animation: "fadeUp 0.9s 0.1s ease both", opacity: 0 }}>
//           <span style={{ display: "block", height: 1, width: 60, background: "linear-gradient(90deg,transparent,#b8962c)" }} />
//           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round">
//             <circle cx="7.5" cy="15.5" r="5.5" /><path d="M21 2l-9.6 9.6M15.5 7.5l3 3" />
//           </svg>
//           <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.55rem,1.3vw,0.72rem)", fontWeight: 600, letterSpacing: "0.28em", color: "#c9a84c" }}>
//             Private Capital Intelligence
//           </span>
//           <span style={{ display: "block", height: 1, width: 60, background: "linear-gradient(90deg,#b8962c,transparent)" }} />
//         </div>

//         {/* Tag pill */}
//         <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", border: "1px solid rgba(0,191,255,0.3)", borderRadius: 100, background: "rgba(0,191,255,0.05)", fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.1vw,0.62rem)", letterSpacing: "0.2em", color: "rgba(0,191,255,0.8)", marginBottom: 22, animation: "fadeUp 0.9s 0.22s ease both", opacity: 0 }}>
//           <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#00bfff", boxShadow: "0 0 6px #00bfff", display: "inline-block" }} />
//           Human + AI &nbsp;|&nbsp; A Powerful Hybrid System
//         </div>

//         {/* ── HEADLINE — all 5 words highlighted + light-blue haze behind each line ── */}
//         <h1 style={{ marginBottom: 10, animation: "fadeUp 0.9s 0.35s ease both", opacity: 0, lineHeight: 1.12, fontFamily: "'Playfair Display',Georgia,serif" }}>

//           {/* Line 1: Structured Financial */}
//           <span style={{ fontStyle: "italic", fontWeight: 400, fontSize: "clamp(2.4rem,6.5vw,5.2rem)", display: "block", position: "relative" }}>
//             <span style={lineHaze} />
//             <span style={goldShimmer}>Structured</span>
//             {" "}
//             <span style={blueShimmer}>Financial</span>
//           </span>

//           {/* Line 2: Growth Through */}
//           <span style={{ fontWeight: 300, fontSize: "clamp(2.1rem,5.5vw,4.4rem)", display: "block", position: "relative" }}>
//             <span style={lineHaze} />
//             <span style={goldShimmer}>Growth</span>
//             {" "}
//             <span style={blueShimmer}>Through</span>
//           </span>

//           {/* Line 3: Intelligence */}
//           <span style={{ fontWeight: 700, fontSize: "clamp(2.8rem,7.5vw,6.5rem)", display: "block", letterSpacing: "-0.01em", position: "relative" }}>
//             <span style={{ ...lineHaze, background: "radial-gradient(ellipse 70% 100% at 50% 55%, rgba(0,191,255,0.10) 0%, rgba(100,180,255,0.04) 55%, transparent 80%)" }} />
//             <span style={dualShimmer}>Intelligence</span>
//           </span>
//         </h1>

//         {/* Glow bar */}
//         <div className="glow-bar-line" style={{ height: 2, marginBottom: 26, background: "linear-gradient(90deg,transparent,#c9a84c 35%,#00bfff 65%,transparent)", animation: "glowBar 3s ease-in-out infinite", animationFillMode: "both", animationDelay: "0.5s" }} />

//         {/* Divider */}
//         <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28, animation: "fadeUp 0.9s 0.46s ease both", opacity: 0, width: "100%", maxWidth: 560 }}>
//           <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,transparent,rgba(201,168,76,0.35))" }} />
//           <span style={{ fontFamily: "'Cinzel',serif", fontSize: "0.6rem", letterSpacing: "0.3em", color: "rgba(201,168,76,0.55)" }}>MetaSynexa Capital</span>
//           <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,rgba(201,168,76,0.35),transparent)" }} />
//         </div>

//         {/* Hybrid chips */}
//         <div style={{ display: "flex", gap: 12, marginBottom: 36, animation: "fadeUp 0.9s 0.52s ease both", opacity: 0, flexWrap: "wrap", justifyContent: "center" }}>
//           <span style={{ padding: "7px 18px", borderRadius: 4, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.52rem,1.1vw,0.65rem)", letterSpacing: "0.18em", fontWeight: 600, background: "rgba(184,150,44,0.1)", border: "1px solid rgba(184,150,44,0.35)", color: "#c9a84c" }}>
//             Human Intelligence
//           </span>
//           <span style={{ fontFamily: "'Cinzel',serif", color: "rgba(255,255,255,0.3)", fontSize: "1.1rem", alignSelf: "center" }}>+</span>
//           <span style={{ padding: "7px 18px", borderRadius: 4, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.52rem,1.1vw,0.65rem)", letterSpacing: "0.18em", fontWeight: 600, background: "rgba(0,191,255,0.07)", border: "1px solid rgba(0,191,255,0.3)", color: "#00bfff" }}>
//             Artificial Intelligence
//           </span>
//         </div>

//         {/* ── Para 1 — clearly visible ── */}
//         <p style={{
//           maxWidth: 660,
//           margin: "0 auto 16px",
//           lineHeight: 1.88,
//           fontFamily: "'Cormorant Garamond',Georgia,serif",
//           fontSize: "clamp(1.08rem,1.85vw,1.25rem)",
//           color: "#c8bfaf",
//           fontWeight: 400,
//           letterSpacing: "0.012em",
//           animation: "fadeUp 0.9s 0.6s ease both",
//           opacity: 0,
//           background: "rgba(0,140,220,0.05)",
//           borderRadius: 10,
//           padding: "20px 28px",
//           border: "1px solid rgba(0,191,255,0.09)",
//         }}>
//           MetaSynexa Capital is a private portfolio intelligence framework designed to create a disciplined ecosystem for strategic capital participation through{" "}
//           <span style={{ color: "#7ee8ff" }}>hybrid market intelligence</span>,{" "}
//           <span style={{ color: "#c9a84c" }}>structured risk governance</span>, and{" "}
//           <span style={{ color: "#7ee8ff" }}>performance-focused portfolio management</span>.
//         </p>

//         {/* ── Para 2 — clearly visible ── */}
//         <p style={{
//           maxWidth: 660,
//           margin: "0 auto 18px",
//           lineHeight: 1.88,
//           fontFamily: "'Cormorant Garamond',Georgia,serif",
//           fontSize: "clamp(1.08rem,1.85vw,1.25rem)",
//           color: "#c8bfaf",
//           fontWeight: 400,
//           letterSpacing: "0.012em",
//           animation: "fadeUp 0.9s 0.68s ease both",
//           opacity: 0,
//           background: "rgba(0,140,220,0.05)",
//           borderRadius: 10,
//           padding: "20px 28px",
//           border: "1px solid rgba(0,191,255,0.09)",
//         }}>
//           Built on a{" "}
//           <span style={{ color: "#c9a84c", textDecoration: "underline", textUnderlineOffset: 3, textDecorationColor: "rgba(201,168,76,0.5)" }}>
//             Dual Intelligence Trading Architecture
//           </span>
//           , MetaSynexa Capital integrates human expertise and artificial intelligence to support smarter market participation, stronger decision-making, and more disciplined capital management across dynamic financial environments.
//         </p>

//         {/* CTAs */}
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "center", animation: "fadeUp 0.9s 0.75s ease both", opacity: 0, marginTop: 14 }}>
//           {/* Primary */}
//           <div style={{ position: "relative", display: "inline-block", borderRadius: 4, padding: 1.5 }}>
//             <span aria-hidden style={{ content: "", position: "absolute", inset: -1, borderRadius: 4, background: "conic-gradient(from var(--hero-a),transparent 0deg,rgba(212,175,55,0.9) 50deg,rgba(244,197,66,0.85) 90deg,rgba(0,191,255,0.5) 150deg,transparent 220deg)", animation: "heroSpin 2.8s linear infinite", pointerEvents: "none", display: "block" }} />
//             <span aria-hidden style={{ position: "absolute", inset: -6, borderRadius: 6, background: "conic-gradient(from var(--hero-a),transparent 0deg,rgba(212,175,55,0.3) 60deg,rgba(0,191,255,0.2) 140deg,transparent 220deg)", animation: "heroSpin 2.8s linear infinite", filter: "blur(12px)", pointerEvents: "none", display: "block" }} />
//             <button
//               onMouseMove={trackMouse}
//               style={{ position: "relative", zIndex: 1, overflow: "hidden", display: "inline-flex", alignItems: "center", gap: 12, padding: "15px 32px", border: "none", borderRadius: 3, background: "linear-gradient(135deg,#b78f1c 0%,#D4AF37 45%,#F4C542 100%)", color: "#020B1E", fontFamily: "'Cinzel',serif", fontWeight: 600, fontSize: "0.76rem", letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap", boxShadow: "0 4px 18px rgba(212,175,55,0.2)" }}
//             >
//               <span style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(130px circle at var(--hx,50%) var(--hy,50%),rgba(255,255,255,0.15),transparent 60%)" }} />
//               <span style={{ position: "relative", zIndex: 1 }}>Explore Capital Framework</span>
//               <svg width="20" height="9" viewBox="0 0 20 9" fill="none">
//                 <path d="M1 4.5h17m-4-3.5 4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </button>
//           </div>

//           {/* Secondary */}
//           <button
//             onMouseMove={trackMouse}
//             style={{ position: "relative", overflow: "hidden", display: "inline-flex", alignItems: "center", gap: 12, padding: "15px 32px", borderRadius: 4, background: "rgba(6,20,40,0.45)", backdropFilter: "blur(12px)", border: "1px solid rgba(0,191,255,0.28)", color: "rgba(200,220,240,0.88)", fontFamily: "'Cinzel',serif", fontWeight: 500, fontSize: "0.76rem", letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}
//           >
//             <span style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(130px circle at var(--hx,50%) var(--hy,50%),rgba(255,255,255,0.12),transparent 60%)" }} />
//             <span style={{ position: "relative", zIndex: 1 }}>Apply With Confidence</span>
//             <svg width="20" height="9" viewBox="0 0 20 9" fill="none">
//               <path d="M1 4.5h17m-4-3.5 4 3.5-4 3.5" stroke="#00bfff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </button>
//         </div>

//         {/* Trust row */}
//         <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 40, animation: "fadeUp 0.9s 0.9s ease both", opacity: 0, flexWrap: "wrap", justifyContent: "center" }}>
//           {[
//             { icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>, color: "rgba(201,168,76,0.5)", label: "Experience Meets Technology" },
//             { icon: <><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></>, color: "rgba(0,191,255,0.4)", label: "Precision Meets Judgment" },
//             { icon: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>, color: "rgba(201,168,76,0.5)", label: "Built for the Future of Finance" },
//           ].map(({ icon, color, label }, i) => (
//             <span key={i} style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "'Cinzel',serif", fontSize: "0.58rem", letterSpacing: "0.18em", color: "rgba(160,148,128,0.6)" }}>
//               {i > 0 && <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(201,168,76,0.4)", display: "inline-block", marginRight: 14 }} />}
//               <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">{icon}</svg>
//               {label}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Corners */}
//       {[
//         { top: 20, left: 20, borderTop: "1px solid rgba(212,175,55,0.35)", borderLeft: "1px solid rgba(212,175,55,0.35)" },
//         { top: 20, right: 20, borderTop: "1px solid rgba(212,175,55,0.35)", borderRight: "1px solid rgba(212,175,55,0.35)" },
//         { bottom: 20, left: 20, borderBottom: "1px solid rgba(212,175,55,0.35)", borderLeft: "1px solid rgba(212,175,55,0.35)" },
//         { bottom: 20, right: 20, borderBottom: "1px solid rgba(212,175,55,0.35)", borderRight: "1px solid rgba(212,175,55,0.35)" },
//       ].map((s, i) => (
//         <span key={i} aria-hidden style={{ position: "absolute", width: 28, height: 28, zIndex: 5, pointerEvents: "none", animation: "cornerFade 1.4s ease 1.3s both", opacity: 0, ...s }} />
//       ))}

//       {/* Scroll indicator */}
//       <div aria-hidden style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "fadeUp 1s 1.5s ease both", opacity: 0, zIndex: 5 }}>
//         <span style={{ width: 1, height: 36, background: "linear-gradient(180deg,transparent,rgba(212,175,55,0.75),transparent)", animation: "scrollDrop 2.4s ease-in-out infinite", display: "block" }} />
//         <span style={{ fontFamily: "'Cinzel',serif", fontSize: "0.52rem", fontWeight: 600, letterSpacing: "0.44em", color: "rgba(201,168,76,0.65)" }}>Scroll</span>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400;500&family=Cinzel:wght@400;600&display=swap');

//         @property --hero-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(28px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes heroSpin { to { --hero-a: 360deg; } }

//         @keyframes goldShimmer {
//           0%   { background-position: 0% center; }
//           50%  { background-position: 100% center; }
//           100% { background-position: 0% center; }
//         }
//         @keyframes blueShimmer {
//           0%   { background-position: 0% center; }
//           50%  { background-position: 100% center; }
//           100% { background-position: 0% center; }
//         }
//         @keyframes intelligenceSweep {
//           0%   { background-position: 0% center; }
//           50%  { background-position: 100% center; }
//           100% { background-position: 0% center; }
//         }
//         @keyframes glowBar {
//           0%, 100% { opacity: 0.3; width: 80px; }
//           50%       { opacity: 1;   width: 180px; }
//         }
//         @keyframes scrollDrop {
//           0%   { transform: scaleY(0); transform-origin: top; }
//           50%  { transform: scaleY(1); transform-origin: top; }
//           51%  { transform: scaleY(1); transform-origin: bottom; }
//           100% { transform: scaleY(0); transform-origin: bottom; }
//         }
//         @keyframes cornerFade { from { opacity: 0; } to { opacity: 1; } }

//         .glow-bar-line { width: 100px; }

//         button:hover { filter: brightness(1.1); transform: translateY(-2px); }
//         button { transition: all 0.25s ease; }
//       `}</style>
//     </section>
//   );
// }

import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
  const canvasRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Track viewport for responsive layout
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 820);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId, t = 0;
    let nodes = [], dust = [], W, H;

    const orbs = [
      { cx: 0.12, cy: 0.68, rx: 0.22, ry: 0.18, color: "40,28,6" },
      { cx: 0.35, cy: 0.85, rx: 0.30, ry: 0.16, color: "28,20,4" },
      { cx: 0.14, cy: 0.28, rx: 0.18, ry: 0.14, color: "22,15,3" },
      { cx: 0.88, cy: 0.70, rx: 0.24, ry: 0.20, color: "0,20,45" },
      { cx: 0.65, cy: 0.88, rx: 0.30, ry: 0.15, color: "0,15,40" },
      { cx: 0.85, cy: 0.28, rx: 0.20, ry: 0.16, color: "0,18,42" },
    ];

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      initNodes();
    };

    const initNodes = () => {
      // Fewer nodes on mobile for performance
      const nodeCount = window.innerWidth <= 820 ? 70 : 140;
      const dustCount = window.innerWidth <= 820 ? 28 : 55;

      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2 + 0.5,
        pulse: Math.random() * Math.PI * 2,
        side: Math.random() > 0.5 ? "gold" : "blue",
      }));
      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 1.1 + 0.3,
        speed: Math.random() * 0.00018 + 0.00008,
        opacity: Math.random() * 0.45 + 0.12,
        side: Math.random() > 0.5 ? "gold" : "blue",
      }));
    };

    const draw = () => {
      t += 0.011;
      ctx.clearRect(0, 0, W, H);

      orbs.forEach((o) => {
        const gx = o.cx * W, gy = o.cy * H;
        const rx = o.rx * W, ry = o.ry * H;
        const r = Math.max(rx, ry);
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
        g.addColorStop(0, `rgba(${o.color},0.42)`);
        g.addColorStop(0.55, `rgba(${o.color},0.16)`);
        g.addColorStop(1, `rgba(${o.color},0)`);
        ctx.save();
        ctx.scale(rx / r, ry / r);
        ctx.beginPath();
        ctx.arc(gx * (r / rx), gy * (r / ry), r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();
      });

      for (let i = 0; i < 8; i++) {
        const xBase = ((i / 8) + t * 0.010) % 1.4 - 0.2;
        const x1 = xBase * W, y1 = 0;
        const x2 = x1 + H * 0.5, y2 = H;
        const isLeft = x1 < W * 0.5;
        const col = isLeft ? "201,168,76" : "0,191,255";
        const a = 0.035 + 0.018 * Math.sin(t + i);
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        g.addColorStop(0, `rgba(${col},0)`);
        g.addColorStop(0.45, `rgba(${col},${a})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.beginPath();
        ctx.moveTo(x1 - 35, y1);
        ctx.lineTo(x1 + 35, y1);
        ctx.lineTo(x2 + 35, y2);
        ctx.lineTo(x2 - 35, y2);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();
      }

      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        n.pulse += 0.022;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170) {
            const alpha = 0.25 * (1 - dist / 170);
            const bothLeft = nodes[i].x < W * 0.52 && nodes[j].x < W * 0.52;
            const bothRight = nodes[i].x > W * 0.48 && nodes[j].x > W * 0.48;
            let color;
            if (bothLeft) color = `rgba(184,151,46,${alpha})`;
            else if (bothRight) color = `rgba(0,191,255,${alpha * 0.8})`;
            else color = `rgba(140,140,160,${alpha * 0.5})`;
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.lineWidth = 0.7;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        const glow = 0.5 + 0.5 * Math.sin(n.pulse);
        const c1 = n.x < W * 0.5 ? "201,168,76" : "0,191,255";
        const c2 = n.x < W * 0.5 ? "220,185,90" : "60,210,255";
        const og = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
        og.addColorStop(0, `rgba(${c1},${0.28 * glow})`);
        og.addColorStop(1, `rgba(${c1},0)`);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = og;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c2},${0.5 + 0.38 * glow})`;
        ctx.fill();
      });

      dust.forEach((d) => {
        d.y -= d.speed;
        if (d.y < 0) d.y = 1;
        const c = d.side === "gold" ? "220,185,90" : "0,191,255";
        ctx.beginPath();
        ctx.arc(d.x * W, d.y * H, d.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c},${d.opacity * (0.6 + 0.4 * Math.sin(t + d.x * 8))})`;
        ctx.fill();
      });

      const sg = ctx.createLinearGradient(W / 2 - 1, 0, W / 2 + 1, 0);
      sg.addColorStop(0, "rgba(201,168,76,0)");
      sg.addColorStop(0.5, `rgba(120,160,200,${0.08 + 0.04 * Math.sin(t * 0.7)})`);
      sg.addColorStop(1, "rgba(0,191,255,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(W / 2 - 60, 0, 120, H);

      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, H * 0.73);
      ctx.lineTo(W * 0.06, H * 0.62);
      ctx.lineTo(W * 0.12, H * 0.69);
      ctx.lineTo(W * 0.18, H * 0.54);
      ctx.lineTo(W * 0.25, H * 0.64);
      ctx.lineTo(W * 0.32, H * 0.50);
      ctx.lineTo(W * 0.38, H * 0.60);
      ctx.lineTo(W * 0.44, H * 0.44);
      ctx.lineTo(W * 0.50, H * 0.56);
      ctx.lineTo(W * 0.56, H * 0.42);
      ctx.lineTo(W * 0.62, H * 0.54);
      ctx.lineTo(W * 0.68, H * 0.48);
      ctx.lineTo(W * 0.74, H * 0.58);
      ctx.lineTo(W * 0.80, H * 0.52);
      ctx.lineTo(W * 0.87, H * 0.63);
      ctx.lineTo(W * 0.93, H * 0.56);
      ctx.lineTo(W, H * 0.70);
      ctx.lineTo(W, H);
      ctx.closePath();
      const mg = ctx.createLinearGradient(0, H * 0.4, 0, H);
      mg.addColorStop(0, "rgba(10,18,35,0.0)");
      mg.addColorStop(0.28, "rgba(6,14,28,0.55)");
      mg.addColorStop(1, "rgba(3,8,18,0.97)");
      ctx.fillStyle = mg;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, H * 0.73);
      ctx.lineTo(W * 0.06, H * 0.62); ctx.lineTo(W * 0.12, H * 0.69);
      ctx.lineTo(W * 0.18, H * 0.54); ctx.lineTo(W * 0.25, H * 0.64);
      ctx.lineTo(W * 0.32, H * 0.50); ctx.lineTo(W * 0.38, H * 0.60);
      ctx.lineTo(W * 0.44, H * 0.44); ctx.lineTo(W * 0.50, H * 0.56);
      ctx.lineTo(W * 0.56, H * 0.42); ctx.lineTo(W * 0.62, H * 0.54);
      ctx.lineTo(W * 0.68, H * 0.48); ctx.lineTo(W * 0.74, H * 0.58);
      ctx.lineTo(W * 0.80, H * 0.52); ctx.lineTo(W * 0.87, H * 0.63);
      ctx.lineTo(W * 0.93, H * 0.56); ctx.lineTo(W, H * 0.70);
      ctx.strokeStyle = "rgba(100,140,200,0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const trackMouse = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--hx", `${x}%`);
    e.currentTarget.style.setProperty("--hy", `${y}%`);
  };

  // Reusable shimmer styles
  const goldShimmer = {
    display: "inline-block",
    background: "linear-gradient(90deg,#a07020 0%,#c9a84c 25%,#f5d87a 50%,#c9a84c 75%,#a07020 100%)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    animation: "goldShimmer 3s ease-in-out infinite",
  };

  const blueShimmer = {
    display: "inline-block",
    background: "linear-gradient(90deg,#0077aa 0%,#00bfff 30%,#7ee8ff 55%,#00bfff 75%,#0077aa 100%)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    animation: "blueShimmer 3.5s ease-in-out infinite",
  };

  const dualShimmer = {
    display: "inline-block",
    background: "linear-gradient(90deg,#f2ead8 0%,#ffffff 15%,#f5d87a 32%,#c9a84c 45%,#00bfff 60%,#7ee8ff 75%,#f2ead8 100%)",
    backgroundSize: "300% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    animation: "intelligenceSweep 4s ease-in-out infinite",
  };

  // Subtle light-blue haze behind a headline line
  const lineHaze = {
    position: "absolute",
    inset: "0 -12px",
    borderRadius: 10,
    background: "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(0,191,255,0.07) 0%, transparent 70%)",
    pointerEvents: "none",
  };

  // Pillar data (used for both desktop side columns AND mobile inline row)
  const humanPillars = [
    { icon: <><circle cx="12" cy="8" r="5"/><path d="M3 21c0-4.4 4-8 9-8s9 3.6 9 8"/></>, label: "Experience" },
    { icon: <><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></>, label: "Judgment" },
    { icon: <path d="M2 20l10-16 10 16H2z"/>, label: "Strategy" },
  ];
  const aiPillars = [
    { icon: <path d="M18 20V10M12 20V4M6 20v-6"/>, label: "Data Analysis" },
    { icon: <><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></>, label: "Precision" },
    { icon: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>, label: "Automation" },
  ];

  return (
    <section
      className="hero-wrap"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "linear-gradient(160deg,#0B1F3A 0%,#061325 45%,#020B1E 100%)",
      }}
    >
      {/* Animated canvas */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }} />

      {/* Vignette overlay */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "radial-gradient(ellipse 80% 60% at 50% 44%,rgba(2,11,30,0.05) 0%,rgba(2,11,30,0.35) 55%,rgba(2,11,30,0.7) 100%)", pointerEvents: "none" }} />

      {/* === DESKTOP-ONLY: Left side — Human Intelligence === */}
      {!isMobile && (
        <div style={{ position: "absolute", top: "36%", left: "4%", zIndex: 3, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, pointerEvents: "none", animation: "fadeUp 1s 0.6s ease both", opacity: 0 }}>
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.6rem,1.6vw,0.82rem)", fontWeight: 600, letterSpacing: "0.2em", color: "#c9a84c", lineHeight: 1.4 }}>
            Human<br />Intelligence
          </span>
          {humanPillars.map(({ icon, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.2vw,0.68rem)", letterSpacing: "0.14em", color: "rgba(220,185,90,0.7)" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.8">{icon}</svg>
              {label}
            </div>
          ))}
        </div>
      )}

      {/* === DESKTOP-ONLY: Right side — Artificial Intelligence === */}
      {!isMobile && (
        <div style={{ position: "absolute", top: "36%", right: "4%", zIndex: 3, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, pointerEvents: "none", animation: "fadeUp 1s 0.8s ease both", opacity: 0 }}>
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: "clamp(0.6rem,1.6vw,0.82rem)", fontWeight: 600, letterSpacing: "0.2em", color: "#00bfff", textAlign: "right", lineHeight: 1.4 }}>
            Artificial<br />Intelligence
          </span>
          {aiPillars.map(({ icon, label }) => (
            <div key={label} style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 8, fontFamily: "'Cinzel',serif", fontSize: "clamp(0.5rem,1.2vw,0.68rem)", letterSpacing: "0.14em", color: "rgba(0,191,255,0.7)" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00bfff" strokeWidth="1.8">{icon}</svg>
              {label}
            </div>
          ))}
        </div>
      )}

      {/* Main content */}
      <div style={{
        position: "relative",
        zIndex: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: isMobile ? "80px 16px 90px" : "100px 24px 120px",
        maxWidth: 960,
        width: "100%",
        margin: "0 auto",
      }}>

        {/* Brand badge */}
        <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 14, marginBottom: isMobile ? 24 : 36, animation: "fadeUp 0.9s 0.1s ease both", opacity: 0, flexWrap: "wrap", justifyContent: "center" }}>
          <span style={{ display: "block", height: 1, width: isMobile ? 30 : 60, background: "linear-gradient(90deg,transparent,#b8962c)" }} />
          <svg width={isMobile ? "15" : "18"} height={isMobile ? "15" : "18"} viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="7.5" cy="15.5" r="5.5" /><path d="M21 2l-9.6 9.6M15.5 7.5l3 3" />
          </svg>
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: isMobile ? "0.58rem" : "clamp(0.55rem,1.3vw,0.72rem)", fontWeight: 600, letterSpacing: isMobile ? "0.2em" : "0.28em", color: "#c9a84c" }}>
            Private Capital Intelligence
          </span>
          <span style={{ display: "block", height: 1, width: isMobile ? 30 : 60, background: "linear-gradient(90deg,#b8962c,transparent)" }} />
        </div>

        {/* Tag pill */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: isMobile ? "5px 14px" : "6px 18px", border: "1px solid rgba(0,191,255,0.3)", borderRadius: 100, background: "rgba(0,191,255,0.05)", fontFamily: "'Cinzel',serif", fontSize: isMobile ? "0.52rem" : "clamp(0.5rem,1.1vw,0.62rem)", letterSpacing: isMobile ? "0.14em" : "0.2em", color: "rgba(0,191,255,0.8)", marginBottom: isMobile ? 18 : 22, animation: "fadeUp 0.9s 0.22s ease both", opacity: 0, textAlign: "center" }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#00bfff", boxShadow: "0 0 6px #00bfff", display: "inline-block", flexShrink: 0 }} />
          {isMobile ? "Human + AI Hybrid" : "Human + AI  |  A Powerful Hybrid System"}
        </div>

        {/* ── HEADLINE ── */}
        <h1 style={{ marginBottom: 10, animation: "fadeUp 0.9s 0.35s ease both", opacity: 0, lineHeight: 1.12, fontFamily: "'Playfair Display',Georgia,serif", width: "100%" }}>

          {/* Line 1: Structured Financial */}
          <span style={{ fontStyle: "italic", fontWeight: 400, fontSize: isMobile ? "clamp(1.7rem,8vw,2.4rem)" : "clamp(2.4rem,6.5vw,5.2rem)", display: "block", position: "relative" }}>
            <span style={lineHaze} />
            <span style={goldShimmer}>Structured</span>
            {" "}
            <span style={blueShimmer}>Financial</span>
          </span>

          {/* Line 2: Growth Through */}
          <span style={{ fontWeight: 300, fontSize: isMobile ? "clamp(1.5rem,7vw,2.1rem)" : "clamp(2.1rem,5.5vw,4.4rem)", display: "block", position: "relative" }}>
            <span style={lineHaze} />
            <span style={goldShimmer}>Growth</span>
            {" "}
            <span style={blueShimmer}>Through</span>
          </span>

          {/* Line 3: Intelligence */}
          <span style={{ fontWeight: 700, fontSize: isMobile ? "clamp(2rem,9.5vw,2.8rem)" : "clamp(2.8rem,7.5vw,6.5rem)", display: "block", letterSpacing: "-0.01em", position: "relative" }}>
            <span style={{ ...lineHaze, background: "radial-gradient(ellipse 70% 100% at 50% 55%, rgba(0,191,255,0.10) 0%, rgba(100,180,255,0.04) 55%, transparent 80%)" }} />
            <span style={dualShimmer}>Intelligence</span>
          </span>
        </h1>

        {/* Glow bar */}
        <div className="glow-bar-line" style={{ height: 2, marginBottom: isMobile ? 20 : 26, background: "linear-gradient(90deg,transparent,#c9a84c 35%,#00bfff 65%,transparent)", animation: "glowBar 3s ease-in-out infinite", animationFillMode: "both", animationDelay: "0.5s" }} />

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: isMobile ? 22 : 28, animation: "fadeUp 0.9s 0.46s ease both", opacity: 0, width: "100%", maxWidth: 560 }}>
          <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,transparent,rgba(201,168,76,0.35))" }} />
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: isMobile ? "0.55rem" : "0.6rem", letterSpacing: "0.3em", color: "rgba(201,168,76,0.55)", whiteSpace: "nowrap" }}>MetaSynexa Capital</span>
          <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg,rgba(201,168,76,0.35),transparent)" }} />
        </div>

        {/* === MOBILE-ONLY: Pillars row (replaces side absolute labels) === */}
        {isMobile && (
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%",
            maxWidth: 480,
            gap: 10,
            marginBottom: 28,
            animation: "fadeUp 0.9s 0.5s ease both",
            opacity: 0,
            padding: "16px 12px",
            borderRadius: 10,
            background: "rgba(6,20,40,0.35)",
            border: "1px solid rgba(100,140,200,0.12)",
            backdropFilter: "blur(6px)",
          }}>
            {/* Human side */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
              <span style={{ fontFamily: "'Cinzel',serif", fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.18em", color: "#c9a84c", lineHeight: 1.3 }}>
                HUMAN<br />INTELLIGENCE
              </span>
              {humanPillars.map(({ icon, label }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'Cinzel',serif", fontSize: "0.55rem", letterSpacing: "0.1em", color: "rgba(220,185,90,0.78)" }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.8">{icon}</svg>
                  {label}
                </div>
              ))}
            </div>

            {/* Center separator */}
            <div style={{ width: 1, alignSelf: "stretch", background: "linear-gradient(180deg, transparent, rgba(120,160,200,0.25), transparent)" }} />

            {/* AI side */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
              <span style={{ fontFamily: "'Cinzel',serif", fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.18em", color: "#00bfff", textAlign: "right", lineHeight: 1.3 }}>
                ARTIFICIAL<br />INTELLIGENCE
              </span>
              {aiPillars.map(({ icon, label }) => (
                <div key={label} style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 6, fontFamily: "'Cinzel',serif", fontSize: "0.55rem", letterSpacing: "0.1em", color: "rgba(0,191,255,0.78)" }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#00bfff" strokeWidth="1.8">{icon}</svg>
                  {label}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hybrid chips */}
        <div style={{ display: "flex", gap: 12, marginBottom: isMobile ? 28 : 36, animation: "fadeUp 0.9s 0.52s ease both", opacity: 0, flexWrap: "wrap", justifyContent: "center" }}>
          <span style={{ padding: isMobile ? "6px 14px" : "7px 18px", borderRadius: 4, fontFamily: "'Cinzel',serif", fontSize: isMobile ? "0.55rem" : "clamp(0.52rem,1.1vw,0.65rem)", letterSpacing: "0.15em", fontWeight: 600, background: "rgba(184,150,44,0.1)", border: "1px solid rgba(184,150,44,0.35)", color: "#c9a84c" }}>
            Human Intelligence
          </span>
          <span style={{ fontFamily: "'Cinzel',serif", color: "rgba(255,255,255,0.3)", fontSize: "1.1rem", alignSelf: "center" }}>+</span>
          <span style={{ padding: isMobile ? "6px 14px" : "7px 18px", borderRadius: 4, fontFamily: "'Cinzel',serif", fontSize: isMobile ? "0.55rem" : "clamp(0.52rem,1.1vw,0.65rem)", letterSpacing: "0.15em", fontWeight: 600, background: "rgba(0,191,255,0.07)", border: "1px solid rgba(0,191,255,0.3)", color: "#00bfff" }}>
            Artificial Intelligence
          </span>
        </div>

        {/* ── Para 1 ── */}
        <p style={{
          maxWidth: 660,
          width: "100%",
          margin: "0 auto 16px",
          lineHeight: isMobile ? 1.7 : 1.88,
          fontFamily: "'Cormorant Garamond',Georgia,serif",
          fontSize: isMobile ? "1rem" : "clamp(1.08rem,1.85vw,1.25rem)",
          color: "#c8bfaf",
          fontWeight: 400,
          letterSpacing: "0.012em",
          animation: "fadeUp 0.9s 0.6s ease both",
          opacity: 0,
          background: "rgba(0,140,220,0.05)",
          borderRadius: 10,
          padding: isMobile ? "14px 16px" : "20px 28px",
          border: "1px solid rgba(0,191,255,0.09)",
          boxSizing: "border-box",
        }}>
          MetaSynexa Capital is a private portfolio intelligence framework designed to create a disciplined ecosystem for strategic capital participation through{" "}
          <span style={{ color: "#7ee8ff" }}>hybrid market intelligence</span>,{" "}
          <span style={{ color: "#c9a84c" }}>structured risk governance</span>, and{" "}
          <span style={{ color: "#7ee8ff" }}>performance-focused portfolio management</span>.
        </p>

        {/* ── Para 2 ── */}
        <p style={{
          maxWidth: 660,
          width: "100%",
          margin: "0 auto 18px",
          lineHeight: isMobile ? 1.7 : 1.88,
          fontFamily: "'Cormorant Garamond',Georgia,serif",
          fontSize: isMobile ? "1rem" : "clamp(1.08rem,1.85vw,1.25rem)",
          color: "#c8bfaf",
          fontWeight: 400,
          letterSpacing: "0.012em",
          animation: "fadeUp 0.9s 0.68s ease both",
          opacity: 0,
          background: "rgba(0,140,220,0.05)",
          borderRadius: 10,
          padding: isMobile ? "14px 16px" : "20px 28px",
          border: "1px solid rgba(0,191,255,0.09)",
          boxSizing: "border-box",
        }}>
          Built on a{" "}
          <span style={{ color: "#c9a84c", textDecoration: "underline", textUnderlineOffset: 3, textDecorationColor: "rgba(201,168,76,0.5)" }}>
            Dual Intelligence Trading Architecture
          </span>
          , MetaSynexa Capital integrates human expertise and artificial intelligence to support smarter market participation, stronger decision-making, and more disciplined capital management across dynamic financial environments.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: isMobile ? 12 : 18, justifyContent: "center", animation: "fadeUp 0.9s 0.75s ease both", opacity: 0, marginTop: 14, width: "100%" }}>
          {/* Primary */}
          <div style={{ position: "relative", display: "inline-block", borderRadius: 4, padding: 1.5 }}>
            <span aria-hidden style={{ content: "", position: "absolute", inset: -1, borderRadius: 4, background: "conic-gradient(from var(--hero-a),transparent 0deg,rgba(212,175,55,0.9) 50deg,rgba(244,197,66,0.85) 90deg,rgba(0,191,255,0.5) 150deg,transparent 220deg)", animation: "heroSpin 2.8s linear infinite", pointerEvents: "none", display: "block" }} />
            <span aria-hidden style={{ position: "absolute", inset: -6, borderRadius: 6, background: "conic-gradient(from var(--hero-a),transparent 0deg,rgba(212,175,55,0.3) 60deg,rgba(0,191,255,0.2) 140deg,transparent 220deg)", animation: "heroSpin 2.8s linear infinite", filter: "blur(12px)", pointerEvents: "none", display: "block" }} />
            <button
              onMouseMove={trackMouse}
              style={{ position: "relative", zIndex: 1, overflow: "hidden", display: "inline-flex", alignItems: "center", gap: 12, padding: isMobile ? "13px 22px" : "15px 32px", border: "none", borderRadius: 3, background: "linear-gradient(135deg,#b78f1c 0%,#D4AF37 45%,#F4C542 100%)", color: "#020B1E", fontFamily: "'Cinzel',serif", fontWeight: 600, fontSize: isMobile ? "0.68rem" : "0.76rem", letterSpacing: "0.14em", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap", boxShadow: "0 4px 18px rgba(212,175,55,0.2)" }}
            >
              <span style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(130px circle at var(--hx,50%) var(--hy,50%),rgba(255,255,255,0.15),transparent 60%)" }} />
              <span style={{ position: "relative", zIndex: 1 }}>{isMobile ? "Explore Framework" : "Explore Capital Framework"}</span>
              <svg width="20" height="9" viewBox="0 0 20 9" fill="none">
                <path d="M1 4.5h17m-4-3.5 4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Secondary */}
          <button
            onMouseMove={trackMouse}
            style={{ position: "relative", overflow: "hidden", display: "inline-flex", alignItems: "center", gap: 12, padding: isMobile ? "13px 22px" : "15px 32px", borderRadius: 4, background: "rgba(6,20,40,0.45)", backdropFilter: "blur(12px)", border: "1px solid rgba(0,191,255,0.28)", color: "rgba(200,220,240,0.88)", fontFamily: "'Cinzel',serif", fontWeight: 500, fontSize: isMobile ? "0.68rem" : "0.76rem", letterSpacing: "0.14em", textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap" }}
          >
            <span style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(130px circle at var(--hx,50%) var(--hy,50%),rgba(255,255,255,0.12),transparent 60%)" }} />
            <span style={{ position: "relative", zIndex: 1 }}>{isMobile ? "Apply Now" : "Apply With Confidence"}</span>
            <svg width="20" height="9" viewBox="0 0 20 9" fill="none">
              <path d="M1 4.5h17m-4-3.5 4 3.5-4 3.5" stroke="#00bfff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Trust row */}
        <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 14 : 28, marginTop: isMobile ? 28 : 40, animation: "fadeUp 0.9s 0.9s ease both", opacity: 0, flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>, color: "rgba(201,168,76,0.5)", label: "Experience Meets Technology" },
            { icon: <><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></>, color: "rgba(0,191,255,0.4)", label: "Precision Meets Judgment" },
            { icon: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>, color: "rgba(201,168,76,0.5)", label: "Built for the Future of Finance" },
          ].map(({ icon, color, label }, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "'Cinzel',serif", fontSize: isMobile ? "0.52rem" : "0.9rem", letterSpacing: "0.15em", color: "rgba(160,148,128,0.6)" }}>
              {i > 0 && !isMobile && <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(201,168,76,0.4)", display: "inline-block", marginRight: 14 }} />}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">{icon}</svg>
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Corners */}
      {[
        { top: 20, left: 20, borderTop: "1px solid rgba(212,175,55,0.35)", borderLeft: "1px solid rgba(212,175,55,0.35)" },
        { top: 20, right: 20, borderTop: "1px solid rgba(212,175,55,0.35)", borderRight: "1px solid rgba(212,175,55,0.35)" },
        { bottom: 20, left: 20, borderBottom: "1px solid rgba(212,175,55,0.35)", borderLeft: "1px solid rgba(212,175,55,0.35)" },
        { bottom: 20, right: 20, borderBottom: "1px solid rgba(212,175,55,0.35)", borderRight: "1px solid rgba(212,175,55,0.35)" },
      ].map((s, i) => (
        <span key={i} aria-hidden style={{ position: "absolute", width: isMobile ? 18 : 28, height: isMobile ? 18 : 28, zIndex: 5, pointerEvents: "none", animation: "cornerFade 1.4s ease 1.3s both", opacity: 0, ...s }} />
      ))}

      {/* Scroll indicator — hide on mobile to save space */}
      {!isMobile && (
        <div aria-hidden style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "fadeUp 1s 1.5s ease both", opacity: 0, zIndex: 5 }}>
          <span style={{ width: 1, height: 36, background: "linear-gradient(180deg,transparent,rgba(212,175,55,0.75),transparent)", animation: "scrollDrop 2.4s ease-in-out infinite", display: "block" }} />
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: "0.52rem", fontWeight: 600, letterSpacing: "0.44em", color: "rgba(201,168,76,0.65)" }}>Scroll</span>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400;500&family=Cinzel:wght@400;600&display=swap');

        @property --hero-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroSpin { to { --hero-a: 360deg; } }

        @keyframes goldShimmer {
          0%   { background-position: 0% center; }
          50%  { background-position: 100% center; }
          100% { background-position: 0% center; }
        }
        @keyframes blueShimmer {
          0%   { background-position: 0% center; }
          50%  { background-position: 100% center; }
          100% { background-position: 0% center; }
        }
        @keyframes intelligenceSweep {
          0%   { background-position: 0% center; }
          50%  { background-position: 100% center; }
          100% { background-position: 0% center; }
        }
        @keyframes glowBar {
          0%, 100% { opacity: 0.3; width: 80px; }
          50%       { opacity: 1;   width: 180px; }
        }
        @keyframes scrollDrop {
          0%   { transform: scaleY(0); transform-origin: top; }
          50%  { transform: scaleY(1); transform-origin: top; }
          51%  { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        @keyframes cornerFade { from { opacity: 0; } to { opacity: 1; } }

        .glow-bar-line { width: 100px; }

        button:hover { filter: brightness(1.1); transform: translateY(-2px); }
        button { transition: all 0.25s ease; }

        /* Prevent horizontal scroll on mobile */
        .hero-wrap { max-width: 100vw; }
      `}</style>
    </section>
  );
}