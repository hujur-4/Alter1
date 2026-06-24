
import { kschema } from "@keshavsoft/kschema";

const startFunc = async ({ inPk, inRequestBody, inTableName }) => {
    const updatedResult = await kschema.table(inTableName).mutate.updateWithChecks(inPk, inRequestBody);

    return await updatedResult;
};

export { startFunc };