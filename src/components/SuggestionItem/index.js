// Write your code here
import './index.css'

const SuggestionItem = props => {
  const {resultsList, onClickingArrow} = props
  const {suggestion} = resultsList
  const onClicked = () => {
    onClickingArrow(suggestion)
  }

  return (
    <li className="list-items">
      <p className="suggestions">{suggestion}</p>
      <img
        src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
        alt="arrowIcon"
        className="arrow-icon"
        onClick={onClicked}
      />
    </li>
  )
}

export default SuggestionItem
