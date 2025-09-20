import i18n from '../../i18n';
import {
  ALPHA_NUMERIC_REGEX,
  PASSWORD_REGEX,
  REGEX_EMAIL,
  REGEX_PHONE,
  REGEX_URL,
  REGEX_VALID_NUMBER,
  digitValidationPattern,
} from './helpers';
import { rulesMessages } from './rulesMessages';

export const FormRules = Object.freeze({
  required: (required = true, message = i18n.t(rulesMessages.required)) => ({
    required,
    message,
  }),

  maxLength: (max = 255) => ({
    max,
    message: i18n.t(rulesMessages.maxLength, { max }),
  }),

  minLength: (min = 6) => ({
    min,
    message: i18n.t(rulesMessages.minLength, { min }),
  }),

  email: (message = i18n.t(rulesMessages.email)) => ({
    pattern: REGEX_EMAIL,
    message,
  }),

  exactCharacters: (n = 50) => ({
    pattern: digitValidationPattern(n),
    message: i18n.t(rulesMessages.exactCharacters, { size: n }),
  }),

  numeric: (message = i18n.t(rulesMessages.numericInput)) => ({
    pattern: REGEX_VALID_NUMBER,
    message,
  }),

  url: (message = i18n.t(rulesMessages.url)) => ({
    pattern: REGEX_URL,
    message,
  }),

  phone: (message = i18n.t(rulesMessages.phoneNumber)) => ({
    pattern: REGEX_PHONE,
    message,
  }),
  password: () => ({
    pattern: PASSWORD_REGEX,
    message:
      'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
  }),
  // Check for special characters using regex
  // This pattern allows only letters and numbers
  alphanumeric: (message = i18n.t(rulesMessages.alphanumeric)) => ({
    pattern: ALPHA_NUMERIC_REGEX,
    message,
  }),
});
