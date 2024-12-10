class Holidays {
  #holidays;
  constructor() {
    this.#holidays = ['1-1', '3-1', '5-5', '6-6', '8-15', '10-3', '10-9', '12-25'];
  }

  isHolidays(month, day) {
    this.#holidays.forEach((holiday) => {
      const [monthofHoliday, dayofHoliday] = holiday.split('-');
      if (monthofHoliday === month && dayofHoliday === day) {
        return true;
      }
    });

    return false;
  }
}
export default Holidays;
