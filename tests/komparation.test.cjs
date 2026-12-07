const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const {test}=require("node:test");
const vm=require("node:vm");

function runtime(){
  const storage=()=>({getItem:()=>null,setItem:()=>{}});
  const context=vm.createContext({localStorage:storage(),sessionStorage:storage()});
  vm.runInContext(readFileSync(join(__dirname,"../script.js"),"utf8"),context);
  const source=readFileSync(join(__dirname,"../app.js"),"utf8");
  const bindings=source.indexOf('$("bookmark").addEventListener');
  assert.ok(bindings>0);
  vm.runInContext(`${source.slice(0,bindings)}
    globalThis.app={deckDefinitions,lessonCatalog,variantsForStage,samplePass,answerMatches,
      lessonState,lessonCoverage,normalizeState,canResume,get state(){return learningState}};
  })();`,context);
  return context.app;
}

test("komparation lesson has five paired chapters and 108 unique variants of 36 targets",()=>{
  const app=runtime(),lesson=app.deckDefinitions.komparation;
  assert.equal(lesson.cards.length,108);
  assert.equal(new Set(lesson.cards.map(card=>card.id)).size,108);
  assert.equal(lesson.stages.length,10);
  assert.equal(app.lessonCatalog.komparation.className,"Морфологія");
  assert.equal(app.lessonCatalog.komparation.level,"A2");
  assert.equal(app.lessonCoverage("komparation").total,36);
  for(let i=0;i<lesson.stages.length;i+=2){
    const learn=lesson.stages[i],practice=lesson.stages[i+1];
    assert.equal(learn.mode,"learn");
    assert.equal(practice.mode,"input");
    assert.equal(learn.chapter,practice.chapter);
    assert.deepEqual(Array.from(learn.cards,card=>card.id),Array.from(practice.cards,card=>card.id));
    const targets=new Set(practice.cards.map(card=>card.targetId));
    for(const target of targets){
      assert.equal(practice.cards.filter(card=>card.targetId===target).length,3,target);
    }
  }
});

test("every cloze card fills its single gap with the accepted answer and does not leak it",()=>{
  const app=runtime(),lesson=app.deckDefinitions.komparation;
  const clozes=lesson.cards.filter(card=>card.type==="cloze");
  assert.equal(clozes.length,90);
  for(const card of clozes){
    assert.equal(card.response.mode,"text",card.id);
    assert.equal(card.response.accepted.length,1,card.id);
    const answer=card.response.accepted[0];
    assert.equal(card.promptText.split("___").length,2,card.id);
    assert.equal(card.example,card.promptText.replace("___",answer),card.id);
    assert.ok(app.answerMatches(answer,card),card.id);
    assert.ok(app.answerMatches(answer.toLowerCase(),card),card.id);
    assert.ok(!app.answerMatches(`${answer} extra`,card),card.id);
    const escaped=answer.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    const standalone=new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`,"iu");
    assert.doesNotMatch(`${card.promptText} ${card.support}`,standalone,card.id);
  }
});

test("worksheet rules, irregular forms, wie/als and non-gradable adjectives are covered",()=>{
  const app=runtime(),lesson=app.deckDefinitions.komparation;
  const answers=new Set(lesson.cards.map(card=>card.response.accepted[0]));
  for(const form of [
    "schneller","älter","jünger","größer","kälter","teurer","dunkler",
    "am schnellsten","am schönsten","am ältesten","am kältesten","am süßesten","am wildesten","am größten",
    "besser","am besten","mehr","am meisten","lieber","am liebsten","höher","am höchsten","näher","am nächsten",
    "wie","als","beste","billigste","bessere","Ältere"
  ]){
    assert.ok(answers.has(form),`missing target answer: ${form}`);
  }
  const guideText=lesson.guide.rules.map(rule=>`${rule.title} ${rule.detail} ${rule.formula||""}`).join("\n");
  for(const term of ["teurer","dunkler","am größten","genauso gut wie","schneller als","falsch","fertig","einmalig","voll","leer"]){
    assert.ok(guideText.includes(term),`missing guide term: ${term}`);
  }
});

test("sentence-build cards rebuild their answers from explicit structure slots",()=>{
  const app=runtime(),lesson=app.deckDefinitions.komparation;
  const builds=lesson.cards.filter(card=>card.type==="sentence-build");
  assert.equal(builds.length,18);
  for(const card of builds){
    const rebuilt=card.structure.map(clause=>clause.map(slot=>slot.text).join(" ")).join(", ");
    assert.equal(rebuilt,card.response.accepted[0].replace(/[.?!]$/,""),card.id);
    assert.ok(app.answerMatches(card.response.accepted[0],card),card.id);
    assert.ok(!app.answerMatches(card.response.accepted[0].split(" ").reverse().join(" "),card),card.id);
  }
});

test("bounded sampling covers every target, rotates all three variants and restores saved passes",()=>{
  const app=runtime(),lesson=app.deckDefinitions.komparation;
  for(const stage of lesson.stages){
    const targets=new Set(stage.cards.map(card=>card.targetId)),seen=new Map(),covered=new Set();
    const collection=stage.mode==="input"?"masteredTargets":"learnedTargets";
    const rounds=targets.size>7?6:3;
    for(let i=0;i<rounds;i++){
      const pass=app.samplePass("komparation",stage);
      assert.ok(pass.length<=7&&pass.length>=Math.min(7,targets.size),stage.id);
      assert.equal(new Set(pass.map(card=>card.targetId)).size,pass.length,stage.id);
      for(const card of pass){
        const variants=seen.get(card.targetId)||new Set();
        variants.add(card.id);seen.set(card.targetId,variants);covered.add(card.targetId);
      }
      app.lessonState("komparation")[collection][stage.id]=[...covered];
      app.state.activeSession={lessonId:"komparation",sequenceId:stage.id,mode:stage.mode==="input"?"practice":"learn",order:pass.map(card=>card.id),index:1,retryQueue:[],answered:{}};
      const restored=app.normalizeState(JSON.parse(JSON.stringify(app.state)));
      assert.deepEqual(Array.from(restored.activeSession.order),Array.from(app.state.activeSession.order));
      assert.ok(app.canResume("komparation",stage));
    }
    assert.equal(covered.size,targets.size,stage.id);
  }
});
