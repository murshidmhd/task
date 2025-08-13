import Greet from "./components/Greet";
import Welcome from "./components/Welcome";
function App() {
  return (
    <>
      <Greet name="favas" heroName="superman">
        {" "}
        this is the children{" "}
      </Greet>
      <Greet name="anu" heroName="spider man">
        <button> hey nice</button>
      </Greet>
      <Greet name="anas" heroName=" wonder woman" />

      <Welcome name="favas" heroName="superman" />
      <Welcome name="anu" heroName="spider man" />
      <Welcome name="anas" heroName=" wonder woman" />
    </>
  );
}

export default App;
