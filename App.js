import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import StudentForm from "./StudentForm";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/studentform" component={StudentForm} />
      </Switch>
    </Router>
  );
}

export default App;
