function Item({ fooditem }) {
    if(fooditem.length === 0){
        return <h5>No items added</h5>
    }
  return (
    <div>
      {fooditem.map((item, index) => (
        <div
          key={index}
          className="d-flex justify-content-between align-items-center mb-2"
        >
          <span>{item}</span>
          <button className="btn btn-outline-dark btn-sm">add</button>
        </div>
      ))}
    </div>
  )
}

export default Item;
