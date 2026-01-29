class ModifyTable {
    process(table) {
        let max = table.findMax('density');

        let column = [];
        for (const row of table) {
            column.push(Math.round((row.getByName('density') * 100) / max));
        }

        table
            .addColumn('normalizedDensity', column)
            .sort('normalizedDensity', 'desc')
        ;

        return table;
    }
}

module.exports = ModifyTable;
