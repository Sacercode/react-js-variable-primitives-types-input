import React, { useState } from "react";
import "./JSInputVariableTypedInput.scss";

function JSInputVariableTypedInput() {
    const jsTypes = ["string", "number", "boolean"];

    const [variable, setVariable] = useState();
    const [type, setType] = useState();

    const isBoolean = typeof variable === "boolean";
    const isNumber = !isBoolean && !isNaN(Number(variable)) && variable !== "";
    const typeofVar = (
        isNumber ?
            "number"
        : isBoolean ?
            "boolean"
        : 
            "string"
    );

    function changeVariableFromInput(e) {
        console.log(isBoolean);
        setVariable(isBoolean ? e.target.checked : e.target.value);
    }

    function setNextType() {
        const newType = jsTypes[
            (
                jsTypes.findIndex(
                    type => type === typeofVar
                ) + 1
            ) % jsTypes.length
        ];

        if(newType === "boolean") {
            setVariable(!!variable);
        }
        if(newType === "string") {
            setVariable("");
        }
        if(newType === "number") {
            setVariable(0);
        }

        setType(newType);
    }

    return (
        <div>
            <input 
                value={variable}
                checked={isBoolean && variable}
                type={
                    type === "boolean" ?
                        "checkbox"
                    : type === "string" ?
                        "text"
                    :
                        "number"
                }
                onChange={changeVariableFromInput}
            />
            <button
                onClick={setNextType}
            >
                {type}
            </button>
        </div>
    );
}

export default JSInputVariableTypedInput;