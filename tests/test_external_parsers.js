// Run with node tests/test_external_parsers.js. No network required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').join(__dirname,'../web/external.js'),'utf8').split('const externalGroups=')[0];
const context=vm.createContext({});vm.runInContext(src,context);
const c="SubjectName,SubjectSubjectId,TopicName,TopicSubjectId,SubTopicName,SubTopicSubjectId,ConstructName,ConstructId\r\nNumber,1,Fractions,2,Compare,3,\"Order \"\"simple\"\", fractions\",4\r\n",m="ConstructId,MisconceptionId,MisconceptionName,PercentageMisconceptionExistsInThisConstruct\n4,8,\"Wrong\nrule\",100\n";
const e=context.parseEedi(c,m,false);assert.equal(e.records.length,4);assert.equal(e.misconceptions[0].title,'Wrong\\nrule'.replace('\\n','\n'));assert.equal(e.counts.links,1);assert.throws(()=>context.parseEedi(c,m,true));assert.throws(()=>context.parseEedi(c,m.replace('4,8','5,8'),false));
const lines=[{id:'G',description:'Grade',children:['A','B']},{id:'A',description:'First',connections:{'progress to':['B'],related:['B']}},{id:'B',description:'Second',connections:{'progress from':['A'],related:['A']}}].map(JSON.stringify).join('\n');
const g=context.parseCoherence(lines);assert.equal(g.prerequisites.length,1);assert.equal(g.prerequisites[0].prerequisite_id,'A');assert.equal(g.prerequisites[0].target_id,'B');assert.equal(g.related.length,1);assert.equal(g.records[1].parent_id,'G');console.log('external parsers OK');
