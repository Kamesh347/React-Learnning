function Student({ name, age, course }) {
  return (
    <div className="navSection" style={{ display: "flex" }}>
      {/* <a href="/">Home</a>
      <a href="/">About</a>
      <a href="/"> Contact</a> */}
      {/* <h2>{props.name}</h2>
      <p> Age : {props.age}</p>
      <p> Course: {props.course}</p> */}

      <h2>{name}</h2>
      <p> Age : {age}</p>
      <p> Course: {course}</p>
      <h1> Child component or student component</h1>
    </div>
  );
}

export default Student;
