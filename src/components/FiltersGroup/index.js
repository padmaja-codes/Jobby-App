import './index.css'

const FiltersGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    onChangeEmploymentType,
    onChangeSalary,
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

  return (
    <div className="filters-container">
      {renderEmploymentTypes()}
      {renderSalaryRanges()}
    </div>
  )
}

export default FiltersGroup
