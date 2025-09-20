/* eslint-disable @typescript-eslint/no-explicit-any */
import { type KeyboardEventHandler, useCallback, useMemo } from 'react';
import { InputNumber, type InputNumberProps } from 'antd';

const DEFAULT_ALLOWED_KEYS = [',', '.'];

export type StrictInputNumberProps = InputNumberProps & {
  parserType?: 'default' | 'currency';
  allowedKeys?: string[];
};

function currencyFormatter() {
  return {
    parser: (value: any) => {
      if (!value) return value;
      // Remove spaces and replace comma with dot for internal number handling
      return value.toString().replace(/\s/g, '').replace(',', '.');
    },
    formatter: (value: any) => {
      if (!value) return '';
      // Convert to string and handle decimal part
      const [integerPart, decimalPart] = value.toString().split('.');

      const formattedInteger = integerPart.replace(
        /\B(?=(\d{3})+(?!\d))/g,
        '\u00A0', // Use a non-breaking space for better Arabic numeral formatting
      );

      // Return with comma as decimal separator
      return decimalPart
        ? `${formattedInteger},${decimalPart}`
        : formattedInteger;
    },
  };
}

function defaultFormatter() {
  return { parser: undefined, formatter: undefined };
}

export default function StrictInputNumber({
  parserType,
  controls = false,
  allowedKeys = [],
  ...props
}: StrictInputNumberProps) {
  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = useCallback(
    /** Checks
     * - if character is numeric
     * - if character is a single entry and not any other keyboard entry like Backspace, Enter...
     *   to avoid blocking the user from using his keyboard while typing
     * - if character falls into the allowed keys list
     * then blocks the user from typing if these checks are achieved
     *
     */
    (e) => {
      if (
        /[^0-9]+/g.test(e.key) &&
        e.key.length <= 1 &&
        ![...DEFAULT_ALLOWED_KEYS, ...allowedKeys].includes(e.key)
      ) {
        e.preventDefault();
      }
    },
    [allowedKeys],
  );

  const { parser, formatter } = useMemo(() => {
    return parserType === 'currency' ? currencyFormatter() : defaultFormatter();
  }, [parserType]);

  return (
    <InputNumber
      parser={parser}
      formatter={formatter}
      controls={controls}
      onKeyDown={handleKeyDown}
      min={0}
      decimalSeparator=","
      {...props}
    />
  );
}
