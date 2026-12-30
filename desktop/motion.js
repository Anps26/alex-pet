// How things move in the panel and the chat: springs, as on a phone. Short, and nothing at all when the system asks for less motion.
const motion = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  // A spring let go at 0 on its way to 1, as a CSS easing. bounce 0 = arrives without going past.
  function spring(bounce) {
    const damping = 1 - bounce
    const pull = damping < 1 ? 7 / damping : 9
    const at = t => {
      if (damping >= 1) return 1 - Math.exp(-pull * t) * (1 + pull * t)
      const wave = pull * Math.sqrt(1 - damping ** 2)
      return 1 - Math.exp(-damping * pull * t) * (Math.cos(wave * t) + ((damping * pull) / wave) * Math.sin(wave * t))
    }
    return `linear(${Array.from({ length: 25 }, (_, i) => (i === 24 ? 1 : at(i / 24).toFixed(3))).join(', ')})`
  }
  const SOFT = spring(0)
  const BOUNCY = spring(0.35)
  document.documentElement.style.setProperty('--spring', BOUNCY)
  const play = (box, frames, options) => (calm.matches || document.hidden ? null : box.animate(frames, options))
  return {
    play,
    // Grows out of its transform-origin.
    pop: (box, from = 0.6, duration = 380) => play(box, [{ transform: `scale(${from})`, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'none', opacity: 1 }], { duration, easing: BOUNCY }),
    // It has just jumped by this much: slide it there instead. Two at a time add up.
    slide: (box, y, duration = 340) => y && play(box, [{ transform: `translateY(${y}px)` }, { transform: 'translateY(0)' }], { duration, easing: SOFT, composite: 'add' }),
    // From one size to the other.
    resize: (box, from, to, duration = 380) => play(box, [{ ...from, overflow: 'hidden' }, { ...to, overflow: 'hidden' }], { duration, easing: SOFT }),
    leave: box => play(box, [{ transform: 'none', opacity: 1 }, { transform: 'scale(0.8)', opacity: 0 }], { duration: 150, easing: 'ease-in', fill: 'forwards' }),
  }
})()
