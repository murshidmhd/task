function Greet(props) {
  return (
    <div>
      <h1>
        hello {props.name} afaf {props.heroName}
      </h1>
      <p> {props.children}</p>
    </div>
  );
}

export default Greet;
