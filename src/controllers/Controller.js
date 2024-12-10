import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';

class Controller {
  #inputView;
  #outputView;
  constructor() {
    this.#inputView = new InputView();
    this.#outputView = new OutputView();
  }
  async run() {
    const monthAndDay = await this.#inputView.getMonthAndDay();
    console.log('테스트', monthAndDay);

    const [weekdaysWorkers, holidaysWorkers] = await this.#inputView.getWorkers();
  }
}

export default Controller;
