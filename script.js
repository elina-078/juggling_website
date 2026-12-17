document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('v2-current-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    const menuBtn = document.getElementById('v2-menu-btn');
    const mobileNav = document.getElementById('v2-mobile-nav');
    const navLinks = document.querySelectorAll('.v2-nav-link, .v2-mobile-link');
    const sections = document.querySelectorAll('main section[data-section]');
    const progressBar = document.getElementById('scroll-progress');
    let currentSectionId = 'about';
    let navLockUntil = 0;

    // --- Mobile Drawer ---
    const setMenuOpen = (isOpen) => {
        if (!menuBtn || !mobileNav) return;
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        mobileNav.hidden = !isOpen;
    };

    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
            setMenuOpen(!isOpen);
        });

        mobileNav.addEventListener('click', (e) => {
            if (e.target.closest('.v2-mobile-link')) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('click', (e) => {
            if (!mobileNav.hidden && !e.target.closest('#v2-header')) {
                setMenuOpen(false);
            }
        });
    }

    // --- Deterministic Scrollspy + Section Atmosphere ---
    const setActiveNav = (sectionId) => {
        currentSectionId = sectionId;
        document.body.setAttribute('data-active-section', sectionId);
        navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-section') === sectionId);
        });
    };

    const getVisibleSectionId = () => {
        if (sections.length === 0) return currentSectionId;
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
            return sections[sections.length - 1].getAttribute('data-section') || currentSectionId;
        }
        let activeId = sections[0].getAttribute('data-section') || 'about';
        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= 160) {
                activeId = section.getAttribute('data-section') || activeId;
            }
        });
        return activeId;
    };

    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('data-section');
            if (!targetId) return;
            e.preventDefault();
            setMenuOpen(false);
            navLockUntil = Date.now() + 2500;
            setActiveNav(targetId);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.replaceState(null, '', `#${targetId}`);
            }
        });
    });

    const releaseNavLock = () => {
        navLockUntil = 0;
    };
    window.addEventListener('wheel', releaseNavLock, { passive: true });
    window.addEventListener('touchstart', releaseNavLock, { passive: true });

    const initialHash = window.location.hash.replace('#', '');
    if (['about', 'props', 'learning', 'tricks', 'generator'].includes(initialHash)) {
        navLockUntil = Date.now() + 2500;
        setActiveNav(initialHash);
    }

    // --- Scroll-Driven Juggling Motion Engine ---
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ball1 = document.getElementById('scroll-ball-1');
    const ball2 = document.getElementById('scroll-ball-2');
    const ball3 = document.getElementById('scroll-ball-3');
    const club1 = document.getElementById('scroll-club-1');
    const club2 = document.getElementById('scroll-club-2');
    const ring1 = document.getElementById('scroll-ring-1');
    const arcPath = document.getElementById('scroll-arc-path');
    const heroIntro = document.querySelector('.v2-hero-intro');
    const propMediaImgs = document.querySelectorAll('.v2-prop-media img');

    // Scene 1: Passing jugglers
    const scenePassing = document.getElementById('scene-passing');
    const jugglerLeft = document.getElementById('juggler-left');
    const jugglerRight = document.getElementById('juggler-right');
    const jlUpper = document.getElementById('jl-upper');
    const jrUpper = document.getElementById('jr-upper');
    const jlArmFront = document.getElementById('jl-arm-front');
    const jlArmBack = document.getElementById('jl-arm-back');
    const jrArmFront = document.getElementById('jr-arm-front');
    const jrArmBack = document.getElementById('jr-arm-back');
    const passClub1 = document.getElementById('pass-club-1');
    const passClub2 = document.getElementById('pass-club-2');
    const passClub3 = document.getElementById('pass-club-3');

    // Scene 2: Integrated Tightrope Stage (between Learning & Tricks)
    const tightropeStage = document.getElementById('tightrope-stage');
    const tightropePath = document.getElementById('tightrope-path');
    const unicyclist = document.getElementById('scroll-unicyclist');
    const uniWheel = document.getElementById('uni-wheel');
    const uniCrankFar = document.getElementById('uni-crank-far');
    const uniPedalFar = document.getElementById('uni-pedal-far');
    const uniCrankNear = document.getElementById('uni-crank-near');
    const uniPedalNear = document.getElementById('uni-pedal-near');
    const uniLegFar = document.getElementById('uni-leg-far');
    const uniLegNear = document.getElementById('uni-leg-near');
    const uniArmL = document.getElementById('uni-arm-l');
    const uniArmR = document.getElementById('uni-arm-r');
    const uniScarf = document.getElementById('uni-scarf');
    const uniRing1 = document.getElementById('uni-ring-1');
    const uniRing2 = document.getElementById('uni-ring-2');
    const uniRing3 = document.getElementById('uni-ring-3');

    // Scene 3: Generator Finale & Interactive DOM Anchors
    const sceneFinale = document.getElementById('scene-finale');
    const torch1 = document.getElementById('scroll-torch-1');
    const torch2 = document.getElementById('scroll-torch-2');
    const diabolo = document.getElementById('scroll-diabolo');
    const propsSection = document.getElementById('props');
    const simCard = document.querySelector('.v2-sim-card');
    const simToolbar = document.querySelector('.v2-sim-toolbar');
    const interactionRipple = document.getElementById('interaction-ripple');
    const allCards = Array.from(document.querySelectorAll('.v2-card'));

    let hoveredCard = null;
    let burstEnergy = 0;
    let lastLightCheck = 0;

    const triggerRippleAt = (x, y) => {
        if (!interactionRipple || prefersReducedMotion) return;
        interactionRipple.style.setProperty('--rx', `${x.toFixed(1)}px`);
        interactionRipple.style.setProperty('--ry', `${y.toFixed(1)}px`);
        interactionRipple.classList.remove('is-popping');
        void interactionRipple.offsetWidth;
        interactionRipple.classList.add('is-popping');
    };

    allCards.forEach((card) => {
        card.addEventListener('pointerenter', () => {
            if (window.innerWidth < 768) return;
            hoveredCard = card;
            const rect = card.getBoundingClientRect();
            triggerRippleAt(rect.left + rect.width * 0.5, rect.top);
            if (rafId === null && !prefersReducedMotion) {
                lastTime = 0;
                rafId = window.requestAnimationFrame(tick);
            }
        });
        card.addEventListener('pointerleave', () => {
            if (hoveredCard === card) hoveredCard = null;
        });
    });

    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (e0, e1, x) => {
        const t = clamp01((x - e0) / (e1 - e0));
        return t * t * (3 - 2 * t);
    };
    const windowBand = (x, inStart, inEnd, outStart, outEnd) =>
        smoothstep(inStart, inEnd, x) * (1 - smoothstep(outStart, outEnd, x));

    // Exact 2-bone Inverse Kinematics solver (Law of Cosines)
    const solve2BoneIK = (sx, sy, tx, ty, l1, l2, bendDir) => {
        const dx = tx - sx;
        const dy = ty - sy;
        const rawD = Math.hypot(dx, dy);
        const minD = Math.abs(l1 - l2) + 0.5;
        const maxD = l1 + l2 - 0.5;
        const d = Math.max(minD, Math.min(maxD, rawD));
        const ux = rawD > 0.001 ? dx / rawD : 0;
        const uy = rawD > 0.001 ? dy / rawD : 1;
        const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
        const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
        const px = -uy * bendDir;
        const py = ux * bendDir;
        return {
            x: sx + a * ux + h * px,
            y: sy + a * uy + h * py
        };
    };

    const limbPath = (sx, sy, jx, jy, tx, ty) =>
        `M${sx.toFixed(1)} ${sy.toFixed(1)} L${jx.toFixed(1)} ${jy.toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)}`;

    let arcLength = 0;
    if (arcPath && typeof arcPath.getTotalLength === 'function') {
        arcLength = arcPath.getTotalLength();
        arcPath.style.strokeDasharray = `${arcLength}`;
        arcPath.style.strokeDashoffset = `${arcLength}`;
    }

    let anySceneActive = false;

    const renderChoreography = (scrollY, animTime) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        const p = clamp01(scrollY / maxScroll);
        anySceneActive = false;

        if (progressBar) {
            progressBar.style.width = `${(p * 100).toFixed(1)}%`;
        }

        if (prefersReducedMotion) {
            if (ball1) ball1.style.transform = `translate3d(${vw * 0.12}px, ${vh * 0.2}px, 0)`;
            if (ball2) ball2.style.transform = `translate3d(${vw * 0.82}px, ${vh * 0.28}px, 0)`;
            if (ball3) ball3.style.transform = `translate3d(${vw * 0.72}px, ${vh * 0.65}px, 0)`;
            if (club1) club1.style.transform = `translate3d(${vw * 0.05}px, ${vh * 0.45}px, 0) rotate(-18deg)`;
            if (club2) club2.style.transform = `translate3d(${vw * 0.88}px, ${vh * 0.55}px, 0) rotate(22deg)`;
            if (ring1) ring1.style.transform = `translate3d(${vw * 0.18}px, ${vh * 0.72}px, 0)`;
            return;
        }

        const a = scrollY * 0.0026;
        const minX = vw * 0.06;
        const spanX = vw * 0.82;

        // 3 juggling balls weaving in calmer cascade arcs (+ gentle hover attraction + proximity lighting)
        let b1x = minX + ((Math.sin(a) + 1) * 0.5) * spanX;
        let b1y = vh * (0.74 - Math.abs(Math.cos(a)) * 0.58);
        if (hoveredCard && vw >= 768) {
            const hr = hoveredCard.getBoundingClientRect();
            if (hr.bottom > 0 && hr.top < vh) {
                b1x = lerp(b1x, hr.left + hr.width * 0.5, 0.35);
                b1y = lerp(b1y, Math.max(82, hr.top - 10), 0.35);
            }
        }
        if (ball1) {
            ball1.style.transform = `translate3d(${b1x.toFixed(1)}px, ${b1y.toFixed(1)}px, 0) rotate(${(a * 90).toFixed(1)}deg)`;
        }

        const a2 = a + 2.1;
        const b2x = minX + ((Math.sin(a2) + 1) * 0.5) * spanX;
        const b2y = vh * (0.74 - Math.abs(Math.cos(a2)) * 0.58);
        if (ball2) {
            ball2.style.transform = `translate3d(${b2x.toFixed(1)}px, ${b2y.toFixed(1)}px, 0) rotate(${(-a2 * 95).toFixed(1)}deg)`;
        }

        const a3 = a + 4.2;
        const b3x = minX + ((Math.sin(a3) + 1) * 0.5) * spanX;
        const b3y = vh * (0.74 - Math.abs(Math.cos(a3)) * 0.58);
        if (ball3) {
            ball3.style.transform = `translate3d(${b3x.toFixed(1)}px, ${b3y.toFixed(1)}px, 0) rotate(${(a3 * 110).toFixed(1)}deg)`;
        }

        // Proximity card lighting (~every 80ms)
        const nowMs = performance.now();
        if (nowMs - lastLightCheck >= 80) {
            lastLightCheck = nowMs;
            const balls = [
                { cls: 'is-lit-cyan', x: b1x + 19, y: b1y + 19 },
                { cls: 'is-lit-gold', x: b2x + 21, y: b2y + 21 },
                { cls: 'is-lit-rose', x: b3x + 18, y: b3y + 18 }
            ];
            allCards.forEach((card) => {
                const cr = card.getBoundingClientRect();
                card.classList.remove('is-lit-cyan', 'is-lit-gold', 'is-lit-rose');
                if (cr.bottom < 0 || cr.top > vh) return;
                const targetX = cr.left + cr.width * 0.5;
                const targetY = cr.top + Math.min(90, cr.height * 0.35);
                let bestCls = '';
                let bestDist = 185;
                balls.forEach((b) => {
                    const dist = Math.hypot(b.x - targetX, b.y - targetY);
                    if (dist < bestDist) {
                        bestDist = dist;
                        bestCls = b.cls;
                    }
                });
                if (bestCls) card.classList.add(bestCls);
            });
        }

        // 2 spinning juggling clubs drifting along left & right edges
        if (club1) {
            const x = vw * 0.055 + Math.sin(a * 0.7) * (vw * 0.035);
            const y = vh * (0.14 + p * 0.56);
            club1.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(scrollY * 0.22).toFixed(1)}deg)`;
        }
        if (club2) {
            const x = vw * 0.87 - Math.cos(a * 0.6) * (vw * 0.04);
            const y = vh * (0.76 - p * 0.54);
            club2.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(-scrollY * 0.24).toFixed(1)}deg)`;
        }

        // Juggling ring gliding in a diagonal arc
        if (ring1) {
            const x = vw * (0.12 + p * 0.68);
            const y = vh * (0.72 - Math.sin(p * Math.PI) * 0.46);
            const s = 0.85 + Math.sin(p * Math.PI) * 0.3;
            ring1.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(scrollY * 0.16).toFixed(1)}deg) scale(${s.toFixed(3)})`;
        }

        // Scene 1: Two Jugglers Passing 3 Clubs anchored directly to #props section
        if (scenePassing && propsSection) {
            const propsRect = propsSection.getBoundingClientRect();
            const vis = smoothstep(vh * 0.88, vh * 0.62, propsRect.top) * smoothstep(vh * 0.12, vh * 0.38, propsRect.bottom);
            scenePassing.style.opacity = vis.toFixed(3);
            if (vis > 0.01) {
                anySceneActive = true;
                const enter = smoothstep(vh * 0.88, vh * 0.52, propsRect.top) * smoothstep(vh * 0.12, vh * 0.42, propsRect.bottom);
                const scale = vw < 768 ? 0.65 : 1;
                const jugglerW = 112 * scale;
                const leftTargetX = vw * 0.025;
                const rightTargetX = vw * 0.975 - jugglerW;
                const leftX = -130 + (leftTargetX + 130) * enter;
                const rightX = (vw + 30) + (rightTargetX - (vw + 30)) * enter;
                const jugglerY = Math.max(82, Math.min(vh - 200, propsRect.top + 96));

                if (jugglerLeft) {
                    jugglerLeft.style.transform = `translate3d(${leftX.toFixed(1)}px, ${jugglerY.toFixed(1)}px, 0) scale(${scale})`;
                }
                if (jugglerRight) {
                    jugglerRight.style.transform = `translate3d(${rightX.toFixed(1)}px, ${jugglerY.toFixed(1)}px, 0) scale(${scale})`;
                }

                // Siteswap 3 timing: 3 clubs over 2-beat period -> each hand catches every P_hand = 2/3 beat
                const passT = animTime * 0.85;
                const pHand = 2 / 3;
                const dwellBeats = 0.28;
                const dwellFrac = dwellBeats / pHand;

                const getHandLocal = (hPhase) => {
                    if (hPhase <= dwellFrac) {
                        const d = hPhase / dwellFrac;
                        if (d < 0.5) {
                            const k = d * 2;
                            return { x: lerp(112, 94, k), y: lerp(62, 82, k), tilt: lerp(18, 42, k) };
                        }
                        const k = (d - 0.5) * 2;
                        return { x: lerp(94, 115, k), y: lerp(82, 50, k), tilt: lerp(42, 26, k) };
                    }
                    const r = (hPhase - dwellFrac) / (1 - dwellFrac);
                    const s = r * r * (3 - 2 * r);
                    return {
                        x: lerp(115, 112, s),
                        y: lerp(50, 62, s) + Math.sin(s * Math.PI) * 6,
                        tilt: lerp(26, 18, s)
                    };
                };

                const hLeftPhase = (((passT % pHand) + pHand) % pHand) / pHand;
                const hRightPhase = ((((passT + 1 / 3) % pHand) + pHand) % pHand) / pHand;
                const lh = getHandLocal(hLeftPhase);
                const rh = getHandLocal(hRightPhase);

                const leanL = Math.sin(hLeftPhase * Math.PI * 2) * 2.8;
                const leanR = Math.sin(hRightPhase * Math.PI * 2) * 2.8;
                if (jlUpper) jlUpper.setAttribute('transform', `rotate(${leanL.toFixed(2)} 47 98)`);
                if (jrUpper) jrUpper.setAttribute('transform', `rotate(${leanR.toFixed(2)} 47 98)`);

                const jlElbow = solve2BoneIK(56, 60, lh.x, lh.y, 34, 34, 1);
                if (jlArmFront) jlArmFront.setAttribute('d', limbPath(56, 60, jlElbow.x, jlElbow.y, lh.x, lh.y));
                const jrElbow = solve2BoneIK(56, 60, rh.x, rh.y, 34, 34, 1);
                if (jrArmFront) jrArmFront.setAttribute('d', limbPath(56, 60, jrElbow.x, jrElbow.y, rh.x, rh.y));

                const blx = 30 - Math.sin(hLeftPhase * Math.PI * 2) * 5;
                const bly = 93 + Math.cos(hLeftPhase * Math.PI * 2) * 4;
                const jlBackE = solve2BoneIK(34, 57, blx, bly, 22, 22, -1);
                if (jlArmBack) jlArmBack.setAttribute('d', limbPath(34, 57, jlBackE.x, jlBackE.y, blx, bly));

                const brx = 30 - Math.sin(hRightPhase * Math.PI * 2) * 5;
                const bry = 93 + Math.cos(hRightPhase * Math.PI * 2) * 4;
                const jrBackE = solve2BoneIK(34, 57, brx, bry, 22, 22, -1);
                if (jrArmBack) jrArmBack.setAttribute('d', limbPath(34, 57, jrBackE.x, jrBackE.y, brx, bry));

                const svgScale = 0.8 * scale;
                const leftRelScreenX = leftX + 115 * svgScale;
                const leftRelScreenY = jugglerY + 50 * svgScale;
                const leftCatchScreenX = leftX + 112 * svgScale;
                const leftCatchScreenY = jugglerY + 62 * svgScale;

                const rightRelScreenX = rightX + (140 - 115) * svgScale;
                const rightRelScreenY = jugglerY + 50 * svgScale;
                const rightCatchScreenX = rightX + (140 - 112) * svgScale;
                const rightCatchScreenY = jugglerY + 62 * svgScale;

                const leftLiveX = leftX + lh.x * svgScale;
                const leftLiveY = jugglerY + lh.y * svgScale;
                const rightLiveX = rightX + (140 - rh.x) * svgScale;
                const rightLiveY = jugglerY + rh.y * svgScale;

                const arcH = Math.min(vh * 0.28, 210);

                const placePassClub = (el, clubIndex) => {
                    if (!el) return;
                    const c = (((passT + clubIndex * (2 / 3)) % 2) + 2) % 2;
                    let hx = 0;
                    let hy = 0;
                    let rot = 0;

                    if (c <= dwellBeats) {
                        hx = leftLiveX;
                        hy = leftLiveY;
                        rot = lh.tilt;
                    } else if (c < 1.0) {
                        const u = (c - dwellBeats) / (1.0 - dwellBeats);
                        hx = lerp(leftRelScreenX, rightCatchScreenX, u);
                        hy = lerp(leftRelScreenY, rightCatchScreenY, u) - 4 * arcH * u * (1 - u);
                        rot = lerp(26, -18 + 360, u);
                    } else if (c <= 1.0 + dwellBeats) {
                        hx = rightLiveX;
                        hy = rightLiveY;
                        rot = -rh.tilt;
                    } else {
                        const u = (c - (1.0 + dwellBeats)) / (1.0 - dwellBeats);
                        hx = lerp(rightRelScreenX, leftCatchScreenX, u);
                        hy = lerp(rightRelScreenY, leftCatchScreenY, u) - 4 * arcH * u * (1 - u);
                        rot = lerp(-26, 18 - 360, u);
                    }

                    const tx = hx - 11;
                    const ty = hy - 70.4;
                    el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
                };

                placePassClub(passClub1, 0);
                placePassClub(passClub2, 1);
                placePassClub(passClub3, 2);
            }
        }

        // Scene 2: Integrated Tightrope Unicyclist between #learning and #tricks
        if (tightropeStage) {
            const stageRect = tightropeStage.getBoundingClientRect();
            if (stageRect.bottom > -40 && stageRect.top < vh + 40) {
                anySceneActive = true;
                const stageW = Math.max(320, stageRect.width);
                const stageH = Math.max(120, stageRect.height);
                const u = clamp01((vh - stageRect.top) / (vh + stageH));
                const scale = vw < 768 ? 0.72 : 1;
                const ux = -90 + (stageW + 100) * u;

                const ropeSvgY = 154;
                const sagSvg = Math.sin(u * Math.PI) * 18;
                const sagPx = (sagSvg / 190) * stageH;
                const ropeBaseY = stageH * (ropeSvgY / 190);
                const wheelCenterX = ux + 62.4 * scale;
                const wheelSvgX = Math.max(40, Math.min(1160, (wheelCenterX / stageW) * 1200));

                if (tightropePath) {
                    tightropePath.setAttribute('d', `M 0 ${ropeSvgY} Q ${wheelSvgX.toFixed(1)} ${(ropeSvgY + sagSvg).toFixed(1)} 1200 ${ropeSvgY}`);
                }

                const idleRock = Math.sin(animTime * 2.2) * 0.14;
                const wheelRad = (ux / 30) + idleRock;
                const wheelDeg = (wheelRad * 180) / Math.PI;
                const uy = ropeBaseY + 0.5 * sagPx - 166 * scale;
                const tilt = Math.sin(wheelRad) * 2.2;

                if (unicyclist) {
                    unicyclist.style.transform = `translate3d(${ux.toFixed(1)}px, ${uy.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${scale})`;
                }
                if (uniWheel) {
                    uniWheel.setAttribute('transform', `rotate(${wheelDeg.toFixed(1)} 78 176)`);
                }

                const crankR = 16;
                const nearPedalX = 78 + Math.cos(wheelRad) * crankR;
                const nearPedalY = 176 + Math.sin(wheelRad) * crankR;
                const farPedalX = 78 - Math.cos(wheelRad) * crankR;
                const farPedalY = 176 - Math.sin(wheelRad) * crankR;

                if (uniCrankNear) {
                    uniCrankNear.setAttribute('x2', nearPedalX.toFixed(1));
                    uniCrankNear.setAttribute('y2', nearPedalY.toFixed(1));
                }
                if (uniPedalNear) {
                    uniPedalNear.setAttribute('x', (nearPedalX - 5).toFixed(1));
                    uniPedalNear.setAttribute('y', (nearPedalY - 2).toFixed(1));
                }
                if (uniCrankFar) {
                    uniCrankFar.setAttribute('x2', farPedalX.toFixed(1));
                    uniCrankFar.setAttribute('y2', farPedalY.toFixed(1));
                }
                if (uniPedalFar) {
                    uniPedalFar.setAttribute('x', (farPedalX - 5).toFixed(1));
                    uniPedalFar.setAttribute('y', (farPedalY - 2).toFixed(1));
                }

                const kneeNear = solve2BoneIK(76, 125, nearPedalX, nearPedalY - 2, 34, 34, -1);
                if (uniLegNear) {
                    uniLegNear.setAttribute('d', limbPath(76, 125, kneeNear.x, kneeNear.y, nearPedalX, nearPedalY - 2));
                }
                const kneeFar = solve2BoneIK(76, 125, farPedalX, farPedalY - 2, 34, 34, -1);
                if (uniLegFar) {
                    uniLegFar.setAttribute('d', limbPath(76, 125, kneeFar.x, kneeFar.y, farPedalX, farPedalY - 2));
                }

                if (uniScarf) {
                    const wave = Math.sin(animTime * 4.5) * 4;
                    uniScarf.setAttribute('d', `M73 74 C60 ${(76 + wave * 0.4).toFixed(1)} 48 ${(80 - wave * 0.6).toFixed(1)} 38 ${(87 + wave).toFixed(1)} C46 ${(89 + wave * 0.5).toFixed(1)} 58 84 72 80 Z`);
                }

                const ringT = animTime * 1.15;
                const pHand = 2 / 3;
                const dwellBeats = 0.28;
                const dwellFrac = dwellBeats / pHand;

                const getUniHand = (hPhase, isRight) => {
                    const outerX = isRight ? 114 : 44;
                    const midX = isRight ? 104 : 54;
                    const innerX = isRight ? 94 : 64;
                    if (hPhase <= dwellFrac) {
                        const d = hPhase / dwellFrac;
                        if (d < 0.5) {
                            const k = d * 2;
                            return { x: lerp(outerX, midX, k), y: lerp(70, 81, k) };
                        }
                        const k = (d - 0.5) * 2;
                        return { x: lerp(midX, innerX, k), y: lerp(81, 66, k) };
                    }
                    const r = (hPhase - dwellFrac) / (1 - dwellFrac);
                    const s = r * r * (3 - 2 * r);
                    return { x: lerp(innerX, outerX, s), y: lerp(66, 70, s) + Math.sin(s * Math.PI) * 5 };
                };

                const hlPhase = (((ringT % pHand) + pHand) % pHand) / pHand;
                const hrPhase = ((((ringT + 1 / 3) % pHand) + pHand) % pHand) / pHand;
                const uniLH = getUniHand(hlPhase, false);
                const uniRH = getUniHand(hrPhase, true);

                const elbowL = solve2BoneIK(70, 84, uniLH.x, uniLH.y, 22, 22, -1);
                if (uniArmL) uniArmL.setAttribute('d', limbPath(70, 84, elbowL.x, elbowL.y, uniLH.x, uniLH.y));
                const elbowR = solve2BoneIK(86, 84, uniRH.x, uniRH.y, 22, 22, 1);
                if (uniArmR) uniArmR.setAttribute('d', limbPath(86, 84, elbowR.x, elbowR.y, uniRH.x, uniRH.y));

                const placeRing = (ringEl, ringIndex) => {
                    if (!ringEl) return;
                    const c = (((ringT + ringIndex * (2 / 3)) % 2) + 2) % 2;
                    let rx = 80;
                    let ry = 20;
                    if (c <= dwellBeats) {
                        rx = uniLH.x;
                        ry = uniLH.y - 10;
                    } else if (c < 1.0) {
                        const f = (c - dwellBeats) / (1.0 - dwellBeats);
                        rx = lerp(64, 114, f);
                        ry = lerp(56, 60, f) - 4 * 46 * f * (1 - f);
                    } else if (c <= 1.0 + dwellBeats) {
                        rx = uniRH.x;
                        ry = uniRH.y - 10;
                    } else {
                        const f = (c - (1.0 + dwellBeats)) / (1.0 - dwellBeats);
                        rx = lerp(94, 44, f);
                        ry = lerp(56, 60, f) - 4 * 46 * f * (1 - f);
                    }
                    ringEl.setAttribute('cx', rx.toFixed(1));
                    ringEl.setAttribute('cy', ry.toFixed(1));
                };

                placeRing(uniRing1, 0);
                placeRing(uniRing2, 1);
                placeRing(uniRing3, 2);
            }
        }

        // Scene 3: Fire torches & diabolo anchored to .v2-sim-card (+ reacts to Random Trick burst)
        if (sceneFinale && simCard) {
            const simRect = simCard.getBoundingClientRect();
            const vis = smoothstep(vh * 0.94, vh * 0.72, simRect.top) * smoothstep(70, 220, simRect.bottom);
            sceneFinale.style.opacity = vis.toFixed(3);
            if (vis > 0.01) {
                anySceneActive = true;
                const f = clamp01((vh - simRect.top) / (vh * 0.85));
                const scale = vw < 768 ? 0.72 : 1;
                const burstHop = burstEnergy * 34 * Math.sin(burstEnergy * Math.PI);
                const torchY = Math.max(84, Math.min(vh - 140, simRect.top + 36));
                const rock = Math.sin(animTime * 2.4) * 14 + burstEnergy * 24;

                if (torch1) {
                    const t1x = Math.max(8, simRect.left - 42 * scale);
                    torch1.style.transform = `translate3d(${t1x.toFixed(1)}px, ${torchY.toFixed(1)}px, 0) rotate(${rock.toFixed(1)}deg) scale(${scale})`;
                }
                if (torch2) {
                    const t2x = Math.min(vw - 44 * scale, simRect.right + 6 * scale);
                    torch2.style.transform = `translate3d(${t2x.toFixed(1)}px, ${torchY.toFixed(1)}px, 0) rotate(${(-rock).toFixed(1)}deg) scale(${scale})`;
                }
                if (diabolo) {
                    const minDx = simRect.left + 26;
                    const maxDx = Math.max(minDx, simRect.right - 98 * scale);
                    const dx = lerp(minDx, maxDx, f);
                    const dy = simRect.top - 42 * scale - burstHop;
                    const tilt = Math.cos(f * Math.PI) * 18 + burstEnergy * 28;
                    diabolo.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${scale})`;
                }
            }
        }

        // Trajectory path draws progressively along scroll
        if (arcPath && arcLength > 0) {
            arcPath.style.strokeDashoffset = `${(arcLength * (1 - p)).toFixed(1)}`;
        }

        // Subtle hero parallax while visible
        if (heroIntro && scrollY < vh * 1.2) {
            heroIntro.style.transform = `translate3d(0, ${(scrollY * 0.12).toFixed(1)}px, 0)`;
        }

        // Subtle parallax inside prop photos
        propMediaImgs.forEach((img) => {
            const rect = img.parentElement ? img.parentElement.getBoundingClientRect() : null;
            if (!rect || rect.bottom < 0 || rect.top > vh) return;
            const centerRatio = ((rect.top + rect.height * 0.5) / vh) - 0.5;
            const shiftY = Math.max(-12, Math.min(12, centerRatio * -20));
            img.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(1.06)`;
        });
    };

    let targetScrollY = window.scrollY || window.pageYOffset || 0;
    let smoothScrollY = targetScrollY;
    let animTime = 0;
    let rafId = null;
    let lastTime = 0;

    const tick = (now) => {
        const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
        lastTime = now;
        animTime += dt;
        if (burstEnergy > 0) {
            burstEnergy = Math.max(0, burstEnergy - dt * 1.4);
        }

        const diff = targetScrollY - smoothScrollY;
        if (Math.abs(diff) <= 0.15) {
            smoothScrollY = targetScrollY;
        } else {
            smoothScrollY += diff * (1 - Math.exp(-6.5 * dt));
        }

        renderChoreography(smoothScrollY, animTime);

        if (Math.abs(targetScrollY - smoothScrollY) > 0.15 || anySceneActive || burstEnergy > 0) {
            rafId = window.requestAnimationFrame(tick);
        } else {
            rafId = null;
            lastTime = 0;
        }
    };

    const onScrollOrResize = () => {
        targetScrollY = window.scrollY || window.pageYOffset || 0;

        if (Date.now() >= navLockUntil) {
            setActiveNav(getVisibleSectionId());
        }

        if (prefersReducedMotion) {
            smoothScrollY = targetScrollY;
            renderChoreography(smoothScrollY, animTime);
            return;
        }

        if (rafId === null) {
            lastTime = 0;
            rafId = window.requestAnimationFrame(tick);
        }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', () => {
        targetScrollY = window.scrollY || window.pageYOffset || 0;
        renderChoreography(smoothScrollY, animTime);
        onScrollOrResize();
    }, { passive: true });
    renderChoreography(smoothScrollY, animTime);
    if (!prefersReducedMotion && anySceneActive) {
        rafId = window.requestAnimationFrame(tick);
    }

    // --- Scroll Reveal ---
    const revealEls = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '80px 0px', threshold: 0.02 }
        );
        revealEls.forEach((el, idx) => {
            el.style.transitionDelay = `${(idx % 3) * 65}ms`;
            revealObserver.observe(el);
        });
    }

    // --- Lightbox for Prop Images ---
    const lightbox = document.getElementById('v2-lightbox');
    const lightboxImg = document.getElementById('v2-lightbox-img');
    const lightboxCaption = document.getElementById('v2-lightbox-caption');
    const lightboxClose = document.getElementById('v2-lightbox-close');

    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.hidden = true;
        if (lightboxImg) lightboxImg.src = '';
    };

    if (lightbox && lightboxImg && lightboxCaption) {
        document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
            trigger.addEventListener('click', () => {
                const src = trigger.getAttribute('data-lightbox-src');
                const title = trigger.getAttribute('data-lightbox-title') || '';
                if (!src) return;
                lightboxImg.src = src;
                lightboxImg.alt = title;
                lightboxCaption.textContent = title;
                lightbox.hidden = false;
            });
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target.hasAttribute('data-lightbox-close') || e.target === lightboxClose) {
                closeLightbox();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            setMenuOpen(false);
            closeLightbox();
        }
    });

    // --- Juggling Lab Generator + Random Trick ---
    const simIframe = document.getElementById('v2-juggling-iframe');
    const fullscreenBtn = document.getElementById('v2-fullscreen-btn');
    const presetChips = document.querySelectorAll('.v2-preset-chip[data-pattern]');
    const randomPatternBtn = document.getElementById('random-pattern-btn');
    const simPatternLabel = document.getElementById('sim-pattern-label');
    const randomPool = ['3', '441', '423', '531', '51', '534', '633', '552', '5', '645', '744', '4440'];
    let currentPattern = '3';
    let isSimLoaded = false;

    const loadSimulator = (pattern) => {
        if (!simIframe) return;
        currentPattern = pattern || currentPattern;
        const targetUrl = `https://jugglinglab.org/anim?pattern=${encodeURIComponent(currentPattern)}`;
        if (simIframe.src !== targetUrl) {
            simIframe.src = targetUrl;
        }
        isSimLoaded = true;
        if (simPatternLabel) {
            simPatternLabel.textContent = `паттерн: ${currentPattern}`;
        }
        presetChips.forEach((chip) => {
            chip.classList.toggle('is-active', chip.getAttribute('data-pattern') === currentPattern);
        });
    };

    const generatorSection = document.getElementById('generator');
    if (generatorSection && simIframe) {
        if (initialHash === 'generator') {
            loadSimulator(currentPattern);
        } else if ('IntersectionObserver' in window) {
            const simObserver = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting && !isSimLoaded) {
                            loadSimulator(currentPattern);
                            obs.disconnect();
                        }
                    });
                },
                { rootMargin: '200px 0px' }
            );
            simObserver.observe(generatorSection);
        } else {
            loadSimulator(currentPattern);
        }
    }

    const triggerFinaleBurst = () => {
        burstEnergy = 1;
        [torch1, torch2].forEach((t) => {
            if (!t) return;
            t.classList.add('is-burst');
            window.setTimeout(() => t.classList.remove('is-burst'), 450);
        });
        if (simToolbar) {
            const tr = simToolbar.getBoundingClientRect();
            triggerRippleAt(tr.left + tr.width * 0.5, tr.top + tr.height * 0.5);
        }
        if (rafId === null && !prefersReducedMotion) {
            lastTime = 0;
            rafId = window.requestAnimationFrame(tick);
        }
    };

    presetChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            const pattern = chip.getAttribute('data-pattern');
            if (!pattern) return;
            loadSimulator(pattern);
            triggerFinaleBurst();
        });
    });

    if (randomPatternBtn) {
        randomPatternBtn.addEventListener('click', () => {
            const candidates = randomPool.filter((item) => item !== currentPattern);
            const nextPattern = candidates[Math.floor(Math.random() * candidates.length)] || '441';
            loadSimulator(nextPattern);
            triggerFinaleBurst();
        });
    }

    if (fullscreenBtn && simIframe) {
        fullscreenBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!isSimLoaded) loadSimulator(currentPattern);
            const fallbackUrl = `https://jugglinglab.org/anim?pattern=${encodeURIComponent(currentPattern)}`;
            if (simIframe.requestFullscreen) {
                simIframe.requestFullscreen().catch(() => window.open(fallbackUrl, '_blank'));
            } else if (simIframe.webkitRequestFullscreen) {
                simIframe.webkitRequestFullscreen();
            } else {
                window.open(fallbackUrl, '_blank');
            }
        });
    }
});
