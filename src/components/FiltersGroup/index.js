import './index.css'

const FiltersGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    locationList,
    onChangeEmploymentType,
    onChangeSalary,
    onChangeLocationList,
  } = props

  const renderEmploymentTypes = () => (
    <div className="filter-section">
      <h1 className="filter-heading">Type of Employment</h1>
      <ul className="list-container">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId} className="list-item">
            <input
              type="checkbox"
              id={each.employmentTypeId}
              className="checkbox"
              onChange={() => onChangeEmploymentType(each.employmentTypeId)}
            />
            <label htmlFor={each.employmentTypeId} className="label-text">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
      <hr className="horizontal-line" />
    </div>
  )

  const renderSalaryRanges = () => (
    <div className="filter-section">
      <h1 className="filter-heading">Salary Range</h1>
      <ul className="list-container">
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId} className="list-item">
            <input
              type="radio"
              name="salary"
              id={each.salaryRangeId}
              className="radio"
              onChange={() => onChangeSalary(each.salaryRangeId)}
            />
            <label htmlFor={each.salaryRangeId} className="label-text">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
      <hr className="horizontal-line" />
    </div>
  )

  const renderLocationFilter = () => (
    <div className="filter-section">
      <h1 className="filter-heading">Location</h1>
      <ul className="list-container">
        {locationList.map(each => (
          <li key={each.locationId} className="list-item">
            <input
              type="checkbox"
              id={each.locationId}
              className="checkbox"
              onChange={() => onChangeLocationList(each.locationId)}
            />
            <label htmlFor={each.locationId} className="label-text">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
      <hr className="horizontal-line" />
    </div>
  )

  return (
    <div className="filters-container">
      {renderEmploymentTypes()}
      {renderSalaryRanges()}
      {renderLocationFilter()}
    </div>
  )
}

export default FiltersGroup
