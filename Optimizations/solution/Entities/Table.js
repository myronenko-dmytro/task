'use strict';

const Row = require('./Row');

class Table {
  constructor() {
    this.headers = [];
    this.rows = [];
    this.max = 0;
    this.schema = [];
    this.parsers = {};
  }

  setHeaders(headers) {
    this.headers = headers;
  }

  getHeaders() {
    return this.headers;
  }

  setSchema(schema) {
    this.schema = schema;
  }

  getSchema() {
    return this.schema;
  }

  setParsers(parsers) {
    this.parsers = parsers;
  }

  getParsers() {
    return this.parsers;
  }

  addRow(data) {
    const row = new Row(this.headers, data);
    this.rows.push(row);
  }

  findMax(columnName) {
    let max = 0;
    for (const row of this) {
      const value = row.getByName(columnName);
      if (value > max) max = value;
    }

    return max;
  }

  addColumn(name, data) {
    if (data.length !== this.rows.length) {
      throw new Error('Data length does not match rows length');
    }

    this.headers.push(name);
    for (let i = 0; i < this.rows.length; i++) {
      this.rows[i].push(data[i]);
    }

    return this;
  }

  sort(columnName, direction = 'asc') {
    this.rows.sort((r1, r2) => {
      const v1 = r1.getByName(columnName);
      const v2 = r2.getByName(columnName);
      return direction === 'asc' ? v1 - v2 : v2 - v1;
    });
  }

  getRows() {
    return this.rows;
  }

  [Symbol.iterator]() {
    let index = 0;
    const rows = this.rows;

    return {
      next() {
        if (index < rows.length) {
          return { value: rows[index++], done: false };
        } else {
          return { done: true };
        }
      }
    };
  }
}

module.exports = Table;
