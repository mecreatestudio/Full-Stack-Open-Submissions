const Part = (props) => {
  return <p>{props.name} {props.nbr_ex}</p>
}
const Content = (props) => {
  return (
    <div>
      <Part name={props.part1} nbr_ex={props.exercises1} />
      <Part name={props.part2} nbr_ex={props.exercises2} />
      <Part name={props.part3} nbr_ex={props.exercises3} />
    </div>
  )
}
const App = () => {
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <Content
        part1={part1}
        part2={part2}
        part3={part3}
        exercises1={exercises1}
        exercises2={exercises2}
        exercises3={exercises3}
      />
    </div>
  )
}

export default App
