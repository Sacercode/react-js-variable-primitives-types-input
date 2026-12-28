import React, { useEffect, useImperativeHandle, useState, forwardRef, useMemo, useRef } from "react";
import "./JSVariablePrimitivesTypedInput.scss";

/** The number written in a text, or `null`. "0612" is not one: it would lose its first zero. */
function parseNumber(text) {
    const usesComma = (1.5).toLocaleString().includes(",");
    const normalized = usesComma ? text.trim().replace(",", ".") : text.trim();
    return /^-?(0|[1-9]\d*)(\.\d+)?(e[+-]?\d+)?$/i.test(normalized) ? Number(normalized) : null;
}

const isNaNValue = (value) => typeof value === "number" && Number.isNaN(value);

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
        readonly = false,
        displayVariableDeclarationTypes= false,

        keyType,
        minKey,
        maxKey,
        minValue,
        maxValue,

        // [Events](#Events)
        onVariableNameBlur = () => {},
        onVariableBlur = () => {},
        
        onCreate,
    },
    ref
    // Note : 
    // - It won't display arrays or objects, this task will be [ObjectManager]()'s responsability.
    // - It only handles creation of empty arrays []
    // - And empty objects, therefore : `null` ;)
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

    // The type of a value given by the parent, or chosen by the user, does not change: "0612" must not become 612 while it is typed.
    // It is `null` for a value which is still empty: it takes the type of what the user types.
    const getKnownType = (value) => (value === "" || value === undefined ? null : typeof value);
    const knownType = useRef(getKnownType(value));

    // What is being typed, as it is: "-" or "12." are not numbers yet, but must stay in the input
    const [draft, setDraft] = useState(null);
    // What the draft means
    const typedValue = useRef(undefined);
    // Comes back when the input is left with an unfinished number
    const committedValue = useRef(value);

    const [variableDeclarationType, setVariableDeclarationType] = useState("let");
    
    // If no value and setValue given, then it works standalone
    const setVariableName = setVarName || setLocalVariableName;
    function setVariable(newValue) {
        setLocalVariable(newValue);
        setValue?.(newValue);
    }
    displayVariableName = displayVariableName !== undefined ? displayVariableName : variableName;

    
    // ## Conditions and checks 
    const typeofVariable = typeof variable;
    // The input keeps its type while the user types in an empty value: changing it would lose what is typed
    const inputType = type === "boolean" ? "checkbox" : type === "number" && knownType.current !== null ? "number" : "text";
    const displayedValue = draft ?? (isNaNValue(variable) ? "" : variable);

    const isEmptyType = useMemo(
        () => emptyTypes.includes(type),
        [type]
    );

    function isStringLink(string) {
        return string && string.length > 0 
        && (
            ["https://", "http://", "www.", "./", "/"].some(
                (prefix) => string.startsWith(prefix)
            )
        );
    }

    // ## Variable changes specific code

    // Change type based on a user interaction or when the variable change
    useEffect(
        () => {
            function isJSONObjectOrArray(str) {
                try {
                    const parsed = JSON.parse(str);
                    return typeof parsed === "object" && parsed !== null;
                } catch (e) {
                    return false;
                }
            }
            // Only what the user types in an empty value is interpreted
            if (knownType.current === null && typeof variable === "string" && isJSONObjectOrArray(variable)) {
                setType("object");
            }
            else {
                setType(Array.isArray(variable) ? "array" : typeof variable);
            }
        }, [variable, value, setType]
    );

    // If external name or variable changes, we update it here
    useEffect(
        () => {
            setVariableName(varName);
        }, [varName]
    )

    useEffect(
        () => {
            committedValue.current = value;
            // The parent only gives back what is being typed
            if (draft !== null && Object.is(value, typedValue.current)) return;
            // An emptied text is still a text
            if (value !== "") knownType.current = getKnownType(value);
            setDraft(null);
            setVariable(value);
            setType(Array.isArray(value) ? "array" : typeof value);
        }, [value]
    )


    // Allows upper parents to get data or functions through "ref"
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
            getVariableAsCode: () => (
                (variableDeclarationType + " ")
                + (variableName ? variableName : "variableName")
                + " = "
                + (
                    typeofVariable === "string" ?
                        `"${variable}"`
                    : !variable ?
                        variable
                    :
                        variable.toString()
                )
                + ";"
            )
        })
    )

    // Manage the variable change depending on user inputs
    function changeVariableFromInput(e) {
        if (type === "boolean") {
            onVariableBlur(varName, e.target.checked);
            setVariable(e.target.checked);
            return;
        }

        const text = e.target.value;
        // An unfinished number is `NaN`
        const newValue = (
            knownType.current === null ?
                parseNumber(text) ?? text
            : type === "number" ?
                parseFloat(text)
            :
                text
        );
        typedValue.current = newValue;
        setDraft(text);
        setVariable(newValue);
    }

    // The value is given to the parent when the user leaves the input
    function commitVariable() {
        setDraft(null);
        if (isNaNValue(variable)) {
            setVariable(committedValue.current);
            return;
        }
        committedValue.current = variable;
        onVariableBlur(varName, variable);
    }

    // Set variable to a default value when user decides
    // to change the type from the dedicated input
    function handleNewType(newType) {
        knownType.current = newType;
        setDraft(null);
        const mapping = {
            "boolean": !!variable,
            "string": "",
            "number": 0,
            "undefined": undefined,
            "object": null,
            "array": []
        }
        
        committedValue.current = mapping[newType];
        setVariable(mapping[newType]);
        onVariableBlur(varName, mapping[newType])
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

    // Below is the component display structure 
    return (
        <div className="js-input-typed-var">
            {/* Variable declaration type */}
            { displayVariableDeclarationTypes && (
                <select value={variableDeclarationType} onChange={e => setVariableDeclarationType(e.target.value)} title={variableDeclarationType}>
                    <option value="var">🔓</option>
                    <option value="let">🔐</option>
                    <option value="const">🔒</option>
                </select>
            )}
            {/* Key */}
            <div className="input-wrapper">
                { displayVariableName && (
                    <>
                        {isStringLink(variableName) ? (
                            <>
                                <a className="link" href={variableName} alt={"Lien vers" + variableName} target="_blank" rel="noopener noreferrer">🔗</a>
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
                                    disabled={readonly}
                                    autoFocus={true}
                                />
                            </>
                        ) : (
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
                            autoFocus={true}
                            disabled={readonly}
                            />
                        )} =
                    </>
                )}
            </div>

            {/* Value */}
            <div className="input-wrapper">
                {!isEmptyType && (
                    <>
                        {isStringLink(variable) && (
                            <a className="link" href={variable} alt={"Lien vers" + variable} target="_blank" rel="noopener noreferrer">🔗</a>
                        )}
                        <input 
                            value={displayedValue}
                            checked={type === "boolean" && variable}
                            type={inputType}
                            min={inputType === "number" ? minValue : undefined}
                            max={inputType === "number" ? maxValue : undefined}
                            step={inputType === "number" ? "any" : undefined}
                            placeholder="value"
                            onChange={changeVariableFromInput}
                            onBlur={commitVariable}
                            autoFocus={true}
                            disabled={readonly}
                            title={readonly && type === "string" ? variable : undefined}
                        />
                    </>
                )}
                { (isEmptyType && readonly && (variable === null || variable === undefined)) && (
                    <em className="empty-value">{String(variable)}</em>
                )}
                { (!isEmptyType && (type === "boolean" && variable)) && (
                    <label className="check-mark">✓</label>
                )}
            </div>
            {(allowTypeChange && !readonly) && (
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