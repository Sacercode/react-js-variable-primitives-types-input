import React, { useState, useRef, useReducer } from 'react';
import JSVariablePrimitivesTypedInput from '../JSVariablePrimitivesTypedInput/JSVariablePrimitivesTypedInput';
import "./Configurator.scss";

function Configurator() {
    const [variable, setVariable] = useState("test");
    const [inputType, setInputType] = useState("select");
    const [stateName, setStateName] = useState("state");
    const [keepType, setKeepType] = useState(false);
    const [externalVariable, setExternalVariable] = useState(false);
    const [bidirectionnalBind, setBidirectionnalBind] = useState(false);
    const setterName = "set" + (stateName[0] && stateName[0].toUpperCase()) + stateName.slice(1);
    const [, forceUpdate] = useReducer(x => x + 1, 0);


    const componentRef = useRef(null);

    const code = "<JSVariablePrimitivesTypedInput\n"
        + (externalVariable ? "\tinitialVariable={" + stateName + "}\n" : "")
        + (bidirectionnalBind ? "\tbind={" + setterName + "}\n" : "")
        + (keepType ? "\tkeepType={true}\n" : "")
        + (!keepType ? "\ttypeInput=" + inputType + "\n" : "")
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
            
            { externalVariable && (
                <>
                    <section>
                        <label>Keep variable type</label>
                        <input type="checkbox" onChange={e => setKeepType(e.target.checked)}/>
                    </section>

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
                </>
            )}

            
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
                            contentEditable
                            onBlur={
                                (e) => {
                                    setStateName(e.target.innerText);
                                }
                            }
                        >
                            {stateName}
                        </code>
                        , {setterName}] = useState(
                        {componentRef.current && (
                            <code
                                contentEditable
                                onBlur={
                                    (e) => {
                                        const newValue = e.target.innerText;
                                        // eslint-disable-next-line no-eval
                                        console.log("newValue : %o", eval(newValue));
                                        // eslint-disable-next-line no-eval
                                        setVariable(eval(newValue));
                                    }
                                }
                            >
                                {typeof variable === "string" ?
                                    `"${variable}"`
                                :
                                    "" + variable
                                }
                            </code>
                        )}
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
                    initialVariable={externalVariable && variable}
                    bind={bidirectionnalBind && setVariable}
                    typeInput={inputType}
                    keepType={keepType}
                    ref={componentRef}
                />
            </section>

            <section>
                <h2>API</h2>
                <p>You can read the component value, type, and the value code using ref on the component</p>
                <p>If you didn't check bidirectionnal bind, info may be outdaded, if so click the Refresh button.</p>
                <button onClick={forceUpdate}>Refresh</button>
            </section>

            <section>
                <label>componentRef.current.value() : </label>
                {componentRef.current && componentRef.current.value() + ""}
            </section>

            <section>
                <label>componentRef.current.type() : </label>
                {componentRef.current && componentRef.current.type() + ""}
            </section>

            <section>
                <label>componentRef.current.valueCode() : </label>
                {componentRef.current && componentRef.current.valueCode() + ""}
            </section>
        </main>
    );
}

export default Configurator;