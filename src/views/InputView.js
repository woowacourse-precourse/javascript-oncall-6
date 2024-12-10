import { Console } from '@woowacourse/mission-utils';
import { INPUT } from '../constants/messages.js';
import { retryInput } from '../utils/retryInput.js';

class InputView {
  async getMonthAndDay() {
    return retryInput(async () => {
      const monthAndDay = await Console.readLineAsync(INPUT.WEEK_AND_DAY);
      return monthAndDay;
    });
  }
}

export default InputView;
