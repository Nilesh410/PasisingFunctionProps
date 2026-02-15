const Button = (props) => {
//   function handleClick()
//   {
//      alert("Button Clicked")
//   }
  return (
    <div>
        {props.children}
        <button onClick={props.handleClick}>{props.text}</button>
    </div>
  )
}

export default Button