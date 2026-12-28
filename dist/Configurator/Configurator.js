import React, { useState, useRef, useReducer } from 'react';
import JSVariablePrimitivesTypedInput from '../JSVariablePrimitivesTypedInput/JSVariablePrimitivesTypedInput';
import "./Configurator.scss";
function Configurator() {
  const [variable, setVariable] = useState("test");
  const [variableName, setVariableName] = useState();
  const [displayVariableName, setDisplayVariableName] = useState(false);
  const [displayVariableDeclarationTypes, setDisplayVariableDeclarationTypes] = useState(false);
  const [onCreate, setOnCreate] = useState(false);
  const [inputType, setInputType] = useState("select");
  const [stateName, setStateName] = useState("state");
  const [keepType, setKeepType] = useState(false);
  const [externalVariable, setExternalVariable] = useState(false);
  const [bidirectionnalBind, setBidirectionnalBind] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const setterName = "set" + (stateName[0] && stateName[0].toUpperCase()) + stateName.slice(1);
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const componentRef = useRef(null);
  const code = "<JSVariablePrimitivesTypedInput\n" + (displayVariableName ? "\tdisplayVariableName={true}\n" : "") + (displayVariableDeclarationTypes ? "\tdisplayVariableDeclarationTypes={true}\n" : "") + (variableName ? "\tvarName=\"" + variableName + "\"\n" : "") + (externalVariable ? "\tvalue={" + stateName + "}\n" : "") + (bidirectionnalBind ? "\tsetValue={" + setterName + "}\n" : "") + (keepType ? "\tkeepType={true}\n" : "") + (!keepType ? "\ttypeInput=" + inputType + "\n" : "") + (onCreate ? `\tonCreate= {
        (variable, value) => {
            console.log("variable : ", variable);
            console.log("value : ", value);
        }
    }` : "") + "/>";
  function switchInputType() {
    setInputType(inputType === "button" ? "select" : "button");
  }
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("h1", null, "JS Variable Primitives Typed Input"), /*#__PURE__*/React.createElement("p", null, "Get user input depending on wanted variable primitive type"), /*#__PURE__*/React.createElement("p", null, "Note that objects can't be defined using this input, so it is always null, which represent a missing expected object"), /*#__PURE__*/React.createElement("p", null, "If you want to build an object, you may be interested into the object manager"), /*#__PURE__*/React.createElement("h2", null, "Configuration"), !keepType && /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Input type"), /*#__PURE__*/React.createElement("button", {
    onClick: switchInputType
  }, inputType)), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Using an external state"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: externalVariable,
    onChange: e => setExternalVariable(e.target.checked)
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Keep variable type"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    onChange: e => setKeepType(e.target.checked)
  })), externalVariable && /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Bidirectionnal bind"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: bidirectionnalBind,
    onChange: e => setBidirectionnalBind(e.target.checked)
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Show variable declaration types"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: displayVariableDeclarationTypes,
    onChange: e => setDisplayVariableDeclarationTypes(e.target.checked)
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Display variable name"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: displayVariableName,
    onChange: e => setDisplayVariableName(e.target.checked)
  })), displayVariableName && /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Variable name"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: variableName,
    onChange: e => setVariableName(e.target.value)
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Creation mode"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: onCreate,
    onChange: e => setOnCreate(e.target.checked)
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("label", null, "Readonly mode"), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: readonly,
    onChange: e => setReadonly(e.target.checked)
  })), /*#__PURE__*/React.createElement("h2", null, "Code"), externalVariable && /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h3", null, "External state"), /*#__PURE__*/React.createElement("p", null, "Dotted fields are editable :)"), /*#__PURE__*/React.createElement("code", null, "const [", /*#__PURE__*/React.createElement("code", {
    onBlur: e => {
      setStateName(e.target.innerText);
    },
    contentEditable: true
  }, stateName), ", ", setterName, "] = useState(", typeof variable === "string" && `"`, /*#__PURE__*/React.createElement("code", {
    onBlur: e => {
      setVariable(e.target.innerText);
    },
    contentEditable: true
  }, typeof variable === "string" ? variable : typeof variable === "object" ? "" + JSON.stringify(variable) : "" + variable), typeof variable === "string" && `"`, ");")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h3", null, "Component"), /*#__PURE__*/React.createElement("textarea", {
    value: code,
    readOnly: true
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h2", null, "The component"), /*#__PURE__*/React.createElement(JSVariablePrimitivesTypedInput, {
    onCreate: onCreate ? (variable, value) => {
      console.log("variable : ", variable);
      console.log("value : ", value);
    } : false,
    varName: variableName,
    onVariableNameBlur: (old, newValue) => setVariableName(newValue),
    displayVariableName: displayVariableName,
    displayVariableDeclarationTypes: displayVariableDeclarationTypes,
    value: externalVariable && variable,
    onVariableBlur: (old, newValue) => setVariable(newValue),
    readonly: readonly,
    typeInput: inputType,
    allowTypeChange: !keepType,
    ref: componentRef
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h2", null, "API"), /*#__PURE__*/React.createElement("p", null, "You can read the component value, type, and the value code using ref on the component"), /*#__PURE__*/React.createElement("p", null, "If you didn't check bidirectionnal bind, info may be outdaded, if so click the Refresh button."), /*#__PURE__*/React.createElement("button", {
    onClick: forceUpdate
  }, "Refresh")), /*#__PURE__*/React.createElement("span", {
    className: "api-and-result"
  }, /*#__PURE__*/React.createElement("label", null, "componentRef.current.value() : "), /*#__PURE__*/React.createElement("pre", null, componentRef.current && componentRef.current.value() + "")), /*#__PURE__*/React.createElement("span", {
    className: "api-and-result"
  }, /*#__PURE__*/React.createElement("label", null, "componentRef.current.type() : "), /*#__PURE__*/React.createElement("pre", null, componentRef.current && componentRef.current.type() + "")), /*#__PURE__*/React.createElement("span", {
    className: "api-and-result"
  }, /*#__PURE__*/React.createElement("label", null, "componentRef.current.valueCode() : "), /*#__PURE__*/React.createElement("pre", null, componentRef.current && componentRef.current.valueCode() + "")), /*#__PURE__*/React.createElement("span", {
    className: "api-and-result"
  }, /*#__PURE__*/React.createElement("label", null, "componentRef.current.getVariableAsCode() : "), /*#__PURE__*/React.createElement("pre", null, componentRef.current && componentRef.current.getVariableAsCode() + "")));
}
export default Configurator;