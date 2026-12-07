function wrapstring(str, wraper) {
  let wrapstr = str;

  switch (wraper?.length) {
         case 1:
              wrapstr = wraper + str + wraper;
              break;
         case 2:
              wrapstr = wraper.slice(0, 1) + str + wraper.slice(1, 2);
              break;
         default:
              wrapstr = str;
              break;
  }

  return wrapstr;
}
