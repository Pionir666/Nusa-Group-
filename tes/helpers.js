const path=require('path');
const ROOT=path.resolve(__dirname,'..');
exports.url=(f)=>'file://'+ROOT.split(path.sep).join('/').replace(/^([A-Za-z]):/,'/$1:')+'/'+f;
exports.ROOT=ROOT;
