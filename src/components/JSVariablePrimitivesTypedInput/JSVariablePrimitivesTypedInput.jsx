import React, { useEffect, useImperativeHandle, useState, forwardRef, useMemo } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

// # JavaScript variable primitives typed input
// Main JavaScript variables types manager.
// By default, creating a named variable ends up in `undefined` value.
// ```js
//     let value; // Will be `undefined`
// ```
//
// If we assign it as below, this will results in one of the 6 javascript's primitives types : 
// ```js
//     let undefined; // typeof value === "undefined"
//     let boolean = true; // typeof value === "boolean"
//     let string = ""; // And so on ...
//     let number = 0; 
//     let array = [];
//     let object = null; // typeof null === "object"
// ```

// Note : 
// - It won't display arrays or objects, this task will be [ObjectManager]()'s responsability.
// - It only handles creation of empty arrays []
// - And empty objects, therefore : null ;)
function JSVariablePrimitivesTypedInput(
    {
        // [Data](#data)
        varName,
        setVarName,
        
        value,
        setValue,
        
        // [Config](#Config)
        displayVariableName = false,
        typeInput = "select",
        changeType = false,

        keyType,
        minKey,
        maxKey,
        minValue,
        maxValue,

        // [Events](#Events)
        onVariableNameChange,
        onVariableChange,
        
        onCreate,
    },
    ref
) {
    // ## Data
    const jsTypes = ["string", "number", "boolean"];
    const emptyTypes = ["undefined", "object", "array"]
    const jsTypesIncludingEmpty = [...jsTypes, ...emptyTypes];

    // If no value and setValue given, then it works standalone
    const [variableName, setLocalVariableName] = useState(varName);
    const [variable, setLocalVariable] = useState(value);
    
    const setVariableName = setVarName || setLocalVariableName;
    const setVariable = setValue || setLocalVariable;

    displayVariableName = displayVariableName || variableName;

    const [type, setType] = useState(typeof value);
    
    // Conditions 
    const isBoolean = typeof variable === "boolean";
    const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
    const typeofVar = (
        isNumber ?
            "number"
        : isBoolean ?
            "boolean"
        : 
            typeof variable
            //"string"
    );

    const isEmptyType = useMemo(
        () => emptyTypes.includes(type),
        [type]
    );

    // Change type based on a user interaction or when the variable change
    useEffect(
        () => {
            if ([undefined, null].includes(variable)) {
                setType(variable)
            } else {
                setType(Array.isArray(variable) ? "array" : typeof variable);
            }
        }, [variable, setType]
    );

    // If external name or variable changes, we update it here
    useEffect(
        () => {
            setVariableName(varName);
        }, [varName]
    )

    useEffect(
        () => {
            setVariable(value);
        }, [value]
    )


    // Allow upper parents to get data or functions through "ref"
    useImperativeHandle(
        ref,
        () => ({
            value: () => variable,
            type: () => type,
            valueCode: () => (
                typeofVar === "string" ?
                    `"${variable}"`
                : !variable ?
                    variable
                :
                    variable.toString()
            ),
        })
    )

    // Manage the variable change depending on user inputs
    function changeVariableFromInput(e) {
        const newValue = (
            type === "boolean" ?
                e.target.checked
            : 
                type === "number" ?
                    parseFloat(e.target.value)
                :
                    e.target.value
        );
        
        setVariable(newValue);
    }

    // Set variable to a default value when user decides
    // to change the type from the dedicated input
    function handleNewType(newType) {
        const mapping = {
            "boolean": !!variable,
            "string": "",
            "number": 0,
            "undefined": undefined,
            "object": null,
            "array": []
        }
        
        setVariable(mapping[newType]);

        setType(newType);
    }

    // Change for the next type in the jsTypes array list.
    function setNextType() {
        const newType = jsTypes[
            (
                jsTypes.findIndex(
                    type => type === typeofVar
                ) + 1
            ) % jsTypes.length
        ];
        handleNewType(newType);
    }

    // Self explanatory function names :) 
    function onTypeSelectChange(e) {
        const value = e.target.value;
        handleNewType(value);
    }

    // Below is the component display structure 
    return (
        <div className="js-input-typed-var">
            { displayVariableName && (
                <input
                    min={minKey}
                    max={maxKey}
                    type={keyType}
                    placeholder="key"
                    value={variableName}
                    onChange={(e) => setVariableName(e.target.value)}
                    onBlur={
                        e => {
                            const newVariableName = e.target.value;
                            if (onVariableNameChange && varName != newVariableName) {
                                onVariableNameChange(varName, newVariableName)
                            } 
                        }
                    }
                />
            )}
            { !isEmptyType && (
                <input 
                    value={variable}
                    checked={type === "boolean" && variable}
                    type={
                        type === "boolean" ?
                            "checkbox"
                        : type === "string" ?
                            "text"
                        :
                            "number"
                    }
                    min={type == "number" && minValue}
                    max={type == "number" && maxValue}
                    placeholder="value"
                    onChange={changeVariableFromInput}
                    onBlur={
                        e => {
                            const newVariable = e.target.value;
                            if (onVariableChange && variable != newVariable) {
                                onVariableChange(varName, newVariable)
                            } 
                        }
                    }
                />
            )}
            { (!isEmptyType && (type === "boolean" && variable)) && (
                <label className="check-mark">✓</label>
            )}
            {changeType && (
                <>
                    {typeInput === "button" && (

                        <button
                            className="changeType"
                            onClick={setNextType}
                        >
                            {type}
                        </button>
                    )}
                    {typeInput === "select" && (
                        <select
                            value={type}
                            onChange={onTypeSelectChange}
                        >
                            {jsTypesIncludingEmpty.map(
                                (jsType) => (
                                    <option
                                        value={jsType}
                                        key={jsType}
                                    >
                                        {jsType}
                                    </option>
                                )
                            )}
                        </select>
                    )}
                </>
            )}

            {onCreate && (
                <button onClick={() => onCreate(variableName, variable)}>
                    ➕
                </button>
            )}
        </div>
    );
}

export default forwardRef(JSVariablePrimitivesTypedInput);