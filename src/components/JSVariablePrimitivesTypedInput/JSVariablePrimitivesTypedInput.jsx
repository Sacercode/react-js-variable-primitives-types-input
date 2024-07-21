import React, { useEffect, useImperativeHandle, useState, forwardRef, useMemo } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

// # JavaScript variable primitives typed input
// Main JavaScript variables types manager.

// ## Introduction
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

// ## Usage 
function JSVariablePrimitivesTypedInput(
    // The following destructure the react props you can pass to this component as jsx tag attributes
    // <JSVariablePrimitivesTypesInput variable={yourVariable} ... />
    {
        // [Data](#data)
        varName,
        setVarName,
        
        value,
        setValue,
        
        // [Config](#Config)
        displayVariableName = false,
        typeInput = "select", // ["select", "button"]
        allowTypeChange = false,

        keyType,
        minKey,
        maxKey,
        minValue,
        maxValue,

        // [Events](#Events)
        onVariableNameBlur,
        onVariableBlur,
        
        onCreate,
    },
    ref
    // Note : 
    // - It won't display arrays or objects, this task will be [ObjectManager]()'s responsability.
    // - It only handles creation of empty arrays []
    // - And empty objects, therefore : null ;)
) {
    // ## Data
    // ### Javascript types
    // In computer languages, we can store data as variables, with different types depending on how information is encoded.
    // One of the most primitive data type is boolean, true, or false
    // The most comprehensive javascript data type is number, which respresents all numeric values
    // Character strings are basicly words
    // They are the basic JS Types, that we can list as follows :
    const primitivesJSTypes = ["string", "number", "boolean"];
    // Below empty types are javascript variable types that are not displayed by this component.
    // By default, object value is null, which represents an undefined object.
    // Contrary to undefined and null, array isn't really an empty type, but this code initialized it as so : []
    const emptyTypes = ["undefined", "object", "array"]
    const jsTypesIncludingEmpty = [...primitivesJSTypes, ...emptyTypes];

    // ### Variable informations
    const [variableName, setLocalVariableName] = useState(varName);
    const [variable, setLocalVariable] = useState(value);
    const [type, setType] = useState(typeof value);
    
    // If no value and setValue given, then it works standalone
    const setVariableName = setVarName || setLocalVariableName;
    const setVariable = setValue || setLocalVariable;
    displayVariableName = displayVariableName !== undefined ? displayVariableName : variableName;

    
    // ## Conditions and checks 
    const isBoolean = typeof variable === "boolean";
    const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
    const typeofVariable = (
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


    // ## Variable changes specific code

    // Change type based on a user interaction or when the variable change
    useEffect(
        () => {
            console.log("useEffect : %o", Array.isArray(variable) ? "array" : typeof variable);
            setType(Array.isArray(variable) ? "array" : typeof variable);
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
            console.log("value : %o", value);
            setVariable(value);
            console.log("Array.isArray(value) ? \"array\" : typeof value : %o", Array.isArray(value) ? "array" : typeof value);
            setType(Array.isArray(value) ? "array" : typeof value);
        }, [value]
    )


    // Allow upper parents to get data or functions through "ref"
    useImperativeHandle(
        ref,
        () => ({
            value: () => variable,
            type: () => type,
            valueCode: () => (
                typeofVariable === "string" ?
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
        const isBoolean = type === "boolean";
        const newValue = (
            isBoolean ?
                e.target.checked
            : 
                type === "number" ?
                    parseFloat(e.target.value)
                :
                    e.target.value
        );

        if (isBoolean) {
            onVariableBlur(varName, e.target.checked);
        }
        

        console.log('idk ? : %o', newValue);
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
        
        console.log('mapping[newType] : %o', mapping[newType]);
        setVariable(mapping[newType]);
        onVariableBlur(varName, mapping[newType])
        console.log("newType : %o", newType);
        setType(newType);
    }

    // Change for the next type in the primitivesJSTypes array list.
    function setNextType() {
        const newType = primitivesJSTypes[
            (
                primitivesJSTypes.findIndex(
                    type => type === typeofVariable
                ) + 1
            ) % primitivesJSTypes.length
        ];
        handleNewType(newType);
    }

    // Self explanatory function names :) 
    function onTypeSelectChange(e) {
        const value = e.target.value;
        handleNewType(value);
    }

    console.log("variable : %o", variable);
    console.log("type : %o", type);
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
                            onVariableNameBlur(varName, variableName)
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
                            console.log("variable : %o", variable);
                            onVariableBlur(varName, variable); 
                        }
                    }
                />
            )}
            { (!isEmptyType && (type === "boolean" && variable)) && (
                <label className="check-mark">✓</label>
            )}
            {allowTypeChange && (
                <>
                    {typeInput === "button" && (

                        <button
                            className="allowTypeChange"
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