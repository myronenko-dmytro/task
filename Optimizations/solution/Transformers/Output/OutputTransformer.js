'use strict';

class OutputTransformer {
    constructor() {
        this.cellPadding = 5;
    }

    transform(table) {
        let cellLengths = new Array(table.getRows()[0].length).fill(0);
        for (const row of table) {
            for (let i = 0; i < row.length; i++) {
                const cell = row[i].toString();
                if (cellLengths[i] < cell.length) {
                    cellLengths[i] = cell.length;
                }
            }
        }

        let s = '';

        for (const row of table) {
            for (let i = 0; i < row.length - 1; i++) {
                s += row[i].toString().padEnd(cellLengths[i] + this.cellPadding);
            }

            s += row[row.length - 1];

            s += '\n';
        }

        return s;
    }
}

module.exports = OutputTransformer;
