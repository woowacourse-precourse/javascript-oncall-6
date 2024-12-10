import { Console } from '@woowacourse/mission-utils';
import { INPUT } from '../constants/messages.js';
import { retryInput } from '../utils/retryInput.js';
import { validateMonthAndDay, validateWorkers } from '../utils/validator.js';
import { parseMonthAndDay, parseWorkerString } from '../utils/parseString.js';

class InputView {
  async getMonthAndDay() {
    return retryInput(async () => {
      const monthAndDay = await Console.readLineAsync(INPUT.WEEK_AND_DAY);
      const parsedMonthAndDay = parseMonthAndDay(monthAndDay);
      validateMonthAndDay(parsedMonthAndDay);
      return parsedMonthAndDay;
    });
  }

  async getWeekdaysWorkers() {
    return retryInput(async () => {
      const weekdaysWorkers = await Console.readLineAsync(INPUT.WEEKDAYS_WORK);
      const parsedWeekdaysWorkers = parseWorkerString(weekdaysWorkers);
      validateWorkers(parsedWeekdaysWorkers);
      return parsedWeekdaysWorkers;
    });
  }

  async getHolidaysWorkers() {
    return retryInput(async () => {
      const holidaysWorkers = await Console.readLineAsync(INPUT.HOLIDAYS_WORK);
      const parsedHolidaysWorkers = parseWorkerString(holidaysWorkers);
      validateWorkers(parsedHolidaysWorkers);
      return parsedHolidaysWorkers;
    });
  }
}

export default InputView;
