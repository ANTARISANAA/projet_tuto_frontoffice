const REGEX_EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const REGEX_PHONE = /^(?:0\d{8,14}|\+\d{8,14}|00\d{8,13})$/;

const REGEX_NUMERIC = /^[0-9]*$/;

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^\w]).{8,}$/;

const REGEX_VALID_NUMBER = /^(?!0*$)[0-9]+$/;

const REGEX_URL =
  /^(https?:\/\/)?(?:(?:www\.[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+|(?:(?!www\.)[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+))(?::\d{1,5})?)(?:\/\S*)?$/;

const ALPHA_NUMERIC_REGEX = /^[a-zA-Z0-9]+$/;

function digitValidationPattern(numDigits: number) {
  return new RegExp(`^.{${numDigits}}$`);
}

function isValidEmail(email: string): boolean {
  return REGEX_EMAIL.test(email);
}
function isValidPhoneNumber(phone: string): boolean {
  return REGEX_PHONE.test(phone);
}

export {
  REGEX_EMAIL,
  REGEX_PHONE,
  REGEX_NUMERIC,
  REGEX_VALID_NUMBER,
  REGEX_URL,
  ALPHA_NUMERIC_REGEX,
  digitValidationPattern,
  isValidEmail,
  isValidPhoneNumber,
  PASSWORD_REGEX,
};
