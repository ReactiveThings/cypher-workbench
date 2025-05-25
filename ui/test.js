import { validateCypherAgainstModel,getDataModelFromCypherStatement } from "./src/tools/common/validation/CypherValidation";
console.log("Hello")

var cypherStatement = "MATCH (n:Test) WHERE n.ktos = n.gogs RETURN date(n.test)"
var dataModelCanvas = undefined
console.log(validateCypherAgainstModel())

console.log(getDataModelFromCypherStatement(cypherStatement, dataModelCanvas).dataModel.toLLMModelText())