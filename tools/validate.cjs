// Development checks only. No browser dependencies are shipped with the site.
const { HtmlValidate } = require("html-validate");
const css = require("css-tree");
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const files = execFileSync("git",["ls-files","*.html"],{encoding:"utf8"}).trim().split("\n");
const validator = new HtmlValidate({rules: Object.fromEntries([
 "close-order","element-permitted-content","element-permitted-parent","no-dup-attr","no-dup-id",
 "no-implicit-close","void-content","no-missing-references","wcag/h37","heading-level"
].map(rule=>[rule,"error"]))});
(async()=>{
 const errors=[];
 for (const file of files.filter(f=>!f.startsWith("assets/")||f==="assets/resume/source-resume2026.html")){
 const source=fs.readFileSync(file,"utf8");
 const report=await validator.validateString(source);
 for(const result of report.results)for(const msg of result.messages)errors.push([file,msg.line,msg.ruleId,msg.message]);
 for(const [,style] of source.matchAll(/<style>([\s\S]*?)<\/style>/g))css.parse(style,{onParseError:e=>errors.push([file,e.message])});
 }
 css.parse(fs.readFileSync("css/styles.css","utf8"),{onParseError:e=>errors.push(["css/styles.css",e.message])});
 execFileSync(process.execPath,["--check","js/site.js"]);
 console.log(errors.length,"markup or CSS errors",errors.slice(0,6));
 if(errors.length)process.exitCode=1;
})()
