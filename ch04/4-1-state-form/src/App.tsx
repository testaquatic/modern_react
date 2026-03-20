import "./App.css";
import FormCheck from "./component/FormCheck";
import FormCheckMulti from "./component/FormCheckMulti";
import FormFile from "./component/FormFile";
import FormList from "./component/FormList";
import FormRadio from "./component/FormRadio";
import FormSelect from "./component/FormSelect";
import FormTextArea from "./component/FormTextarea";
import StateForm from "./component/StateForm";
import StateFormUC from "./component/StateFormUC";

function App() {
  return (
    <>
      <StateForm />
      <StateFormUC />
      <FormTextArea />
      <FormSelect />
      <FormList />
      <FormRadio />
      <FormCheck />
      <FormCheckMulti />
      <FormFile />
    </>
  );
}

export default App;
