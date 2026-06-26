import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import FiltersGroup from '../FiltersGroup'
import JobsCard from '../JobsCard'
import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const locationList = [
  {
    label: 'Hyderabad',
    locationId: 'Hyderabad',
  },
  {
    label: 'Bangalore',
    locationId: 'Bangalore',
  },
  {
    label: 'Chennai',
    locationId: 'Chennai',
  },
  {
    label: 'Delhi',
    locationId: 'Delhi',
  },
  {
    label: 'Mumbai',
    locationId: 'Mumbai',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    profileData: {},
    profileApiStatus: apiStatusConstants.initial,
    jobsList: [],
    jobsApiStatus: apiStatusConstants.initial,
    searchInput: '',
    salaryRange: '',
    typeOfEmployement: [],
    selectedLocations: [],
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobsList()
  }

  getProfileData = async () => {
    this.setState({profileApiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedProfile = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({
        profileData: updatedProfile,
        profileApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({profileApiStatus: apiStatusConstants.failure})
    }
  }

  getJobsList = async () => {
    this.setState({jobsApiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {searchInput, salaryRange, typeOfEmployement} = this.state
    const employementTypeQuery = typeOfEmployement.join(',')
    const apiurl = `https://apis.ccbp.in/jobs?employment_type=${employementTypeQuery}&minimum_package=${salaryRange}&search=${searchInput}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiurl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        companyLogoUrl: each.company_logo_url,
        location: each.location,
        jobDescription: each.job_description,
        packagePerAnnum: each.package_per_annum,
        employmentType: each.employment_type,
      }))

      this.setState({
        jobsList: updatedData,
        jobsApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({jobsApiStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.getJobsList()
  }

  onChangeEmploymentType = typeId => {
    this.setState(
      prev => {
        let updatedTypes = [...prev.typeOfEmployement]

        if (updatedTypes.includes(typeId)) {
          updatedTypes = updatedTypes.filter(each => each !== typeId)
        } else {
          updatedTypes.push(typeId)
        }

        return {typeOfEmployement: updatedTypes}
      },
      () => this.getJobsList(),
    )
  }

  onChangeLocationList = locationId => {
    this.setState(prev => {
      let updatedLocation = [...prev.selectedLocations]

      if (updatedLocation.includes(locationId)) {
        updatedLocation = updatedLocation.filter(each => each !== locationId)
      } else {
        updatedLocation.push(locationId)
      }
      return {selectedLocations: updatedLocation}
    })
  }

  onChangeSalary = salaryId => {
    this.setState({salaryRange: salaryId}, this.getJobsList)
  }

  onClickRetryProfile = () => {
    this.getProfileData()
  }

  onClickRetryJobs = () => {
    this.getJobsList()
  }

  renderProfileLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" height="50" width="50" />
    </div>
  )

  renderProfileFailure = () => (
    <div className="failure-view-container">
      <button
        type="button"
        className="retry-btn"
        onClick={this.onClickRetryProfile}
      >
        Retry
      </button>
    </div>
  )

  renderProfileSuccess = () => {
    const {profileData} = this.state
    const {name, shortBio, profileImageUrl} = profileData

    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile-img" />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderProfile = () => {
    const {profileApiStatus} = this.state

    switch (profileApiStatus) {
      case apiStatusConstants.success:
        return this.renderProfileSuccess()
      case apiStatusConstants.failure:
        return this.renderProfileFailure()
      case apiStatusConstants.inProgress:
        return this.renderProfileLoader()
      default:
        return null
    }
  }

  renderJobsLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" height={50} width={50} />
    </div>
  )

  renderJobsFailure = () => (
    <div className="jobs-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-text">
        We cannot seem to find the page you are looking for
      </p>
      <button
        type="button"
        className="retry-btn"
        onClick={this.onClickRetryJobs}
      >
        Retry
      </button>
    </div>
  )

  renderNoJobsView = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters.</p>
    </div>
  )

  renderJobsSuccess = () => {
    const {jobsList, selectedLocations} = this.state

    const filteredJobs =
      selectedLocations.length === 0
        ? jobsList
        : jobsList.filter(job => selectedLocations.includes(job.location))

    if (filteredJobs.length === 0) {
      return this.renderNoJobsView()
    }

    return (
      <ul className="jobs-list">
        {filteredJobs.map(each => (
          <JobsCard key={each.id} jobDetails={each} />
        ))}
      </ul>
    )
  }

  renderJobs = () => {
    const {jobsApiStatus} = this.state

    switch (jobsApiStatus) {
      case apiStatusConstants.success:
        return this.renderJobsSuccess()
      case apiStatusConstants.failure:
        return this.renderJobsFailure()
      case apiStatusConstants.inProgress:
        return this.renderJobsLoader()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state
    return (
      <>
        <Header />
        <div className="jobs-route-container">
          <div className="left-container">
            {this.renderProfile()}
            <FiltersGroup
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
              onChangeEmploymentType={this.onChangeEmploymentType}
              onChangeSalary={this.onChangeSalary}
              locationList={locationList}
              onChangeLocationList={this.onChangeLocationList}
            />
          </div>

          <div className="right-container">
            <div className="search-bar">
              <input
                type="search"
                value={searchInput}
                onChange={this.onChangeSearchInput}
                placeholder="Search"
                className="search-input"
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onClickSearch}
                className="search-btn"
              >
                <BsSearch size={20} />
              </button>
            </div>
            {this.renderJobs()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
