'use strict';

const InputTransformer = require('../Transformers/Input/InputTransformer');
const ModifyTable = require('../Operations/ModifyTable');
const OutputTransformer = require('../Transformers/Output/OutputTransformer');
const ParserFactory = require('../Parsers/ParserFactory');

class UpdateTable {

    constructor() {
        this.inputTransformer = new InputTransformer(new ParserFactory());
        this.modifyTable = new ModifyTable();
        this.outputTransformer = new OutputTransformer();
    }
    process(dataProvider) {
        const schema = ['string', 'int', 'int', 'int', 'string'];
        const table = this.inputTransformer.transform(dataProvider.get(), schema);
        const modifiedTable = this.modifyTable.process(table);

        return this.outputTransformer.transform(modifiedTable);
    }
}

module.exports = UpdateTable;
