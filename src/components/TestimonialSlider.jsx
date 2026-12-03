import CurvedSlider from './CurvedSlider'

export default function TestimonialSlider({ experience }) {
  return (
    <CurvedSlider label="Professional experience" slideName="role" className="testimonial-slider">
      {experience.map(({ role, company, dates, details }) => (
        <div className="testimonial-content experience-content" key={role}>
          <div className="testimonial-byline">
            <span aria-hidden="true" />
            <div>
              <strong>{role}</strong>
              <small>{company ? company + ' · ' : ''}{dates}</small>
            </div>
          </div>
          <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </div>
      ))}
    </CurvedSlider>
  )
}
