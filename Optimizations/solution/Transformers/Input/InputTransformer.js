'use strict';

const ParserFactory = require('../../Parsers/ParserFactory');
const Table = require('../../Entities/Table');

class InputTransformer {
  constructor(parserFactory) {
    this.parserFactory = parserFactory;
  }

  createParsers(schema, headers) {
    if (!schema) throw new Error('Schema is required');
    if (schema.length !== headers.length) {
      throw new Error(`Schema length (${schema.length}) does not match headers length (${headers.length})`);
    }

    const parsersObject = {};
    for (let i = 0; i < schema.length; i++) {
      const type = schema[i];
      parsersObject[type] = this.parserFactory.getParser(type);
    }

    return parsersObject;
  }

  transform(data, schema) {
    const lines = data.split('\n');

    const table = new Table();
    const headerLine = lines.shift();
    const headers = headerLine.split(',').map(h => h.trim());
    table.setHeaders(headers);
    table.setSchema(schema);

    const parsers = this.createParsers(schema, headers);
    table.setParsers(parsers);

    for (const line of lines) {
      const cells = line.split(',');

      if (cells.length !== schema.length) {
        throw new Error(`Data row has ${cells.length} columns but schema expects ${schema.length} columns`);
      }

      const row = cells.map((cell, index) => {
        const type = schema[index];
        return parsers[type].parse(cell);
      });
      table.addRow(row);
    }

    return table;
  }
}

module.exports = InputTransformer;
