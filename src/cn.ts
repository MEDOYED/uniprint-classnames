type CnObject = Record<string, unknown>;
type CnParam = string | boolean | undefined | null | CnObject;

export const cn = (...params: CnParam[]) => {
  const readyParams: string[] = [];

  for (const param of params) {
    if (!param) {
      continue;
    }

    if (typeof param === "string" && param.trim() !== "") {
      readyParams.push(param.trim());
    }

    // if it is an object
    else if (typeof param === "object" && !Array.isArray(param)) {
      for (const [key, value] of Object.entries(param)) {
        if (value && key.trim() !== "") {
          readyParams.push(key.trim());
        }
      }
    }
  }

  const readyClassName = readyParams.join(" ");

  return readyClassName;
};
