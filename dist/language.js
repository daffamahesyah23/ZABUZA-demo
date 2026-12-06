import {idLines} from './id-story.js'
import {indonesian} from './id-ui.js'

export class Language{
 constructor(game){
  this.game=game;this.originals=new WeakMap()
  this.observer=new MutationObserver(records=>{
   if(!this.enabled)return
   for(const r of records){
    if(r.type==='childList'){for(const n of r.addedNodes)this.apply(n)}
    else this.apply(r.target)
   }
  })
  this.observer.observe(document.querySelector('#game'),{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['aria-label','title']})
  this.refresh()
 }
 get enabled(){return this.game.config.language==='id'}
 text(value){return this.enabled?indonesian(value):value}
 line(script,i,source){if(!this.enabled)return source;const gift=/^Here, take (\d+) more tonics?, Najwa/.exec(source);if(gift)return 'Ambil '+gift[1]+' tonik lagi, Najwa. Aku ikut masuk sama kamu.';return idLines[script]?.[i]??this.text(source)}
 apply(node){
  if(node.nodeType===3){if(node.parentElement?.id!=='line')this.convert(node,'text',node.data,v=>node.data=v);return}
  if(node.nodeType!==1)return
  for(const key of ['title','aria-label'])if(node.hasAttribute(key))this.convert(node,key,node.getAttribute(key),v=>node.setAttribute(key,v))
  for(const child of node.childNodes)this.apply(child)
 }
 convert(node,key,value,write){
  const memo=this.originals.get(node)||{}
  const source=memo[key]?.result===value?memo[key].source:value
  const result=this.text(source)
  memo[key]={source,result};this.originals.set(node,memo)
  if(value!==result)write(result)
 }
 refresh(){
  document.documentElement.lang=this.enabled?'id':'en';this.apply(document.querySelector('#game'))
  const cine=this.game.cine
  if(cine?.running&&!cine.wait&&!cine.finishWait)cine.show()
 }
}
