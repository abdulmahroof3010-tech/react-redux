import React from 'react'
import { connect } from 'react-redux'
import { buyCake } from '../redux'

function CakeContiner(props) {
  return (
    <div>
      <h2>Number of cake -{props.numOfCake}</h2>
      <button onClick={props.buyCake}>Buy Cake</button>
    </div>
  )
}

const mapStateToProps= state =>{
  return{
    numOfCake: state.cake.numOfCakes
  }
}

const mapDispatchToProps= dispatch=>{
  return{
    buyCake: ()=>dispatch(buyCake())
  }
}

export default connect(mapStateToProps ,mapDispatchToProps) (CakeContiner)
