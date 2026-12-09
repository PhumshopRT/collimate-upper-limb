import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs/promises";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const source=path.join(root,"raw","cropped");
const target=path.join(root,"public","img");
for(const group of ["photo","clean","xray"]){
 const inputDir=path.join(source,group);let files;
 try{files=await fs.readdir(inputDir)}catch{console.log("Waiting for user crops in "+inputDir);continue}
 const outDir=path.join(target,group);await fs.mkdir(outDir,{recursive:true});
 for(const file of files.filter((name)=>/\.(png|jpe?g|tif?f|webp)$/i.test(name))){
  const input=path.join(inputDir,file),stem=path.parse(file).name;
  await sharp(input).rotate().resize({width:640,withoutEnlargement:true}).webp({quality:84,effort:5}).toFile(path.join(outDir,stem+"-640.webp"));
  await sharp(input).rotate().resize({width:1280,withoutEnlargement:true}).webp({quality:84,effort:5}).toFile(path.join(outDir,stem+".webp"));
 }
}
console.log("Optimized cropped images into public/img.");
