'use strict';

class Row {
  constructor(headers, data) {
    this.headers = headers;
    this.data = data;
    
    for (let i = 0; i < data.length; i++) {
      this[i] = data[i];
    }
  }

  getHeaders() {
    return this.headers;
  }

  getData() {
    return this.data;
  }

  get length() {
    return this.data.length;
  }

  get(index) {
    return this.data[index];
  }

  getByName(name) {
    const index = this.headers.indexOf(name);
    return index !== -1 ? this.data[index] : undefined;
  }

  push(value) {
    const index = this.data.length;
    this.data.push(value);
    this[index] = value;
  }

  [Symbol.iterator]() {
    let index = 0;
    const data = this.data;

    return {
      next() {
        if (index < data.length) {
          return { value: data[index++], done: false };
        } else {
          return { done: true };
        }
      }
    };
  }
}

module.exports = Row;
