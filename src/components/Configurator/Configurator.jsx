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

    const code = "<JSVariablePrimitivesTypedInput\n"
        + (displayVariableName ? "\tdisplayVariableName={true}\n" : "")
        + (displayVariableDeclarationTypes ? "\tdisplayVariableDeclarationTypes={true}\n" : "")
        + (variableName ? "\tvarName=\"" + variableName + "\"\n" : "")
        + (externalVariable ? "\tvalue={" + stateName + "}\n" : "")
        + (bidirectionnalBind ? "\tsetValue={" + setterName + "}\n" : "")
        + (keepType ? "\tkeepType={true}\n" : "")
        + (!keepType ? "\ttypeInput=" + inputType + "\n" : "")
        + (onCreate ? `\tonCreate= {
        (variable, value) => {
            console.log("variable : ", variable);
            console.log("value : ", value);
        }
    }` : "")
    +"/>";

    function switchInputType() {
        setInputType(
            inputType === "button" ?
                "select"
            :
                "button"
        )
    }

    return (
        <main>
            <h1>JS Variable Primitives Typed Input</h1>
            <p>Get user input depending on wanted variable primitive type</p>
            <p>Note that objects can't be defined using this input, so it is always null, which represent a missing expected object</p>
            <p>If you want to build an object, you may be interested into the object manager</p>
            
            <h2>Configuration</h2>
            { !keepType && (
                <section>
                    <label>Input type</label>
                    <button onClick={switchInputType}>
                        {inputType}
                    </button>
                </section>
            )}

            <section>
                <label>Using an external state</label>
                <input
                    type="checkbox"
                    checked={externalVariable}
                    onChange={
                        (e) => setExternalVariable(e.target.checked)
                    }
                />
            </section>
            
            <section>
                <label>Keep variable type</label>
                <input type="checkbox" onChange={e => setKeepType(e.target.checked)}/>
            </section>

            { externalVariable && (
                <section>
                    <label>Bidirectionnal bind</label>
                    <input
                        type="checkbox"
                        checked={bidirectionnalBind}
                        onChange={
                            (e) => setBidirectionnalBind(e.target.checked)
                        }
                    />
                </section>
            )}

            
            <section>
                <label>Show variable declaration types</label>
                <input type="checkbox" checked={displayVariableDeclarationTypes} onChange={e => setDisplayVariableDeclarationTypes(e.target.checked)}/>
            </section>

            <section>
                <label>Display variable name</label>
                <input
                    type="checkbox"
                    checked={displayVariableName}
                    onChange={
                        (e) => setDisplayVariableName(e.target.checked)
                    }
                />
            </section>

            {displayVariableName && (
                <section>
                    <label>Variable name </label>
                    <input type="text" value={variableName} onChange={e => setVariableName(e.target.value)}/>
                </section>
            )}


            
            <section>
                <label>Creation mode</label>
                <input
                    type="checkbox"
                    checked={onCreate}
                    onChange={
                        (e) => setOnCreate(e.target.checked)
                    }
                />
            </section>
            s
            <section>
                <label>Readonly mode</label>
                <input type="checkbox" checked={readonly} onChange={e => setReadonly(e.target.checked)}/>
            </section>
            
            <h2>Code</h2>

            { externalVariable && (
                <section>
                    <h3>
                        External state
                    </h3>
                    <p>Dotted fields are editable :)</p>
                    <code>
                        const [
                        <code
                            onBlur={
                                (e) => {
                                    setStateName(e.target.innerText);
                                }
                            }
                            contentEditable={true}
                        >
                            {stateName}
                        </code>
                        , {setterName}] = useState(
                            { typeof variable === "string" && `"`}
                            <code
                                onBlur={
                                    (e) => {
                                        setVariable(e.target.innerText);
                                    }
                                }
                                contentEditable={true}
                            >
                                { typeof variable === "string" ?
                                    variable
                                : typeof variable === "object" ?
                                    "" + JSON.stringify(variable)
                                :
                                    "" + variable
                                }
                            </code>
                            { typeof variable === "string" && `"`}
                        );
                    </code>
                </section>
            )}

            <section>
                <h3>Component</h3>
                <textarea
                    value={code}
                    readOnly
                />
            </section>

            
            <section>
                <h2>
                    The component
                </h2>
                <JSVariablePrimitivesTypedInput
                    onCreate={
                        onCreate ?
                            (variable, value) => {
                                console.log("variable : ", variable);
                                console.log("value : ", value);
                            }
                        :
                            false
                    }
                    varName={variableName}
                    onVariableNameBlur={(old, newValue) => setVariableName(newValue)}
                    displayVariableName={displayVariableName}
                    displayVariableDeclarationTypes={displayVariableDeclarationTypes}
                    
                    value={externalVariable && variable}
                    onVariableBlur={(old, newValue) => setVariable(newValue)}
                    readonly={readonly}
                    
                    typeInput={inputType}
                    allowTypeChange={!keepType}
                    ref={componentRef}
                />
            </section>

            <section>
                <h2>API</h2>
                <p>You can read the component value, type, and the value code using ref on the component</p>
                <p>If you didn't check bidirectionnal bind, info may be outdaded, if so click the Refresh button.</p>
                <button onClick={forceUpdate}>Refresh</button>
            </section>

            <span className="api-and-result">
                <label>componentRef.current.value() : </label>
                <pre>
                    {componentRef.current && componentRef.current.value() + ""}
                </pre>
            </span>

            <span className="api-and-result">
                <label>componentRef.current.type() : </label>
                <pre>
                    {componentRef.current && componentRef.current.type() + ""}
                </pre>
            </span>

            <span className="api-and-result">
                <label>componentRef.current.valueCode() : </label>
                <pre>
                    {componentRef.current && componentRef.current.valueCode() + ""}
                </pre>
            </span>

            <span className="api-and-result">
                <label>componentRef.current.getVariableAsCode() : </label>
                <pre>
                    {componentRef.current && componentRef.current.getVariableAsCode() + ""}
                </pre>
            </span>
        </main>
    );
}

export default Configurator;