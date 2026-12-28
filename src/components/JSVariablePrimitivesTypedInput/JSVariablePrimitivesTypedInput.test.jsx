import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { createRef } from 'react';
import JSVariablePrimitivesTypedInput from './JSVariablePrimitivesTypedInput';

// Mock console.error to avoid polluting test output
const originalError = console.error;
beforeEach(
  () => {
    console.error = vi.fn();
  }
);

afterEach(
  () => {
    console.error = originalError;
  }
);

describe(
  'JSVariablePrimitivesTypedInput',
  () => {
    // Test de rendu de base
    describe(
      'Basic Rendering',
      () => {
        it(
          'should render without crashing',
          () => {
            render(<JSVariablePrimitivesTypedInput />);
          }
        );

        it(
          'should render with default props',
          () => {
            const { container } = render(<JSVariablePrimitivesTypedInput />);
            expect(container.querySelector('.js-input-typed-var')).toBeInTheDocument();
          }
        );

        it(
          'should render variable name input when displayVariableName is true',
          () => {
            render(
              <JSVariablePrimitivesTypedInput 
                displayVariableName={true}
                varName="testVar"
              />
            );
            const input = screen.getByPlaceholderText('key');
            expect(input).toBeInTheDocument();
            expect(input).toHaveValue('testVar');
          }
        );

        it(
          'should render variable declaration types when displayVariableDeclarationTypes is true',
          () => {
            render(
              <JSVariablePrimitivesTypedInput 
                displayVariableDeclarationTypes={true}
              />
            );
            const select = screen.getByTitle('let');
            expect(select).toBeInTheDocument();
          }
        );

        it(
          'should render create button when onCreate prop is provided',
          () => {
          const onCreate = vi.fn();
          render(<JSVariablePrimitivesTypedInput onCreate={onCreate} />);
          const button = screen.getByText('➕');
          expect(button).toBeInTheDocument();
        }
      );
    }
  );

  // Tests des types de variables
  describe(
    'Variable Types',
    () => {
      it(
        'should handle string type correctly',
        () => {
          render(
            <JSVariablePrimitivesTypedInput 
              value="test string"
            />
          );
          const input = screen.getByDisplayValue('test string');
          expect(input).toHaveAttribute('type', 'text');
        }
      );

      it(
        'should handle number type correctly',
        () => {
          render(
            <JSVariablePrimitivesTypedInput 
              value={42}
            />
          );
          const input = screen.getByDisplayValue('42');
          expect(input).toHaveAttribute('type', 'number');
        }
      );

      it(
        'should handle boolean type correctly',
        () => {
          render(
            <JSVariablePrimitivesTypedInput 
              value={true}
            />
          );
        const input = screen.getByRole('checkbox');
        expect(input).toBeChecked();
      });

      it(
        'should handle boolean false correctly',
        () => {
          render(
            <JSVariablePrimitivesTypedInput 
              value={false}
            />
          );
        const input = screen.getByRole('checkbox');
        expect(input).not.toBeChecked();
      });

      it(
        'should not render input for empty types (undefined, null, array)',
        () => {
          const { container } = render(
            <JSVariablePrimitivesTypedInput 
              value={undefined}
            />
          );
        expect(container.querySelector('input[placeholder="value"]')).not.toBeInTheDocument();
      });

      it(
        'should handle array type correctly',
        () => {
          const { container } = render(
            <JSVariablePrimitivesTypedInput 
              value={[]}
            />
          );
          expect(container.querySelector('input[placeholder="value"]')).not.toBeInTheDocument();  
        }
      );

      it(
        'should handle null value correctly',
        () => {
            const { container } = render(
              <JSVariablePrimitivesTypedInput 
                value={null}
              />
            );
          expect(container.querySelector('input[placeholder="value"]')).not.toBeInTheDocument();
        }
      );
    }
  );

  // Tests des changements de valeur
  describe(
    'Value Changes',
    () => {
      it(
        'should call setValue when string value changes',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              value=""
              setValue={setValue}
            />
          );
          
          const input = screen.getByDisplayValue('');
          await user.type(input, 'test');
          
          // Vérifie que setValue a été appelé
          expect(setValue).toHaveBeenCalled();
          expect(setValue.mock.calls.length).toBeGreaterThan(0);
        }
      );

      it(
        'should call setValue when number value changes',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              value={0}
              setValue={setValue}
            />
          );
          
          const input = screen.getByDisplayValue('0');
          await user.clear(input);
          await user.type(input, '25');
          
          // Vérifie que setValue a été appelé
          expect(setValue).toHaveBeenCalled();
          expect(setValue.mock.calls.length).toBeGreaterThan(0);
        }
      );

      it(
        'should call setValue when boolean value changes',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              value={false}
              setValue={setValue}
            />
          );
          
          const input = screen.getByRole('checkbox');
          await user.click(input);
          
          expect(setValue).toHaveBeenCalledWith(true);
        }
      );

      it(
        'should work without external setValue (standalone mode)',
        async () => {
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              value="test"
            />
          );
          
          const input = screen.getByDisplayValue('test');
          await user.clear(input);
          await user.type(input, 'updated');
          
          expect(input).toHaveValue('updated');
        }
      );
    }
  );

  // Tests des changements de nom de variable
  describe(
    'Variable Name Changes',
    () => {
      it(
        'should call setVarName when variable name changes',
        async () => {
          const setVarName = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              displayVariableName={true}
              varName=""
              setVarName={setVarName}
            />
          );
          
          const input = screen.getByPlaceholderText('key');
          await user.type(input, 'test');
          
          // Vérifie que setVarName a été appelé
          expect(setVarName).toHaveBeenCalled();
          expect(setVarName.mock.calls.length).toBeGreaterThan(0);
        }
      );

      it(
        'should work without external setVarName (standalone mode)',
        async () => {
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              displayVariableName={true}
              varName="test"
            />
          );
          
          const input = screen.getByPlaceholderText('key');
          await user.clear(input);
          await user.type(input, 'updated');
          
          expect(input).toHaveValue('updated');
        }
      );
    }
  );

  // Tests du changement de type
  describe(
    'Type Changes',
    () => {
      it(
        'should render type change select when allowTypeChange is true',
        () => {
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              value="test"
            />
          );
          
          const select = screen.getByDisplayValue('string');
          expect(select).toBeInTheDocument();
        }
      );

      it(
        'should render type change button when typeInput is "button"',
        () => {
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              typeInput="button"
              value="test"
            />
          );
          
          const button = screen.getByText('string');
          expect(button).toBeInTheDocument();
        }
      );

      it(
        'should change type from string to number using select',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              value="test"
              setValue={setValue}
            />
          );
          
          const select = screen.getByDisplayValue('string');
          await user.selectOptions(select, 'number');
          
          expect(setValue).toHaveBeenCalledWith(0);
        }
      );

      it(
        'should change type from string to boolean using select',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              value="test"
              setValue={setValue}
            />
          );
          
          const select = screen.getByDisplayValue('string');
          await user.selectOptions(select, 'boolean');
          
          expect(setValue).toHaveBeenCalledWith(true);
        }
      );

      it(
        'should change type from string to undefined using select',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              value="test"
              setValue={setValue}
            />
          );
          
          const select = screen.getByDisplayValue('string');
          await user.selectOptions(select, 'undefined');
          
          expect(setValue).toHaveBeenCalledWith(undefined);
        }
      );

      it(
        'should change type from string to object using select',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              value="test"
              setValue={setValue}
            />
          );
          
          const select = screen.getByDisplayValue('string');
          await user.selectOptions(select, 'object');
          
          expect(setValue).toHaveBeenCalledWith(null);
        }
      );

      it(
        'should change type from string to array using select',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              value="test"
              setValue={setValue}
            />
          );
          
          const select = screen.getByDisplayValue('string');
          await user.selectOptions(select, 'array');
          
          expect(setValue).toHaveBeenCalledWith([]);
        }
      );

      it(
        'should cycle through primitive types using button',
        async () => {
          const setValue = vi.fn();
          const user = userEvent.setup();
          
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              typeInput="button"
              value="test"
              setValue={setValue}
            />
          );
          
          const button = screen.getByText('string');
          await user.click(button);
          
          expect(setValue).toHaveBeenCalledWith(0); // string -> number
        }
      );

      it(
        'should not show type change controls when readonly is true',
        () => {
          render(
            <JSVariablePrimitivesTypedInput 
              allowTypeChange={true}
              readonly={true}
              value="test"
            />
          );
          
          expect(screen.queryByDisplayValue('string')).not.toBeInTheDocument();
        }
      );
    }
  );

  // Tests des liens
  describe('Link Detection and Rendering', () => {
    it('should render link icon for https URLs', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="https://example.com"
        />
      );
      
      const link = screen.getByText('🔗');
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', 'https://example.com');
    });

    it('should render link icon for http URLs', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="http://example.com"
        />
      );
      
      const link = screen.getByText('🔗');
      expect(link).toBeInTheDocument();
    });

    it('should render link icon for www URLs', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="www.example.com"
        />
      );
      
      const link = screen.getByText('🔗');
      expect(link).toBeInTheDocument();
    });

    it('should render link icon for relative paths', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="./path/to/file"
        />
      );
      
      const link = screen.getByText('🔗');
      expect(link).toBeInTheDocument();
    });

    it('should render link icon for absolute paths', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="/path/to/file"
        />
      );
      
      const link = screen.getByText('🔗');
      expect(link).toBeInTheDocument();
    });

    it('should render link icon for variable name if it is a URL', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="https://example.com"
        />
      );
      
      const link = screen.getByText('🔗');
      expect(link).toBeInTheDocument();
    });

    it('should not render link icon for regular strings', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="regular string"
        />
      );
      
      expect(screen.queryByText('🔗')).not.toBeInTheDocument();
    });
  });

  // Tests des événements
  describe('Event Handlers', () => {
    it('should call onVariableNameBlur when variable name input loses focus', async () => {
      const onVariableNameBlur = vi.fn();
      const user = userEvent.setup();
      
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="testVar"
          onVariableNameBlur={onVariableNameBlur}
        />
      );
      
      const input = screen.getByPlaceholderText('key');
      await user.click(input);
      await user.tab();
      
      expect(onVariableNameBlur).toHaveBeenCalled();
    });

    it('should call onVariableBlur when value input loses focus', async () => {
      const onVariableBlur = vi.fn();
      const user = userEvent.setup();
      
      render(
        <JSVariablePrimitivesTypedInput 
          value="test"
          onVariableBlur={onVariableBlur}
        />
      );
      
      const input = screen.getByDisplayValue('test');
      await user.click(input);
      await user.tab();
      
      expect(onVariableBlur).toHaveBeenCalled();
    });

    it('should call onVariableBlur when boolean checkbox changes', async () => {
      const onVariableBlur = vi.fn();
      const user = userEvent.setup();
      
      render(
        <JSVariablePrimitivesTypedInput 
          value={false}
          onVariableBlur={onVariableBlur}
        />
      );
      
      const input = screen.getByRole('checkbox');
      await user.click(input);
      
      expect(onVariableBlur).toHaveBeenCalled();
    });

    it('should call onCreate when create button is clicked', async () => {
      const onCreate = vi.fn();
      const user = userEvent.setup();
      
      render(
        <JSVariablePrimitivesTypedInput 
          onCreate={onCreate}
          varName="testVar"
          value="testValue"
        />
      );
      
      const button = screen.getByText('➕');
      await user.click(button);
      
      expect(onCreate).toHaveBeenCalledWith('testVar', 'testValue');
    });
  });

  // Tests des propriétés de configuration
  describe('Configuration Props', () => {
    it('should respect readonly prop for value input', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="test"
          readonly={true}
        />
      );
      
      const input = screen.getByDisplayValue('test');
      expect(input).toBeDisabled();
    });

    it('should respect readonly prop for variable name input', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="testVar"
          readonly={true}
        />
      );
      
      const input = screen.getByPlaceholderText('key');
      expect(input).toBeDisabled();
    });

    it('should apply min and max constraints to number inputs', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value={10}
          minValue={5}
          maxValue={15}
        />
      );
      
      const input = screen.getByDisplayValue('10');
      expect(input).toHaveAttribute('min', '5');
      expect(input).toHaveAttribute('max', '15');
    });

    it('should apply min and max constraints to key inputs', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="test"
          minKey={2}
          maxKey={10}
        />
      );
      
      const input = screen.getByPlaceholderText('key');
      expect(input).toHaveAttribute('min', '2');
      expect(input).toHaveAttribute('max', '10');
    });

    it('should set keyType for variable name input', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="test"
          keyType="email"
        />
      );
      
      const input = screen.getByPlaceholderText('key');
      expect(input).toHaveAttribute('type', 'email');
    });
  });

  // Tests des effets et mise à jour
  describe('Effects and Updates', () => {
    it('should update internal state when external value prop changes', () => {
      const { rerender } = render(
        <JSVariablePrimitivesTypedInput value="initial" />
      );
      
      rerender(<JSVariablePrimitivesTypedInput value="updated" />);
      
      const input = screen.getByDisplayValue('updated');
      expect(input).toBeInTheDocument();
    });

    it('should update internal state when external varName prop changes', () => {
      const { rerender } = render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="initial" 
        />
      );
      
      rerender(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="updated" 
        />
      );
      
      const input = screen.getByDisplayValue('updated');
      expect(input).toBeInTheDocument();
    });

    it('should detect number from string input', () => {
      const { rerender } = render(
        <JSVariablePrimitivesTypedInput value="42" />
      );
      
      // Le composant devrait détecter que "42" est un nombre
      const input = screen.getByDisplayValue('42');
      expect(input).toBeInTheDocument();
    });

    it('should detect JSON object from string input', async () => {
      const setValue = vi.fn();
      
      render(
        <JSVariablePrimitivesTypedInput 
          value='{"test": "value"}'
          setValue={setValue}
        />
      );
      
      // Le composant devrait détecter que c'est un JSON object
      expect(screen.getByDisplayValue('{"test": "value"}')).toBeInTheDocument();
    });
  });

  // Un texte connu reste un texte
  describe('Known texts', () => {
    async function retype(input, text) {
      const user = userEvent.setup();
      await user.clear(input);
      await user.type(input, text);
      await user.tab();
    }

    it.each(['0612345678', '2026-01-31', '42', '{"a":1}', '1e5'])('should keep a text while typing %s', async (text) => {
      const onVariableBlur = vi.fn();
      render(<JSVariablePrimitivesTypedInput varName="phone" value="06 12" onVariableBlur={onVariableBlur} />);

      const input = screen.getByDisplayValue('06 12');
      await retype(input, text.replace(/[{[]/g, '$&$&'));

      expect(input).toHaveAttribute('type', 'text');
      expect(onVariableBlur).toHaveBeenLastCalledWith('phone', text);
    });

    it('should keep a text emptied then filled again', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      function Parent() {
        const [value, setValue] = React.useState('abc');
        return <JSVariablePrimitivesTypedInput value={value} onVariableBlur={(_, newValue) => { setValue(newValue); onChange(newValue); }} />;
      }
      render(<Parent />);

      const input = screen.getByDisplayValue('abc');
      await user.clear(input);
      await user.tab();
      expect(onChange).toHaveBeenLastCalledWith('');
      await user.type(input, '0612');
      await user.tab();
      expect(onChange).toHaveBeenLastCalledWith('0612');
    });

    it('should keep the text chosen with the select', async () => {
      const user = userEvent.setup();
      const ref = createRef();
      render(<JSVariablePrimitivesTypedInput ref={ref} value={12} allowTypeChange={true} />);

      await user.selectOptions(screen.getByDisplayValue('number'), 'string');
      await user.type(screen.getByPlaceholderText('value'), '0612');

      expect(ref.current.value()).toBe('0612');
      expect(ref.current.type()).toBe('string');
      expect(ref.current.valueCode()).toBe('"0612"');
    });

    it('should become a number when it is chosen with the select', async () => {
      const user = userEvent.setup();
      const ref = createRef();
      render(<JSVariablePrimitivesTypedInput ref={ref} value="abc" allowTypeChange={true} />);

      await user.selectOptions(screen.getByDisplayValue('string'), 'number');
      await user.type(screen.getByPlaceholderText('value'), '42');

      expect(ref.current.value()).toBe(42);
      expect(ref.current.type()).toBe('number');
    });

    it('should still detect the type of a new value', async () => {
      const user = userEvent.setup();
      const ref = createRef();
      render(<JSVariablePrimitivesTypedInput ref={ref} value="" />);

      await user.type(screen.getByPlaceholderText('value'), '42');

      expect(ref.current.type()).toBe('number');
    });
  });

  // Les nombres sont enregistrés tels qu'ils sont tapés
  describe('Typed numbers', () => {
    async function typeIn(value, text) {
      const user = userEvent.setup();
      const onVariableBlur = vi.fn();
      const ref = createRef();
      render(<JSVariablePrimitivesTypedInput ref={ref} varName="n" value={value} onVariableBlur={onVariableBlur} />);
      const input = screen.getByPlaceholderText('value');
      await user.clear(input);
      await user.type(input, text);
      await user.tab();
      return { ref, input, onVariableBlur };
    }

    it.each([['-3', -3], ['12.5', 12.5], ['1.05', 1.05], ['-0.5', -0.5], ['42', 42], ['0', 0]])('should read %s', async (text, expected) => {
      for (const value of [66, '']) {
        const { ref, onVariableBlur } = await typeIn(value, text);
        expect(onVariableBlur).toHaveBeenLastCalledWith('n', expected);
        expect(ref.current.value()).toBe(expected);
        expect(ref.current.type()).toBe('number');
        cleanup();
      }
    });

    it.each(['0612345678', '2026-01-31', '1.2.3', '-', '12 rue', 'Infinity', '0x10'])('should read %s as a text in an empty value', async (text) => {
      const { ref, onVariableBlur } = await typeIn('', text);
      expect(onVariableBlur).toHaveBeenLastCalledWith('n', text);
      expect(ref.current.type()).toBe('string');
    });

    it.each(['', '-'])('should give its value back to a number left as "%s"', async (text) => {
      const user = userEvent.setup();
      const onVariableBlur = vi.fn();
      render(<JSVariablePrimitivesTypedInput value={66} onVariableBlur={onVariableBlur} />);
      const input = screen.getByDisplayValue('66');
      await user.clear(input);
      if (text) await user.type(input, text);
      await user.tab();
      expect(onVariableBlur).not.toHaveBeenCalled();
      expect(input).toHaveValue(66);
    });

    it('should not lose what is typed when the parent controls the value', async () => {
      const user = userEvent.setup();
      const values = [];
      function Parent() {
        const [value, setValue] = React.useState('');
        values.push(value);
        return <JSVariablePrimitivesTypedInput value={value} setValue={setValue} />;
      }
      render(<Parent />);
      await user.type(screen.getByPlaceholderText('value'), '-12.05');
      await user.tab();
      expect(values.at(-1)).toBe(-12.05);
      expect(screen.getByPlaceholderText('value')).toHaveDisplayValue('-12.05');
    });

    it('should create a number', async () => {
      const user = userEvent.setup();
      const onCreate = vi.fn();
      render(<JSVariablePrimitivesTypedInput varName="stock" value="" onCreate={onCreate} />);
      await user.type(screen.getByPlaceholderText('value'), '42');
      await user.click(screen.getByText('➕'));
      expect(onCreate).toHaveBeenCalledWith('stock', 42);
    });
  });

  // Tests de la gestion de la déclaration de variable
  describe('Variable Declaration Types', () => {
    it('should change variable declaration type from let to var', async () => {
      const user = userEvent.setup();
      
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableDeclarationTypes={true}
        />
      );
      
      const select = screen.getByTitle('let');
      await user.selectOptions(select, 'var');
      
      expect(select).toHaveValue('var');
    });

    it('should change variable declaration type from let to const', async () => {
      const user = userEvent.setup();
      
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableDeclarationTypes={true}
        />
      );
      
      const select = screen.getByTitle('let');
      await user.selectOptions(select, 'const');
      
      expect(select).toHaveValue('const');
    });
  });

  // Tests du checkbox et du checkmark
  describe('Boolean Input and Checkmark', () => {
    it('should show checkmark when boolean is true', () => {
      render(
        <JSVariablePrimitivesTypedInput value={true} />
      );
      
      const checkmark = screen.getByText('✓');
      expect(checkmark).toBeInTheDocument();
    });

    it('should not show checkmark when boolean is false', () => {
      render(
        <JSVariablePrimitivesTypedInput value={false} />
      );
      
      expect(screen.queryByText('✓')).not.toBeInTheDocument();
    });
  });

  // Tests de la ref et de l'impératif handle
  describe('Ref and Imperative Handle', () => {
    it('should expose value method through ref', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          value="test value"
        />
      );
      
      expect(ref.current.value()).toBe('test value');
    });

    it('should expose type method through ref', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          value="test"
        />
      );
      
      expect(ref.current.type()).toBe('string');
    });

    it('should expose valueCode method through ref for strings', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          value="test"
        />
      );
      
      expect(ref.current.valueCode()).toBe('"test"');
    });

    it('should expose valueCode method through ref for numbers', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          value={42}
        />
      );
      
      expect(ref.current.valueCode()).toBe('42');
    });

    it('should expose valueCode method through ref for booleans', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          value={true}
        />
      );
      
      expect(ref.current.valueCode()).toBe('true');
    });

    it('should expose valueCode method through ref for undefined/null values', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          value={null}
        />
      );
      
      expect(ref.current.valueCode()).toBe(null);
    });

    it('should expose getVariableAsCode method through ref with variable name', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          varName="myVar"
          value="test"
        />
      );
      
      expect(ref.current.getVariableAsCode()).toBe('let myVar = "test";');
    });

    it('should expose getVariableAsCode method through ref without variable name', () => {
      const ref = createRef();
      
      render(
        <JSVariablePrimitivesTypedInput 
          ref={ref}
          value={42}
        />
      );
      
      expect(ref.current.getVariableAsCode()).toBe('let variableName = 42;');
    });
  });

  // Tests des cas limites
  describe('Edge Cases', () => {
    it('should handle empty string value', () => {
      render(<JSVariablePrimitivesTypedInput value="" />);
      
      const input = screen.getByDisplayValue('');
      expect(input).toHaveAttribute('type', 'text');
    });

    it('should handle zero value', () => {
      render(<JSVariablePrimitivesTypedInput value={0} />);
      
      const input = screen.getByDisplayValue('0');
      expect(input).toHaveAttribute('type', 'number');
    });

    it('should handle NaN value', () => {
      render(<JSVariablePrimitivesTypedInput value={NaN} />);
      
      const input = screen.getByPlaceholderText('value');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'number');
    });

    it('should handle displayVariableName with undefined varName', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
        />
      );
      
      const input = screen.getByPlaceholderText('key');
      expect(input).toHaveValue('');
    });

    it('should handle string that looks like number but is not', () => {
      render(<JSVariablePrimitivesTypedInput value="123abc" />);
      
      const input = screen.getByDisplayValue('123abc');
      expect(input).toHaveAttribute('type', 'text');
    });

    it.each(['2026-01-01', '404 Not Found', '42', '{"a": 1}'])('should keep displaying the string %s when the value changes', (value) => {
      const { rerender } = render(<JSVariablePrimitivesTypedInput value="before" readonly />);
      rerender(<JSVariablePrimitivesTypedInput value={value} readonly />);

      const input = screen.getByDisplayValue(value);
      expect(input).toHaveAttribute('type', 'text');
      expect(input).toHaveAttribute('title', value);
    });

    it.each([null, undefined])('should display %s when readonly', (value) => {
      const { rerender } = render(<JSVariablePrimitivesTypedInput value={value} readonly />);
      expect(screen.getByText(String(value))).toBeInTheDocument();

      rerender(<JSVariablePrimitivesTypedInput value={value} />);
      expect(screen.queryByText(String(value), { selector: 'em' })).not.toBeInTheDocument();
    });

    it('should handle invalid JSON string', () => {
      render(<JSVariablePrimitivesTypedInput value="{invalid json" />);
      
      const input = screen.getByDisplayValue('{invalid json');
      expect(input).toHaveAttribute('type', 'text');
    });
  });

  // Tests des type guards et utility functions
  describe('Type Detection Functions', () => {
    it('should correctly identify boolean values', () => {
      const { container } = render(
        <JSVariablePrimitivesTypedInput value={true} />
      );
      
      const checkbox = container.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeInTheDocument();
    });

    it('should correctly identify number values from strings', () => {
      const setValue = vi.fn();
      
      render(
        <JSVariablePrimitivesTypedInput 
          value="3.14"
          setValue={setValue}
        />
      );
      
      // Le composant devrait traiter cela comme un nombre
      const input = screen.getByDisplayValue('3.14');
      expect(input).toBeInTheDocument();
    });

    it('should correctly identify string links with various prefixes', () => {
      const linkPrefixes = [
        'https://example.com',
        'http://example.com', 
        'www.example.com',
        './relative/path',
        '/absolute/path'
      ];
      
      linkPrefixes.forEach(prefix => {
        const { container } = render(
          <JSVariablePrimitivesTypedInput value={prefix} />
        );
        
        const link = container.querySelector('a.link');
        expect(link).toBeInTheDocument();
      });
    });

    it('should not identify empty string as link', () => {
      const { container } = render(
        <JSVariablePrimitivesTypedInput value="" />
      );
      
      const link = container.querySelector('a.link');
      expect(link).not.toBeInTheDocument();
    });
  });

  // Tests pour améliorer la couverture de code
  describe('Additional Coverage Tests', () => {
    it('should handle string link with different input path', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="www.example.com"
        />
      );
      
      // Teste le chemin "not isStringLink" pour le nom de variable
      const input = screen.getByDisplayValue('www.example.com');
      expect(input).toBeInTheDocument();
    });

    it('should handle link value with input path', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="www.test.com"
        />
      );
      
      // Teste le chemin avec lien pour la valeur
      const link = screen.getByText('🔗');
      expect(link).toBeInTheDocument();
    });

    it('should handle variable name without link', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="normalVariable"
        />
      );
      
      // Teste le chemin sans lien pour le nom de variable
      const input = screen.getByDisplayValue('normalVariable');
      expect(input).toBeInTheDocument();
      expect(screen.queryByText('🔗')).not.toBeInTheDocument();
    });

    it('should handle value without link', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value="normal value"
        />
      );
      
      // Teste le chemin sans lien pour la valeur
      const input = screen.getByDisplayValue('normal value');
      expect(input).toBeInTheDocument();
    });

    it('should handle boolean false with proper check mark logic', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value={false}
        />
      );
      
      // Vérifie que le checkmark n'est pas affiché pour false
      expect(screen.queryByText('✓')).not.toBeInTheDocument();
    });

    it('should handle boolean true with proper check mark logic', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value={true}
        />
      );
      
      // Vérifie que le checkmark est affiché pour true
      expect(screen.getByText('✓')).toBeInTheDocument();
    });

    it('should handle default displayVariableName behavior', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          displayVariableName={true}
          varName="testVar"
        />
      );
      
      // Teste la logique displayVariableName par défaut
      const input = screen.getByDisplayValue('testVar');
      expect(input).toBeInTheDocument();
    });

    it('should handle focus events properly', async () => {
      const onVariableBlur = vi.fn();
      
      render(
        <JSVariablePrimitivesTypedInput 
          value="test"
          onVariableBlur={onVariableBlur}
        />
      );
      
      const input = screen.getByDisplayValue('test');
      
      // Teste l'événement blur directement
      fireEvent.blur(input);
      expect(onVariableBlur).toHaveBeenCalled();
    });

    it('should handle min/max constraints properly', () => {
      render(
        <JSVariablePrimitivesTypedInput 
          value={10}
          minValue={5}
          maxValue={15}
        />
      );
      
      const input = screen.getByDisplayValue('10');
      expect(input).toHaveAttribute('min', '5');
      expect(input).toHaveAttribute('max', '15');
      expect(input).toHaveAttribute('type', 'number');
    });
  });
});