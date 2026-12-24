import useScrollMotion from '../hooks/useScrollMotion'

const moveWord = (box) => {
  const word = box.firstElementChild
  const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY // scroll left to the end
  const rest = Math.max(0, Math.min(1, left / 350))
  word.style.transform = `translateY(${rest * 90}px)`
  word.style.letterSpacing = `${4 + rest * 30}px`
}

// Big REBEL at the bottom of the Home page: rises and closes up as you reach the end
export default function FooterWord() {
  const ref = useScrollMotion(moveWord)
  return <div ref={ref} aria-hidden="true"><div className="footer__word">REBEL</div></div>
}
