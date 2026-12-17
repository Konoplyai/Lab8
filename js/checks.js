/**
 * Тимчасові перевірки чистих функцій (ЛР 8). console.assert виводить
 * повідомлення лише для хибної умови: якщо в консолі є тільки підсумок,
 * усі перевірки пройдено. Модуль видаляється перед фінальним комітом.
 */
import { buildDetailsUrl, formatDate, formatPrice, formatQuantity, pluralize, PRODUCT_FORMS } from './format.js';
import { buildPageTitle, findProduct } from './details.js';
import { products } from './data.js';

let total = 0;
let failed = 0;
// Intl ставить нерозривні пробіли (U+00A0, U+202F): для порівняння замінюємо їх звичайними
const plain = (text) => text.replace(/[  ]/g, ' ');

function check(condition, message) {
  total += 1;
  if (!condition) {
    failed += 1;
  }
  console.assert(condition, message);
}

const plurals = { 1: 'товар', 2: 'товари', 5: 'товарів', 11: 'товарів', 21: 'товар', 22: 'товари', 111: 'товарів' };
for (const [count, word] of Object.entries(plurals)) {
  check(pluralize(Number(count), PRODUCT_FORMS) === word, `pluralize(${count}) має бути «${word}»`);
}

check(formatDate('2026-02-14') === '14 лютого 2026 р.', 'formatDate: 14 лютого, а не 13 (timeZone: UTC)');
check(plain(formatPrice(35)) === '35 ₴', 'formatPrice(35) → «35 ₴»');
check(plain(formatQuantity(2500)) === '2 500 шт.', 'formatQuantity(2500) → «2 500 шт.»');
check(buildDetailsUrl(2, 'https://example.com/Lab8/index.html') === 'https://example.com/Lab8/details.html?id=2', 'buildDetailsUrl будує адресу відносно сторінки');
check(buildDetailsUrl('a&b c', 'https://example.com/') === 'https://example.com/details.html?id=a%26b+c', 'buildDetailsUrl кодує & і пробіл');
check(findProduct(products, '2')?.id === 2, 'findProduct знаходить товар 2');
check(findProduct(products, '99') === null, 'findProduct: неіснуючий id → null');
check(findProduct(products, null) === null, 'findProduct: без параметра → null');
check(findProduct(products, '2abc') === null, 'findProduct: id з зайвими символами → null');
check(buildPageTitle(null) === 'Позицію не знайдено — Грядка', 'buildPageTitle для стану «не знайдено»');

console.info(`checks.js: перевірок ${total}, провалено ${failed}`);
