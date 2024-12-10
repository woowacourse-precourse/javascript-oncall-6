import { ERRORS } from '../constants/errors.js';

export const validateMonthAndDay = (monthAndDay) => {
  const [month, day] = monthAndDay;
  if (!Number.isInteger(month) || month < 0 || month > 12) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  if (day !== '월' && day !== '화' && day !== '수' && day !== '목' && day !== '금' && day !== '토' && day !== '일') {
    throw new Error(ERRORS.INVALID_INPUT);
  }
};

export const validateWorkers = (workers) => {
  const duplicatedWorkerSet = new Set(workers);

  if (duplicatedWorkerSet.size !== workers.length) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  if (workers.length < 5 || workers.length > 35) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  workers.forEach((worker) => {
    if (worker.length > 5) {
      throw new Error(ERRORS.INVALID_INPUT);
    }
  });
};
