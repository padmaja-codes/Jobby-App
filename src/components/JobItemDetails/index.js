import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn, MdWork} from 'react-icons/md'
import {FiExternalLink} from 'react-icons/fi'
import Header from '../Header'
import SimilarJobItem from '../SimilarJobItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    skills: [],
    lifeAtCompany: {},
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const apiUrl = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const jobDetails = data.job_details

      const formattedJobDetails = {
        id: jobDetails.id,
        title: jobDetails.title,
        companyLogoUrl: jobDetails.company_logo_url,
        rating: jobDetails.rating,
        location: jobDetails.location,
        employmentType: jobDetails.employment_type,
        packagePerAnnum: jobDetails.package_per_annum,
        jobDescription: jobDetails.job_description,
        companyWebsiteUrl: jobDetails.company_website_url,
      }

      const formattedSkills = jobDetails.skills.map(each => ({
        name: each.name,
        imageUrl: each.image_url, // FIXED
      }))

      const formattedLife = {
        description: jobDetails.life_at_company.description,
        imageUrl: jobDetails.life_at_company.image_url,
      }

      const formattedSimilarJobs = data.similar_jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        companyLogoUrl: each.company_logo_url,
        location: each.location,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
      }))

      this.setState({
        jobDetails: formattedJobDetails,
        skills: formattedSkills,
        lifeAtCompany: formattedLife,
        similarJobs: formattedSimilarJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" height={50} width={50} />
    </div>
  )

  renderFailure = () => (
    <div className="job-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-text">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="retry-btn" onClick={this.getJobDetails}>
        Retry
      </button>
    </div>
  )

  renderJobDetails = () => {
    const {jobDetails, skills, lifeAtCompany, similarJobs} = this.state

    const {
      companyLogoUrl,
      title,
      rating,
      location,
      employmentType,
      packagePerAnnum,
      jobDescription,
      companyWebsiteUrl,
    } = jobDetails

    return (
      <div className="job-details-card">
        <div className="header-section">
          <img
            src={companyLogoUrl}
            alt="job details company logo"
            className="company-logo"
          />
          <div>
            <h1 className="job-title">{title}</h1>
            <div className="rating-container">
              <AiFillStar className="star-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="location-type-container">
          <div className="location-item">
            <MdLocationOn className="icon" />
            <p>{location}</p>
          </div>

          <div className="location-item">
            <MdWork className="icon" />
            <p>{employmentType}</p>
          </div>

          <p className="package">{packagePerAnnum}</p>
        </div>

        <hr className="horizontal-line" />

        <div className="description-header">
          <h1 className="section-heading">Description</h1>
          <a
            href={companyWebsiteUrl}
            target="_blank"
            rel="noreferrer"
            className="visit-link"
          >
            Visit <FiExternalLink />
          </a>
        </div>

        <p className="description-text">{jobDescription}</p>

        <h1 className="section-heading">Skills</h1>
        <ul className="skills-list">
          {skills.map(each => (
            <li key={each.name} className="skill-item">
              <img
                src={each.imageUrl} // FIXED
                alt={each.name}
                className="skill-image"
              />
              <p className="skill-name">{each.name}</p>
            </li>
          ))}
        </ul>

        <h1 className="section-heading">Life at Company</h1>
        <div className="life-container">
          <p className="life-description">{lifeAtCompany.description}</p>
          <img
            src={lifeAtCompany.imageUrl}
            alt="life at company"
            className="life-img"
          />
        </div>

        <h1 className="section-heading">Similar Jobs</h1>
        <ul className="similar-jobs-list">
          {similarJobs.map(each => (
            <SimilarJobItem key={each.id} job={each} />
          ))}
        </ul>
      </div>
    )
  }

  renderSwitch = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobDetails()
      case apiStatusConstants.failure:
        return this.renderFailure()
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="job-item-details-container">{this.renderSwitch()}</div>
      </>
    )
  }
}

export default JobItemDetails
