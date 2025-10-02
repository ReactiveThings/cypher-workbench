import { validateCypherAgainstModel,getDataModelFromCypherStatement } from "./src/tools/common/validation/CypherValidation";
console.log("Hello")

var cypherStatement = "MATCH (n:Test)-[:TEST]->(:Test1|Test2)-[:A]-(:b) WHERE n.test1 = 'asdasd' RETURN n.test"
var dataModelCanvas = undefined
console.log(validateCypherAgainstModel(cypherStatement).diff.anyDifference())

console.log(getDataModelFromCypherStatement(cypherStatement, dataModelCanvas).dataModel.toLLMModelText())