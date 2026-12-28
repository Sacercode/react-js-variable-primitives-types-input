# JS Variable Primitives Typed Input

[![Coverage Status](./coverage/badges.svg)](./coverage/index.html)
[![Tests](https://img.shields.io/badge/tests-78%20passed-brightgreen.svg)](./coverage/index.html)

A react component based that shows an bunch of input to represent a javascript variable and it's primitives types.

## 🏗️ Installation
```
yarn add @sacercode/react-js-variable-primitives-types-input

```

Or from GitHub 😺+🐙:


```
npm install git+https://github.com/Sacercode/js-variable-primitives-types-input
```

## ⚙️ Usage and config
```jsx
import React, { useState } from 'react';
import JSVariablePrimitivesTypedInput from '@sacercode/react-js-variable-primitives-types-input'

const MyComponent = () => {
    const [variable, setVariable] = useState();
    const [variableName, setVariableName] = useState();

    return (
        <JSVariablePrimitivesTypedInput
            onCreate={
                (variable, value) => {
                    console.log("variable : ", variable);
                    console.log("value : ", value);
                }
            }
            varName={variableName}
            onVariableNameBlur={(old, newValue) => setVariableName(newValue)}
            displayVariableName={true}
            displayVariableDeclarationTypes={true}
            
            value={variable}
            onVariableBlur={(old, newValue) => setVariable(newValue)}
            readonly={false}
            
            typeInput={"select"}
            allowTypeChange={true}
        />
    )
}
```

### Type detection

- An empty value takes the type of what the user types: `42` or `-1.5` becomes a number, `0612345678` and `2026-01-31` are texts.
- A text stays a text, even if it looks like a number or a date: `0612345678` keeps its first zero. The same goes for a value whose type was set to `string` with the type input.
- A number left empty or unfinished, like `-`, gets its previous value back.
- Use the type input (`allowTypeChange`) to turn a text into another type.

### API

The `js-variable-primitives-types-input` allows using ref to access some methods and therefore, related data :

- `value()` : Returns the current value of the variable
- `type()` : Returns the current type of the variable
- `valueCode()` : Returns the variable value as code
- `getVariableAsCode()` : Returns the variable as code

Example : 
```jsx
import React, { useRef } from 'react';
const MyComponent = () => {
    const varRef = useRef(null);

    useEffect(
        () => {
            if(varRef.current) {
                console.log("value : %o", varRef.current.value());
                console.log("type : %o", varRef.current.type());
                console.log("valueCode : %o", varRef.current.valueCode());
                console.log("getVariableAsCode : %o", varRef.current.getVariableAsCode());
            }
        }, []
    );

    return (
        <JSVariablePrimitivesTypedInput ref="varRef"/>
    );
}
```