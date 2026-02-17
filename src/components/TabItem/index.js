import './index.css'

const TabItem = props => {
  const {tabDetails, onClickTabItem, isActive} = props
  const {tabId, displayText} = tabDetails
  const activeTabClassName = isActive ? 'active-tab' : ''
  const onBtnClick = () => {
    onClickTabItem(tabId)
  }
  return (
    <li>
      <button
        type="button"
        className={`normal-tab ${activeTabClassName}`}
        onClick={onBtnClick}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
