import { INPUT } from '../constants/messages.js';

class InputView {
  async getMonthAndDay() {
    return retryInput(async () => {
      const monthAndDay = await Console.readLineAsync(INPUT.WEEK_AND_DAY);
      return monthAndDay;
    });
  }
}

export default InputView;
