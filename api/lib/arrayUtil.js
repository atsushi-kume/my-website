function getdimention(L_arr)[
var i=0
var W_arr = L_arr
while array.isarray(W_arr)
      W_arr = W_arr(0)
      i++
    )
return numdismention = i
]

function setuniquelist(arr, key) {
  let uniquelist;

  switch (detectKind(arr)) {
         case "objectArray":
              if (key) {
              uniquelist = [...new Map(arr.map((item) => [item[key], item])).values()];
              } else {
              uniquelist = [...new Set(arr)];
              }
              break;
         case "array":
              uniquelist = [...new Set(arr)];
              break;
         case "object":
         case "single":
              uniquelist = arr;
              break;
         default:
              uniquelist = arr;
              break;
  }

  return uniquelist;
}
