export const parseString = (inputString) => {
  return inputString.split(',').map((input) => input.trim());
};
