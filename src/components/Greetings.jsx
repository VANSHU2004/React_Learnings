

const Greetings = () => {

    const name = "John"
    const date = new Date().toString()
  return (
    <section>

        <h1>{`Hello, ${name}`}</h1>
        <p> Date: {date}</p>
      
    </section>
  )
}

export default Greetings
