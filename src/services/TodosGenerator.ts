import type { TodoListItemType } from "@/types/TodoListItemType";
import { RandomGenerator } from "@/utils/RandomGenerator";

export class TodoGenerator {
  private static randomGenerator = RandomGenerator;

  static generateTodos(count: number): TodoListItemType[] {
    return Array.from({length: count}).map(el => ({
      id: crypto.randomUUID(),
      title: this.generateRandomString(this.randomGenerator.getRandomNaturalNumber(20)),
      content: this.generateRandomLoremIpsumText(
        this.randomGenerator.getRandomNaturalNumber(2),
        this.randomGenerator.getRandomNaturalNumber(15)
      )
    }))
  }

  static generateRandomString(length: number) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = characters.length;

    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    return result;
  }

  static generateRandomLoremIpsumText(
    numParagraphs: number,
    numSentencesPerParagraph: number
  ) {
    const words = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua'];
    const paragraphs = [];
  
    for (let p = 0; p < numParagraphs; p++) {
      const sentences = [];
      for (let i = 0; i < numSentencesPerParagraph; i++) {
        const numWords = Math.floor(Math.random() * 10) + 5; // 5 to 14 words per sentence
        const sentenceWords = [];
        for (let j = 0; j < numWords; j++) {
          const randomIndex = Math.floor(Math.random() * words.length);
          sentenceWords.push(words[randomIndex]);
        }
        const sentence = sentenceWords.join(' ') + '.';
        sentences.push(sentence.charAt(0).toUpperCase() + sentence.slice(1)); // Capitalize first letter
      }
      paragraphs.push(sentences.join(' '));
    }
    return paragraphs.join('\n\n');
  }

  // Usage example:
  // console.log(generateRandomText(2, 3)); // Generates 2 paragraphs with 3 sentences each
}