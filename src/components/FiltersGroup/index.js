import './index.css'

const FiltersGroup = props => {
  const {
    categoryOptions,
    ratingsList,
    activeCategoryId,
    activeRatingId,
    searchInput,
    onChangeSearchInput,
    onEnterSearchInput,
    onClickCategory,
    onClickRating,
    onClickClearFilters,
  } = props

  const onChangeSearch = event => {
    onChangeSearchInput(event.target.value)
  }

  const onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      onEnterSearchInput()
    }
  }

  const renderCategories = () => (
    <div className="category-filter-container">
      <h1 className="filter-heading">Category</h1>
      <ul className="category-list">
        {categoryOptions.map(eachCategory => {
          const isActive = activeCategoryId === eachCategory.categoryId

          const categoryClassName = isActive
            ? 'category-button active-category'
            : 'category-button'

          return (
            <li className="category-item" key={eachCategory.categoryId}>
            <p
  className={categoryClassName}
  onClick={() => onClickCategory(eachCategory.categoryId)}
>
  {eachCategory.name}
</p>
            </li>
          )
        })}
      </ul>
    </div>
  )

  const renderRatings = () => (
    <div className="rating-filter-container">
      <h1 className="filter-heading">Rating</h1>
      <ul className="rating-list">
        {ratingsList.map(eachRating => {
          const isActive = activeRatingId === eachRating.ratingId

          const ratingClassName = isActive
            ? 'rating-button active-rating'
            : 'rating-button'

          return (
            <li className="rating-item" key={eachRating.ratingId}>
              <button
                type="button"
                className={ratingClassName}
                onClick={() => onClickRating(eachRating.ratingId)}
              >
                <img
                  src={eachRating.imageUrl}
                  alt={`rating ${eachRating.ratingId}`}
                  className="rating-img"
                />
                <span className="rating-up-text">& up</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )

  return (
    <div className="filters-group-container">
      <div className="search-input-container">
        <input
          type="search"
          className="search-input"
          placeholder="Search"
          value={searchInput}
          onChange={onChangeSearch}
          onKeyDown={onKeyDownSearch}
        />
      </div>

      {renderCategories()}
      {renderRatings()}

      <button
        type="button"
        className="clear-filters-button"
        onClick={onClickClearFilters}
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
