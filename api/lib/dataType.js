function detectKind(value) {
  const isPlainObjectItem = (item) =>
    item !== null && typeof item === "object" && !Array.isArray(item);

  switch (true) {
    // 1. オブジェクト配列（空配列 [] は通常の配列扱い）
         case Array.isArray(value) &&
              value.length > 0 &&
              value.every(isPlainObjectItem):
              return "objectArray";
    // 2. 通常の配列
         case Array.isArray(value):
              return "array";
    // 3. オブジェクト（配列・null 以外のオブジェクト）
         case isPlainObjectItem(value):
              return "object";
    // 4. 文字列
         case typeof value === "string":
              return "string";
    // 5. 数値
         case typeof value === "number" && Number.isFinite(value):
              return Number.isInteger(value) ? "integer" : "number";
    // 6. 真偽値
         case typeof value === "boolean":
              return "boolean";
    // 7. 単一の値（null、undefined、NaN、Infinity など）
         default:
              return "single";
  }
}
