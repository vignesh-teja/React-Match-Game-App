import './index.css'

const ImageItem = props => {
  const {imageDetails, onThumbanilClick} = props
  const {id, thumbnailUrl} = imageDetails
  const onImgClick = () => {
    onThumbanilClick(id)
  }
  return (
    <li className="individual-project-item">
      <button type="button" className="btn-1" onClick={onImgClick}>
        <img src={thumbnailUrl} alt="thumbnail" className="thumbnail-img" />
      </button>
    </li>
  )
}

export default ImageItem
