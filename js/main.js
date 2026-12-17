/**
 * Точка входу сторінки каталогу: знаходить обов'язкові елементи
 * й з'єднує модулі. Сама нічого не обчислює й не форматує.
 */
import { products } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';

const list = requireElement('#catalog-list');
const template = requireElement('#product-card-template');
const count = requireElement('#catalog-count');

count.value = String(renderCatalog(products, list, template, window.location.href));
