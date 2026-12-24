import { Fragment } from 'react'
import useInView from '../hooks/useInView'

// A heading that rises in word by word. Each item in "lines" is one line of text
export default function RevealTitle({ lines, className = '', as: Tag = 'h2' }) {
  const [ref, inView] = useInView()
  const words = lines.map((line) => line.split(' '))
  const startOf = (l) => words.slice(0, l).flat().length

  return (
    <Tag ref={ref} className={`wsplit ${inView ? 'in' : ''} ${className}`} aria-label={lines.join(' ')}>
      {words.map((line, l) => (
        <Fragment key={l}>
          {l > 0 && <br />}
          {line.map((word, i) => (
            <span className="w" key={i} aria-hidden="true">
              <span style={{ '--i': startOf(l) + i }}>{word}</span>
            </span>
          ))}
        </Fragment>
      ))}
    </Tag>
  )
}
