import MeasureDiagram from '../components/MeasureDiagram'
import { whatsappLink } from '../data/config'
import { SIZES } from '../data/sizes'

const show = (value) => value ?? '–'

export default function SizeGuide() {
  return (
    <>
      <section className="page-head">
        <div>
          <p className="label">Oversized fit · measurements in inches</p>
          <h1>SIZE GUIDE</h1>
        </div>
        <p>
          Lay your favourite tee flat and measure it. Compare with the chart and pick the closest size.
          Still unsure? Message us on WhatsApp.
        </p>
      </section>

      <section className="size-wrap">
        <div className="table-box">
          <table className="size-table">
            <thead>
              <tr>
                <th scope="col">Size</th>
                <th scope="col">Chest width</th>
                <th scope="col">Body length</th>
                <th scope="col">Sleeve length</th>
              </tr>
            </thead>
            <tbody>
              {SIZES.map((row) => (
                <tr key={row.size}>
                  <th scope="row">{row.size}</th>
                  <td>{show(row.chest)}</td>
                  <td>{show(row.length)}</td>
                  <td>{show(row.sleeve)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="measure">
          <MeasureDiagram />
          <p><strong>Chest:</strong> armpit to armpit, across the front.</p>
          <p><strong>Length:</strong> top of the shoulder to the bottom hem.</p>
          <p><strong>Sleeve:</strong> shoulder seam to the sleeve end.</p>
        </div>
      </section>

      <section className="box" style={{ marginBottom: 96 }}>
        <div>
          <h2>BETWEEN TWO SIZES?</h2>
          <p>Send us your height and usual size. We'll tell you which one to pick.</p>
        </div>
        <a
          href={whatsappLink('Hi Rebel, can you help me pick a size? My height is ___ and I usually wear size ___.')}
          className="btn btn--red"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ask on WhatsApp
        </a>
      </section>
    </>
  )
}
