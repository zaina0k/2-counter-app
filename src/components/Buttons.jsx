function Buttons({value, SetDisplayValue}){
  function onIncrease(){
    SetDisplayValue(value+1)
  }
  function onDecrease(){
    SetDisplayValue(value-1)
  }

  return(
    <>
    <button onClick={onIncrease}>Increase</button>
    <button onClick={onDecrease}>Decrease</button>
    </>
  )
}

export default Buttons;