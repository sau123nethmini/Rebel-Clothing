import useInView from '../hooks/useInView'

// Fades its content up when you scroll to it. delay is in milliseconds
export default function Reveal({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`fx-up ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
