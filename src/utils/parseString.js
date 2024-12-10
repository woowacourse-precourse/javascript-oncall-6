export const parseMonthAndDay = (inputString) => {
  const [month, day] = inputString.split(',').map((input) => input.trim());
  return [Number(month), day];
};

export const parseWorkerString = (inputString) => {
  return inputString.split(',').map((input) => input.trim());
};
