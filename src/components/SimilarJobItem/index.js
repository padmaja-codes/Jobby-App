import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn, MdWork} from 'react-icons/md'
import {Link} from 'react-router-dom'
import './index.css'

const SimilarJobItem = props => {
  const {job} = props

  return (
    <li className="similar-job-card">
      <Link to={`/jobs/${job.id}`} className="similar-job-link">
        <div className="similar-header">
          <img
            src={job.companyLogoUrl}
            alt="similar job company logo"
            className="sim-logo"
          />

          <div>
            <h1 className="sim-title">{job.title}</h1>
            <div className="rating">
              <AiFillStar />
              <p>{job.rating}</p>
            </div>
          </div>
        </div>

        <hr className="horizontal-line" />

        <h1 className="section-heading">Description</h1>
        <p className="sim-desc">{job.jobDescription}</p>

        <div className="sim-footer">
          <div className="sim-loc">
            <MdLocationOn />
            <p>{job.location}</p> {/* FIXED */}
          </div>

          <div className="sim-type">
            <MdWork />
            <p>{job.employmentType}</p> {/* FIXED */}
          </div>
        </div>
      </Link>
    </li>
  )
}

export default SimilarJobItem
