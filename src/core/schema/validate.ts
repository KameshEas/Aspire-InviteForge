import Ajv from "ajv";
import schema from "./node.schema.json";

const ajv = new Ajv({ allErrors: true, strict: false });
const validateFn = ajv.compile(schema as object);

export function validateNodeTree(tree: unknown) {
  const valid = validateFn(tree);
  return {
    valid: Boolean(valid),
    errors: validateFn.errors || []
  };
}

export default validateNodeTree;
