export class RandomGenerator {
  static getRandomNonNegativeNumber(max: number) {
    return this.getRandomIntInRange(0, max);
  }

  static getRandomNaturalNumber(max: number) {
    return this.getRandomIntInRange(1, max);
  }

  /**
   * Generate random integer between min and max.
   * @param min - inclusive min value
   * @param max - exclusive max value
   */
  static getRandomIntInRange(min: number, max: number) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
  }

  /**
   * Generate random float between min and max.
   * @param min - inclusive min value
   * @param max - exclusive max value
   */
  static getRandomFloatInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }
}