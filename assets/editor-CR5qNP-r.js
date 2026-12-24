import"./modulepreload-polyfill-P2Xu9kJm.js";/* empty css                      */import{n as e,o as t,r as n,s as r}from"./member-identity-list-OwxN9DUj.js";import{i,t as a}from"./auth-client-D4XASf0u.js";import{a as o,o as s,r as c,t as l}from"./cloud-scenario-storage-CW02w4LD.js";import{i as u,o as d,s as f}from"./member-profile-cache-DjPRu59h.js";import{t as p}from"./member-settings-dialog-BHBM8Gmp.js";var m=Object.create,h=Object.defineProperty,g=Object.getOwnPropertyDescriptor,_=Object.getOwnPropertyNames,v=Object.getPrototypeOf,y=Object.prototype.hasOwnProperty,b=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),x=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var i=_(t),a=0,o=i.length,s;a<o;a++)s=i[a],!y.call(e,s)&&s!==n&&h(e,s,{get:(e=>t[e]).bind(null,s),enumerable:!(r=g(t,s))||r.enumerable});return e},S=(e,t,n)=>(n=e==null?{}:m(v(e)),x(t||!e||!e.__esModule||!y.call(e,`default`)?h(n,`default`,{value:e,enumerable:!0}):n,e)),C=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")});function w({state:e}){function t(t){return e.sections.find(e=>e.id===t)}function n(e,n){let r=t(e);return r?r.children.find(e=>e.id===n):null}function r(e,t,r){let i=n(e,t);return i&&Array.isArray(i.qaItems)?i.qaItems.find(e=>e.id===r):null}function i(e,t,r){let i=n(e,t);return i&&Array.isArray(i.quoteItems)?i.quoteItems.find(e=>e.id===r):null}function a(e,t,r){let i=n(e,t);return i&&Array.isArray(i.choiceItems)?i.choiceItems.find(e=>e.id===r):null}function o(e,t,r){let i=n(e,t);return i&&Array.isArray(i.endingItems)?i.endingItems.find(e=>e.id===r):null}function s(e,t,r){let i=n(e,t);return i&&Array.isArray(i.exploreItems)?i.exploreItems.find(e=>e.id===r):null}function c(e,t,n,r){let i=s(e,t,n);return i&&Array.isArray(i.detailBlocks)?i.detailBlocks.find(e=>e.id===r):null}function l(e,t,r){let i=n(e,t);return i&&Array.isArray(i.characterEntries)?i.characterEntries.find(e=>e.id===r):null}function u(e,t,n,r){let i=l(e,t,n);return i&&Array.isArray(i.characterAttacks)?i.characterAttacks.find(e=>e.id===r):null}return{findSection:t,findChild:n,findQaItem:r,findQuoteItem:i,findChoiceItem:a,findEndingItem:o,findExploreItem:s,findExploreDetailBlock:c,findCharacterEntry:l,findCharacterAttack:u}}function T({uid:e,characterStatOptions:t=[]}){function n(){return{itemName:``,itemObtainAt:``,itemDescription:``,itemUseAt:``,itemEffect:``,itemNote:``}}function r(){return{id:e(),title:``,body:``,collapsed:!1}}function i(){return{id:e(),name:``,secretType:`secret`,summary:``,secret:``,notes:``,showNotes:!1,collapsed:!1}}function a(){return{str:``,con:``,pow:``,dex:``,app:``,siz:``,int:``,edu:``,hp:``,mp:``,san:``,damageBonus:``,attack:``}}function o(){return{id:e(),name:``,damage:``,note:``,layoutGroupId:``,layoutMode:``}}function s(){return{success:``,failure:``,critical:``,fumble:``}}function c(){return[{id:e(),q:``,a:``,collapsed:!1}]}function l(t=``){return{id:e(),name:t}}function u(){return[]}function d(){return[{id:e(),speakerId:``,speaker:``,kind:`line`,line:``,collapsed:!1}]}function f(){return[{id:e(),text:``,destination:``,collapsed:!1}]}function p(){return[{id:e(),title:``,body:``,collapsed:!1}]}function m(){let t=n();return[{id:e(),name:t.itemName,obtainAt:t.itemObtainAt,description:t.itemDescription,useAt:t.itemUseAt,effect:t.itemEffect,note:t.itemNote,collapsed:!1}]}function h(){return[{id:e(),title:``,detail:``,collapsed:!1,detailBlocks:[{id:e(),type:`text`,body:``,title:``,kind:`san`,collapsed:!1}]}]}function g(t=`text`){return{id:e(),type:t,title:``,body:``,body2:``,kind:`san`,handoutIcon:`book`,skillResults:s(),activeSkillResults:[],skillAddType:`success`,collapsed:!1}}function _(){return t.map(e=>e.key)}function v(){return{id:e(),name:``,summary:``,characterStats:a(),characterStatAddType:`str`,activeCharacterStats:_(),characterStatsCollapsed:!0,characterAttacks:[],characterAttacksCollapsed:!0,imageUrl:``,imageStoragePath:``,imageCollapsed:!0,collapsed:!1}}function y(){return{id:e(),name:``,summary:``,imageUrl:``,imageStoragePath:``,characterStats:a(),characterStatAddType:`str`,activeCharacterStats:_(),characterStatsCollapsed:!0,characterAttacks:[],characterAttacksCollapsed:!0,characterImageCollapsed:!0,collapsed:!1}}function b(t=``){return{id:e(),title:t,notes:``,showNotes:!1,newChildType:`description`,children:[],collapsed:!1}}return{createDefaultItemData:n,createPreludeItem:r,createPreludeHo:i,createPreludeNpcEntry:v,createDefaultCharacterStats:a,createDefaultCharacterAttack:o,createEmptySkillResults:s,createDefaultQaItems:c,createSpeaker:l,createDefaultQuoteSpeakers:u,createDefaultQuoteItems:d,createDefaultChoiceItems:f,createDefaultEndingItems:p,createDefaultItemEntries:m,createDefaultExploreItems:h,createDefaultExploreDetailBlock:g,createDefaultCharacterEntry:y,createSection:b}}function E({getCurrentSchemaVersion:e}){function t(e){let t=Error(e);return t.name=`StateMigrationError`,t}function n(e){if(!Object.prototype.hasOwnProperty.call(e,`schemaVersion`))return 0;let n=e.schemaVersion;if(!Number.isInteger(n)||n<0)throw t(`JSONのschemaVersionが不正です。`);return n}let r={0(e){return{...e,schemaVersion:1}}};function i(i){if(!i||typeof i!=`object`||Array.isArray(i))throw t(`JSONの形式が正しくありません。`);let a=e(),o={...i},s=n(o);if(s>a)throw t(`このJSONは新しいバージョンのアプリで保存されています。`);for(;s<a;){let e=r[s];if(typeof e!=`function`)throw t(`schemaVersion ${s} からの移行処理がありません。`);o=e(o),s+=1,o.schemaVersion=s}return o}return{migrateLoadedJson:i}}function D({uid:e,createDefaultCharacterEntry:t,createDefaultCharacterStats:n,characterStatOptions:r,normalizeHandoutIcon:i,createEmptySkillResults:a,skillResultOptions:o,createDefaultItemEntries:s,createDefaultChoiceItems:c,createDefaultEndingItems:l,createDefaultExploreItems:u,createDefaultQuoteSpeakers:d}){function f(t=[]){return Array.isArray(t)?t.map(t=>({id:t?.id||e(),name:t?.name||``})):[]}function p(t){return{id:t?.id||e(),name:t?.name||``,damage:t?.damage||``,note:t?.note||``,layoutGroupId:t?.layoutGroupId||``,layoutMode:t?.layoutMode||``}}function m(e){return Array.isArray(e)?e.map(e=>p(e)):[]}function h(e){return!e||typeof e!=`object`?e:(e.type===`sanheal`&&(e.type=`sancheck`,e.sancheckKind=e.sanhealKind===`hp`?`hpheal`:`sanheal`,delete e.sanhealKind),e.type===`list`&&(e.listStyle=e.listStyle===`dot`?`circle`:e.listStyle||`check`),e)}function g(e={}){let t=e.info||{};return{trend:t.trend||``,edition:t.edition||``,players:t.players||``,secretHo:t.secretHo||``,lossRate:t.lossRate||``,playTime:t.playTime||``,explorer:t.explorer||``,recommendedSkill:t.recommendedSkill||``}}function _(t={}){return{id:t.id||e(),name:t.name||``,summary:t.summary||``,...C(t),characterStatAddType:t.characterStatAddType||`str`,characterStatsCollapsed:!!t.characterStatsCollapsed,characterAttacksCollapsed:!!t.characterAttacksCollapsed,imageUrl:t.imageUrl||``,imageStoragePath:t.imageStoragePath||``,imageCollapsed:!!t.imageCollapsed,collapsed:!!t.collapsed}}function v(t={}){return{id:t.id||e(),name:t.name||``,secretType:t.secretType===`open`?`open`:`secret`,summary:t.summary||``,secret:t.secret||``,notes:t.notes||``,showNotes:!!(t.showNotes||t.notes),collapsed:!!t.collapsed}}function y(t={}){return{id:t.id||e(),title:t.title||``,body:t.body||``,collapsed:!!t.collapsed}}function b(e={}){return{url:e.url||``,notice:e.notice||``,npcEntries:Array.isArray(e.npcEntries)?e.npcEntries.map(e=>_(e)):[],hoEntries:Array.isArray(e.hoEntries)?e.hoEntries.map(e=>v(e)):[],npcCollapsed:!!e.npcCollapsed,hoCollapsed:!!e.hoCollapsed,background:e.background||``,items:Array.isArray(e.items)?e.items.map(e=>y(e)):[],itemCollapsed:!!e.itemCollapsed,collapsed:!!e.collapsed}}function x(e={}){return{imageMode:e.imageMode||`download`,imageUsage:e.imageUsage||``,imageDescription:e.imageDescription||``,imageUrl:e.imageUrl||``,imageStoragePath:e.imageStoragePath||``}}function S(t={}){return{id:t.id||e(),type:t.type||`description`,title:t.title||``,body:t.body||``,body2:t.type===`character`?``:t.body2||``,handoutIcon:i(t.handoutIcon||`book`),secretHoTone:t.secretHoTone||`blue`,triggerTone:t.triggerTone||`purple`,listStyle:t.listStyle===`dot`?`circle`:t.listStyle||`check`,opposedActive:t.opposedActive||``,sancheckKind:t.sancheckKind||`san`,checkitemKind:t.checkitemKind||`confirm`,opposedActiveLabel:t.opposedActiveLabel||`探索者（能動側）`,opposedPassive:t.opposedPassive||``,opposedPassiveLabel:t.opposedPassiveLabel||`対抗先（受動側）`,showLabel:t.showLabel!==!1,notes:t.notes||``,showNotes:!!(t.showNotes||t.notes),collapsed:!!t.collapsed}}function C(e={},{activeStatsFromExistingValues:t=!1}={}){return{characterStats:{...n(),...e.characterStats||{}},activeCharacterStats:Array.isArray(e.activeCharacterStats)?e.activeCharacterStats:r.map(e=>e.key).filter(n=>!t||e.characterStats?.[n]),characterAttacks:m(e.characterAttacks)}}function w(n={}){return{...t(),...n,id:n.id||e(),...C(n)}}function T(e={}){return{...C(e,{activeStatsFromExistingValues:!0}),characterStatAddType:e.characterStatAddType||`str`,characterStatsCollapsed:!!e.characterStatsCollapsed,characterAttacksCollapsed:!!e.characterAttacksCollapsed,characterImageCollapsed:!!e.characterImageCollapsed,characterEntries:Array.isArray(e.characterEntries)?e.characterEntries.map(e=>w(e)):[]}}function E(e={}){return{skillResults:{...a(),...e.skillResults||{}},activeSkillResults:Array.isArray(e.activeSkillResults)?[...e.activeSkillResults]:o.map(e=>e.value).filter(t=>e.skillResults?.[t]),skillAddType:e.skillAddType||`success`}}function D(e={}){let t={...a(),...e.skillResults||{}},n=o.map(e=>e.value).filter(e=>t[e]),r=Array.isArray(e.activeSkillResults)?e.activeSkillResults:[],i=r.length===0&&n.length>0?n:r,s=o.map(e=>e.value).filter(e=>i.includes(e)),c=o.map(e=>e.value).filter(e=>!s.includes(e));return{skillResults:t,activeSkillResults:s,skillAddType:c.includes(e.skillAddType)?e.skillAddType:c[0]||o[0].value}}function O(t={},n=``){return{id:t.id||e(),type:t.type||`text`,title:t.title||``,body:t.body||n,body2:t.body2||``,kind:t.kind||`san`,handoutIcon:i(t.handoutIcon||`book`),...E(t),collapsed:!!t.collapsed}}function k(t={}){return{id:t.id||e(),title:t.title||``,detail:t.detail||``,detailBlocks:Array.isArray(t.detailBlocks)?t.detailBlocks.map(e=>O(e)):[O({},t.detail||``)],collapsed:!!t.collapsed}}function A(e={}){return Array.isArray(e.exploreItems)?e.exploreItems.map(e=>k(e)):u()}function j(t){return Array.isArray(t)?t.map(t=>({id:t.id||e(),name:t.name||``,obtainAt:t.obtainAt||``,description:t.description||``,useAt:t.useAt||``,effect:t.effect||``,note:t.note||``,collapsed:!!t.collapsed})):s()}function M(e={},{useFirstEntryWhenBlank:t=!1}={}){let n=j(e.itemEntries),r=n[0]||{},i=!!(e.itemName||e.itemObtainAt||e.itemDescription||e.itemUseAt||e.itemEffect||e.itemNote),a=t&&!i,o=(t,n)=>a?n||``:typeof e[t]==`string`?e[t]:n||``;return{itemEntries:n,itemName:o(`itemName`,r.name),itemObtainAt:o(`itemObtainAt`,r.obtainAt),itemDescription:o(`itemDescription`,r.description),itemUseAt:o(`itemUseAt`,r.useAt),itemEffect:o(`itemEffect`,r.effect),itemNote:o(`itemNote`,r.note)}}function N(t={},{defaultWhenEmpty:n=!1}={}){return Array.isArray(t.quoteItems)&&(!n||t.quoteItems.length)?t.quoteItems.map(t=>({id:t.id||e(),speakerId:t.speakerId||``,speaker:t.speaker||``,kind:t.kind===`comment`?`comment`:`line`,line:t.line||``,collapsed:!!t.collapsed})):[{id:e(),speakerId:``,speaker:t.title||``,line:t.body||``}]}function P(e={},t=[]){return e.type===`quote`?f(Array.isArray(e.quoteSpeakers)?e.quoteSpeakers:Array.isArray(e.speakers)?e.speakers:t):d()}function F(t={}){return Array.isArray(t.choiceItems)?t.choiceItems.map(t=>({id:t.id||e(),text:t.text||``,destination:t.destination||``,collapsed:!!t.collapsed})):t.body?t.body.split(`
`).map(t=>({id:e(),text:t||``,destination:``})):c()}function I(t={}){return Array.isArray(t.endingItems)?t.endingItems.map(t=>({id:t.id||e(),title:t.title||``,body:t.body||``,collapsed:!!t.collapsed})):l()}function L(t={}){return Array.isArray(t.qaItems)?t.qaItems.map(t=>({id:t.id||e(),q:t.q||``,a:t.a||``,collapsed:!!t.collapsed})):[{id:e(),q:t.body||``,a:t.body2||``,collapsed:!1}]}function R(t={},n=[],r){return{id:t.id||e(),title:t.title||``,notes:t.notes||``,showNotes:!!(t.showNotes||t.notes),newChildType:t.newChildType||`description`,collapsed:!!t.collapsed,children:Array.isArray(t.children)?t.children.map(e=>r(e,n)):[]}}function z(e){Object.assign(e,D(e))}function B(e){Object.assign(e,D(e))}function V(e){e.endingItems=I(e)}return{normalizeLegacyChild:h,normalizeLoadedScenarioInfo:g,normalizeLoadedPrelude:b,normalizeLoadedPreludeNpcEntry:_,normalizeLoadedPreludeHoEntry:v,normalizeLoadedPreludeItem:y,normalizeLoadedImageState:x,normalizeLoadedChildBaseState:S,normalizeLoadedCharacterState:C,normalizeLoadedCharacterEntry:w,normalizeLoadedCharacterChildState:T,normalizeCharacterAttacks:m,normalizeLoadedSkillState:E,normalizeEnsuredSkillState:D,normalizeLoadedExploreDetailBlock:O,normalizeLoadedExploreItem:k,normalizeLoadedExploreItems:A,normalizeLoadedItemEntries:j,normalizeLoadedItemState:M,normalizeLoadedQuoteItems:N,normalizeLoadedQuoteSpeakers:P,normalizeQuoteSpeakers:f,normalizeLoadedChoiceItems:F,normalizeLoadedEndingItems:I,normalizeLoadedQaItems:L,normalizeLoadedSection:R,ensureSkillState:z,ensureExploreDetailSkillState:B,ensureEndingState:V}}function O({state:e,normalizeLegacyChild:t,normalizeLoadedScenarioInfo:n,normalizeLoadedPrelude:r,normalizeLoadedImageState:i,normalizeLoadedChildBaseState:a,normalizeLoadedCharacterChildState:o,normalizeLoadedSkillState:s,normalizeLoadedExploreItems:c,normalizeLoadedItemState:l,normalizeLoadedQuoteItems:u,normalizeLoadedQuoteSpeakers:d,normalizeQuoteSpeakers:f,normalizeLoadedChoiceItems:p,normalizeLoadedEndingItems:m,normalizeLoadedQaItems:h,normalizeLoadedSection:g,migrateLoadedJson:_,scenarioTitle:v,scenarioCoverInput:y,scenarioTrend:b,scenarioEdition:x,scenarioPlayers:S,scenarioSecret:C,scenarioLoss:w,scenarioTime:T,scenarioExplorer:E,scenarioRecommendedSkill:D,preludeUrl:O,preludeNotice:k,preludeBackground:A,syncRichTextEditorValue:j,syncWorkspaceTitle:M}){function N(e={},n=[]){let r=t({...e});return{...a(r),...i(r),...o(r),quoteItems:u(r),quoteSpeakers:d(r,n),choiceItems:p(r),endingItems:m(r),...l(r),exploreItems:c(r),...s(r),qaItems:h(r)}}function P(){v.value=e.title,M(e.title),y&&(y.value=``),b.value=e.info.trend,x.value=e.info.edition,S.value=e.info.players,C.value=e.info.secretHo,w.value=e.info.lossRate,T.value=e.info.playTime,E.value=e.info.explorer,D.value=e.info.recommendedSkill,O.value=e.prelude.url,k.value=e.prelude.notice,A.value=e.prelude.background;for(let e of[x,C])e.dispatchEvent(new Event(`pilemicon:select-value-synced`,{bubbles:!0}))}function F(e){return e instanceof HTMLTextAreaElement?(e._richTextEditorSurface&&j(e),e.value):``}function I(){e.title=v.value,e.info.trend=b.value,e.info.edition=x.value,e.info.players=S.value,e.info.secretHo=C.value,e.info.lossRate=w.value,e.info.playTime=T.value,e.info.explorer=E.value,e.info.recommendedSkill=D.value,e.prelude.url=O.value,e.prelude.notice=F(k),e.prelude.background=F(A)}function L(t){let i=_(t),a=f(i.speakers);e.schemaVersion=i.schemaVersion,e.title=i.title||``,e.coverImageUrl=i.coverImageUrl||``,e.coverImageStoragePath=i.coverImageStoragePath||``,e.info=n(i),e.scenarioInfoCollapsed=!!i.scenarioInfoCollapsed,e.prelude=r(i.prelude),e.sections=Array.isArray(i.sections)?i.sections.map(e=>g(e,a,N)):[]}return{normalizeLoadedChild:N,syncScenarioInputsFromState:P,syncFixedInputsToState:I,applyLoadedJsonData:L}}function k(e){if(!e)return!0;let t=`${e.name||``}${e.damage?`：${e.damage}%`:``}`.replace(/\s+/g,` `).trim(),n=`${e.note||``}`.replace(/\s+/g,` `).trim();return t.includes(`
`)||n.includes(`
`)?!1:t.length<=24&&n.length<=18&&t.length+n.length<=34}function A(e){return e}function j(e){if(!Array.isArray(e)||!e.length)return[];let t=[],n=0;for(;n<e.length;){let r=e[n],i=e[n+1];if(r&&i&&k(r)&&k(i)){t.push({type:`pair`,items:[r,i]}),n+=2;continue}t.push({type:`single`,items:[r]}),n+=1}return t}function M({createDefaultCharacterAttack:e}){function t(t){let n=Array.isArray(t)?t:[],r=e();return n.push(r),r}return{ensureCharacterAttackLayoutState:A,appendCharacterAttack:t,buildCharacterAttackRows:j}}function N(e,t,n=[]){let r=e.filter(({key:e})=>!n.includes(e));return r.find(({key:e})=>e===t)?.key??r[0]?.key}function P({uid:e,createDefaultCharacterEntry:t,createDefaultCharacterStats:n,characterStatOptions:r,normalizeCharacterAttacks:i,ensureCharacterAttackLayoutState:a}){function o(e){if(Array.isArray(e.characterEntries)||(e.characterEntries=[]),e.characterEntries.length===0){let a=!!(e.title||e.body||e.imageUrl||e.characterStats?.attack||e.characterAttacks?.length),o=t();o.name=e.title||``,o.summary=e.body||``,o.imageUrl=e.imageUrl||``,o.imageStoragePath=e.imageStoragePath||``,o.characterStats={...n(),...e.characterStats||{}},o.characterStatAddType=e.characterStatAddType||`str`,o.activeCharacterStats=Array.isArray(e.activeCharacterStats)?[...e.activeCharacterStats]:r.map(e=>e.key),o.characterStatsCollapsed=!!e.characterStatsCollapsed,o.characterAttacks=i(e.characterAttacks),o.characterAttacksCollapsed=!!e.characterAttacksCollapsed,o.characterImageCollapsed=!!e.characterImageCollapsed,a&&(e.characterEntries=[o])}e.characterEntries=e.characterEntries.map(e=>({...t(),...e,characterStats:{...n(),...e.characterStats||{}},activeCharacterStats:Array.isArray(e.activeCharacterStats)?e.activeCharacterStats:r.map(e=>e.key),characterAttacks:i(e.characterAttacks)}))}function s(t){Array.isArray(t.characterAttacks)||(t.characterAttacks=[]),!t.characterAttacks.length&&t.characterStats?.attack&&(t.characterAttacks=t.characterStats.attack.split(`
`).map(e=>e.trim()).filter(Boolean).map(t=>({id:e(),name:t,damage:``,note:``}))),a(t.characterAttacks)}return{ensureCharacterEntries:o,ensureCharacterAttackState:s}}function F({uid:e,createDefaultItemData:t,createDefaultCharacterStats:n,createEmptySkillResults:r,createDefaultQaItems:i,createDefaultQuoteSpeakers:a,createDefaultQuoteItems:o,createDefaultChoiceItems:s,createDefaultEndingItems:c,createDefaultItemEntries:l,createDefaultExploreItems:u,createDefaultCharacterEntry:d,characterStatOptions:f,normalizeLoadedQuoteSpeakers:p,normalizeLoadedQuoteItems:m,normalizeLoadedItemState:h,ensureSkillState:g}){function _(e,t=[]){!e||e.type!==`quote`||(e.quoteSpeakers=p(e,t),e.quoteItems=m(e,{defaultWhenEmpty:!0}))}function v(e){!e||e.type!==`item`||Object.assign(e,h(e,{useFirstEntryWhenBlank:!0}))}function y(e){e&&(e.type===`qa`&&(!e.qaItems||e.qaItems.length===0)&&(e.qaItems=i()),e.type===`quote`&&_(e),e.type===`choices`&&(!e.choiceItems||e.choiceItems.length===0)&&(e.choiceItems=s()),e.type===`item`&&v(e),e.type===`ending`&&(!e.endingItems||e.endingItems.length===0)&&(e.endingItems=c()),e.type===`explore`&&(!e.exploreItems||e.exploreItems.length===0)&&(e.exploreItems=u()),e.type===`skill`&&(e.body2=``,g(e)),e.type===`sancheck`&&!e.sancheckKind&&(e.sancheckKind=`san`),e.type===`checkitem`&&!e.checkitemKind&&(e.checkitemKind=`confirm`),e.type===`trigger`&&!e.triggerTone&&(e.triggerTone=`purple`),e.type===`secretho`&&!e.secretHoTone&&(e.secretHoTone=`blue`),e.type===`handout`&&!e.handoutIcon&&(e.handoutIcon=`book`),e.type===`character`&&!e.characterStatAddType&&(e.characterStatAddType=`str`),e.type===`character`&&!Array.isArray(e.activeCharacterStats)&&(e.activeCharacterStats=f.map(e=>e.key)),e.type===`character`&&!Array.isArray(e.characterEntries)&&(e.characterEntries=[d()]))}function b(d=`description`){let p={id:e(),type:d,title:``,body:``,body2:``,imageMode:`download`,imageUsage:``,imageDescription:``,handoutIcon:`book`,secretHoTone:`blue`,sancheckKind:`san`,checkitemKind:`confirm`,triggerTone:`purple`,listStyle:`check`,opposedActiveLabel:`探索者（能動側）`,opposedPassiveLabel:`対抗先（受動側）`,opposedActive:``,opposedPassive:``,showLabel:!0,notes:``,showNotes:!1,qaItems:i(),quoteSpeakers:a(),quoteItems:o(),choiceItems:s(),endingItems:c(),exploreItems:u(),itemEntries:l(),...t(),imageUrl:``,imageStoragePath:``,characterStats:n(),characterStatAddType:`str`,activeCharacterStats:f.map(e=>e.key),characterStatsCollapsed:!0,characterAttacks:[],characterAttacksCollapsed:!0,characterImageCollapsed:!0,characterEntries:[],skillResults:r(),activeSkillResults:[],skillAddType:`success`,collapsed:!1};return y(p),p}function x(e){e.title=``,e.body=``,e.body2=``,e.notes=``,e.showNotes=!1,e.imageUrl=``,e.imageStoragePath=``,e.imageMode=`download`,e.imageUsage=``,e.imageDescription=``,e.listStyle=`check`,e.handoutIcon=`book`,e.secretHoTone=`blue`,e.sancheckKind=`san`,e.checkitemKind=`confirm`,e.triggerTone=`purple`,e.opposedActive=``,e.opposedPassive=``,e.characterStats=n(),e.characterStatAddType=`str`,e.activeCharacterStats=f.map(e=>e.key),e.characterStatsCollapsed=!0,e.characterAttacks=[],e.characterAttacksCollapsed=!0,e.characterImageCollapsed=!0,e.characterEntries=e.type===`character`?[d()]:[],e.qaItems=i(),e.quoteSpeakers=a(),e.quoteItems=o(),e.choiceItems=s(),e.endingItems=c(),e.exploreItems=u(),e.itemEntries=l(),Object.assign(e,t()),e.skillResults=r(),e.activeSkillResults=[],e.skillAddType=`success`}return{ensureQuoteState:_,ensureItemState:v,ensureChildTypeState:y,createChild:b,resetChildContentForType:x}}function I({uid:e,normalizeHandoutIcon:t,createDefaultQaItems:n,createDefaultQuoteSpeakers:r,createDefaultQuoteItems:i,createDefaultChoiceItems:a,createDefaultEndingItems:o,createDefaultExploreItems:s,createDefaultExploreDetailBlock:c,createEmptySkillResults:l,createDefaultCharacterStats:u,createDefaultCharacterEntry:d,normalizeCharacterAttacks:f,characterStatOptions:p,skillResultOptions:m}){function h(h){let g=new Map,_=Array.isArray(h.quoteSpeakers)?h.quoteSpeakers:Array.isArray(h.speakers)?h.speakers:[],v=_.length?_.map(t=>{let n=e();return t?.id&&g.set(t.id,n),{id:n,name:t?.name||``}}):r();return{...h,id:e(),showLabel:h.showLabel!==!1,showNotes:!!(h.showNotes||h.notes),handoutIcon:t(h.handoutIcon||`book`),secretHoTone:h.secretHoTone||`blue`,sancheckKind:h.sancheckKind||`san`,checkitemKind:h.checkitemKind||`confirm`,triggerTone:h.triggerTone||`purple`,listStyle:h.listStyle===`dot`?`circle`:h.listStyle||`check`,opposedActiveLabel:h.opposedActiveLabel||`探索者（能動側）`,opposedPassiveLabel:h.opposedPassiveLabel||`対抗先（受動側）`,opposedActive:h.opposedActive||``,opposedPassive:h.opposedPassive||``,qaItems:Array.isArray(h.qaItems)?h.qaItems.map(t=>({...t,id:e(),collapsed:!!t.collapsed})):n(),quoteSpeakers:v,quoteItems:Array.isArray(h.quoteItems)?h.quoteItems.map(t=>({id:e(),speakerId:t.speakerId&&g.get(t.speakerId)||``,speaker:t.speaker||``,kind:t.kind===`comment`?`comment`:`line`,line:t.line||``,collapsed:!!t.collapsed})):i(),choiceItems:Array.isArray(h.choiceItems)?h.choiceItems.map(t=>({text:``,destination:``,...t,id:e(),collapsed:!!t.collapsed})):a(),endingItems:Array.isArray(h.endingItems)?h.endingItems.map(t=>({title:``,body:``,...t,id:e(),collapsed:!!t.collapsed})):o(),exploreItems:Array.isArray(h.exploreItems)?h.exploreItems.map(t=>({title:``,detail:``,...t,id:e(),detailBlocks:Array.isArray(t.detailBlocks)?t.detailBlocks.map(t=>({id:e(),type:t.type||`text`,title:t.title||``,body:t.body||``,body2:t.body2||``,kind:t.kind||`san`,skillResults:{...l(),...t.skillResults||{}},activeSkillResults:Array.isArray(t.activeSkillResults)?[...t.activeSkillResults]:m.map(e=>e.value).filter(e=>t.skillResults?.[e]),skillAddType:t.skillAddType||`success`,collapsed:!!t.collapsed})):[c(`text`)]})):s(),skillResults:{...l(),...h.skillResults||{}},characterStats:{...u(),...h.characterStats||{}},characterStatAddType:h.characterStatAddType||`str`,activeCharacterStats:Array.isArray(h.activeCharacterStats)?[...h.activeCharacterStats]:p.map(e=>e.key),characterStatsCollapsed:!!h.characterStatsCollapsed,characterAttacks:f(h.characterAttacks),characterAttacksCollapsed:!!h.characterAttacksCollapsed,characterImageCollapsed:!!h.characterImageCollapsed,characterEntries:Array.isArray(h.characterEntries)?h.characterEntries.map(t=>({...d(),...t,id:e(),characterStats:{...u(),...t.characterStats||{}},activeCharacterStats:Array.isArray(t.activeCharacterStats)?[...t.activeCharacterStats]:p.map(e=>e.key),characterAttacks:f(t.characterAttacks)})):[],activeSkillResults:Array.isArray(h.activeSkillResults)?[...h.activeSkillResults]:[],collapsed:!!h.collapsed}}return{cloneChild:h}}var L=1;function R(){return{schemaVersion:L,title:``,coverImageUrl:``,coverImageStoragePath:``,info:{trend:``,edition:``,players:``,secretHo:``,lossRate:``,playTime:``,explorer:``,recommendedSkill:``},scenarioInfoCollapsed:!1,prelude:{url:``,notice:``,npcEntries:[],hoEntries:[],npcCollapsed:!0,hoCollapsed:!0,background:``,items:[],itemCollapsed:!0,collapsed:!1},sections:[]}}function z({state:e}){let t=0;function n(t){return t?Array.isArray(e.prelude?.npcEntries)&&e.prelude.npcEntries.some(e=>e.id===t)||Array.isArray(e.prelude?.hoEntries)&&e.prelude.hoEntries.some(e=>e.id===t)||Array.isArray(e.prelude?.items)&&e.prelude.items.some(e=>e.id===t)?!0:e.sections.some(e=>e.id===t||(e.children||[]).some(e=>e.id===t||Array.isArray(e.qaItems)&&e.qaItems.some(e=>e.id===t)||Array.isArray(e.quoteItems)&&e.quoteItems.some(e=>e.id===t)||Array.isArray(e.choiceItems)&&e.choiceItems.some(e=>e.id===t)||Array.isArray(e.endingItems)&&e.endingItems.some(e=>e.id===t)||Array.isArray(e.exploreItems)&&e.exploreItems.some(e=>e.id===t)||Array.isArray(e.itemEntries)&&e.itemEntries.some(e=>e.id===t)||Array.isArray(e.characterEntries)&&e.characterEntries.some(e=>e.id===t)||Array.isArray(e.characterAttacks)&&e.characterAttacks.some(e=>e.id===t)||Array.isArray(e.quoteSpeakers)&&e.quoteSpeakers.some(e=>e.id===t)?!0:(e.exploreItems||[]).some(e=>e.id===t||Array.isArray(e.detailBlocks)&&e.detailBlocks.some(e=>e.id===t)))):!1}function r(){let e=``;do t+=1,e=`id-${Date.now().toString(36)}-${t.toString(36)}-${Math.random().toString(36).slice(2,6)}`;while(n(e));return e}function i(){let t=new Set,n=e=>typeof e==`string`&&/^[A-Za-z0-9_-]+$/.test(e);e.sections=e.sections.map(e=>{let i={...e};return(!n(i.id)||t.has(i.id))&&(i.id=r()),t.add(i.id),i.children=(i.children||[]).map(e=>{let i={...e};return(!n(i.id)||t.has(i.id))&&(i.id=r()),t.add(i.id),i}),i})}return{stateHasId:n,uid:r,normalizeLoadedSectionAndChildIds:i}}function B(e,t,n,r){let i=e.findIndex(e=>e.id===t),a=e.findIndex(e=>e.id===n);if(i<0||a<0||t===n)return!1;let[o]=e.splice(i,1),s=e.findIndex(e=>e.id===n);return s<0?(e.push(o),!0):(r===`after`&&(s+=1),e.splice(s,0,o),!0)}function V(){return L}var H=`<svg class="console-select-check" width="12" height="12" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;function U(){let e=[{value:`description`,label:`描写`},{value:`scene`,label:`シーン説明`},{value:`prose`,label:`テキスト`},{value:`truth`,label:`KP用情報`},{value:`checkitem`,label:`確認事項`},{value:`trigger`,label:`トリガー`},{value:`skill`,label:`技能`},{value:`sancheck`,label:`SAN値チェック`},{value:`opposedroll`,label:`対抗ロール`},{value:`quote`,label:`セリフ`},{value:`qa`,label:`Q&A`},{value:`choices`,label:`選択肢`},{value:`explore`,label:`探索箇所`},{value:`item`,label:`アイテム`},{value:`image`,label:`画像`},{value:`handout`,label:`渡す情報`},{value:`secretho`,label:`秘匿HO`},{value:`character`,label:`登場人物`},{value:`ending`,label:`エンディング`},{value:`list`,label:`リスト`},{value:`scenechange`,label:`シーン変更`},{value:`subheading`,label:`中見出し`},{value:`subheading2`,label:`小見出し`},{value:`toc`,label:`目次に戻る`},{value:`memo`,label:`メモ`},{value:`divider`,label:`区切り線`}],t=[[`description`,`scene`,`prose`,`truth`,`checkitem`,`trigger`],[`skill`,`sancheck`,`opposedroll`,`quote`,`qa`,`choices`],[`explore`,`item`,`image`,`handout`,`secretho`,`character`,`ending`,`list`],[`scenechange`,`subheading`,`subheading2`,`toc`,`memo`,`divider`]],n=[{value:`download`,label:`配布画像`},{value:`scene`,label:`挿絵`}],r=[{value:`san`,label:`正気度喪失・SAN値チェック`},{value:`hp`,label:`HP減少`},{value:`sanheal`,label:`正気度回復・SAN値回復`},{value:`hpheal`,label:`HP回復`}],i=[{value:`confirm`,label:`確認事項`},{value:`caution`,label:`注意事項`},{value:`warning`,label:`警告事項`}],a=[{value:`purple`,label:`紫`},{value:`orange`,label:`オレンジ`},{value:`pink`,label:`ピンク`}],o=[{value:`blue`,label:`青`},{value:`pink`,label:`ピンク`},{value:`green`,label:`緑`},{value:`amber`,label:`黄`},{value:`purple`,label:`紫`}],s=[{value:`book`,label:`本`},{value:`file-lines`,label:`メモ`},{value:`circle-exclamation`,label:`情報`},{value:`circle-question`,label:`はてな`},{value:`envelope`,label:`メール`},{value:`key`,label:`鍵`},{value:`address-card`,label:`人物`},{value:`star`,label:`星`},{value:`yin-yang`,label:`魔術`},{value:`ghost`,label:`生物`}],c=[{key:`str`,label:`STR`},{key:`con`,label:`CON`},{key:`pow`,label:`POW`},{key:`dex`,label:`DEX`},{key:`app`,label:`APP`},{key:`siz`,label:`SIZ`},{key:`int`,label:`INT`},{key:`edu`,label:`EDU`},{key:`hp`,label:`HP`},{key:`mp`,label:`MP`},{key:`san`,label:`SAN値`},{key:`damageBonus`,label:`DB`}],l=[{value:`success`,label:`成功`},{value:`failure`,label:`失敗`},{value:`critical`,label:`クリティカル`},{value:`fumble`,label:`ファンブル`}];function u(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function d(e,t){return`ending-${e}-${t}`}function f(e){return{scene:`タイトル`,prose:`タイトル`,scenechange:`タイトル`,description:`タイトル`,subheading:`中見出し`,subheading2:`小見出し`,skill:`技能名`,sancheck:`タイトル`,checkitem:`タイトル`,trigger:`タイトル`,truth:`タイトル`,character:`名前`,qa:`タイトル`,memo:`タイトル`,image:`タイトル`,quote:`人物`,item:`タイトル`,explore:`タイトル`,list:`タイトル`,toc:`タイトル`,divider:`タイトル`}[e]||`タイトル`}function p(e){return e===`character`?`概要`:e===`sancheck`?`値`:e===`checkitem`||e===`trigger`?`内容`:e===`qa`?`Q`:`本文`}function m(e){let t=n.find(t=>t.value===e);return t?t.label:`配布画像`}function h(e){let t=r.find(t=>t.value===e);return t?t.label:`正気度喪失・SAN値チェック`}function g(e){return e===`sanheal`||e===`hpheal`?`tag-sanheal`:`tag-sancheck`}function _(e){let t=i.find(t=>t.value===e);return t?t.label:`確認事項`}function v(e){return{menu_book:`book`,description:`file-lines`,info:`circle-exclamation`,help:`circle-question`,mail:`envelope`,person:`address-card`,kid_star:`star`}[e]||e||`book`}function y(e){let t=s.find(t=>t.value===v(e));return t?t.label:`情報`}function b(e){return`fa-solid fa-${v(e)}`}function x(e,t,n=`技能`){let r=String(e||``).trim(),i=String(t||``).trim(),a=i?`（初期値：${i}％）`:``;return r?`${n}：${r}${a}`:`${n}${a}`}function S(e){return e===`qa`?`A`:e===`character`?``:`補足 / 追加本文`}function C(e){return![`scene`,`prose`,`scenechange`,`description`,`truth`,`character`,`qa`,`memo`,`quote`,`toc`,`divider`,`sancheck`,`checkitem`,`trigger`,`choices`,`opposedroll`,`explore`,`item`,`image`,`skill`,`ending`].includes(e)}function w(e){let t={scene:`シーン説明`,prose:`テキスト`,scenechange:`シーン変更`,description:`描写`,sancheck:`正気度減少・SAN値チェック`,checkitem:`確認事項`,trigger:`トリガー`,opposedroll:`対抗ロール（6版用）`,choices:`選択肢`,ending:`エンディング`,item:`アイテム`,truth:`KP用情報`,secretho:`秘匿HO`,character:`登場人物`,explore:`探索箇所`,qa:`Q&A`,memo:`メモ`,quote:`セリフ`,toc:`目次に戻る`,divider:``};return Object.prototype.hasOwnProperty.call(t,e)?t[e]:null}function T(e){if(e.type===`sancheck`)return h(e.sancheckKind);if(e.type===`checkitem`)return _(e.checkitemKind);if(e.type===`trigger`)return`トリガー`;if(e.type===`scenechange`)return e.body?`シーン変更：${e.body}`:`シーン変更`;if(e.type===`ending`)return`エンディング`;if(e.type===`skill`)return x(e.title,e.body2,`技能`);if(e.type===`item`){let t=e.itemName||e.itemEntries?.[0]?.name||``;return t?`アイテム：${t}`:`アイテム`}if(e.type===`image`)return e.title?`画像：${e.title}`:`画像`;if(e.type===`handout`)return e.title?`渡す情報：${e.title}`:`渡す情報`;if(e.type===`list`)return e.title?`リスト：${e.title}`:`リスト`;let t=w(e.type);return t===null?e.title||N(e.type):t}function E(e){return e===`qa`||e===`skill`}function D(e){return![`divider`,`toc`,`subheading`,`subheading2`,`opposedroll`,`explore`,`ending`,`item`,`image`].includes(e)}function O(e){return[`scene`,`description`,`skill`,`opposedroll`,`truth`,`character`,`qa`,`memo`,`quote`,`explore`,`item`,`choices`,`secretho`,`ending`,`list`].includes(e)}function k(e){return e.type===`image`?!1:e.type===`sancheck`||e.type===`checkitem`||O(e.type)&&e.showLabel!==!1}function A(e){return{scene:`この場面で起こることや導線を書く`,prose:`テキスト`,scenechange:`追加するシーン名や切り替え内容を書く`,description:`読み上げる描写文を書く`,subheading:``,subheading2:``,skill:`技能を振る場面の基本情報を書く`,sancheck:`例：0/1D6 / 10/2D10`,checkitem:`例：秘匿HOを配布 / BGMを変更 / 画像を表示`,trigger:`例：探索者が手紙を読む / 扉を開ける / NPCに話しかける`,opposedroll:``,truth:`プレイヤーには見せない真相を書く`,character:`人物の概要、立場、印象を書く`,qa:`質問を書く`,memo:`保留事項や補足メモを書く`,image:``,handout:`PLに渡したい情報を書く`,secretho:`秘匿HOの内容を書く`,quote:`セリフを書く`,ending:``,explore:``,list:`改行でリスト表示に`,choices:`1行ずつ選択肢を書く`,toc:``,divider:``}[e]||`本文を入力`}function j(e){return{qa:`返答を書く`,character:``,skill:`追加条件や失敗時の補足があれば注記に書く`,scene:`この場面の補足や進行メモを書く`}[e]||`補足を入力`}function M(e,t){return e===`qa`?t===`body`?`short`:`medium`:e===`character`?t===`body`?`medium`:`short`:e===`scenechange`||e===`sancheck`||e===`checkitem`||e===`trigger`?`line`:e===`description`||e===`truth`||e===`quote`||e===`secretho`?`tall`:`medium`}function N(t){let n=e.find(e=>e.value===t);return n?n.label:t}function P({selectedValue:n,sectionId:r,childId:i=``}){let a=N(n||`description`),o=i?`set-child-type`:`set-new-child-type`,s=i?` data-child-id="${i}"`:``,c=typeof document<`u`&&document.documentElement.hasAttribute(`data-native-sticker`);return`
    <details class="custom-select${c?` console-tray-picker console-child-type-picker`:``}">
      <summary>${u(a)}<span class="custom-select-caret" aria-hidden="true"><i class="fa-solid fa-angle-down"></i></span></summary>
      <div class="custom-select-menu">
        ${t.map((i,a)=>`
          ${i.map(t=>{let i=e.find(e=>e.value===t);if(!i)return``;let a=i.value===n;return`
              <button
                type="button"
                class="custom-select-option${a?` is-selected`:``}"
                data-action="${o}"
                data-section-id="${r}"
                ${s}
                data-value="${i.value}"
                ${c?`aria-pressed="${a}"`:``}
              >${u(i.label)}${c?H:``}</button>
            `}).join(``)}
          ${a<t.length-1?`<div class="custom-select-separator" aria-hidden="true"></div>`:``}
        `).join(``)}
      </div>
    </details>
  `}function F({selectedValue:e,options:t,action:n,buttonAttributes:r=``}){let i=t[0]?.value||``,a=e||i,o=(t.find(e=>e.value===a)||t[0]||{label:``}).label,s=typeof document<`u`&&document.documentElement.hasAttribute(`data-native-sticker`);return`
    <details class="custom-select${s?` console-tray-picker`:``}"${s?` data-native-option-picker`:``}>
      <summary>${u(o)}<span class="custom-select-caret" aria-hidden="true"><i class="fa-solid fa-angle-down"></i></span></summary>
      <div class="custom-select-menu">
        ${t.map(e=>`
          <button
            type="button"
            class="custom-select-option${e.value===a?` is-selected`:``}"
            data-action="${n}"
            data-value="${e.value}"
            ${r}
          >${u(e.label)}</button>
        `).join(``)}
      </div>
    </details>
  `}function I(e){let t=l.find(t=>t.value===e);return t?t.label:e}return{childTypeOptions:e,childTypeGroups:t,imageModeOptions:n,sancheckKindOptions:r,checkitemKindOptions:i,triggerToneOptions:a,secretHoToneOptions:o,handoutIconOptions:s,characterStatOptions:c,skillResultOptions:l,escapeHtml:u,endingAnchorId:d,titleLabel:f,bodyLabel:p,imageModeLabel:m,sancheckKindLabel:h,sancheckToneClass:g,checkitemKindLabel:_,normalizeHandoutIcon:v,handoutIconLabel:y,handoutIconClass:b,skillTitleText:x,body2Label:S,shouldShowTitleField:C,fixedTitleForType:w,effectiveBlockTitle:T,shouldShowBody2Field:E,shouldShowBodyField:D,supportsPreviewLabelToggle:O,shouldRenderPreviewLabel:k,bodyPlaceholder:A,body2Placeholder:j,textareaClass:M,childTypeLabel:N,renderChildTypePicker:P,renderOptionPicker:F,skillResultLabel:I}}function W(e){return{scene:`例：村に到着 / 旧校舎を探索`,prose:``,scenechange:``,description:``,subheading:`例：聞き込み / 真相 / 地下室`,subheading2:`例：補足 / 注意点 / 分岐先`,skill:`例：目星 / 聞き耳`,sancheck:``,checkitem:``,trigger:``,opposedroll:``,truth:`例：KP用情報`,character:`例：名前`,qa:`例：Q&A / 村人との会話`,memo:`例：メモ / 保留事項`,item:``,image:`例：間取り / 壁文字`,handout:`例：手記 / 調査報告書`,secretho:`例：HO1 / PC1`,quote:`例：村人A / 少女`,ending:``,explore:`例：探索箇所`,list:`例：手がかり / 持ち物`,toc:``,divider:``}[e]||`タイトル`}function G(e){return String(e).normalize(`NFKC`).replace(/[^\d\-]/g,``)}function K(e,t){let n=Number.parseInt(G(e),10),r=Number.parseInt(G(t),10);if(Number.isNaN(n)||Number.isNaN(r))return null;let i=50+(n-r)*5;return i<=0?{value:0,status:`auto-fail`,label:`自動失敗`}:i>=99?{value:99,status:`auto-success`,label:`自動成功`}:{value:Math.max(5,Math.min(95,i)),status:`normal`,label:`成功値`}}function q({statusElement:e}){let t=null,n=null,r=0;function i(i,{tone:a=`info`,duration:o=2800}={}){if(!e||!i)return;r+=1;let s=r;window.clearTimeout(t),window.clearTimeout(n),e.hidden=!1,e.classList.remove(`is-visible`),e.dataset.tone=a,e.textContent=``,requestAnimationFrame(()=>{s===r&&(e.textContent=i,e.classList.add(`is-visible`))}),t=window.setTimeout(()=>{s===r&&(e.classList.remove(`is-visible`),n=window.setTimeout(()=>{s===r&&(e.hidden=!0)},160))},o)}return{showNotice:i}}function ee({showNotice:e=()=>{}}={}){async function t(t){let n=String(t||``);try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(n),!0;let e=document.createElement(`textarea`);e.value=n,e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.focus(),e.select();let t=document.execCommand(`copy`);if(document.body.removeChild(e),!t)throw Error(`Clipboard copy failed`);return!0}catch{return e(`コピーできませんでした。もう一度お試しください。`,{tone:`error`,duration:4200}),!1}}function n(t){if(e(`コピーしました`,{tone:`success`}),!t)return;let n=t.querySelector(`[data-copy-feedback]`);if(!n)return;let r=n.textContent;n.textContent=`コピーしました`,window.clearTimeout(t._copyFeedbackTimer),t._copyFeedbackTimer=window.setTimeout(()=>{n.textContent=r},1200)}return{copyToClipboard:t,flashCopyFeedback:n}}var te=`<svg class="editor-trash-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6 2h4l.7 1.5H14V5H2V3.5h3.3L6 2ZM3.4 6h9.2l-.7 6.9a1.2 1.2 0 0 1-1.2 1.1H5.3a1.2 1.2 0 0 1-1.2-1.1L3.4 6Z"/></svg>`;function ne(){function e(e,t){if(!e)return;let n=String(t||``).trim();n&&(e.dataset.tooltip=n,e.removeAttribute(`title`))}function t(e=document){e.querySelectorAll(`button[title]`).forEach(e=>{if(e.dataset.tooltip){e.removeAttribute(`title`);return}let t=e.getAttribute(`title`);t&&(e.dataset.tooltip=t,e.removeAttribute(`title`))})}function n(e){return e.endsWith(`toggle`)||e.endsWith(`delete`)||e.endsWith(`copy`)||e.endsWith(`remove`)||e.includes(`-remove-`)}function r(r=document){let i=document.documentElement.hasAttribute(`data-native-sticker`);r.querySelectorAll(`button[data-action]`).forEach(t=>{let r=t.dataset.action||``;if(!r.startsWith(`scroll-to-`)){if(n(r)&&(t.tabIndex=-1),r.endsWith(`copy`)){t.setAttribute(`aria-label`,`複製`),e(t,`複製`),t.innerHTML=`<i class="fa-solid fa-clone" aria-hidden="true"></i>`;return}if(r===`character-stat-remove`||r===`prelude-npc-stat-remove`||r===`skill-remove-result`||r===`explore-detail-skill-remove-result`||r===`speaker-delete`||r===`notes-remove`||r===`section-notes-remove`||r===`prelude-ho-notes-remove`){t.classList.add(`button-role-inline-remove`),t.setAttribute(`aria-label`,`削除`),e(t,`削除`),t.innerHTML=`<i class="fa-solid fa-xmark" aria-hidden="true" style="font-size: 0.82rem;"></i>`;return}if(r.endsWith(`delete`)||r.endsWith(`remove`)||r.includes(`-remove-`)){t.classList.add(`button-role-icon-remove`),t.setAttribute(`aria-label`,`削除`),e(t,`削除`),t.innerHTML=i?te:`<i class="fa-solid fa-trash" aria-hidden="true"></i>`;return}if(r.endsWith(`toggle`)){let n=t.dataset.toggleState||((t.textContent||``).includes(`開く`)?`collapsed`:`expanded`),r=n===`collapsed`;t.dataset.toggleState=n,t.setAttribute(`aria-label`,r?`開く`:`閉じる`),e(t,r?`開く`:`閉じる`),t.innerHTML=`<i class="fa-solid ${r?`fa-angle-down`:`fa-angle-up`}" aria-hidden="true"></i>`}}}),t(r)}let i=document.createElement(`div`);i.className=`floating-ui-tooltip`,i.innerHTML=`<div class="floating-ui-tooltip-bubble"></div><div class="floating-ui-tooltip-arrow" aria-hidden="true"></div>`,document.body.appendChild(i);let a=i.querySelector(`.floating-ui-tooltip-bubble`),o=null,s=!1,c,l;function u(){if(!o||!document.body.contains(o)){d();return}let e=o.getBoundingClientRect();if(e.width<=0||e.height<=0){d();return}let t=i.getBoundingClientRect(),n=t.height||34,r=t.width||80,a=window.innerWidth||document.documentElement.clientWidth||0,s=window.innerHeight||document.documentElement.clientHeight||0,c=e.top<n+10+4&&e.bottom+n+10<s,l=r/2+8,u=Math.max(l,a-r/2-8),f=Math.min(Math.max(e.left+e.width/2,l),u),p=c?e.bottom-2:e.top+2;i.dataset.placement=c?`bottom`:`top`,i.style.left=`${f}px`,i.style.top=`${p}px`}function d(){o=null,i.classList.remove(`is-visible`),delete i.dataset.placement}function f(){s=!0,d()}function p(e){if(s||document.hidden||!document.hasFocus())return;let t=String(e?.dataset.tooltip||``).trim();t&&(o=e,a.textContent=t,u(),i.classList.add(`is-visible`))}return window.addEventListener(`blur`,f),window.addEventListener(`focus`,f),document.addEventListener(`visibilitychange`,f),document.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`||document.hidden||!document.hasFocus())return;let t=e.clientX!==c||e.clientY!==l;if(c=e.clientX,l=e.clientY,!t||s&&!e.movementX&&!e.movementY)return;s=!1;let n=e.target instanceof Element?e.target.closest(`[data-tooltip]`):null;n?(n!==o||a.textContent!==n.dataset.tooltip)&&p(n):d()},{passive:!0}),document.addEventListener(`keydown`,e=>{!document.hidden&&document.hasFocus()&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(s=!1)}),document.addEventListener(`mouseout`,e=>{o&&e.target.closest(`[data-tooltip]`)===o&&(e.relatedTarget&&e.relatedTarget.closest?e.relatedTarget.closest(`[data-tooltip]`):null)!==o&&d()}),document.addEventListener(`focusin`,e=>{let t=e.target.closest(`[data-tooltip]:focus-visible`);t&&p(t)}),document.addEventListener(`focusout`,e=>{o&&e.target.closest(`[data-tooltip]`)===o&&d()}),document.addEventListener(`pointerdown`,e=>{c=e.clientX,l=e.clientY,d()}),window.addEventListener(`scroll`,u,!0),window.addEventListener(`resize`,u),{syncIconButtonTooltip:e,syncTitleTooltips:t,decorateActionButtons:r,hideFloatingTooltip:d}}var re=`img.image-dropzone-preview, .preview-cover > img, .preview-image-media > img, img.preview-character-media`;function ie(e){if(!e.hasAttribute(`data-image-load-failed`))return;e.removeAttribute(`data-image-load-failed`);let t=e.nextElementSibling;t?.classList.contains(`image-load-notice`)&&t.remove()}function ae(e){function t(e){if(e.hidden||!e.getAttribute(`src`)||e.hasAttribute(`data-image-load-failed`))return;let t=e.ownerDocument.createElement(`p`);t.className=`image-load-notice`,t.textContent=`画像を読み込めませんでした。ファイルが破損しているか、画像の参照先を開けない可能性があります。`,e.setAttribute(`data-image-load-failed`,``),e.after(t)}e.addEventListener(`error`,({target:e})=>{e instanceof HTMLImageElement&&e.matches(re)&&t(e)},!0),e.addEventListener(`load`,({target:e})=>{e instanceof HTMLImageElement&&ie(e)},!0);for(let n of e.querySelectorAll(re))n.complete&&!n.naturalWidth&&t(n)}function oe({state:e,scenarioCoverDropzone:t,scenarioCoverPreview:n,scenarioCoverHint:r,scenarioCoverClearButton:i,setDirty:a,renderPreview:o,showNotice:s=()=>{}}){function c(e,t){if(!e)return;if(!e.type||!e.type.startsWith(`image/`)){s(`画像ファイルを選択してください。`,{tone:`error`});return}if(e.size>=1048576){s(`画像は1MB未満のファイルを選択してください。`,{tone:`error`});return}let n=new FileReader;n.onload=()=>t(String(n.result||``)),n.onerror=()=>s(`画像を読み込めませんでした。別の画像を選択してください。`,{tone:`error`}),n.readAsDataURL(e)}function l(){if(!t||!n||!r||!i)return;let a=!!e.coverImageUrl;n.hidden=!a;let o=a?e.coverImageUrl:``;(n.getAttribute(`src`)||``)!==o&&(ie(n),o?n.src=o:n.removeAttribute(`src`)),r.hidden=a,i.hidden=!a}function u(t){e.coverImageUrl=t||``,e.coverImageStoragePath=``,a(),l(),o()}return{readImageFile:c,syncScenarioCoverEditor:l,applyScenarioCoverImage:u}}var se=`pilemicon:member-feature-access-change`,J=!1;function ce(e){J=!!e,window.dispatchEvent(new CustomEvent(se,{detail:{isSignedInMember:J}}))}function le(e){return[`ending-links`,`pdf-export`].includes(e)&&J}var ue=S(b(((e,t)=>{(function(n){typeof e==`object`&&t!==void 0?t.exports=n():typeof define==`function`&&define.amd?define([],n):(typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:this).JSZip=n()})(function(){return function e(t,n,r){function i(o,s){if(!n[o]){if(!t[o]){var c=typeof C==`function`&&C;if(!s&&c)return c(o,!0);if(a)return a(o,!0);var l=Error(`Cannot find module '`+o+`'`);throw l.code=`MODULE_NOT_FOUND`,l}var u=n[o]={exports:{}};t[o][0].call(u.exports,function(e){var n=t[o][1][e];return i(n||e)},u,u.exports,e,t,n,r)}return n[o].exports}for(var a=typeof C==`function`&&C,o=0;o<r.length;o++)i(r[o]);return i}({1:[function(e,t,n){var r=e(`./utils`),i=e(`./support`),a=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`;n.encode=function(e){for(var t,n,i,o,s,c,l,u=[],d=0,f=e.length,p=f,m=r.getTypeOf(e)!==`string`;d<e.length;)p=f-d,i=m?(t=e[d++],n=d<f?e[d++]:0,d<f?e[d++]:0):(t=e.charCodeAt(d++),n=d<f?e.charCodeAt(d++):0,d<f?e.charCodeAt(d++):0),o=t>>2,s=(3&t)<<4|n>>4,c=1<p?(15&n)<<2|i>>6:64,l=2<p?63&i:64,u.push(a.charAt(o)+a.charAt(s)+a.charAt(c)+a.charAt(l));return u.join(``)},n.decode=function(e){var t,n,r,o,s,c,l=0,u=0,d=`data:`;if(e.substr(0,d.length)===d)throw Error(`Invalid base64 input, it looks like a data url.`);var f,p=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,``)).length/4;if(e.charAt(e.length-1)===a.charAt(64)&&p--,e.charAt(e.length-2)===a.charAt(64)&&p--,p%1!=0)throw Error(`Invalid base64 input, bad content length.`);for(f=i.uint8array?new Uint8Array(0|p):Array(0|p);l<e.length;)t=a.indexOf(e.charAt(l++))<<2|(o=a.indexOf(e.charAt(l++)))>>4,n=(15&o)<<4|(s=a.indexOf(e.charAt(l++)))>>2,r=(3&s)<<6|(c=a.indexOf(e.charAt(l++))),f[u++]=t,s!==64&&(f[u++]=n),c!==64&&(f[u++]=r);return f}},{"./support":30,"./utils":32}],2:[function(e,t,n){var r=e(`./external`),i=e(`./stream/DataWorker`),a=e(`./stream/Crc32Probe`),o=e(`./stream/DataLengthProbe`);function s(e,t,n,r,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=n,this.compression=r,this.compressedContent=i}s.prototype={getContentWorker:function(){var e=new i(r.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o(`data_length`)),t=this;return e.on(`end`,function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw Error(`Bug : uncompressed data size mismatch`)}),e},getCompressedWorker:function(){return new i(r.Promise.resolve(this.compressedContent)).withStreamInfo(`compressedSize`,this.compressedSize).withStreamInfo(`uncompressedSize`,this.uncompressedSize).withStreamInfo(`crc32`,this.crc32).withStreamInfo(`compression`,this.compression)}},s.createWorkerFrom=function(e,t,n){return e.pipe(new a).pipe(new o(`uncompressedSize`)).pipe(t.compressWorker(n)).pipe(new o(`compressedSize`)).withStreamInfo(`compression`,t)},t.exports=s},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,n){var r=e(`./stream/GenericWorker`);n.STORE={magic:`\0\0`,compressWorker:function(){return new r(`STORE compression`)},uncompressWorker:function(){return new r(`STORE decompression`)}},n.DEFLATE=e(`./flate`)},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,n){var r=e(`./utils`),i=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?3988292384^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t){return e!==void 0&&e.length?r.getTypeOf(e)===`string`?function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t.charCodeAt(s))];return-1^e}(0|t,e,e.length,0):function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,n){n.base64=!1,n.binary=!1,n.dir=!1,n.createFolders=!0,n.date=null,n.compression=null,n.compressionOptions=null,n.comment=null,n.unixPermissions=null,n.dosPermissions=null},{}],6:[function(e,t,n){var r=null;r=typeof Promise<`u`?Promise:e(`lie`),t.exports={Promise:r}},{lie:37}],7:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Uint32Array<`u`,i=e(`pako`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=r?`uint8array`:`array`;function c(e,t){o.call(this,`FlateWorker/`+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}n.magic=`\b\0`,a.inherits(c,o),c.prototype.processChunk=function(e){this.meta=e.meta,this._pako===null&&this._createPako(),this._pako.push(a.transformTo(s,e.data),!1)},c.prototype.flush=function(){o.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},c.prototype.cleanUp=function(){o.prototype.cleanUp.call(this),this._pako=null},c.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var e=this;this._pako.onData=function(t){e.push({data:t,meta:e.meta})}},n.compressWorker=function(e){return new c(`Deflate`,e)},n.uncompressWorker=function(){return new c(`Inflate`,{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,n){function r(e,t){var n,r=``;for(n=0;n<t;n++)r+=String.fromCharCode(255&e),e>>>=8;return r}function i(e,t,n,i,o,u){var d,f,p=e.file,m=e.compression,h=u!==s.utf8encode,g=a.transformTo(`string`,u(p.name)),_=a.transformTo(`string`,s.utf8encode(p.name)),v=p.comment,y=a.transformTo(`string`,u(v)),b=a.transformTo(`string`,s.utf8encode(v)),x=_.length!==p.name.length,S=b.length!==v.length,C=``,w=``,T=``,E=p.dir,D=p.date,O={crc32:0,compressedSize:0,uncompressedSize:0};t&&!n||(O.crc32=e.crc32,O.compressedSize=e.compressedSize,O.uncompressedSize=e.uncompressedSize);var k=0;t&&(k|=8),h||!x&&!S||(k|=2048);var A=0,j=0;E&&(A|=16),o===`UNIX`?(j=798,A|=function(e,t){var n=e;return e||(n=t?16893:33204),(65535&n)<<16}(p.unixPermissions,E)):(j=20,A|=function(e){return 63&(e||0)}(p.dosPermissions)),d=D.getUTCHours(),d<<=6,d|=D.getUTCMinutes(),d<<=5,d|=D.getUTCSeconds()/2,f=D.getUTCFullYear()-1980,f<<=4,f|=D.getUTCMonth()+1,f<<=5,f|=D.getUTCDate(),x&&(w=r(1,1)+r(c(g),4)+_,C+=`up`+r(w.length,2)+w),S&&(T=r(1,1)+r(c(y),4)+b,C+=`uc`+r(T.length,2)+T);var M=``;return M+=`
\0`,M+=r(k,2),M+=m.magic,M+=r(d,2),M+=r(f,2),M+=r(O.crc32,4),M+=r(O.compressedSize,4),M+=r(O.uncompressedSize,4),M+=r(g.length,2),M+=r(C.length,2),{fileRecord:l.LOCAL_FILE_HEADER+M+g+C,dirRecord:l.CENTRAL_FILE_HEADER+r(j,2)+M+r(y.length,2)+`\0\0\0\0`+r(A,4)+r(i,4)+g+C+y}}var a=e(`../utils`),o=e(`../stream/GenericWorker`),s=e(`../utf8`),c=e(`../crc32`),l=e(`../signature`);function u(e,t,n,r){o.call(this,`ZipFileWorker`),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=n,this.encodeFileName=r,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}a.inherits(u,o),u.prototype.push=function(e){var t=e.meta.percent||0,n=this.entriesCount,r=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,o.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:n?(t+100*(n-r-1))/n:100}}))},u.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var n=i(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:n.fileRecord,meta:{percent:0}})}else this.accumulate=!0},u.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,n=i(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(n.dirRecord),t)this.push({data:function(e){return l.DATA_DESCRIPTOR+r(e.crc32,4)+r(e.compressedSize,4)+r(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:n.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},u.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var n=this.bytesWritten-e,i=function(e,t,n,i,o){var s=a.transformTo(`string`,o(i));return l.CENTRAL_DIRECTORY_END+`\0\0\0\0`+r(e,2)+r(e,2)+r(t,4)+r(n,4)+r(s.length,2)+s}(this.dirRecords.length,n,e,this.zipComment,this.encodeFileName);this.push({data:i,meta:{percent:100}})},u.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},u.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on(`error`,function(e){t.error(e)}),this},u.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},u.prototype.error=function(e){var t=this._sources;if(!o.prototype.error.call(this,e))return!1;for(var n=0;n<t.length;n++)try{t[n].error(e)}catch{}return!0},u.prototype.lock=function(){o.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=u},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,n){var r=e(`../compressions`),i=e(`./ZipFileWorker`);n.generateWorker=function(e,t,n){var a=new i(t.streamFiles,n,t.platform,t.encodeFileName),o=0;try{e.forEach(function(e,n){o++;var i=function(e,t){var n=e||t,i=r[n];if(!i)throw Error(n+` is not a valid compression method !`);return i}(n.options.compression,t.compression),s=n.options.compressionOptions||t.compressionOptions||{},c=n.dir,l=n.date;n._compressWorker(i,s).withStreamInfo(`file`,{name:e,dir:c,date:l,comment:n.comment||``,unixPermissions:n.unixPermissions,dosPermissions:n.dosPermissions}).pipe(a)}),a.entriesCount=o}catch(e){a.error(e)}return a}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,n){function r(){if(!(this instanceof r))return new r;if(arguments.length)throw Error(`The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.`);this.files=Object.create(null),this.comment=null,this.root=``,this.clone=function(){var e=new r;for(var t in this)typeof this[t]!=`function`&&(e[t]=this[t]);return e}}(r.prototype=e(`./object`)).loadAsync=e(`./load`),r.support=e(`./support`),r.defaults=e(`./defaults`),r.version=`3.10.2`,r.loadAsync=function(e,t){return new r().loadAsync(e,t)},r.external=e(`./external`),t.exports=r},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,n){var r=e(`./utils`),i=e(`./external`),a=e(`./utf8`),o=e(`./zipEntries`),s=e(`./stream/Crc32Probe`),c=e(`./nodejsUtils`);function l(e){return new i.Promise(function(t,n){var r=e.decompressed.getContentWorker().pipe(new s);r.on(`error`,function(e){n(e)}).on(`end`,function(){r.streamInfo.crc32===e.decompressed.crc32?t():n(Error(`Corrupted zip : CRC32 mismatch`))}).resume()})}t.exports=function(e,t){var n=this;return t=r.extend(t||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:a.utf8decode}),c.isNode&&c.isStream(e)?i.Promise.reject(Error(`JSZip can't accept a stream when loading a zip file.`)):r.prepareContent(`the loaded zip file`,e,!0,t.optimizedBinaryString,t.base64).then(function(e){var n=new o(t);return n.load(e),n}).then(function(e){var n=[i.Promise.resolve(e)],r=e.files;if(t.checkCRC32)for(var a=0;a<r.length;a++)n.push(l(r[a]));return i.Promise.all(n)}).then(function(e){for(var i=e.shift(),a=i.files,o=0;o<a.length;o++){var s=a[o],c=s.fileNameStr,l=r.resolve(s.fileNameStr);n.file(l,s.decompressed,{binary:!0,optimizedBinaryString:!0,date:s.date,dir:s.dir,comment:s.fileCommentStr.length?s.fileCommentStr:null,unixPermissions:s.unixPermissions,dosPermissions:s.dosPermissions,createFolders:t.createFolders}),s.dir||(n.file(l).unsafeOriginalName=c)}return i.zipComment.length&&(n.comment=i.zipComment),n})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,n){var r=e(`../utils`),i=e(`../stream/GenericWorker`);function a(e,t){i.call(this,`Nodejs stream input adapter for `+e),this._upstreamEnded=!1,this._bindStream(t)}r.inherits(a,i),a.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on(`data`,function(e){t.push({data:e,meta:{percent:0}})}).on(`error`,function(e){t.isPaused?this.generatedError=e:t.error(e)}).on(`end`,function(){t.isPaused?t._upstreamEnded=!0:t.end()})},a.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=a},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,n){var r=e(`readable-stream`).Readable;function i(e,t,n){r.call(this,t),this._helper=e;var i=this;e.on(`data`,function(e,t){i.push(e)||i._helper.pause(),n&&n(t)}).on(`error`,function(e){i.emit(`error`,e)}).on(`end`,function(){i.push(null)})}e(`../utils`).inherits(i,r),i.prototype._read=function(){this._helper.resume()},t.exports=i},{"../utils":32,"readable-stream":16}],14:[function(e,t,n){t.exports={isNode:typeof Buffer<`u`,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if(typeof e==`number`)throw Error(`The "data" argument must not be a number`);return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&typeof e.on==`function`&&typeof e.pause==`function`&&typeof e.resume==`function`}}},{}],15:[function(e,t,n){function r(e,t,n){var r,i=a.getTypeOf(t),s=a.extend(n||{},c);s.date=s.date||new Date,s.compression!==null&&(s.compression=s.compression.toUpperCase()),typeof s.unixPermissions==`string`&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=h(e)),s.createFolders&&(r=m(e))&&g.call(this,r,!0);var d=i===`string`&&!1===s.binary&&!1===s.base64;n&&n.binary!==void 0||(s.binary=!d),(t instanceof l&&t.uncompressedSize===0||s.dir||!t||t.length===0)&&(s.base64=!1,s.binary=!0,t=``,s.compression=`STORE`,i=`string`);var _=null;_=t instanceof l||t instanceof o?t:f.isNode&&f.isStream(t)?new p(e,t):a.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var v=new u(e,_,s);this.files[e]=v}var i=e(`./utf8`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=e(`./stream/StreamHelper`),c=e(`./defaults`),l=e(`./compressedObject`),u=e(`./zipObject`),d=e(`./generate`),f=e(`./nodejsUtils`),p=e(`./nodejs/NodejsStreamInputAdapter`),m=function(e){e.slice(-1)===`/`&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf(`/`);return 0<t?e.substring(0,t):``},h=function(e){return e.slice(-1)!==`/`&&(e+=`/`),e},g=function(e,t){return t=t===void 0?c.createFolders:t,e=h(e),this.files[e]||r.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function _(e){return Object.prototype.toString.call(e)===`[object RegExp]`}t.exports={load:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},forEach:function(e){var t,n,r;for(t in this.files)r=this.files[t],(n=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(n,r)},filter:function(e){var t=[];return this.forEach(function(n,r){e(n,r)&&t.push(r)}),t},file:function(e,t,n){if(arguments.length!==1)return e=this.root+e,r.call(this,e,t,n),this;if(_(e)){var i=e;return this.filter(function(e,t){return!t.dir&&i.test(e)})}var a=this.files[this.root+e];return a&&!a.dir?a:null},folder:function(e){if(!e)return this;if(_(e))return this.filter(function(t,n){return n.dir&&e.test(t)});var t=this.root+e,n=g.call(this,t),r=this.clone();return r.root=n.name,r},remove:function(e){e=this.root+e;var t=this.files[e];if(t||=(e.slice(-1)!==`/`&&(e+=`/`),this.files[e]),t&&!t.dir)delete this.files[e];else for(var n=this.filter(function(t,n){return n.name.slice(0,e.length)===e}),r=0;r<n.length;r++)delete this.files[n[r].name];return this},generate:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},generateInternalStream:function(e){var t,n={};try{if((n=a.extend(e||{},{streamFiles:!1,compression:`STORE`,compressionOptions:null,type:``,platform:`DOS`,comment:null,mimeType:`application/zip`,encodeFileName:i.utf8encode})).type=n.type.toLowerCase(),n.compression=n.compression.toUpperCase(),n.type===`binarystring`&&(n.type=`string`),!n.type)throw Error(`No output type specified.`);a.checkSupport(n.type),n.platform!==`darwin`&&n.platform!==`freebsd`&&n.platform!==`linux`&&n.platform!==`sunos`||(n.platform=`UNIX`),n.platform===`win32`&&(n.platform=`DOS`);var r=n.comment||this.comment||``;t=d.generateWorker(this,n,r)}catch(e){(t=new o(`error`)).error(e)}return new s(t,n.type||`string`,n.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e||={}).type||(e.type=`nodebuffer`),this.generateInternalStream(e).toNodejsStream(t)}}},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,n){t.exports=e(`stream`)},{stream:void 0}],17:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.length-4;0<=a;--a)if(this.data[a]===t&&this.data[a+1]===n&&this.data[a+2]===r&&this.data[a+3]===i)return a-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.readData(4);return t===a[0]&&n===a[1]&&r===a[2]&&i===a[3]},i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,n){var r=e(`../utils`);function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw Error(`End of data reached (data length = `+this.length+`, asked index = `+e+`). Corrupted zip ?`)},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,n=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)n=(n<<8)+this.byteAt(t);return this.index+=e,n},readString:function(e){return r.transformTo(`string`,this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,n){var r=e(`./Uint8ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,n){var r=e(`./ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return new Uint8Array;var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,n){var r=e(`../utils`),i=e(`../support`),a=e(`./ArrayReader`),o=e(`./StringReader`),s=e(`./NodeBufferReader`),c=e(`./Uint8ArrayReader`);t.exports=function(e){var t=r.getTypeOf(e);return r.checkSupport(t),t!==`string`||i.uint8array?t===`nodebuffer`?new s(e):i.uint8array?new c(r.transformTo(`uint8array`,e)):new a(r.transformTo(`array`,e)):new o(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,n){n.LOCAL_FILE_HEADER=`PK`,n.CENTRAL_FILE_HEADER=`PK`,n.CENTRAL_DIRECTORY_END=`PK`,n.ZIP64_CENTRAL_DIRECTORY_LOCATOR=`PK\x07`,n.ZIP64_CENTRAL_DIRECTORY_END=`PK`,n.DATA_DESCRIPTOR=`PK\x07\b`},{}],24:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../utils`);function a(e){r.call(this,`ConvertWorker to `+e),this.destType=e}i.inherits(a,r),a.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=a},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../crc32`);function a(){r.call(this,`Crc32Probe`),this.withStreamInfo(`crc32`,0)}e(`../utils`).inherits(a,r),a.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=a},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataLengthProbe for `+e),this.propName=e,this.withStreamInfo(e,0)}r.inherits(a,i),a.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=a},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataWorker`);var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type=``,this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=r.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}r.inherits(a,i),a.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,r.delay(this._tickAndRepeat,[],this)),!0)},a.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(r.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},a.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case`string`:e=this.data.substring(this.index,t);break;case`uint8array`:e=this.data.subarray(this.index,t);break;case`array`:case`nodebuffer`:e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=a},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,n){function r(e){this.name=e||`default`,this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}r.prototype={push:function(e){this.emit(`data`,e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit(`end`),this.cleanUp(),this.isFinished=!0}catch(e){this.emit(`error`,e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit(`error`,e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var n=0;n<this._listeners[e].length;n++)this._listeners[e][n].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.end()}),e.on(`error`,function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e=`Worker `+this.name;return this.previous?this.previous+` -> `+e:e}},t.exports=r},{}],29:[function(e,t,n){var r=e(`../utils`),i=e(`./ConvertWorker`),a=e(`./GenericWorker`),o=e(`../base64`),s=e(`../support`),c=e(`../external`),l=null;if(s.nodestream)try{l=e(`../nodejs/NodejsStreamOutputAdapter`)}catch{}function u(e,t){return new c.Promise(function(n,i){var a=[],s=e._internalType,c=e._outputType,l=e._mimeType;e.on(`data`,function(e,n){a.push(e),t&&t(n)}).on(`error`,function(e){a=[],i(e)}).on(`end`,function(){try{n(function(e,t,n){switch(e){case`blob`:return r.newBlob(r.transformTo(`arraybuffer`,t),n);case`base64`:return o.encode(t);default:return r.transformTo(e,t)}}(c,function(e,t){var n,r=0,i=null,a=0;for(n=0;n<t.length;n++)a+=t[n].length;switch(e){case`string`:return t.join(``);case`array`:return Array.prototype.concat.apply([],t);case`uint8array`:for(i=new Uint8Array(a),n=0;n<t.length;n++)i.set(t[n],r),r+=t[n].length;return i;case`nodebuffer`:return Buffer.concat(t);default:throw Error(`concat : unsupported type '`+e+`'`)}}(s,a),l))}catch(e){i(e)}a=[]}).resume()})}function d(e,t,n){var o=t;switch(t){case`blob`:case`arraybuffer`:o=`uint8array`;break;case`base64`:o=`string`}try{this._internalType=o,this._outputType=t,this._mimeType=n,r.checkSupport(o),this._worker=e.pipe(new i(o)),e.lock()}catch(e){this._worker=new a(`error`),this._worker.error(e)}}d.prototype={accumulate:function(e){return u(this,e)},on:function(e,t){var n=this;return e===`data`?this._worker.on(e,function(e){t.call(n,e.data,e.meta)}):this._worker.on(e,function(){r.delay(t,arguments,n)}),this},resume:function(){return r.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(r.checkSupport(`nodestream`),this._outputType!==`nodebuffer`)throw Error(this._outputType+` is not supported by this method`);return new l(this,{objectMode:this._outputType!==`nodebuffer`},e)}},t.exports=d},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,n){if(n.base64=!0,n.array=!0,n.string=!0,n.arraybuffer=typeof ArrayBuffer<`u`&&typeof Uint8Array<`u`,n.nodebuffer=typeof Buffer<`u`,n.uint8array=typeof Uint8Array<`u`,typeof ArrayBuffer>`u`)n.blob=!1;else{var r=new ArrayBuffer(0);try{n.blob=new Blob([r],{type:`application/zip`}).size===0}catch{try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(r),n.blob=i.getBlob(`application/zip`).size===0}catch{n.blob=!1}}}try{n.nodestream=!!e(`readable-stream`).Readable}catch{n.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,n){for(var r=e(`./utils`),i=e(`./support`),a=e(`./nodejsUtils`),o=e(`./stream/GenericWorker`),s=Array(256),c=0;c<256;c++)s[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;s[254]=s[254]=1;function l(){o.call(this,`utf-8 decode`),this.leftOver=null}function u(){o.call(this,`utf-8 encode`)}n.utf8encode=function(e){return i.nodebuffer?a.newBufferFrom(e,`utf-8`):function(e){var t,n,r,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=i.uint8array?new Uint8Array(c):Array(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t}(e)},n.utf8decode=function(e){return i.nodebuffer?r.transformTo(`nodebuffer`,e).toString(`utf-8`):function(e){var t,n,i,a,o=e.length,c=Array(2*o);for(t=n=0;t<o;)if((i=e[t++])<128)c[n++]=i;else if(4<(a=s[i]))c[n++]=65533,t+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&t<o;)i=i<<6|63&e[t++],a--;1<a?c[n++]=65533:i<65536?c[n++]=i:(i-=65536,c[n++]=55296|i>>10&1023,c[n++]=56320|1023&i)}return c.length!==n&&(c.subarray?c=c.subarray(0,n):c.length=n),r.applyFromCharCode(c)}(e=r.transformTo(i.uint8array?`uint8array`:`array`,e))},r.inherits(l,o),l.prototype.processChunk=function(e){var t=r.transformTo(i.uint8array?`uint8array`:`array`,e.data);if(this.leftOver&&this.leftOver.length){if(i.uint8array){var a=t;(t=new Uint8Array(a.length+this.leftOver.length)).set(this.leftOver,0),t.set(a,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var o=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+s[e[n]]>t?n:t}(t),c=t;o!==t.length&&(i.uint8array?(c=t.subarray(0,o),this.leftOver=t.subarray(o,t.length)):(c=t.slice(0,o),this.leftOver=t.slice(o,t.length))),this.push({data:n.utf8decode(c),meta:e.meta})},l.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:n.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},n.Utf8DecodeWorker=l,r.inherits(u,o),u.prototype.processChunk=function(e){this.push({data:n.utf8encode(e.data),meta:e.meta})},n.Utf8EncodeWorker=u},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,n){var r=e(`./support`),i=e(`./base64`),a=e(`./nodejsUtils`),o=e(`./external`);function s(e){return e}function c(e,t){for(var n=0;n<e.length;++n)t[n]=255&e.charCodeAt(n);return t}e(`setimmediate`),n.newBlob=function(e,t){n.checkSupport(`blob`);try{return new Blob([e],{type:t})}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return r.append(e),r.getBlob(t)}catch{throw Error(`Bug : can't construct the Blob.`)}}};var l={stringifyByChunk:function(e,t,n){var r=[],i=0,a=e.length;if(a<=n)return String.fromCharCode.apply(null,e);for(;i<a;)t===`array`||t===`nodebuffer`?r.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+n,a)))):r.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+n,a)))),i+=n;return r.join(``)},stringifyByChar:function(e){for(var t=``,n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return t},applyCanBeUsed:{uint8array:function(){try{return r.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return r.nodebuffer&&String.fromCharCode.apply(null,a.allocBuffer(1)).length===1}catch{return!1}}()}};function u(e){var t=65536,r=n.getTypeOf(e),i=!0;if(r===`uint8array`?i=l.applyCanBeUsed.uint8array:r===`nodebuffer`&&(i=l.applyCanBeUsed.nodebuffer),i)for(;1<t;)try{return l.stringifyByChunk(e,r,t)}catch{t=Math.floor(t/2)}return l.stringifyByChar(e)}function d(e,t){for(var n=0;n<e.length;n++)t[n]=e[n];return t}n.applyFromCharCode=u;var f={};f.string={string:s,array:function(e){return c(e,Array(e.length))},arraybuffer:function(e){return f.string.uint8array(e).buffer},uint8array:function(e){return c(e,new Uint8Array(e.length))},nodebuffer:function(e){return c(e,a.allocBuffer(e.length))}},f.array={string:u,array:s,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(e)}},f.arraybuffer={string:function(e){return u(new Uint8Array(e))},array:function(e){return d(new Uint8Array(e),Array(e.byteLength))},arraybuffer:s,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(new Uint8Array(e))}},f.uint8array={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:s,nodebuffer:function(e){return a.newBufferFrom(e)}},f.nodebuffer={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return f.nodebuffer.uint8array(e).buffer},uint8array:function(e){return d(e,new Uint8Array(e.length))},nodebuffer:s},n.transformTo=function(e,t){return t||=``,e?(n.checkSupport(e),f[n.getTypeOf(t)][e](t)):t},n.resolve=function(e){for(var t=e.split(`/`),n=[],r=0;r<t.length;r++){var i=t[r];i===`.`||i===``&&r!==0&&r!==t.length-1||(i===`..`?n.pop():n.push(i))}return n.join(`/`)},n.getTypeOf=function(e){if(typeof e==`string`)return`string`;var t=Object.prototype.toString.call(e);return t===`[object Array]`?`array`:r.nodebuffer&&a.isBuffer(e)?`nodebuffer`:r.uint8array&&t===`[object Uint8Array]`?`uint8array`:r.arraybuffer&&t===`[object ArrayBuffer]`?`arraybuffer`:void 0},n.checkSupport=function(e){if(!r[e.toLowerCase()])throw Error(e+` is not supported by this platform`)},n.MAX_VALUE_16BITS=65535,n.MAX_VALUE_32BITS=-1,n.pretty=function(e){var t,n,r=``;for(n=0;n<(e||``).length;n++)r+=`\\x`+((t=e.charCodeAt(n))<16?`0`:``)+t.toString(16).toUpperCase();return r},n.delay=function(e,t,n){setImmediate(function(){e.apply(n||null,t||[])})},n.inherits=function(e,t){function n(){}n.prototype=t.prototype,e.prototype=new n},n.extend=function(){var e,t,n={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&n[t]===void 0&&(n[t]=arguments[e][t]);return n},n.prepareContent=function(e,t,a,s,l){return o.Promise.resolve(t).then(function(t){return r.blob&&(t instanceof Blob||[`[object File]`,`[object Blob]`].indexOf(Object.prototype.toString.call(t))!==-1)?Blob.prototype.arrayBuffer===void 0?typeof FileReader<`u`?new o.Promise(function(e,n){var r=new FileReader;r.onload=function(t){e(t.target.result)},r.onerror=function(e){n(e.target.error)},r.readAsArrayBuffer(t)}):o.Promise.reject(Error(e+` is a Blob, but we have no way of reading it.`)):t.arrayBuffer():t}).then(function(t){var u=n.getTypeOf(t);return u?(u===`arraybuffer`?t=n.transformTo(`uint8array`,t):u===`string`&&(l?t=i.decode(t):a&&!0!==s&&(t=function(e){return c(e,r.uint8array?new Uint8Array(e.length):Array(e.length))}(t))),t):o.Promise.reject(Error(`Can't read the data of '`+e+`'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?`))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./signature`),o=e(`./zipEntry`),s=e(`./support`);function c(e){this.files=[],this.loadOptions=e}c.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw Error(`Corrupted zip or bug: unexpected signature (`+i.pretty(t)+`, expected `+i.pretty(e)+`)`)}},isSignature:function(e,t){var n=this.reader.index;this.reader.setIndex(e);var r=this.reader.readString(4)===t;return this.reader.setIndex(n),r},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=s.uint8array?`uint8array`:`array`,n=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(n)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,n,r=this.zip64EndOfCentralSize-44;0<r;)e=this.reader.readInt(2),t=this.reader.readInt(4),n=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:n}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw Error(`Multi-volumes zip are not supported`)},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(a.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)(e=new o({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw Error(`Corrupted zip or bug: expected `+this.centralDirRecords+` records in central dir, got `+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);if(e<0)throw this.isSignature(0,a.LOCAL_FILE_HEADER)?Error(`Corrupted zip: can't find end of central directory`):Error(`Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html`);this.reader.setIndex(e);var t=e;if(this.checkSignature(a.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw Error(`Corrupted zip: can't find the ZIP64 end of central directory locator`);if(this.reader.setIndex(e),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,a.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw Error(`Corrupted zip: can't find the ZIP64 end of central directory`);this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var n=this.centralDirOffset+this.centralDirSize;this.zip64&&(n+=20,n+=12+this.zip64EndOfCentralSize);var r=t-n;if(0<r)this.isSignature(t,a.CENTRAL_FILE_HEADER)||(this.reader.zero=r);else if(r<0)throw Error(`Corrupted zip: missing `+Math.abs(r)+` bytes.`)},prepareReader:function(e){this.reader=r(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=c},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./compressedObject`),o=e(`./crc32`),s=e(`./utf8`),c=e(`./compressions`),l=e(`./support`);function u(e,t){this.options=e,this.loadOptions=t}u.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(e){var t,n;if(e.skip(22),this.fileNameLength=e.readInt(2),n=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(n),this.compressedSize===-1||this.uncompressedSize===-1)throw Error(`Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)`);if((t=function(e){for(var t in c)if(Object.prototype.hasOwnProperty.call(c,t)&&c[t].magic===e)return c[t];return null}(this.compressionMethod))===null)throw Error(`Corrupted zip : compression `+i.pretty(this.compressionMethod)+` unknown (inner file : `+i.transformTo(`string`,this.fileName)+`)`);this.decompressed=new a(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw Error(`Encrypted zip are not supported`);e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),e==0&&(this.dosPermissions=63&this.externalFileAttributes),e==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!==`/`||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=r(this.extraFields[1].value);this.uncompressedSize===i.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===i.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===i.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===i.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,n,r,i=e.index+this.extraFieldsLength;for(this.extraFields||={};e.index+4<i;)t=e.readInt(2),n=e.readInt(2),r=e.readData(n),this.extraFields[t]={id:t,length:n,value:r};e.setIndex(i)},handleUTF8:function(){var e=l.uint8array?`uint8array`:`array`;if(this.useUTF8())this.fileNameStr=s.utf8decode(this.fileName),this.fileCommentStr=s.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(t!==null)this.fileNameStr=t;else{var n=i.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(n)}var r=this.findExtraFieldUnicodeComment();if(r!==null)this.fileCommentStr=r;else{var a=i.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(a)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileName)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileComment)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null}},t.exports=u},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,n){function r(e,t,n){this.name=e,this.dir=n.dir,this.date=n.date,this.comment=n.comment,this.unixPermissions=n.unixPermissions,this.dosPermissions=n.dosPermissions,this._data=t,this._dataBinary=n.binary,this.options={compression:n.compression,compressionOptions:n.compressionOptions}}var i=e(`./stream/StreamHelper`),a=e(`./stream/DataWorker`),o=e(`./utf8`),s=e(`./compressedObject`),c=e(`./stream/GenericWorker`);r.prototype={internalStream:function(e){var t=null,n=`string`;try{if(!e)throw Error(`No output type specified.`);var r=(n=e.toLowerCase())===`string`||n===`text`;n!==`binarystring`&&n!==`text`||(n=`string`),t=this._decompressWorker();var a=!this._dataBinary;a&&!r&&(t=t.pipe(new o.Utf8EncodeWorker)),!a&&r&&(t=t.pipe(new o.Utf8DecodeWorker))}catch(e){(t=new c(`error`)).error(e)}return new i(t,n,``)},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||`nodebuffer`).toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof s&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var n=this._decompressWorker();return this._dataBinary||(n=n.pipe(new o.Utf8EncodeWorker)),s.createWorkerFrom(n,e,t)},_decompressWorker:function(){return this._data instanceof s?this._data.getContentWorker():this._data instanceof c?this._data:new a(this._data)}};for(var l=[`asText`,`asBinary`,`asNodeBuffer`,`asUint8Array`,`asArrayBuffer`],u=function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},d=0;d<l.length;d++)r.prototype[l[d]]=u;t.exports=r},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,t,n){(function(e){var n,r,i=e.MutationObserver||e.WebKitMutationObserver;if(i){var a=0,o=new i(u),s=e.document.createTextNode(``);o.observe(s,{characterData:!0}),n=function(){s.data=a=++a%2}}else if(e.setImmediate||e.MessageChannel===void 0)n=`document`in e&&`onreadystatechange`in e.document.createElement(`script`)?function(){var t=e.document.createElement(`script`);t.onreadystatechange=function(){u(),t.onreadystatechange=null,t.parentNode.removeChild(t),t=null},e.document.documentElement.appendChild(t)}:function(){setTimeout(u,0)};else{var c=new e.MessageChannel;c.port1.onmessage=u,n=function(){c.port2.postMessage(0)}}var l=[];function u(){var e,t;r=!0;for(var n=l.length;n;){for(t=l,l=[],e=-1;++e<n;)t[e]();n=l.length}r=!1}t.exports=function(e){l.push(e)!==1||r||n()}}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}],37:[function(e,t,n){var r=e(`immediate`);function i(){}var a={},o=[`REJECTED`],s=[`FULFILLED`],c=[`PENDING`];function l(e){if(typeof e!=`function`)throw TypeError(`resolver must be a function`);this.state=c,this.queue=[],this.outcome=void 0,e!==i&&p(this,e)}function u(e,t,n){this.promise=e,typeof t==`function`&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),typeof n==`function`&&(this.onRejected=n,this.callRejected=this.otherCallRejected)}function d(e,t,n){r(function(){var r;try{r=t(n)}catch(t){return a.reject(e,t)}r===e?a.reject(e,TypeError(`Cannot resolve promise with itself`)):a.resolve(e,r)})}function f(e){var t=e&&e.then;if(e&&(typeof e==`object`||typeof e==`function`)&&typeof t==`function`)return function(){t.apply(e,arguments)}}function p(e,t){var n=!1;function r(t){n||(n=!0,a.reject(e,t))}function i(t){n||(n=!0,a.resolve(e,t))}var o=m(function(){t(i,r)});o.status===`error`&&r(o.value)}function m(e,t){var n={};try{n.value=e(t),n.status=`success`}catch(e){n.status=`error`,n.value=e}return n}(t.exports=l).prototype.finally=function(e){if(typeof e!=`function`)return this;var t=this.constructor;return this.then(function(n){return t.resolve(e()).then(function(){return n})},function(n){return t.resolve(e()).then(function(){throw n})})},l.prototype.catch=function(e){return this.then(null,e)},l.prototype.then=function(e,t){if(typeof e!=`function`&&this.state===s||typeof t!=`function`&&this.state===o)return this;var n=new this.constructor(i);return this.state===c?this.queue.push(new u(n,e,t)):d(n,this.state===s?e:t,this.outcome),n},u.prototype.callFulfilled=function(e){a.resolve(this.promise,e)},u.prototype.otherCallFulfilled=function(e){d(this.promise,this.onFulfilled,e)},u.prototype.callRejected=function(e){a.reject(this.promise,e)},u.prototype.otherCallRejected=function(e){d(this.promise,this.onRejected,e)},a.resolve=function(e,t){var n=m(f,t);if(n.status===`error`)return a.reject(e,n.value);var r=n.value;if(r)p(e,r);else{e.state=s,e.outcome=t;for(var i=-1,o=e.queue.length;++i<o;)e.queue[i].callFulfilled(t)}return e},a.reject=function(e,t){e.state=o,e.outcome=t;for(var n=-1,r=e.queue.length;++n<r;)e.queue[n].callRejected(t);return e},l.resolve=function(e){return e instanceof this?e:a.resolve(new this(i),e)},l.reject=function(e){var t=new this(i);return a.reject(t,e)},l.all=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=Array(n),s=0,c=-1,l=new this(i);++c<n;)u(e[c],c);return l;function u(e,i){t.resolve(e).then(function(e){o[i]=e,++s!==n||r||(r=!0,a.resolve(l,o))},function(e){r||(r=!0,a.reject(l,e))})}},l.race=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=-1,s=new this(i);++o<n;)c=e[o],t.resolve(c).then(function(e){r||(r=!0,a.resolve(s,e))},function(e){r||(r=!0,a.reject(s,e))});var c;return s}},{immediate:36}],38:[function(e,t,n){var r={};(0,e(`./lib/utils/common`).assign)(r,e(`./lib/deflate`),e(`./lib/inflate`),e(`./lib/zlib/constants`)),t.exports=r},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,n){var r=e(`./zlib/deflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/messages`),s=e(`./zlib/zstream`),c=Object.prototype.toString,l=0,u=-1,d=0,f=8;function p(e){if(!(this instanceof p))return new p(e);this.options=i.assign({level:u,method:f,chunkSize:16384,windowBits:15,memLevel:8,strategy:d,to:``},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var n=r.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(n!==l)throw Error(o[n]);if(t.header&&r.deflateSetHeader(this.strm,t.header),t.dictionary){var m;if(m=typeof t.dictionary==`string`?a.string2buf(t.dictionary):c.call(t.dictionary)===`[object ArrayBuffer]`?new Uint8Array(t.dictionary):t.dictionary,(n=r.deflateSetDictionary(this.strm,m))!==l)throw Error(o[n]);this._dict_set=!0}}function m(e,t){var n=new p(t);if(n.push(e,!0),n.err)throw n.msg||o[n.err];return n.result}p.prototype.push=function(e,t){var n,o,s=this.strm,u=this.options.chunkSize;if(this.ended)return!1;o=t===~~t?t:!0===t?4:0,s.input=typeof e==`string`?a.string2buf(e):c.call(e)===`[object ArrayBuffer]`?new Uint8Array(e):e,s.next_in=0,s.avail_in=s.input.length;do{if(s.avail_out===0&&(s.output=new i.Buf8(u),s.next_out=0,s.avail_out=u),(n=r.deflate(s,o))!==1&&n!==l)return this.onEnd(n),!(this.ended=!0);s.avail_out!==0&&(s.avail_in!==0||o!==4&&o!==2)||(this.options.to===`string`?this.onData(a.buf2binstring(i.shrinkBuf(s.output,s.next_out))):this.onData(i.shrinkBuf(s.output,s.next_out)))}while((0<s.avail_in||s.avail_out===0)&&n!==1);return o===4?(n=r.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===l):o!==2||(this.onEnd(l),!(s.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&(this.result=this.options.to===`string`?this.chunks.join(``):i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Deflate=p,n.deflate=m,n.deflateRaw=function(e,t){return(t||={}).raw=!0,m(e,t)},n.gzip=function(e,t){return(t||={}).gzip=!0,m(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,n){var r=e(`./zlib/inflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/constants`),s=e(`./zlib/messages`),c=e(`./zlib/zstream`),l=e(`./zlib/gzheader`),u=Object.prototype.toString;function d(e){if(!(this instanceof d))return new d(e);this.options=i.assign({chunkSize:16384,windowBits:0,to:``},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,t.windowBits===0&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&!(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var n=r.inflateInit2(this.strm,t.windowBits);if(n!==o.Z_OK)throw Error(s[n]);this.header=new l,r.inflateGetHeader(this.strm,this.header)}function f(e,t){var n=new d(t);if(n.push(e,!0),n.err)throw n.msg||s[n.err];return n.result}d.prototype.push=function(e,t){var n,s,c,l,d,f,p=this.strm,m=this.options.chunkSize,h=this.options.dictionary,g=!1;if(this.ended)return!1;s=t===~~t?t:!0===t?o.Z_FINISH:o.Z_NO_FLUSH,p.input=typeof e==`string`?a.binstring2buf(e):u.call(e)===`[object ArrayBuffer]`?new Uint8Array(e):e,p.next_in=0,p.avail_in=p.input.length;do{if(p.avail_out===0&&(p.output=new i.Buf8(m),p.next_out=0,p.avail_out=m),(n=r.inflate(p,o.Z_NO_FLUSH))===o.Z_NEED_DICT&&h&&(f=typeof h==`string`?a.string2buf(h):u.call(h)===`[object ArrayBuffer]`?new Uint8Array(h):h,n=r.inflateSetDictionary(this.strm,f)),n===o.Z_BUF_ERROR&&!0===g&&(n=o.Z_OK,g=!1),n!==o.Z_STREAM_END&&n!==o.Z_OK)return this.onEnd(n),!(this.ended=!0);p.next_out&&(p.avail_out!==0&&n!==o.Z_STREAM_END&&(p.avail_in!==0||s!==o.Z_FINISH&&s!==o.Z_SYNC_FLUSH)||(this.options.to===`string`?(c=a.utf8border(p.output,p.next_out),l=p.next_out-c,d=a.buf2string(p.output,c),p.next_out=l,p.avail_out=m-l,l&&i.arraySet(p.output,p.output,c,l,0),this.onData(d)):this.onData(i.shrinkBuf(p.output,p.next_out)))),p.avail_in===0&&p.avail_out===0&&(g=!0)}while((0<p.avail_in||p.avail_out===0)&&n!==o.Z_STREAM_END);return n===o.Z_STREAM_END&&(s=o.Z_FINISH),s===o.Z_FINISH?(n=r.inflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===o.Z_OK):s!==o.Z_SYNC_FLUSH||(this.onEnd(o.Z_OK),!(p.avail_out=0))},d.prototype.onData=function(e){this.chunks.push(e)},d.prototype.onEnd=function(e){e===o.Z_OK&&(this.result=this.options.to===`string`?this.chunks.join(``):i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Inflate=d,n.inflate=f,n.inflateRaw=function(e,t){return(t||={}).raw=!0,f(e,t)},n.ungzip=f},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Int32Array<`u`;n.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var n=t.shift();if(n){if(typeof n!=`object`)throw TypeError(n+`must be non-object`);for(var r in n)n.hasOwnProperty(r)&&(e[r]=n[r])}}return e},n.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,n,r,i){if(t.subarray&&e.subarray)e.set(t.subarray(n,n+r),i);else for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){var t,n,r,i,a,o;for(t=r=0,n=e.length;t<n;t++)r+=e[t].length;for(o=new Uint8Array(r),t=i=0,n=e.length;t<n;t++)a=e[t],o.set(a,i),i+=a.length;return o}},a={arraySet:function(e,t,n,r,i){for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){return[].concat.apply([],e)}};n.setTyped=function(e){e?(n.Buf8=Uint8Array,n.Buf16=Uint16Array,n.Buf32=Int32Array,n.assign(n,i)):(n.Buf8=Array,n.Buf16=Array,n.Buf32=Array,n.assign(n,a))},n.setTyped(r)},{}],42:[function(e,t,n){var r=e(`./common`),i=!0,a=!0;try{String.fromCharCode.apply(null,[0])}catch{i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{a=!1}for(var o=new r.Buf8(256),s=0;s<256;s++)o[s]=252<=s?6:248<=s?5:240<=s?4:224<=s?3:192<=s?2:1;function c(e,t){if(t<65537&&(e.subarray&&a||!e.subarray&&i))return String.fromCharCode.apply(null,r.shrinkBuf(e,t));for(var n=``,o=0;o<t;o++)n+=String.fromCharCode(e[o]);return n}o[254]=o[254]=1,n.string2buf=function(e){var t,n,i,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=new r.Buf8(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t},n.buf2binstring=function(e){return c(e,e.length)},n.binstring2buf=function(e){for(var t=new r.Buf8(e.length),n=0,i=t.length;n<i;n++)t[n]=e.charCodeAt(n);return t},n.buf2string=function(e,t){var n,r,i,a,s=t||e.length,l=Array(2*s);for(n=r=0;n<s;)if((i=e[n++])<128)l[r++]=i;else if(4<(a=o[i]))l[r++]=65533,n+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&n<s;)i=i<<6|63&e[n++],a--;1<a?l[r++]=65533:i<65536?l[r++]=i:(i-=65536,l[r++]=55296|i>>10&1023,l[r++]=56320|1023&i)}return c(l,r)},n.utf8border=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+o[e[n]]>t?n:t}},{"./common":41}],43:[function(e,t,n){t.exports=function(e,t,n,r){for(var i=65535&e|0,a=e>>>16&65535|0,o=0;n!==0;){for(n-=o=2e3<n?2e3:n;a=a+(i=i+t[r++]|0)|0,--o;);i%=65521,a%=65521}return i|a<<16|0}},{}],44:[function(e,t,n){t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,n){var r=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?3988292384^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t,n,i){var a=r,o=i+n;e^=-1;for(var s=i;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}},{}],46:[function(e,t,n){var r,i=e(`../utils/common`),a=e(`./trees`),o=e(`./adler32`),s=e(`./crc32`),c=e(`./messages`),l=0,u=4,d=0,f=-2,p=-1,m=4,h=2,g=8,_=9,v=286,y=30,b=19,x=2*v+1,S=15,C=3,w=258,T=w+C+1,E=42,D=113,O=1,k=2,A=3,j=4;function M(e,t){return e.msg=c[t],t}function N(e){return(e<<1)-(4<e?9:0)}function P(e){for(var t=e.length;0<=--t;)e[t]=0}function F(e){var t=e.state,n=t.pending;n>e.avail_out&&(n=e.avail_out),n!==0&&(i.arraySet(e.output,t.pending_buf,t.pending_out,n,e.next_out),e.next_out+=n,t.pending_out+=n,e.total_out+=n,e.avail_out-=n,t.pending-=n,t.pending===0&&(t.pending_out=0))}function I(e,t){a._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,F(e.strm)}function L(e,t){e.pending_buf[e.pending++]=t}function R(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function z(e,t){var n,r,i=e.max_chain_length,a=e.strstart,o=e.prev_length,s=e.nice_match,c=e.strstart>e.w_size-T?e.strstart-(e.w_size-T):0,l=e.window,u=e.w_mask,d=e.prev,f=e.strstart+w,p=l[a+o-1],m=l[a+o];e.prev_length>=e.good_match&&(i>>=2),s>e.lookahead&&(s=e.lookahead);do if(l[(n=t)+o]===m&&l[n+o-1]===p&&l[n]===l[a]&&l[++n]===l[a+1]){a+=2,n++;do;while(l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&a<f);if(r=w-(f-a),a=f-w,o<r){if(e.match_start=t,s<=(o=r))break;p=l[a+o-1],m=l[a+o]}}while((t=d[t&u])>c&&--i!=0);return o<=e.lookahead?o:e.lookahead}function B(e){var t,n,r,a,c,l,u,d,f,p,m=e.w_size;do{if(a=e.window_size-e.lookahead-e.strstart,e.strstart>=m+(m-T)){for(i.arraySet(e.window,e.window,m,m,0),e.match_start-=m,e.strstart-=m,e.block_start-=m,t=n=e.hash_size;r=e.head[--t],e.head[t]=m<=r?r-m:0,--n;);for(t=n=m;r=e.prev[--t],e.prev[t]=m<=r?r-m:0,--n;);a+=m}if(e.strm.avail_in===0)break;if(l=e.strm,u=e.window,d=e.strstart+e.lookahead,f=a,p=void 0,p=l.avail_in,f<p&&(p=f),n=p===0?0:(l.avail_in-=p,i.arraySet(u,l.input,l.next_in,p,d),l.state.wrap===1?l.adler=o(l.adler,u,p,d):l.state.wrap===2&&(l.adler=s(l.adler,u,p,d)),l.next_in+=p,l.total_in+=p,p),e.lookahead+=n,e.lookahead+e.insert>=C)for(c=e.strstart-e.insert,e.ins_h=e.window[c],e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+C-1])&e.hash_mask,e.prev[c&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=c,c++,e.insert--,!(e.lookahead+e.insert<C)););}while(e.lookahead<T&&e.strm.avail_in!==0)}function V(e,t){for(var n,r;;){if(e.lookahead<T){if(B(e),e.lookahead<T&&t===l)return O;if(e.lookahead===0)break}if(n=0,e.lookahead>=C&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),n!==0&&e.strstart-n<=e.w_size-T&&(e.match_length=z(e,n)),e.match_length>=C){if(r=a._tr_tally(e,e.strstart-e.match_start,e.match_length-C),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=C){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,--e.match_length!=0;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask}else r=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(r&&(I(e,!1),e.strm.avail_out===0))return O}return e.insert=e.strstart<C-1?e.strstart:C-1,t===u?(I(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(I(e,!1),e.strm.avail_out===0)?O:k}function H(e,t){for(var n,r,i;;){if(e.lookahead<T){if(B(e),e.lookahead<T&&t===l)return O;if(e.lookahead===0)break}if(n=0,e.lookahead>=C&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=C-1,n!==0&&e.prev_length<e.max_lazy_match&&e.strstart-n<=e.w_size-T&&(e.match_length=z(e,n),e.match_length<=5&&(e.strategy===1||e.match_length===C&&4096<e.strstart-e.match_start)&&(e.match_length=C-1)),e.prev_length>=C&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-C,r=a._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-C),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+C-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),--e.prev_length!=0;);if(e.match_available=0,e.match_length=C-1,e.strstart++,r&&(I(e,!1),e.strm.avail_out===0))return O}else if(e.match_available){if((r=a._tr_tally(e,0,e.window[e.strstart-1]))&&I(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return O}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&=(r=a._tr_tally(e,0,e.window[e.strstart-1]),0),e.insert=e.strstart<C-1?e.strstart:C-1,t===u?(I(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(I(e,!1),e.strm.avail_out===0)?O:k}function U(e,t,n,r,i){this.good_length=e,this.max_lazy=t,this.nice_length=n,this.max_chain=r,this.func=i}function W(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=g,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new i.Buf16(2*x),this.dyn_dtree=new i.Buf16(2*(2*y+1)),this.bl_tree=new i.Buf16(2*(2*b+1)),P(this.dyn_ltree),P(this.dyn_dtree),P(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new i.Buf16(S+1),this.heap=new i.Buf16(2*v+1),P(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new i.Buf16(2*v+1),P(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function G(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=h,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?E:D,e.adler=t.wrap===2?0:1,t.last_flush=l,a._tr_init(t),d):M(e,f)}function K(e){var t=G(e);return t===d&&function(e){e.window_size=2*e.w_size,P(e.head),e.max_lazy_match=r[e.level].max_lazy,e.good_match=r[e.level].good_length,e.nice_match=r[e.level].nice_length,e.max_chain_length=r[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=C-1,e.match_available=0,e.ins_h=0}(e.state),t}function q(e,t,n,r,a,o){if(!e)return f;var s=1;if(t===p&&(t=6),r<0?(s=0,r=-r):15<r&&(s=2,r-=16),a<1||_<a||n!==g||r<8||15<r||t<0||9<t||o<0||m<o)return M(e,f);r===8&&(r=9);var c=new W;return(e.state=c).strm=e,c.wrap=s,c.gzhead=null,c.w_bits=r,c.w_size=1<<c.w_bits,c.w_mask=c.w_size-1,c.hash_bits=a+7,c.hash_size=1<<c.hash_bits,c.hash_mask=c.hash_size-1,c.hash_shift=~~((c.hash_bits+C-1)/C),c.window=new i.Buf8(2*c.w_size),c.head=new i.Buf16(c.hash_size),c.prev=new i.Buf16(c.w_size),c.lit_bufsize=1<<a+6,c.pending_buf_size=4*c.lit_bufsize,c.pending_buf=new i.Buf8(c.pending_buf_size),c.d_buf=1*c.lit_bufsize,c.l_buf=3*c.lit_bufsize,c.level=t,c.strategy=o,c.method=n,K(e)}r=[new U(0,0,0,0,function(e,t){var n=65535;for(n>e.pending_buf_size-5&&(n=e.pending_buf_size-5);;){if(e.lookahead<=1){if(B(e),e.lookahead===0&&t===l)return O;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var r=e.block_start+n;if((e.strstart===0||e.strstart>=r)&&(e.lookahead=e.strstart-r,e.strstart=r,I(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-T&&(I(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(I(e,!0),e.strm.avail_out===0?A:j):(e.strstart>e.block_start&&(I(e,!1),e.strm.avail_out),O)}),new U(4,4,8,4,V),new U(4,5,16,8,V),new U(4,6,32,32,V),new U(4,4,16,16,H),new U(8,16,32,32,H),new U(8,16,128,128,H),new U(8,32,128,256,H),new U(32,128,258,1024,H),new U(32,258,258,4096,H)],n.deflateInit=function(e,t){return q(e,t,g,15,8,0)},n.deflateInit2=q,n.deflateReset=K,n.deflateResetKeep=G,n.deflateSetHeader=function(e,t){return e&&e.state&&e.state.wrap===2?(e.state.gzhead=t,d):f},n.deflate=function(e,t){var n,i,o,c;if(!e||!e.state||5<t||t<0)return e?M(e,f):f;if(i=e.state,!e.output||!e.input&&e.avail_in!==0||i.status===666&&t!==u)return M(e,e.avail_out===0?-5:f);if(i.strm=e,n=i.last_flush,i.last_flush=t,i.status===E){if(i.wrap===2)e.adler=0,L(i,31),L(i,139),L(i,8),i.gzhead?(L(i,+!!i.gzhead.text+(i.gzhead.hcrc?2:0)+(i.gzhead.extra?4:0)+(i.gzhead.name?8:0)+(i.gzhead.comment?16:0)),L(i,255&i.gzhead.time),L(i,i.gzhead.time>>8&255),L(i,i.gzhead.time>>16&255),L(i,i.gzhead.time>>24&255),L(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),L(i,255&i.gzhead.os),i.gzhead.extra&&i.gzhead.extra.length&&(L(i,255&i.gzhead.extra.length),L(i,i.gzhead.extra.length>>8&255)),i.gzhead.hcrc&&(e.adler=s(e.adler,i.pending_buf,i.pending,0)),i.gzindex=0,i.status=69):(L(i,0),L(i,0),L(i,0),L(i,0),L(i,0),L(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),L(i,3),i.status=D);else{var p=g+(i.w_bits-8<<4)<<8;p|=(2<=i.strategy||i.level<2?0:i.level<6?1:i.level===6?2:3)<<6,i.strstart!==0&&(p|=32),p+=31-p%31,i.status=D,R(i,p),i.strstart!==0&&(R(i,e.adler>>>16),R(i,65535&e.adler)),e.adler=1}}if(i.status===69){if(i.gzhead.extra){for(o=i.pending;i.gzindex<(65535&i.gzhead.extra.length)&&(i.pending!==i.pending_buf_size||(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),F(e),o=i.pending,i.pending!==i.pending_buf_size));)L(i,255&i.gzhead.extra[i.gzindex]),i.gzindex++;i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),i.gzindex===i.gzhead.extra.length&&(i.gzindex=0,i.status=73)}else i.status=73}if(i.status===73){if(i.gzhead.name){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),F(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.name.length?255&i.gzhead.name.charCodeAt(i.gzindex++):0,L(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.gzindex=0,i.status=91)}else i.status=91}if(i.status===91){if(i.gzhead.comment){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),F(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.comment.length?255&i.gzhead.comment.charCodeAt(i.gzindex++):0,L(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.status=103)}else i.status=103}if(i.status===103&&(i.gzhead.hcrc?(i.pending+2>i.pending_buf_size&&F(e),i.pending+2<=i.pending_buf_size&&(L(i,255&e.adler),L(i,e.adler>>8&255),e.adler=0,i.status=D)):i.status=D),i.pending!==0){if(F(e),e.avail_out===0)return i.last_flush=-1,d}else if(e.avail_in===0&&N(t)<=N(n)&&t!==u)return M(e,-5);if(i.status===666&&e.avail_in!==0)return M(e,-5);if(e.avail_in!==0||i.lookahead!==0||t!==l&&i.status!==666){var m=i.strategy===2?function(e,t){for(var n;;){if(e.lookahead===0&&(B(e),e.lookahead===0)){if(t===l)return O;break}if(e.match_length=0,n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,n&&(I(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(I(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(I(e,!1),e.strm.avail_out===0)?O:k}(i,t):i.strategy===3?function(e,t){for(var n,r,i,o,s=e.window;;){if(e.lookahead<=w){if(B(e),e.lookahead<=w&&t===l)return O;if(e.lookahead===0)break}if(e.match_length=0,e.lookahead>=C&&0<e.strstart&&(r=s[i=e.strstart-1])===s[++i]&&r===s[++i]&&r===s[++i]){o=e.strstart+w;do;while(r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&i<o);e.match_length=w-(o-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=C?(n=a._tr_tally(e,1,e.match_length-C),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),n&&(I(e,!1),e.strm.avail_out===0))return O}return e.insert=0,t===u?(I(e,!0),e.strm.avail_out===0?A:j):e.last_lit&&(I(e,!1),e.strm.avail_out===0)?O:k}(i,t):r[i.level].func(i,t);if(m!==A&&m!==j||(i.status=666),m===O||m===A)return e.avail_out===0&&(i.last_flush=-1),d;if(m===k&&(t===1?a._tr_align(i):t!==5&&(a._tr_stored_block(i,0,0,!1),t===3&&(P(i.head),i.lookahead===0&&(i.strstart=0,i.block_start=0,i.insert=0))),F(e),e.avail_out===0))return i.last_flush=-1,d}return t===u?i.wrap<=0?1:(i.wrap===2?(L(i,255&e.adler),L(i,e.adler>>8&255),L(i,e.adler>>16&255),L(i,e.adler>>24&255),L(i,255&e.total_in),L(i,e.total_in>>8&255),L(i,e.total_in>>16&255),L(i,e.total_in>>24&255)):(R(i,e.adler>>>16),R(i,65535&e.adler)),F(e),0<i.wrap&&(i.wrap=-i.wrap),i.pending===0?1:d):d},n.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==E&&t!==69&&t!==73&&t!==91&&t!==103&&t!==D&&t!==666?M(e,f):(e.state=null,t===D?M(e,-3):d):f},n.deflateSetDictionary=function(e,t){var n,r,a,s,c,l,u,p,m=t.length;if(!e||!e.state||(s=(n=e.state).wrap)===2||s===1&&n.status!==E||n.lookahead)return f;for(s===1&&(e.adler=o(e.adler,t,m,0)),n.wrap=0,m>=n.w_size&&(s===0&&(P(n.head),n.strstart=0,n.block_start=0,n.insert=0),p=new i.Buf8(n.w_size),i.arraySet(p,t,m-n.w_size,n.w_size,0),t=p,m=n.w_size),c=e.avail_in,l=e.next_in,u=e.input,e.avail_in=m,e.next_in=0,e.input=t,B(n);n.lookahead>=C;){for(r=n.strstart,a=n.lookahead-(C-1);n.ins_h=(n.ins_h<<n.hash_shift^n.window[r+C-1])&n.hash_mask,n.prev[r&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=r,r++,--a;);n.strstart=r,n.lookahead=C-1,B(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=C-1,n.match_available=0,e.next_in=l,e.input=u,e.avail_in=c,n.wrap=s,d},n.deflateInfo=`pako deflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,n){t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name=``,this.comment=``,this.hcrc=0,this.done=!1}},{}],48:[function(e,t,n){t.exports=function(e,t){var n=e.state,r=e.next_in,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T=e.input,E;i=r+(e.avail_in-5),a=e.next_out,E=e.output,o=a-(t-e.avail_out),s=a+(e.avail_out-257),c=n.dmax,l=n.wsize,u=n.whave,d=n.wnext,f=n.window,p=n.hold,m=n.bits,h=n.lencode,g=n.distcode,_=(1<<n.lenbits)-1,v=(1<<n.distbits)-1;e:do{m<15&&(p+=T[r++]<<m,m+=8,p+=T[r++]<<m,m+=8),y=h[p&_];t:for(;;){if(p>>>=b=y>>>24,m-=b,(b=y>>>16&255)==0)E[a++]=65535&y;else{if(!(16&b)){if(!(64&b)){y=h[(65535&y)+(p&(1<<b)-1)];continue t}if(32&b){n.mode=12;break e}e.msg=`invalid literal/length code`,n.mode=30;break e}x=65535&y,(b&=15)&&(m<b&&(p+=T[r++]<<m,m+=8),x+=p&(1<<b)-1,p>>>=b,m-=b),m<15&&(p+=T[r++]<<m,m+=8,p+=T[r++]<<m,m+=8),y=g[p&v];r:for(;;){if(p>>>=b=y>>>24,m-=b,!(16&(b=y>>>16&255))){if(!(64&b)){y=g[(65535&y)+(p&(1<<b)-1)];continue r}e.msg=`invalid distance code`,n.mode=30;break e}if(S=65535&y,m<(b&=15)&&(p+=T[r++]<<m,(m+=8)<b&&(p+=T[r++]<<m,m+=8)),c<(S+=p&(1<<b)-1)){e.msg=`invalid distance too far back`,n.mode=30;break e}if(p>>>=b,m-=b,(b=a-o)<S){if(u<(b=S-b)&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break e}if(w=f,(C=0)===d){if(C+=l-b,b<x){for(x-=b;E[a++]=f[C++],--b;);C=a-S,w=E}}else if(d<b){if(C+=l+d-b,(b-=d)<x){for(x-=b;E[a++]=f[C++],--b;);if(C=0,d<x){for(x-=b=d;E[a++]=f[C++],--b;);C=a-S,w=E}}}else if(C+=d-b,b<x){for(x-=b;E[a++]=f[C++],--b;);C=a-S,w=E}for(;2<x;)E[a++]=w[C++],E[a++]=w[C++],E[a++]=w[C++],x-=3;x&&(E[a++]=w[C++],1<x&&(E[a++]=w[C++]))}else{for(C=a-S;E[a++]=E[C++],E[a++]=E[C++],E[a++]=E[C++],2<(x-=3););x&&(E[a++]=E[C++],1<x&&(E[a++]=E[C++]))}break}}break}}while(r<i&&a<s);r-=x=m>>3,p&=(1<<(m-=x<<3))-1,e.next_in=r,e.next_out=a,e.avail_in=r<i?i-r+5:5-(r-i),e.avail_out=a<s?s-a+257:257-(a-s),n.hold=p,n.bits=m}},{}],49:[function(e,t,n){var r=e(`../utils/common`),i=e(`./adler32`),a=e(`./crc32`),o=e(`./inffast`),s=e(`./inftrees`),c=1,l=2,u=0,d=-2,f=1,p=852,m=592;function h(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function g(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new r.Buf16(320),this.work=new r.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function _(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg=``,t.wrap&&(e.adler=1&t.wrap),t.mode=f,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new r.Buf32(p),t.distcode=t.distdyn=new r.Buf32(m),t.sane=1,t.back=-1,u):d}function v(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,_(e)):d}function y(e,t){var n,r;return e&&e.state?(r=e.state,t<0?(n=0,t=-t):(n=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?d:(r.window!==null&&r.wbits!==t&&(r.window=null),r.wrap=n,r.wbits=t,v(e))):d}function b(e,t){var n,r;return e?(r=new g,(e.state=r).window=null,(n=y(e,t))!==u&&(e.state=null),n):d}var x,S,C=!0;function w(e){if(C){var t;for(x=new r.Buf32(512),S=new r.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(s(c,e.lens,0,288,x,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;s(l,e.lens,0,32,S,0,e.work,{bits:5}),C=!1}e.lencode=x,e.lenbits=9,e.distcode=S,e.distbits=5}function T(e,t,n,i){var a,o=e.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new r.Buf8(o.wsize)),i>=o.wsize?(r.arraySet(o.window,t,n-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i<(a=o.wsize-o.wnext)&&(a=i),r.arraySet(o.window,t,n-i,a,o.wnext),(i-=a)?(r.arraySet(o.window,t,n-i,i,0),o.wnext=i,o.whave=o.wsize):(o.wnext+=a,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=a))),0}n.inflateReset=v,n.inflateReset2=y,n.inflateResetKeep=_,n.inflateInit=function(e){return b(e,15)},n.inflateInit2=b,n.inflate=function(e,t){var n,p,m,g,_,v,y,b,x,S,C,E,D,O,k,A,j,M,N,P,F,I,L,R,z=0,B=new r.Buf8(4),V=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&e.avail_in!==0)return d;(n=e.state).mode===12&&(n.mode=13),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,S=v,C=y,I=u;e:for(;;)switch(n.mode){case f:if(n.wrap===0){n.mode=13;break}for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(2&n.wrap&&b===35615){B[n.check=0]=255&b,B[1]=b>>>8&255,n.check=a(n.check,B,2,0),x=b=0,n.mode=2;break}if(n.flags=0,n.head&&(n.head.done=!1),!(1&n.wrap)||(((255&b)<<8)+(b>>8))%31){e.msg=`incorrect header check`,n.mode=30;break}if((15&b)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(x-=4,F=8+(15&(b>>>=4)),n.wbits===0)n.wbits=F;else if(F>n.wbits){e.msg=`invalid window size`,n.mode=30;break}n.dmax=1<<F,e.adler=n.check=1,n.mode=512&b?10:12,x=b=0;break;case 2:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.flags=b,(255&n.flags)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(57344&n.flags){e.msg=`unknown header flags set`,n.mode=30;break}n.head&&(n.head.text=b>>8&1),512&n.flags&&(B[0]=255&b,B[1]=b>>>8&255,n.check=a(n.check,B,2,0)),x=b=0,n.mode=3;case 3:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.time=b),512&n.flags&&(B[0]=255&b,B[1]=b>>>8&255,B[2]=b>>>16&255,B[3]=b>>>24&255,n.check=a(n.check,B,4,0)),x=b=0,n.mode=4;case 4:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.xflags=255&b,n.head.os=b>>8),512&n.flags&&(B[0]=255&b,B[1]=b>>>8&255,n.check=a(n.check,B,2,0)),x=b=0,n.mode=5;case 5:if(1024&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length=b,n.head&&(n.head.extra_len=b),512&n.flags&&(B[0]=255&b,B[1]=b>>>8&255,n.check=a(n.check,B,2,0)),x=b=0}else n.head&&(n.head.extra=null);n.mode=6;case 6:if(1024&n.flags&&(v<(E=n.length)&&(E=v),E&&(n.head&&(F=n.head.extra_len-n.length,n.head.extra||(n.head.extra=Array(n.head.extra_len)),r.arraySet(n.head.extra,p,g,E,F)),512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,n.length-=E),n.length))break e;n.length=0,n.mode=7;case 7:if(2048&n.flags){if(v===0)break e;for(E=0;F=p[g+E++],n.head&&F&&n.length<65536&&(n.head.name+=String.fromCharCode(F)),F&&E<v;);if(512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,F)break e}else n.head&&(n.head.name=null);n.length=0,n.mode=8;case 8:if(4096&n.flags){if(v===0)break e;for(E=0;F=p[g+E++],n.head&&F&&n.length<65536&&(n.head.comment+=String.fromCharCode(F)),F&&E<v;);if(512&n.flags&&(n.check=a(n.check,p,E,g)),v-=E,g+=E,F)break e}else n.head&&(n.head.comment=null);n.mode=9;case 9:if(512&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(65535&n.check)){e.msg=`header crc mismatch`,n.mode=30;break}x=b=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),e.adler=n.check=0,n.mode=12;break;case 10:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}e.adler=n.check=h(b),x=b=0,n.mode=11;case 11:if(n.havedict===0)return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,2;e.adler=n.check=1,n.mode=12;case 12:if(t===5||t===6)break e;case 13:if(n.last){b>>>=7&x,x-=7&x,n.mode=27;break}for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}switch(n.last=1&b,--x,3&(b>>>=1)){case 0:n.mode=14;break;case 1:if(w(n),n.mode=20,t!==6)break;b>>>=2,x-=2;break e;case 2:n.mode=17;break;case 3:e.msg=`invalid block type`,n.mode=30}b>>>=2,x-=2;break;case 14:for(b>>>=7&x,x-=7&x;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if((65535&b)!=(b>>>16^65535)){e.msg=`invalid stored block lengths`,n.mode=30;break}if(n.length=65535&b,x=b=0,n.mode=15,t===6)break e;case 15:n.mode=16;case 16:if(E=n.length){if(v<E&&(E=v),y<E&&(E=y),E===0)break e;r.arraySet(m,p,g,E,_),v-=E,g+=E,y-=E,_+=E,n.length-=E;break}n.mode=12;break;case 17:for(;x<14;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.nlen=257+(31&b),b>>>=5,x-=5,n.ndist=1+(31&b),b>>>=5,x-=5,n.ncode=4+(15&b),b>>>=4,x-=4,286<n.nlen||30<n.ndist){e.msg=`too many length or distance symbols`,n.mode=30;break}n.have=0,n.mode=18;case 18:for(;n.have<n.ncode;){for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.lens[V[n.have++]]=7&b,b>>>=3,x-=3}for(;n.have<19;)n.lens[V[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,L={bits:n.lenbits},I=s(0,n.lens,0,19,n.lencode,0,n.work,L),n.lenbits=L.bits,I){e.msg=`invalid code lengths set`,n.mode=30;break}n.have=0,n.mode=19;case 19:for(;n.have<n.nlen+n.ndist;){for(;A=(z=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,j=65535&z,!((k=z>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(j<16)b>>>=k,x-=k,n.lens[n.have++]=j;else{if(j===16){for(R=k+2;x<R;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b>>>=k,x-=k,n.have===0){e.msg=`invalid bit length repeat`,n.mode=30;break}F=n.lens[n.have-1],E=3+(3&b),b>>>=2,x-=2}else if(j===17){for(R=k+3;x<R;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=k,F=0,E=3+(7&(b>>>=k)),b>>>=3,x-=3}else{for(R=k+7;x<R;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=k,F=0,E=11+(127&(b>>>=k)),b>>>=7,x-=7}if(n.have+E>n.nlen+n.ndist){e.msg=`invalid bit length repeat`,n.mode=30;break}for(;E--;)n.lens[n.have++]=F}}if(n.mode===30)break;if(n.lens[256]===0){e.msg=`invalid code -- missing end-of-block`,n.mode=30;break}if(n.lenbits=9,L={bits:n.lenbits},I=s(c,n.lens,0,n.nlen,n.lencode,0,n.work,L),n.lenbits=L.bits,I){e.msg=`invalid literal/lengths set`,n.mode=30;break}if(n.distbits=6,n.distcode=n.distdyn,L={bits:n.distbits},I=s(l,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,L),n.distbits=L.bits,I){e.msg=`invalid distances set`,n.mode=30;break}if(n.mode=20,t===6)break e;case 20:n.mode=21;case 21:if(6<=v&&258<=y){e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,o(e,C),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,n.mode===12&&(n.back=-1);break}for(n.back=0;A=(z=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,j=65535&z,!((k=z>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(A&&!(240&A)){for(M=k,N=A,P=j;A=(z=n.lencode[P+((b&(1<<M+N)-1)>>M)])>>>16&255,j=65535&z,!(M+(k=z>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=M,x-=M,n.back+=M}if(b>>>=k,x-=k,n.back+=k,n.length=j,A===0){n.mode=26;break}if(32&A){n.back=-1,n.mode=12;break}if(64&A){e.msg=`invalid literal/length code`,n.mode=30;break}n.extra=15&A,n.mode=22;case 22:if(n.extra){for(R=n.extra;x<R;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=23;case 23:for(;A=(z=n.distcode[b&(1<<n.distbits)-1])>>>16&255,j=65535&z,!((k=z>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(!(240&A)){for(M=k,N=A,P=j;A=(z=n.distcode[P+((b&(1<<M+N)-1)>>M)])>>>16&255,j=65535&z,!(M+(k=z>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=M,x-=M,n.back+=M}if(b>>>=k,x-=k,n.back+=k,64&A){e.msg=`invalid distance code`,n.mode=30;break}n.offset=j,n.extra=15&A,n.mode=24;case 24:if(n.extra){for(R=n.extra;x<R;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.offset+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){e.msg=`invalid distance too far back`,n.mode=30;break}n.mode=25;case 25:if(y===0)break e;if(E=C-y,n.offset>E){if((E=n.offset-E)>n.whave&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break}D=E>n.wnext?(E-=n.wnext,n.wsize-E):n.wnext-E,E>n.length&&(E=n.length),O=n.window}else O=m,D=_-n.offset,E=n.length;for(y<E&&(E=y),y-=E,n.length-=E;m[_++]=O[D++],--E;);n.length===0&&(n.mode=21);break;case 26:if(y===0)break e;m[_++]=n.length,y--,n.mode=21;break;case 27:if(n.wrap){for(;x<32;){if(v===0)break e;v--,b|=p[g++]<<x,x+=8}if(C-=y,e.total_out+=C,n.total+=C,C&&(e.adler=n.check=n.flags?a(n.check,m,C,_-C):i(n.check,m,C,_-C)),C=y,(n.flags?b:h(b))!==n.check){e.msg=`incorrect data check`,n.mode=30;break}x=b=0}n.mode=28;case 28:if(n.wrap&&n.flags){for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(4294967295&n.total)){e.msg=`incorrect length check`,n.mode=30;break}x=b=0}n.mode=29;case 29:I=1;break e;case 30:I=-3;break e;case 31:return-4;default:return d}return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,(n.wsize||C!==e.avail_out&&n.mode<30&&(n.mode<27||t!==4))&&T(e,e.output,e.next_out,C-e.avail_out)?(n.mode=31,-4):(S-=e.avail_in,C-=e.avail_out,e.total_in+=S,e.total_out+=C,n.total+=C,n.wrap&&C&&(e.adler=n.check=n.flags?a(n.check,m,C,e.next_out-C):i(n.check,m,C,e.next_out-C)),e.data_type=n.bits+(n.last?64:0)+(n.mode===12?128:0)+(n.mode===20||n.mode===15?256:0),(S==0&&C===0||t===4)&&I===u&&(I=-5),I)},n.inflateEnd=function(e){if(!e||!e.state)return d;var t=e.state;return t.window&&=null,e.state=null,u},n.inflateGetHeader=function(e,t){var n;return e&&e.state&&2&(n=e.state).wrap?((n.head=t).done=!1,u):d},n.inflateSetDictionary=function(e,t){var n,r=t.length;return e&&e.state?(n=e.state).wrap!==0&&n.mode!==11?d:n.mode===11&&i(1,t,r,0)!==n.check?-3:T(e,t,r,r)?(n.mode=31,-4):(n.havedict=1,u):d},n.inflateInfo=`pako inflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,n){var r=e(`../utils/common`),i=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],a=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],o=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],s=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,n,c,l,u,d,f){var p,m,h,g,_,v,y,b,x,S=f.bits,C=0,w=0,T=0,E=0,D=0,O=0,k=0,A=0,j=0,M=0,N=null,P=0,F=new r.Buf16(16),I=new r.Buf16(16),L=null,R=0;for(C=0;C<=15;C++)F[C]=0;for(w=0;w<c;w++)F[t[n+w]]++;for(D=S,E=15;1<=E&&F[E]===0;E--);if(E<D&&(D=E),E===0)return l[u++]=20971520,l[u++]=20971520,f.bits=1,0;for(T=1;T<E&&F[T]===0;T++);for(D<T&&(D=T),C=A=1;C<=15;C++)if(A<<=1,(A-=F[C])<0)return-1;if(0<A&&(e===0||E!==1))return-1;for(I[1]=0,C=1;C<15;C++)I[C+1]=I[C]+F[C];for(w=0;w<c;w++)t[n+w]!==0&&(d[I[t[n+w]]++]=w);if(v=e===0?(N=L=d,19):e===1?(N=i,P-=257,L=a,R-=257,256):(N=o,L=s,-1),C=T,_=u,k=w=M=0,h=-1,g=(j=1<<(O=D))-1,e===1&&852<j||e===2&&592<j)return 1;for(;;){for(y=C-k,x=d[w]<v?(b=0,d[w]):d[w]>v?(b=L[R+d[w]],N[P+d[w]]):(b=96,0),p=1<<C-k,T=m=1<<O;l[_+(M>>k)+(m-=p)]=y<<24|b<<16|x|0,m!==0;);for(p=1<<C-1;M&p;)p>>=1;if(p===0?M=0:(M&=p-1,M+=p),w++,--F[C]==0){if(C===E)break;C=t[n+d[w]]}if(D<C&&(M&g)!==h){for(k===0&&(k=D),_+=T,A=1<<(O=C-k);O+k<E&&!((A-=F[O+k])<=0);)O++,A<<=1;if(j+=1<<O,e===1&&852<j||e===2&&592<j)return 1;l[h=M&g]=D<<24|O<<16|_-u|0}}return M!==0&&(l[_+M]=C-k<<24|4194304),f.bits=D,0}},{"../utils/common":41}],51:[function(e,t,n){t.exports={2:`need dictionary`,1:`stream end`,0:``,"-1":`file error`,"-2":`stream error`,"-3":`data error`,"-4":`insufficient memory`,"-5":`buffer error`,"-6":`incompatible version`}},{}],52:[function(e,t,n){var r=e(`../utils/common`),i=0,a=1;function o(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,c=29,l=256,u=l+1+c,d=30,f=19,p=2*u+1,m=15,h=16,g=7,_=256,v=16,y=17,b=18,x=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],S=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],C=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],w=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],T=Array(2*(u+2));o(T);var E=Array(2*d);o(E);var D=Array(512);o(D);var O=Array(256);o(O);var k=Array(c);o(k);var A,j,M,N=Array(d);function P(e,t,n,r,i){this.static_tree=e,this.extra_bits=t,this.extra_base=n,this.elems=r,this.max_length=i,this.has_stree=e&&e.length}function F(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function I(e){return e<256?D[e]:D[256+(e>>>7)]}function L(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function R(e,t,n){e.bi_valid>h-n?(e.bi_buf|=t<<e.bi_valid&65535,L(e,e.bi_buf),e.bi_buf=t>>h-e.bi_valid,e.bi_valid+=n-h):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=n)}function z(e,t,n){R(e,n[2*t],n[2*t+1])}function B(e,t){for(var n=0;n|=1&e,e>>>=1,n<<=1,0<--t;);return n>>>1}function V(e,t,n){var r,i,a=Array(m+1),o=0;for(r=1;r<=m;r++)a[r]=o=o+n[r-1]<<1;for(i=0;i<=t;i++){var s=e[2*i+1];s!==0&&(e[2*i]=B(a[s]++,s))}}function H(e){var t;for(t=0;t<u;t++)e.dyn_ltree[2*t]=0;for(t=0;t<d;t++)e.dyn_dtree[2*t]=0;for(t=0;t<f;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*_]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function U(e){8<e.bi_valid?L(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function W(e,t,n,r){var i=2*t,a=2*n;return e[i]<e[a]||e[i]===e[a]&&r[t]<=r[n]}function G(e,t,n){for(var r=e.heap[n],i=n<<1;i<=e.heap_len&&(i<e.heap_len&&W(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!W(t,r,e.heap[i],e.depth));)e.heap[n]=e.heap[i],n=i,i<<=1;e.heap[n]=r}function K(e,t,n){var r,i,a,o,s=0;if(e.last_lit!==0)for(;r=e.pending_buf[e.d_buf+2*s]<<8|e.pending_buf[e.d_buf+2*s+1],i=e.pending_buf[e.l_buf+s],s++,r===0?z(e,i,t):(z(e,(a=O[i])+l+1,t),(o=x[a])!==0&&R(e,i-=k[a],o),z(e,a=I(--r),n),(o=S[a])!==0&&R(e,r-=N[a],o)),s<e.last_lit;);z(e,_,t)}function q(e,t){var n,r,i,a=t.dyn_tree,o=t.stat_desc.static_tree,s=t.stat_desc.has_stree,c=t.stat_desc.elems,l=-1;for(e.heap_len=0,e.heap_max=p,n=0;n<c;n++)a[2*n]===0?a[2*n+1]=0:(e.heap[++e.heap_len]=l=n,e.depth[n]=0);for(;e.heap_len<2;)a[2*(i=e.heap[++e.heap_len]=l<2?++l:0)]=1,e.depth[i]=0,e.opt_len--,s&&(e.static_len-=o[2*i+1]);for(t.max_code=l,n=e.heap_len>>1;1<=n;n--)G(e,a,n);for(i=c;n=e.heap[1],e.heap[1]=e.heap[e.heap_len--],G(e,a,1),r=e.heap[1],e.heap[--e.heap_max]=n,e.heap[--e.heap_max]=r,a[2*i]=a[2*n]+a[2*r],e.depth[i]=(e.depth[n]>=e.depth[r]?e.depth[n]:e.depth[r])+1,a[2*n+1]=a[2*r+1]=i,e.heap[1]=i++,G(e,a,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var n,r,i,a,o,s,c=t.dyn_tree,l=t.max_code,u=t.stat_desc.static_tree,d=t.stat_desc.has_stree,f=t.stat_desc.extra_bits,h=t.stat_desc.extra_base,g=t.stat_desc.max_length,_=0;for(a=0;a<=m;a++)e.bl_count[a]=0;for(c[2*e.heap[e.heap_max]+1]=0,n=e.heap_max+1;n<p;n++)g<(a=c[2*c[2*(r=e.heap[n])+1]+1]+1)&&(a=g,_++),c[2*r+1]=a,l<r||(e.bl_count[a]++,o=0,h<=r&&(o=f[r-h]),s=c[2*r],e.opt_len+=s*(a+o),d&&(e.static_len+=s*(u[2*r+1]+o)));if(_!==0){do{for(a=g-1;e.bl_count[a]===0;)a--;e.bl_count[a]--,e.bl_count[a+1]+=2,e.bl_count[g]--,_-=2}while(0<_);for(a=g;a!==0;a--)for(r=e.bl_count[a];r!==0;)l<(i=e.heap[--n])||(c[2*i+1]!==a&&(e.opt_len+=(a-c[2*i+1])*c[2*i],c[2*i+1]=a),r--)}}(e,t),V(a,l,e.bl_count)}function ee(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),t[2*(n+1)+1]=65535,r=0;r<=n;r++)i=o,o=t[2*(r+1)+1],++s<c&&i===o||(s<l?e.bl_tree[2*i]+=s:i===0?s<=10?e.bl_tree[2*y]++:e.bl_tree[2*b]++:(i!==a&&e.bl_tree[2*i]++,e.bl_tree[2*v]++),a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4))}function te(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),r=0;r<=n;r++)if(i=o,o=t[2*(r+1)+1],!(++s<c&&i===o)){if(s<l)for(;z(e,i,e.bl_tree),--s!=0;);else i===0?s<=10?(z(e,y,e.bl_tree),R(e,s-3,3)):(z(e,b,e.bl_tree),R(e,s-11,7)):(i!==a&&(z(e,i,e.bl_tree),s--),z(e,v,e.bl_tree),R(e,s-3,2));a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4)}}o(N);var ne=!1;function re(e,t,n,i){R(e,(s<<1)+ +!!i,3),function(e,t,n,i){U(e),i&&(L(e,n),L(e,~n)),r.arraySet(e.pending_buf,e.window,t,n,e.pending),e.pending+=n}(e,t,n,!0)}n._tr_init=function(e){ne||=(function(){var e,t,n,r,i,a=Array(m+1);for(r=n=0;r<c-1;r++)for(k[r]=n,e=0;e<1<<x[r];e++)O[n++]=r;for(O[n-1]=r,r=i=0;r<16;r++)for(N[r]=i,e=0;e<1<<S[r];e++)D[i++]=r;for(i>>=7;r<d;r++)for(N[r]=i<<7,e=0;e<1<<S[r]-7;e++)D[256+i++]=r;for(t=0;t<=m;t++)a[t]=0;for(e=0;e<=143;)T[2*e+1]=8,e++,a[8]++;for(;e<=255;)T[2*e+1]=9,e++,a[9]++;for(;e<=279;)T[2*e+1]=7,e++,a[7]++;for(;e<=287;)T[2*e+1]=8,e++,a[8]++;for(V(T,u+1,a),e=0;e<d;e++)E[2*e+1]=5,E[2*e]=B(e,5);A=new P(T,x,l+1,u,m),j=new P(E,S,0,d,m),M=new P([],C,0,f,g)}(),!0),e.l_desc=new F(e.dyn_ltree,A),e.d_desc=new F(e.dyn_dtree,j),e.bl_desc=new F(e.bl_tree,M),e.bi_buf=0,e.bi_valid=0,H(e)},n._tr_stored_block=re,n._tr_flush_block=function(e,t,n,r){var o,s,c=0;0<e.level?(e.strm.data_type===2&&(e.strm.data_type=function(e){var t,n=4093624447;for(t=0;t<=31;t++,n>>>=1)if(1&n&&e.dyn_ltree[2*t]!==0)return i;if(e.dyn_ltree[18]!==0||e.dyn_ltree[20]!==0||e.dyn_ltree[26]!==0)return a;for(t=32;t<l;t++)if(e.dyn_ltree[2*t]!==0)return a;return i}(e)),q(e,e.l_desc),q(e,e.d_desc),c=function(e){var t;for(ee(e,e.dyn_ltree,e.l_desc.max_code),ee(e,e.dyn_dtree,e.d_desc.max_code),q(e,e.bl_desc),t=f-1;3<=t&&e.bl_tree[2*w[t]+1]===0;t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),o=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=o&&(o=s)):o=s=n+5,n+4<=o&&t!==-1?re(e,t,n,r):e.strategy===4||s===o?(R(e,2+ +!!r,3),K(e,T,E)):(R(e,4+ +!!r,3),function(e,t,n,r){var i;for(R(e,t-257,5),R(e,n-1,5),R(e,r-4,4),i=0;i<r;i++)R(e,e.bl_tree[2*w[i]+1],3);te(e,e.dyn_ltree,t-1),te(e,e.dyn_dtree,n-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,c+1),K(e,e.dyn_ltree,e.dyn_dtree)),H(e),r&&U(e)},n._tr_tally=function(e,t,n){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&n,e.last_lit++,t===0?e.dyn_ltree[2*n]++:(e.matches++,t--,e.dyn_ltree[2*(O[n]+l+1)]++,e.dyn_dtree[2*I(t)]++),e.last_lit===e.lit_bufsize-1},n._tr_align=function(e){R(e,2,3),z(e,_,T),function(e){e.bi_valid===16?(L(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,n){t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg=``,this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,n){(function(e){(function(e,t){if(!e.setImmediate){var n,r,i,a,o=1,s={},c=!1,l=e.document,u=Object.getPrototypeOf&&Object.getPrototypeOf(e);u=u&&u.setTimeout?u:e,n={}.toString.call(e.process)===`[object process]`?function(e){process.nextTick(function(){f(e)})}:function(){if(e.postMessage&&!e.importScripts){var t=!0,n=e.onmessage;return e.onmessage=function(){t=!1},e.postMessage(``,`*`),e.onmessage=n,t}}()?(a=`setImmediate$`+Math.random()+`$`,e.addEventListener?e.addEventListener(`message`,p,!1):e.attachEvent(`onmessage`,p),function(t){e.postMessage(a+t,`*`)}):e.MessageChannel?((i=new MessageChannel).port1.onmessage=function(e){f(e.data)},function(e){i.port2.postMessage(e)}):l&&`onreadystatechange`in l.createElement(`script`)?(r=l.documentElement,function(e){var t=l.createElement(`script`);t.onreadystatechange=function(){f(e),t.onreadystatechange=null,r.removeChild(t),t=null},r.appendChild(t)}):function(e){setTimeout(f,0,e)},u.setImmediate=function(e){typeof e!=`function`&&(e=Function(``+e));for(var t=Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];return s[o]={callback:e,args:t},n(o),o++},u.clearImmediate=d}function d(e){delete s[e]}function f(e){if(c)setTimeout(f,0,e);else{var n=s[e];if(n){c=!0;try{(function(e){var n=e.callback,r=e.args;switch(r.length){case 0:n();break;case 1:n(r[0]);break;case 2:n(r[0],r[1]);break;case 3:n(r[0],r[1],r[2]);break;default:n.apply(t,r)}})(n)}finally{d(e),c=!1}}}}function p(t){t.source===e&&typeof t.data==`string`&&t.data.indexOf(a)===0&&f(+t.data.slice(a.length))}})(typeof self>`u`?e===void 0?this:e:self)}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}]},{},[10])(10)})}))());function de(){function e(e,{flushRichTextEditors:t,syncFixedInputsToState:n,getCurrentSchemaVersion:r}){return t(),n(),JSON.parse(JSON.stringify({...e,schemaVersion:r()}))}function t(t,{flushRichTextEditors:n,syncFixedInputsToState:r,getCurrentSchemaVersion:i,setDirty:a,onSaved:o,showNotice:s=()=>{}}){let c=e(t,{flushRichTextEditors:n,syncFixedInputsToState:r,getCurrentSchemaVersion:i}),l=new Blob([JSON.stringify(c,null,2)],{type:`application/json`}),u=URL.createObjectURL(l),d=document.createElement(`a`);d.href=u,d.download=(t.title||`trpg_scenario`)+`.json`,d.click(),URL.revokeObjectURL(u),a(!1),o?.(),s(`JSON保存を開始しました。`,{tone:`success`})}function n(e,{applyLoadedJsonData:t,syncScenarioInputsFromState:n,normalizeLoadedSectionAndChildIds:r,resetPendingScrollState:i,syncScenarioInfoPanel:a,syncPreludePanel:o,syncPreludeEntryPanels:s,setDirty:c,renderAll:l,resetPanelScrollPositions:u,onScenarioLoaded:d}){t(e),n(),r(),i(),a(),o(),s(),c(!1),l({flushRichText:!1}),requestAnimationFrame(()=>{i(),u()}),d?.()}async function r(e,t){let r=e.target.files&&e.target.files[0];if(r){try{let e=await r.text();n(JSON.parse(e),t),t.showNotice?.(`JSONを読み込みました。`,{tone:`success`})}catch{t.showNotice?.(`JSONを読み込めませんでした。正しいJSONファイルを選択してください。`,{tone:`error`,duration:4200})}e.target.value=``}}return{saveJson:t,loadJsonFromInputEvent:r,buildSavedScenarioData:e,applyScenarioData:n}}var fe=`.plmc`,pe=`pilemicon`,me=1,he=1048576,ge=52428800,_e=100;function ve(e){return(String(e||`trpg_scenario`).trim()||`trpg_scenario`).replace(/[\\/:*?"<>|]+/g,`_`)}function ye(e){return{"image/jpeg":`jpg`,"image/png":`png`,"image/gif":`gif`,"image/webp":`webp`}[e]||`img`}function be(e){let t=[];return!e||typeof e!=`object`?t:(t.push({node:e,urlKey:`coverImageUrl`,pathKey:`coverImageStoragePath`,label:`サムネイル`}),(e.prelude?.npcEntries||[]).forEach(e=>{t.push({node:e,urlKey:`imageUrl`,pathKey:`imageStoragePath`,label:`NPC画像`})}),(e.sections||[]).forEach(e=>{(e.children||[]).forEach(e=>{t.push({node:e,urlKey:`imageUrl`,pathKey:`imageStoragePath`,label:`画像`}),(e.characterEntries||[]).forEach(e=>{t.push({node:e,urlKey:`imageUrl`,pathKey:`imageStoragePath`,label:`登場人物画像`})})})}),t)}function xe(e){return typeof e==`string`&&/^(data:image\/|blob:|https?:)/i.test(e)}function Se(e){return typeof e==`string`&&e.startsWith(`pilemicon-asset:`)}function Ce(e){return e.slice(16)}function we(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result||``)),r.onerror=()=>n(Error(`バックアップ画像を読み込めませんでした。`)),r.readAsDataURL(e)})}async function Te(e){let t=await fetch(e);if(!t.ok)throw Error(`画像データをバックアップへ追加できませんでした。`);return t.blob()}function Ee(e){return typeof e==`string`&&/^assets\/[a-z0-9_-]+\.[a-z0-9]+$/i.test(e)}function De(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),window.setTimeout(()=>URL.revokeObjectURL(n),0)}function Oe({schemaVersion:e,assets:t}){return{format:pe,packageVersion:me,schemaVersion:e,createdAt:new Date().toISOString(),assets:t}}function ke(){let e=de();async function t(t,n){let r=e.buildSavedScenarioData(t,n),i=typeof structuredClone==`function`?structuredClone(r):JSON.parse(JSON.stringify(r)),a=new ue.default,o=[],s=0;try{for(let e of be(i)){let t=e.node[e.urlKey];if(!t){if(e.node[e.pathKey])throw Error(`${e.label}をバックアップへ追加できませんでした。シナリオを開き直してから再試行してください。`);continue}if(!xe(t))continue;let n=await Te(t);if(n.size>=he)throw Error(`${e.label}が1MB以上のためバックアップできません。`);if(s+=n.size,s>=ge)throw Error(`バックアップ内の画像合計が上限を超えています。画像を減らして再試行してください。`);if(o.length>=_e)throw Error(`バックアップに含められる画像数の上限を超えています。`);let r=`assets/${String(o.length+1).padStart(3,`0`)}_${crypto.randomUUID().slice(0,8)}.${ye(n.type)}`;a.file(r,n),o.push({path:r,mimeType:n.type||`application/octet-stream`,size:n.size}),e.node[e.urlKey]=`pilemicon-asset:${r}`,e.node[e.pathKey]=``}a.file(`manifest.json`,JSON.stringify(Oe({schemaVersion:i.schemaVersion,assets:o}),null,2)),a.file(`scenario.json`,JSON.stringify(i,null,2)),De(await a.generateAsync({type:`blob`,compression:`DEFLATE`,compressionOptions:{level:6}}),`${ve(r.title)}${fe}`),n.setDirty(!1),n.onSaved?.(),n.showNotice?.(`バックアップ保存を開始しました。`,{tone:`success`})}catch(e){n.showNotice?.(e?.message||`バックアップを保存できませんでした。`,{tone:`error`,duration:4200})}}async function n(t,n){if(t.size>=ge)throw Error(`バックアップファイルが大きすぎます。50MB未満のファイルを選択してください。`);let r=await ue.default.loadAsync(t),i=r.file(`manifest.json`),a=r.file(`scenario.json`);if(!i||!a)throw Error(`PILEMICONバックアップの必要ファイルが見つかりません。`);let o=JSON.parse(await i.async(`text`));if(o?.format!==pe||o?.packageVersion!==me)throw Error(`対応していないPILEMICONバックアップ形式です。`);if(!Array.isArray(o.assets)||o.assets.length>_e)throw Error(`バックアップ内の画像一覧が不正です。`);let s=new Map;for(let e of o.assets){if(!Ee(e?.path)||s.has(e.path)||!r.file(e.path))throw Error(`バックアップ内の画像情報が不正です。`);s.set(e.path,e)}let c=JSON.parse(await a.async(`text`)),l=0;for(let e of be(c)){let t=e.node[e.urlKey];if(!Se(t))continue;let n=Ce(t),i=s.get(n);if(!i)throw Error(`シナリオから参照される画像がバックアップ内にありません。`);let a=typeof i.mimeType==`string`?i.mimeType.trim():``,o=/^image\/[a-z0-9][a-z0-9.+-]*(?:\s*;\s*charset=[a-z0-9_-]+)?$/i.test(a)?a:``,c=new Blob([await r.file(n).async(`uint8array`)],{type:o});if(c.size>=he)throw Error(`バックアップ内に1MB以上の画像があります。`);if(l+=c.size,l>=ge)throw Error(`バックアップ内の画像合計が上限を超えています。`);e.node[e.urlKey]=await we(c),e.node[e.pathKey]=``}e.applyScenarioData(c,n)}async function r(t,r){let i=t.target.files&&t.target.files[0];if(i)try{if(/\.json$/i.test(i.name)){await e.loadJsonFromInputEvent(t,r);return}await n(i,r),r.showNotice?.(`バックアップを読み込みました。`,{tone:`success`})}catch(e){r.showNotice?.(e?.message||`バックアップを読み込めませんでした。`,{tone:`error`,duration:4200})}finally{t.target.value=``}}return{saveBackup:t,loadBackupFromInputEvent:r,buildSavedScenarioData:e.buildSavedScenarioData,applyScenarioData:e.applyScenarioData}}var Ae=`modulepreload`,je=function(e,t){return new URL(e,t).href},Me={},Ne=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=je(t,n),t=s(t),t in Me)return;Me[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Ae,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function Pe({escapeInlineStyle:e}){let{default:t}=await Ne(async()=>{let{default:e}=await import(`./style-Obc_fVeL.js`);return{default:e}},[],import.meta.url);return`<style>${e(t)}</style>`}function Fe(e){let t=e.querySelector(`.scenario-info-table`);if(!t)return;let n=t.querySelector(`:scope > .preview-panel-heading--scenario`),r=[];if(t.querySelectorAll(`:scope > .scenario-info-row, :scope > .scenario-info-pair`).forEach(e=>{let t=Array.from(e.children);for(let e=0;e<t.length;e+=2){let n=t[e]?.textContent.trim()||``,i=t[e+1]?.textContent.trim()||``;n&&i&&r.push({label:n,value:i})}}),!r.length){t.remove();return}let i=document.createElement(`div`);i.className=`pdf-scenario-info-grid`,r.forEach(({label:e,value:t})=>{let n=document.createElement(`div`);n.className=`pdf-scenario-info-entry`;let r=document.createElement(`span`);r.className=`pdf-scenario-info-entry-label`,r.textContent=e;let a=document.createElement(`span`);a.className=`pdf-scenario-info-entry-value`,a.textContent=t,n.append(r,a),i.append(n)}),t.replaceChildren(n?.cloneNode(!0)||document.createElement(`div`),i)}function Ie(e){e.querySelectorAll(`.preview-choice-item`).forEach(e=>{e.classList.add(`is-open`),e.querySelector(`.preview-choice-trigger`)?.setAttribute(`aria-expanded`,`true`)})}function Le(e,t){let n=document.createElement(t);return Array.from(e.attributes).forEach(e=>{n.setAttribute(e.name,e.value)}),n.append(...Array.from(e.childNodes)),e.replaceWith(n),n}function Re(e){e.querySelectorAll(`.preview-image-download`).forEach(e=>e.remove()),e.querySelectorAll(`button.preview-handout, button.preview-secret-ho`).forEach(e=>{Le(e,`div`)}),e.querySelectorAll(`.preview-handout-row, .preview-handout-body, .preview-handout-copy, .preview-secret-ho-tab, .preview-secret-ho-body, .preview-secret-ho-content, .preview-secret-ho-copy`).forEach(e=>{e.tagName===`SPAN`&&Le(e,`div`)}),e.querySelectorAll(`details.preview-explore-item`).forEach(e=>{Le(e,`div`)}),e.querySelectorAll(`.preview-explore-item > summary`).forEach(e=>{Le(e,`div`).classList.add(`preview-explore-summary`)})}function ze(e){e.querySelectorAll(`.preview-opposed-chip`).forEach(e=>{let t=Array.from(e.childNodes).find(e=>e.nodeType===Node.TEXT_NODE&&e.textContent.trim());if(t){let n=document.createElement(`span`);n.className=`pdf-opposed-label`,n.textContent=t.textContent.trim(),e.replaceChild(n,t)}e.querySelector(`.preview-opposed-separator`)?.remove(),e.querySelectorAll(`input`).forEach(e=>{let t=document.createElement(`span`);t.className=`pdf-opposed-value`,t.textContent=e.value||e.placeholder||`未入力`,e.replaceWith(t)})})}function Be(e){e.querySelectorAll(`.preview-character-extra-item`).forEach(e=>{e.classList.toggle(`is-wrapped`,!!e.querySelector(`.preview-character-skill-note`))})}function Ve(e){e.querySelectorAll(`.preview-character-card.has-image > .preview-character-body`).forEach(e=>{let t=e.querySelector(`:scope > .preview-character-media`),n=e.querySelector(`:scope > .preview-character-summary`);if(!t||!n)return;let r=document.createElement(`div`);r.className=`pdf-character-intro`,e.before(r),r.append(t,n),He(e)&&e.remove()})}function He(e){return!e.children.length&&!e.textContent.trim()}function Y(e,t,n,{mode:r=`soft`}={}){if(!e||!n||(t?t.parentElement!==e:n.parentElement!==e))return null;let i=document.createElement(`div`);return i.className=[`pdf-flow-opening`,r===`soft`?`pdf-flow-opening--soft`:``,r===`guarded`?`pdf-flow-opening--guarded`:``].filter(Boolean).join(` `),e.insertBefore(i,t||n),t&&i.append(t),i.append(n),i}function Ue(e,t=150){return String(e?.textContent||``).replace(/\s+/g,``).length<=t?`guarded`:`soft`}function We(e,t,n,r){let i=r?.firstElementChild;if(!i)return!1;let a=n.cloneNode(!1);a.classList.add(`pdf-flow-opening-content`);let o=r.cloneNode(!1);return o.classList.add(`pdf-flow-opening-list`),o.append(i),a.append(o),Y(e,t,a),He(r)&&r.remove(),He(n)&&n.remove(),!0}function Ge(e,t,n,r,{mode:i=`soft`}={}){if(!r)return!1;let a=n.cloneNode(!1);return a.classList.add(`pdf-flow-opening-content`),a.append(r),Y(e,t,a,{mode:i}),He(n)&&n.remove(),!0}function Ke(e,t,n){let r=n?.firstElementChild;if(!r)return!1;let i=n.cloneNode(!1);return i.classList.add(`pdf-flow-opening-content`),i.append(r),Y(e,t,i),He(n)&&n.remove(),!0}function qe(e,t,n,r){let i=r?.firstElementChild,a=i?.firstElementChild;if(!i||!a)return!1;let o=n.cloneNode(!1);o.classList.add(`pdf-flow-opening-content`);let s=r.cloneNode(!1);s.classList.add(`pdf-flow-opening-list`);let c=i.cloneNode(!1);return c.append(a),s.append(c),o.append(s),Y(e,t,o),He(i)&&i.remove(),He(r)&&r.remove(),He(n)&&n.remove(),!0}function Je(e,t,n=[]){return!e||!t?!1:([...n].reverse().forEach(t=>{t&&e.prepend(t)}),e.prepend(t),!0)}function Ye(e){let t=e?.querySelector(`:scope > .preview-block`),n=t?.querySelector(`:scope > :is(.preview-subheading-heading, .preview-subheading2-heading)`);return!t||!n||Array.from(t.children).some(e=>e!==n)?null:{anchor:e,heading:n}}function Xe(e){let t=e?.querySelector(`:scope > .preview-block`),n=t?.firstElementChild;if(!t||!n)return null;let r=document.createElement(`div`);return r.className=`pdf-flow-opening pdf-flow-opening--soft`,t.insertBefore(r,n),r.append(n),r}function Ze(e){let t=Array.from(e.querySelectorAll(`:scope > .preview-section-children > .preview-block-stack > .preview-child-anchor`)),n=[],r=e=>{if(!n.length||!e)return;let t=e.querySelector(`:scope > .preview-block > .pdf-flow-opening`)||Xe(e);if(!t)return;let r=t.querySelector(`:scope > .tag`);if(r&&t.classList.contains(`pdf-flow-opening--guarded`))n.slice().reverse().forEach(({heading:e})=>t.prepend(e));else if(r){let e=document.createElement(`div`);e.className=`pdf-flow-heading-chain`,t.parentElement?.insertBefore(e,t),n.forEach(({heading:t})=>e.append(t)),e.append(r),t.classList.remove(`pdf-flow-opening--guarded`),t.classList.add(`pdf-flow-opening--soft`)}else{n.slice().reverse().forEach(({heading:e})=>t.prepend(e));let e=t.querySelector(`:scope > .pdf-flow-text`);(!e||Ue(e,72)===`guarded`)&&(t.classList.remove(`pdf-flow-opening--soft`),t.classList.add(`pdf-flow-opening--guarded`))}n.forEach(({anchor:e})=>e.remove()),n=[]};t.forEach(e=>{let t=Ye(e);if(t){n.push(t);return}r(e)})}function Qe(e,t){let n=t.querySelector(`:scope > .preview-skill-grid > .preview-skill-item`),r=n?.querySelector(`:scope > .pdf-flow-opening`),i=e.querySelector(`:scope > .pdf-flow-opening > .pdf-flow-opening-content`);if(!r||!i)return;let a=n.parentElement.cloneNode(!1),o=n.cloneNode(!1);o.append(...Array.from(r.childNodes)),a.append(o),i.append(a),r.remove(),He(n)&&(n.nextElementSibling?.classList.add(`pdf-skill-after-opening`),n.remove())}function $e(e){e.querySelectorAll(`.preview-character-card`).forEach(e=>{let t=e.querySelector(`:scope > .preview-character-name.pdf-flow-heading`),n=e.querySelector(`:scope > .pdf-character-intro`);if(n){Y(e,t,n,{mode:`guarded`});return}let r=e.querySelector(`:scope > .preview-character-body`);t&&r&&Y(e,t,r)}),e.querySelectorAll(`.preview-prelude-ho-card`).forEach(e=>{let t=e.querySelector(`:scope > .preview-prelude-ho-title.pdf-flow-heading`),n=e.querySelector(`:scope > .preview-prelude-ho-body`);t&&n&&Y(e,t,n)}),e.querySelectorAll(`.preview-handout-head`).forEach(e=>{let t=e.querySelector(`:scope > .preview-handout-row.pdf-flow-heading`),n=e.querySelector(`:scope > .preview-handout-body.pdf-flow-text`);t&&n&&Y(e,t,n)}),e.querySelectorAll(`.preview-secret-ho`).forEach(e=>{let t=e.querySelector(`:scope > .preview-secret-ho-tab.pdf-flow-heading`),n=e.querySelector(`:scope > .preview-secret-ho-body.pdf-flow-text`);t&&n&&Y(e,t,n)}),e.querySelectorAll(`.preview-qa-item`).forEach(e=>{let t=e.querySelectorAll(`:scope > .preview-qa-row`);t.length>=2&&Y(e,t[0],t[1])}),[[`.preview-choice-item`,`:scope > .preview-choice-trigger.pdf-flow-heading`,`:scope > .preview-choice-answer.pdf-flow-text`,`guarded`],[`.preview-ending-item`,`:scope > .preview-ending-title.pdf-flow-heading`,`:scope > .preview-ending-body.pdf-flow-text`,`guarded`],[`.preview-skill-item`,`:scope > .preview-skill-head.pdf-flow-heading`,`:scope > .preview-skill-text.pdf-flow-text`,`guarded`],[`.preview-chat-item`,`:scope > .preview-chat-name.pdf-flow-heading`,`:scope > :is(.preview-chat-bubble, .preview-chat-comment).pdf-flow-text`,`soft`]].forEach(([t,n,r,i])=>{e.querySelectorAll(t).forEach(e=>{let t=e.querySelector(n),a=e.querySelector(r);a&&(t||e.matches(`.preview-chat-item`))&&Y(e,t,a,{mode:i===`guarded`?Ue(a,72):i})})}),e.querySelectorAll(`.preview-explore-item`).forEach(e=>{let t=e.querySelector(`:scope > .preview-explore-summary`),n=e.querySelector(`:scope > .preview-explore-detail-list`);t&&n&&Ke(e,t,n)}),e.querySelectorAll(`.preview-block`).forEach(e=>{let t=e.querySelector(`:scope > .tag.pdf-flow-heading`);if(!t)return;let n=e.querySelector(`:scope > .preview-handout`)?.querySelector(`:scope .pdf-flow-opening`);if(n&&Je(n,t))return;let r=e.querySelector(`:scope > .preview-child-content`),i=e.querySelector(`:scope > p.pdf-flow-text`);if(!r){i&&Y(e,t,i);return}let a=r.querySelector(`:scope > .preview-secret-ho`)?.querySelector(`:scope .pdf-flow-opening`);if(a&&Je(a,t))return;let o=r.querySelector(`:scope > .preview-item-list`);if(o&&qe(e,t,r,o))return;let s=r.querySelector(`:scope > .preview-explore-index`);if(s){Ge(e,t,r,s);return}let c=r.querySelector(`:scope > .pdf-flow-text`);if(c){let n=Ue(c,72);Ge(e,t,r,c,{mode:n}),r.classList.contains(`preview-skill-content`)&&n===`guarded`&&Qe(e,r);return}let l=r.querySelector(`:scope > :is(.preview-qa-lines, .preview-choice-list, .preview-ending-list, .preview-skill-grid, .preview-chat-lines) > :first-child > .pdf-flow-opening`);if(l&&Je(l,t))return;let u=[`.preview-qa-lines`,`.preview-choice-list`,`.preview-ending-list`,`.preview-chat-lines`,`.preview-skill-grid`,`.preview-list-bullets`,`.preview-item-list`].map(e=>r.querySelector(`:scope > ${e}`)).find(Boolean);u&&We(e,t,r,u)}),e.querySelectorAll(`.preview-explore-mini`).forEach(e=>{let t=e.querySelector(`:scope > .tag.tag-skill.pdf-flow-heading`),n=e.querySelector(`:scope > .preview-explore-skill-content`),r=n?.querySelector(`:scope > .preview-skill-base.pdf-flow-text`);if(!t||!n)return;if(!r){let e=n.querySelector(`:scope > .preview-skill-grid > .preview-skill-item > .pdf-flow-opening`);e&&Je(e,t);return}let i=Ue(r,72);Ge(e,t,n,r,{mode:i}),i===`guarded`&&Qe(e,n)}),e.querySelectorAll(`.preview-prelude-item`).forEach(e=>{let t=e.querySelector(`:scope > .preview-prelude-item-title.pdf-flow-heading`);if(!t)return;let n=e.querySelector(`:scope > .preview-prelude-npc-list, :scope > .preview-prelude-ho-list`),r=n?.firstElementChild?.querySelector(`:scope .pdf-flow-opening`);if(r&&Je(r,t)){r.classList.add(`pdf-flow-prelude-start`);return}if(n?.firstElementChild){let r=n.cloneNode(!1);r.classList.add(`pdf-flow-opening-list`),r.append(n.firstElementChild),Y(e,t,r),He(n)&&n.remove();return}let i=Array.from(e.children).find(e=>e!==t);i&&Y(e,t,i,{mode:Ue(i)})}),e.querySelectorAll(`.preview-section`).forEach(Ze),e.querySelectorAll(`.preview-section`).forEach(e=>{let t=e.querySelector(`:scope > h2`),n=e.querySelector(`:scope > .preview-section-children > .preview-block-stack > .preview-child-anchor`);if(!t||!n)return;t.classList.add(`pdf-flow-section-heading`);let r=e.querySelector(`:scope > .preview-section-note`),i=n.querySelector(`:scope > .preview-block > .pdf-flow-heading-chain`);if(i){Je(i,t,[r]);return}let a=n.querySelector(`:scope > .preview-block > .pdf-flow-opening`)||Xe(n);a&&Je(a,t,[r])})}function et(e){e.querySelectorAll(`.preview-block > .tag`).forEach(e=>{e.classList.add(`pdf-flow-child-label`)});let t=[`.preview-block > .tag`,`.preview-explore-mini > .tag.tag-skill`,`.preview-prelude-item-title`,`.preview-prelude-ho-title`,`.preview-character-name`,`.preview-ending-title`,`.preview-choice-trigger`,`.preview-skill-head`,`.preview-chat-name`,`.preview-handout-row`,`.preview-secret-ho-tab`,`.preview-explore-heading`,`.preview-subheading-heading`,`.preview-subheading2-heading`].join(`, `);e.querySelectorAll(t).forEach(e=>{e.classList.add(`pdf-flow-heading`)}),e.querySelectorAll(`.preview-sancheck, .preview-trigger, .preview-scenechange`).forEach(e=>{e.classList.add(`pdf-flow-compact`)});let n=[`.preview-block > p`,`.preview-child-content > p`,`.preview-blockquote`,`.preview-skill-base`,`.preview-skill-text`,`.preview-ending-body`,`.preview-choice-answer`,`.preview-qa-text`,`.preview-chat-bubble`,`.preview-chat-comment`,`.preview-handout-body`,`.preview-secret-ho-body`,`.preview-secret-ho-content`,`.preview-prelude-item--text > div:not(.preview-prelude-item-title)`,`.preview-prelude-ho-section > div:not(.preview-prelude-ho-section-label)`,`.preview-character-summary > p`,`.preview-character-profile`,`.preview-explore-detail-text`,`.preview-explore-skill-content > p`].join(`, `);e.querySelectorAll(n).forEach(e=>{e.classList.add(`pdf-flow-text`)})}function tt(e,{expandDetails:t=!1,pdfLayout:n=!1}={}){let r=e.cloneNode(!0);r.querySelector(`.scenario-info-adaptive`)?.remove(),r.querySelectorAll(`[data-preview-linked-disclosure]`).forEach(e=>{let t=e.querySelector(`[data-preview-disclosure-link]`);t&&t.replaceWith(...t.childNodes),e.querySelector(`[data-preview-disclosure-toggle]`)?.remove(),e.removeAttribute(`data-preview-linked-disclosure`),e.removeAttribute(`tabindex`)});let i=e.querySelectorAll(`input, textarea, select`),a=r.querySelectorAll(`input, textarea, select`);return i.forEach((e,t)=>{let n=a[t];if(n){if(e instanceof HTMLTextAreaElement){n.textContent=e.value;return}if(e instanceof HTMLSelectElement){Array.from(n.options).forEach((t,n)=>{let r=e.options[n]?.selected||!1;t.selected=r,t.toggleAttribute(`selected`,r)});return}e instanceof HTMLInputElement&&(e.type===`checkbox`||e.type===`radio`?n.toggleAttribute(`checked`,e.checked):n.setAttribute(`value`,e.value))}}),t&&r.querySelectorAll(`details`).forEach(e=>{e.open=!0}),n&&(Fe(r),Ie(r),Re(r),ze(r),Be(r),Ve(r),et(r),$e(r)),r.innerHTML}function nt({title:e,stylesheetMarkup:t,frameCss:n,previewHtml:r,outlineHtml:i,pageScript:a,bodyClass:o=`accordion-editor-ui export-page`,escapeHtml:s,escapeInlineStyle:c,escapeInlineScript:l}){let u=i?`preview-shell export-preview-shell`:`preview-shell export-preview-shell export-preview-shell-single`,d=i?`
      <div class="preview-outline-panel export-preview-outline-panel">
        <div class="preview-outline-toggle-row export-preview-outline-toggle-row">
          <p class="muted preview-outline-intro"></p>
          <button class="button-tone-secondary button-size-outline-toggle button-role-outline-toggle preview-outline-toggle" id="previewOutlineToggle" type="button" aria-label="ナビを閉じる" title="ナビを閉じる" aria-expanded="true">
            <i class="fa-solid fa-bars-staggered" aria-hidden="true"></i>
            <span class="preview-outline-toggle-label">目次</span>
          </button>
        </div>
        <aside class="preview-outline" id="previewOutline" aria-label="目次">${i}</aside>
      </div>
    `:``;return`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${s(e||`新規シナリオ`)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  ${t}
  <style>${c(n)}</style>
</head>
<body class="${s(o)}">
  <div id="copyStatus" class="visually-hidden" role="status" aria-live="polite" aria-atomic="true"></div>
  <main class="export-preview-panel">
${d}
<div class="${u}">
  <article class="preview-article" id="preview">${r}</article>
  ${i?`<div class="preview-outline-spacer" aria-hidden="true"></div>`:``}
</div>
  </main>
  <script>${l(a)}<\/script>
</body>
</html>`}function rt(e){return(String(e||`trpg_scenario`).trim()||`trpg_scenario`).replace(/[\\/:*?"<>|]+/g,`_`)}function it({html:e,title:t}){let n=new Blob([e],{type:`text/html;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${rt(t)}.html`,i.click(),window.setTimeout(()=>URL.revokeObjectURL(r),0)}function at({state:e,preview:t,previewOutline:n,flushRichTextEditors:r,syncFixedInputsToState:i,flushPendingPreviewRender:a,escapeHtml:o}){function s(e){return String(e||``).replace(/<\/style/gi,`<\\/style`)}function c(e){return String(e||``).replace(/<\/script/gi,`<\\/script`)}function l(){return`
    body.export-page {
      margin: 0;
      min-height: 100vh;
      padding: 20px;
      background: var(--color-surface-editor);
      color: var(--color-text-primary);
    }

    .export-preview-panel {
      width: min(1180px, 100%);
      margin: 0 auto;
      min-height: auto;
      display: block;
      position: relative;
      padding: 22px;
      overflow: visible;
    }

    .export-preview-outline-panel {
      position: fixed;
      top: 42px;
      right: max(42px, calc((100vw - 1180px) / 2 + 22px));
      z-index: 20;
      width: 148px;
      display: grid;
      gap: 8px;
      align-content: start;
      justify-items: stretch;
      max-height: calc(100vh - 84px);
    }

    .export-preview-outline-panel .export-preview-outline-toggle-row {
      display: flex;
      justify-content: flex-end;
      padding: 0;
      border: 0;
      background: transparent;
      box-shadow: none;
      margin: 0;
    }

    .export-preview-panel .preview-outline-toggle {
      display: inline-flex;
      flex-direction: row-reverse;
      align-items: center;
      justify-content: flex-start;
      gap: 0.45rem;
      width: 9rem;
      min-width: 9rem;
      height: 2.55rem;
      min-height: 2.55rem;
      padding: 0 0.85rem 0 0.42rem;
      border: var(--border-width-base) solid var(--color-surface-command);
      border-radius: 0;
      background: var(--color-surface-command);
      color: var(--color-text-on-command-surface);
      font: inherit;
      font-weight: 700;
      font-size: 0.82rem;
      cursor: pointer;
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
      transform: translate(0, 0);
      overflow: visible;
      white-space: nowrap;
      will-change: width, box-shadow, padding, transform;
      transition:
        width 520ms cubic-bezier(0.2, 0.9, 0.25, 1),
        background-color 140ms ease,
        border-color 140ms ease,
        color 140ms ease,
        box-shadow 120ms ease,
        padding 520ms cubic-bezier(0.2, 0.9, 0.25, 1),
        transform 120ms ease;
    }

    .export-preview-panel .preview-outline-toggle:hover,
    .export-preview-panel .preview-outline-toggle:focus-visible {
      color: var(--color-surface-command);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
      box-shadow: inset 3px 0 0 var(--color-surface-base);
    }

    .export-preview-panel .preview-outline-toggle:active {
      transform: translate(0, 0);
      box-shadow: inset 3px 0 0 var(--color-surface-base);
    }

    .export-preview-panel.outline-collapsed .preview-outline-toggle:hover,
    .export-preview-panel.outline-collapsed .preview-outline-toggle:focus-visible {
      color: var(--color-surface-command);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
      box-shadow: inset 3px 0 0 var(--color-surface-base);
    }

    .export-preview-panel.outline-collapsed .preview-outline-toggle:active {
      transform: translate(0, 0);
      box-shadow: inset 3px 0 0 var(--color-surface-base);
    }

    .export-preview-panel .preview-outline-toggle .preview-outline-toggle-label {
      max-width: 7rem;
      opacity: 1;
      overflow: hidden;
      transform: translateX(0);
      will-change: max-width, opacity, transform;
      transition:
        max-width 520ms cubic-bezier(0.2, 0.9, 0.25, 1),
        opacity 280ms ease,
        transform 520ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .export-preview-outline-panel .preview-outline-intro {
      display: none;
    }

    .export-preview-shell {
      width: 100%;
      transition: none;
    }

    .export-preview-shell.preview-shell {
      grid-template-columns: minmax(0, 1fr) 148px;
    }

    .export-preview-shell-single {
      display: block;
    }

    .export-preview-shell .preview-article {
      min-width: 0;
    }

    .export-preview-outline-panel .preview-outline {
      width: 100%;
      display: grid;
      gap: 0;
      align-content: start;
      max-height: calc(100vh - 160px);
      overflow: auto;
      padding: 0;
      opacity: 1;
      transform: translateX(0);
      transition: opacity 180ms ease, transform 180ms ease;
    }

    .export-preview-outline-panel .preview-outline-link {
      color: var(--color-text-primary);
    }

    .export-preview-panel.outline-collapsed .export-preview-shell.preview-shell {
      grid-template-columns: minmax(0, 1fr) 0;
      gap: 0;
    }

    .export-preview-panel.outline-collapsed .preview-outline-toggle {
      width: 42px;
      min-width: 42px;
      padding: 0;
      gap: 0;
      justify-content: center;
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .export-preview-panel.outline-collapsed .preview-outline-toggle .preview-outline-toggle-label {
      max-width: 0;
      opacity: 0;
      transform: translateX(12px) scale(0.92);
    }

    .export-preview-panel.outline-collapsed .preview-outline {
      opacity: 0;
      transform: translateX(14px);
      pointer-events: none;
      overflow: hidden;
    }

    @media (max-width: 1080px) {
      .export-preview-panel .preview-outline-toggle-row {
        display: flex;
      }

      .export-preview-shell.preview-shell {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 148px;
        gap: 18px;
      }

      .export-preview-outline-panel .preview-outline {
        display: grid;
      }
    }

    @media (max-width: 720px) {
      body.export-page {
        padding: 16px;
      }

      .export-preview-shell.preview-shell {
        display: block;
      }

      .export-preview-outline-panel .preview-outline {
        display: none;
      }

      .export-preview-outline-panel {
        display: none;
      }
    }
  `}function u(){return`
    function announceCopyStatus(message) {
      const status = document.getElementById("copyStatus");
      if (!status) return;
      status.textContent = "";
      requestAnimationFrame(() => {
        status.textContent = message;
      });
    }

    async function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.focus();
      helper.select();
      document.execCommand("copy");
      document.body.removeChild(helper);
    }

    function normalizeOpposedValue(value) {
      return String(value).normalize("NFKC").replace(/[^\\d\\-]/g, "");
    }

    function computeOpposedRoll(active, passive) {
      const activeValue = Number.parseInt(normalizeOpposedValue(active), 10);
      const passiveValue = Number.parseInt(normalizeOpposedValue(passive), 10);
      if (Number.isNaN(activeValue) || Number.isNaN(passiveValue)) return null;
      const raw = 50 + (activeValue - passiveValue) * 5;
      if (raw <= 0) return { value: 0, status: "auto-fail", label: "自動失敗" };
      if (raw >= 99) return { value: 99, status: "auto-success", label: "自動成功" };
      return { value: Math.max(5, Math.min(95, raw)), status: "normal", label: "成功値" };
    }

    function syncExportPreviewOutlineToggle() {
      const button = document.getElementById("previewOutlineToggle");
      const panel = document.querySelector(".export-preview-panel");
      if (!button || !panel) return;
      const collapsed = panel.classList.contains("outline-collapsed");
      const label = collapsed ? "ナビを開く" : "ナビを閉じる";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-expanded", collapsed ? "false" : "true");
    }

    let exportPreviewCharacterSkillWrapFrame = 0;

    function syncExportCharacterSkillWraps() {
      const preview = document.getElementById("preview");
      if (!preview) return;
      const forceWrapped = preview.clientWidth <= 720;
      preview.querySelectorAll(".preview-character-extra-item").forEach((item) => {
        const main = item.querySelector(".preview-character-skill-main");
        const note = item.querySelector(".preview-character-skill-note");
        if (!(main instanceof HTMLElement) || !(note instanceof HTMLElement)) {
          item.classList.remove("is-wrapped");
          return;
        }
        item.classList.remove("is-wrapped");
        const isWrapped = forceWrapped || note.offsetTop > main.offsetTop + 1;
        item.classList.toggle("is-wrapped", isWrapped);
      });
    }

    function scheduleExportCharacterSkillWrapSync() {
      window.cancelAnimationFrame(exportPreviewCharacterSkillWrapFrame);
      exportPreviewCharacterSkillWrapFrame = window.requestAnimationFrame(() => {
        exportPreviewCharacterSkillWrapFrame = 0;
        syncExportCharacterSkillWraps();
      });
    }

    document.addEventListener("click", async (event) => {
      const outlineToggle = event.target.closest("#previewOutlineToggle");
      if (outlineToggle) {
        event.preventDefault();
        const panel = outlineToggle.closest(".export-preview-panel");
        if (panel) {
          panel.classList.toggle("outline-collapsed");
          syncExportPreviewOutlineToggle();
        }
        return;
      }

      const choiceButton = event.target.closest(".preview-choice-trigger");
      if (choiceButton) {
        event.preventDefault();
        const beforeTop = choiceButton.getBoundingClientRect().top;
        const choiceItem = choiceButton.closest(".preview-choice-item");
        if (choiceItem) {
          choiceItem.classList.toggle("is-open");
          requestAnimationFrame(() => {
            choiceButton.setAttribute("aria-expanded", String(choiceItem.classList.contains("is-open")));
            const afterTop = choiceButton.getBoundingClientRect().top;
            const delta = afterTop - beforeTop;
            if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
          });
        }
        return;
      }

      const copyTrigger = event.target.closest("[data-copy-text]");
      if (!copyTrigger) return;
      event.preventDefault();
      await copyText(copyTrigger.dataset.copyText || "");
      announceCopyStatus("コピーしました");
      const feedback = copyTrigger.querySelector("[data-copy-feedback]");
      if (!feedback) return;
      const previous = feedback.textContent;
      feedback.textContent = "コピーしました";
      window.clearTimeout(copyTrigger._copyFeedbackTimer);
      copyTrigger._copyFeedbackTimer = window.setTimeout(() => {
        feedback.textContent = previous;
      }, 1200);
    });

    document.addEventListener("input", (event) => {
      const input = event.target.closest("[data-preview-opposed]");
      if (!input) return;
      const normalized = normalizeOpposedValue(input.value);
      input.value = normalized;
      input.setAttribute("value", normalized);
      const root = input.closest(".preview-block");
      const active = root && root.querySelector('[data-preview-opposed="active"]');
      const passive = root && root.querySelector('[data-preview-opposed="passive"]');
      const result = root && root.querySelector("[data-preview-opposed-result]");
      const label = root && root.querySelector("[data-preview-opposed-label]");
      if (!active || !passive || !result) return;
      const target = computeOpposedRoll(active.value, passive.value);
      const resultWrap = result.closest(".preview-opposed-result");
      if (resultWrap) {
        resultWrap.classList.remove("auto-success", "auto-fail");
        if (target && target.status !== "normal") resultWrap.classList.add(target.status);
      }
      result.textContent = target !== null && target.status === "normal" ? String(target.value) + "％" : "";
      if (label) {
        label.textContent = target !== null ? (target.status === "normal" ? target.label + "：" : target.label + "！") : "成功値";
      }
    });

    window.addEventListener("hashchange", () => {
      if (!window.location.hash) return;
      window.setTimeout(() => {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }, 0);
    });

    syncExportPreviewOutlineToggle();
    scheduleExportCharacterSkillWrapSync();
    if (typeof ResizeObserver === "function") {
      const preview = document.getElementById("preview");
      if (preview) {
        const exportPreviewCharacterSkillWrapObserver = new ResizeObserver(() => scheduleExportCharacterSkillWrapSync());
        exportPreviewCharacterSkillWrapObserver.observe(preview);
      }
    }
    window.addEventListener("resize", () => scheduleExportCharacterSkillWrapSync(), { passive: true });
  `}async function d(){r(),i();let d=await Pe({escapeInlineStyle:s});a();let f=n?n.innerHTML.trim():``;it({html:nt({title:e.title,stylesheetMarkup:d,frameCss:l(),previewHtml:tt(t),outlineHtml:f,pageScript:u(),escapeHtml:o,escapeInlineStyle:s,escapeInlineScript:c}),title:e.title})}return{exportHtml:d}}function ot(){return`
    html { color-scheme: light; background: #dfe6e5; }
    body.pdf-layout-page { min-height: 100vh; margin: 0; padding: 28px; background: #dfe6e5; color: #17262b; }
    .pdf-layout-page .export-preview-panel { width: min(210mm, 100%); min-height: 297mm; margin: 0 auto; padding: 0; box-sizing: border-box; background: #ffffff; box-shadow: 0 18px 46px rgba(20, 39, 43, 0.18); }
    .pdf-layout-page .export-preview-shell { display: block; width: 100%; }
    .pdf-layout-page .preview-article {
      --pdf-label-content-gap: 2mm;
      --pdf-child-gap: 4.5mm;
      --pdf-nested-gap: 2mm;
      --pdf-border-color: #64817e;
      --pdf-structural-width: 1px;
      --pdf-structural-line: var(--pdf-structural-width) solid var(--pdf-border-color);
      --pdf-card-surface: #f5f8f7;
      --pdf-private-surface: #354858;
      --pdf-private-ink: #f7f9f4;
      --pdf-heading-ink: #1d3037;
      --pdf-heading-soft: #edf3f1;
      --pdf-font-title: 23pt;
      --pdf-font-section: 13pt;
      --pdf-font-subheading: 11pt;
      --pdf-font-heading: 9pt;
      --pdf-font-child-heading: 8pt;
      --pdf-font-body: 9.5pt;
      --pdf-font-label: 8.5pt;
      --pdf-font-micro: 7.5pt;
      --border-width-thin: var(--pdf-structural-width);
      --border-width-base: var(--pdf-structural-width);
      --border-width-strong: var(--pdf-structural-width);
      --border-width-heavy: var(--pdf-structural-width);
      --color-border-control: var(--pdf-border-color);
      --color-border-default: var(--pdf-border-color);
      --color-border-preview-card: var(--pdf-border-color);
      --color-border-preview-card-strong: var(--pdf-border-color);
      --color-border-info: var(--pdf-border-color);
      --color-border-scenechange: var(--pdf-border-color);
      --border-color-default: var(--pdf-border-color);
      --border-color-strong: var(--pdf-border-color);
      font-family: "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", serif;
      font-size: var(--pdf-font-body);
      line-height: 1.82;
    }
    .pdf-layout-page .pdf-layout-flow { column-count: 2; column-gap: 11mm; column-fill: balance; }
    .pdf-layout-page .preview-hero,
    .pdf-layout-page .preview-toc { column-span: all; }
    .pdf-layout-page .preview-secret-ho { border-width: 1px; }
    .pdf-layout-page .preview-hero { margin: 0 0 4mm; padding: 0; border: 0; border-radius: 0; background: transparent; color: #17262b; box-shadow: none; }
    .pdf-layout-page .preview-hero-body { padding: 4mm 0 2mm; background: transparent; }
    .pdf-layout-page .preview-hero h1 { margin: 0; color: #17262b; font-family: "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", serif; font-size: var(--pdf-font-title); font-weight: 700; line-height: 1.3; letter-spacing: 0.03em; }
    .pdf-layout-page .preview-hero-meta { display: none; }
    .pdf-layout-page .scenario-info-table { margin: 0 0 7mm; padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; }
    .pdf-layout-page .scenario-info-table > .preview-panel-heading--scenario,
    .pdf-layout-page .preview-prelude > summary,
    .pdf-layout-page .preview-section > h2,
    .pdf-layout-page :is(.pdf-flow-opening, .pdf-flow-heading-chain) > .pdf-flow-section-heading {
      display: flex;
      align-items: center;
      gap: 2mm;
      width: auto;
      min-height: 0;
      margin: 0 0 5mm;
      padding: 1mm 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: #17262b;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-section);
      font-weight: 800;
      line-height: 1.35;
      letter-spacing: 0.02em;
      overflow-wrap: anywhere;
    }
    .pdf-layout-page .pdf-scenario-info-grid { display: grid; gap: 1.5mm; padding: 0; }
    .pdf-layout-page .pdf-scenario-info-entry { display: grid; grid-template-columns: minmax(34mm, max-content) minmax(0, 1fr); column-gap: 1mm; align-items: start; min-width: 0; color: #17262b; }
    .pdf-layout-page .pdf-scenario-info-entry-label { display: flex; align-items: center; gap: 1.5mm; color: #31515a; font-family: "Noto Sans JP", sans-serif; font-size: var(--pdf-font-micro); font-weight: 800; line-height: 1.6; letter-spacing: 0.04em; white-space: nowrap; }
    .pdf-layout-page .pdf-scenario-info-entry-label::after { content: ""; flex: 1; min-width: 3mm; height: 0; border-bottom: var(--pdf-structural-width) dotted var(--pdf-border-color); }
    .pdf-layout-page .pdf-scenario-info-entry-value { min-width: 0; color: #17262b; font-size: var(--pdf-font-body); line-height: 1.6; overflow-wrap: anywhere; }
    .pdf-layout-page .preview-prelude,
    .pdf-layout-page .preview-section { display: block; margin: 0 0 8mm; padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; overflow: visible; }
    .pdf-layout-page .scenario-info-table > .preview-panel-heading--scenario::before,
    .pdf-layout-page .preview-prelude > summary::before,
    .pdf-layout-page .preview-section > h2::before,
    .pdf-layout-page :is(.pdf-flow-opening, .pdf-flow-heading-chain) > .pdf-flow-section-heading::before {
      display: grid;
      width: 8mm;
      height: 8mm;
      flex: 0 0 8mm;
      place-items: center;
      border: 0;
      border-radius: 0;
      background: var(--color-surface-command);
      color: var(--color-text-on-command-surface);
      content: "◆";
      font-size: 9pt;
      font-weight: 800;
      line-height: 1;
      letter-spacing: 0;
    }
    .pdf-layout-page .preview-section > h2::before,
    .pdf-layout-page :is(.pdf-flow-opening, .pdf-flow-heading-chain) > .pdf-flow-section-heading::before {
      content: counter(preview-section, decimal-leading-zero);
      font-size: 8pt;
    }
    .pdf-layout-page .preview-article .preview-subheading-heading {
      display: block;
      width: fit-content;
      max-width: 100%;
      min-height: 0;
      margin: 0 0 3mm;
      padding: 0 0 1mm;
      border: 0;
      border-bottom: 2px solid var(--pdf-heading-ink);
      background: transparent;
      color: var(--pdf-heading-ink);
      font-size: var(--pdf-font-subheading);
      font-weight: 800;
      line-height: 1.35;
    }
    .pdf-layout-page .preview-article .preview-subheading2-heading {
      display: block;
      min-height: 0;
      margin: 2mm 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: #31515a;
      font-size: var(--pdf-font-heading);
      font-weight: 700;
      letter-spacing: 0.08em;
      line-height: 1.35;
    }
    .pdf-layout-page .preview-article .preview-subheading2-heading::before {
      display: inline;
      width: auto;
      height: auto;
      margin-right: 2mm;
      background: transparent;
      content: "—";
    }
    .pdf-layout-page .preview-prelude-body { display: block; margin: 0; padding: 0; background: transparent; }
    .pdf-layout-page .preview-section-children { display: block; margin: 0; padding: 0; background: transparent; }
    .pdf-layout-page .preview-block-stack { display: block; padding: 0; background: transparent; }
    /* Margins can be discarded at a column boundary; padding would leave an
       unwanted inset above the first item in the next column. */
    .pdf-layout-page .preview-child-anchor { display: block; margin: 0; padding: 0; break-inside: auto; page-break-inside: auto; }
    .pdf-layout-page .preview-child-anchor + .preview-child-anchor { margin-top: var(--pdf-child-gap); }
    /* Some child starts are wrapped as protected opening groups for PDF pagination.
       Keep their incoming space on that group without adding column-top padding. */
    .pdf-layout-page .preview-child-anchor + .preview-child-anchor:has(> .preview-block > .pdf-flow-opening) { margin-top: 0; }
    .pdf-layout-page .preview-child-anchor + .preview-child-anchor > .preview-block > .pdf-flow-opening { margin-top: var(--pdf-child-gap); }
    /* Consecutive compact labels intentionally use the smaller nested rhythm. */
    .pdf-layout-page .preview-child-anchor:has(:is(.preview-trigger, .preview-sancheck)) + .preview-child-anchor:has(:is(.preview-trigger, .preview-sancheck)) {
      margin-top: var(--pdf-nested-gap);
    }
    .pdf-layout-page .preview-child-anchor:has(:is(.preview-trigger, .preview-sancheck)) + .preview-child-anchor:has(:is(.preview-trigger, .preview-sancheck)) > .preview-block > .pdf-flow-opening {
      margin-top: var(--pdf-nested-gap);
    }
    /* PDF flows by default. Only visual structures that become unreadable when split stay atomic. */
    .pdf-layout-page :is(
      .preview-block,
      .preview-prelude-item,
      .preview-prelude-ho-card,
      .preview-ending-item,
      .preview-handout,
      .preview-secret-ho,
      .preview-choice-item,
      .preview-skill-item,
      .preview-qa-item
    ) {
      break-inside: auto;
      page-break-inside: auto;
      overflow: visible;
    }
    .pdf-layout-page :is(
      .preview-image-card,
      .preview-item-table,
      .preview-opposed,
      .preview-opposed-meta
    ) { break-inside: avoid-column; page-break-inside: avoid; }
    /* Prose can continue in the next column; headings still stay with their first content. */
    .pdf-layout-page .preview-child-anchor:has(.preview-block--flowable),
    .pdf-layout-page .preview-block--flowable { break-inside: auto; page-break-inside: auto; }
    /* Character profiles can be long, so let their text continue into the next column. */
    .pdf-layout-page .preview-child-anchor:has(.preview-character-card),
    .pdf-layout-page .preview-character-card { break-inside: auto; page-break-inside: auto; }
    /* Grid and clipped overflow prevent Chrome from fragmenting long NPC profiles. */
    .pdf-layout-page .preview-prelude-npc-list { display: block; margin: 0; }
    .pdf-layout-page .preview-prelude-npc-list > .preview-character-card + .preview-character-card { margin-top: 4mm; }
    .pdf-layout-page .preview-character-card { overflow: visible; }
    /* Avoid grid fragmentation by using a simple vertical flow in the PDF only. */
    .pdf-layout-page :is(
      .preview-qa-lines,
      .preview-choice-list,
      .preview-skill-grid,
      .preview-ending-list,
      .preview-chat-lines
    ) { display: block; }
    .pdf-layout-page :is(
      .preview-qa-item,
      .preview-choice-item,
      .preview-skill-item,
      .preview-ending-item,
      .preview-chat-item
    ) + :is(
      .preview-qa-item,
      .preview-choice-item,
      .preview-skill-item,
      .preview-ending-item,
      .preview-chat-item
    ) { margin-top: var(--pdf-item-gap, var(--pdf-nested-gap)); }
    /* The first result can move into a protected opening, leaving no sibling to supply the gap. */
    .pdf-layout-page .preview-skill-item.pdf-skill-after-opening { margin-top: var(--pdf-nested-gap); }
    .pdf-layout-page :is(
      .preview-prelude-ho-title,
      .preview-character-name,
      .preview-ending-title,
      .preview-choice-trigger,
      .preview-handout-row,
      .preview-secret-ho-tab,
      .preview-skill-head
    ) { break-after: avoid-column; page-break-after: avoid; }
    /* A card may flow, but its heading must bring a meaningful opening with it. */
    .pdf-layout-page .pdf-flow-heading {
      break-after: avoid;
      page-break-after: avoid;
    }
    .pdf-layout-page .pdf-flow-text {
      orphans: 3;
      widows: 3;
    }
    .pdf-layout-page .pdf-flow-compact {
      break-inside: avoid-column;
      page-break-inside: avoid;
    }
    /* The label and the first meaningful unit travel together; later units may still flow. */
    .pdf-layout-page .pdf-flow-opening {
      display: block;
      margin: 0;
      padding: 0;
      break-inside: avoid-column;
      page-break-inside: avoid;
    }
    /* A soft opening keeps its heading chain intact, while long prose and
       textual cards may continue naturally into the next column. */
    .pdf-layout-page .pdf-flow-opening.pdf-flow-opening--soft {
      break-inside: auto;
      page-break-inside: auto;
    }
    /* Guarded openings are intentionally small: a label and its first meaningful
       unit. This prevents label-only fragments without reviving large blank gaps. */
    .pdf-layout-page .pdf-flow-opening.pdf-flow-opening--guarded {
      break-inside: avoid-column;
      page-break-inside: avoid;
    }
    /* Structural headings only borrow the following child label. Keeping the
       body outside this chain avoids blank columns for long descriptions. */
    .pdf-layout-page .pdf-flow-heading-chain {
      display: block;
      margin: 0;
      padding: 0;
      break-inside: avoid-column;
      break-after: avoid-column;
      page-break-inside: avoid;
      page-break-after: avoid;
    }
    .pdf-layout-page .pdf-flow-heading-chain + .pdf-flow-opening {
      margin-top: var(--pdf-label-content-gap);
    }
    .pdf-layout-page .pdf-flow-opening > :is(
      .preview-child-content,
      .preview-handout,
      .preview-prelude-npc-list,
      .preview-prelude-ho-list,
      .pdf-flow-opening-content
    ) { margin-top: var(--pdf-label-content-gap); }
    /* Card title bands and their surfaces are one visual unit. Their inner padding
       remains, but they do not inherit the ordinary label-to-content gap. */
    .pdf-layout-page .pdf-flow-opening > :is(
      .preview-character-body,
      .preview-handout-body,
      .preview-secret-ho-body
    ) { margin-top: 0; }
    /* A cloned opening wrapper must not retain the live preview's grid surface or padding. */
    .pdf-layout-page .pdf-flow-opening :is(.preview-child-content, .pdf-flow-opening-content) {
      display: block;
      margin: 0;
      padding: 0;
      gap: 0;
      background: transparent;
    }
    /* Do not leave only a character name at the bottom of a column. */
    .pdf-layout-page .preview-character-name { break-after: avoid-column; page-break-after: avoid; }
    .pdf-layout-page .preview-character-summary > p:first-child { orphans: 4; widows: 3; }
    .pdf-layout-page :is(
      .preview-character-name,
      .preview-prelude-ho-title,
      .preview-ending-title,
      .preview-choice-trigger,
      .preview-handout-row,
      .preview-skill-head
    ) {
      min-height: 0;
      margin: 0;
      padding: .75mm 1.5mm;
      border: 0;
      border-radius: 0;
      background: var(--pdf-heading-soft);
      color: var(--pdf-heading-ink);
      box-shadow: none;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-child-heading);
      font-weight: 800;
      line-height: 1.4;
      letter-spacing: 0;
    }
    .pdf-layout-page :is(
      .preview-prelude-ho-title,
      .preview-ending-title,
      .preview-choice-trigger,
      .preview-handout-row,
      .preview-skill-head
    ) { box-sizing: border-box; width: 100%; }
    .pdf-layout-page .preview-character-card .preview-character-name {
      padding: 0 0 1mm;
      background: transparent;
      color: #17262b;
    }
    .pdf-layout-page .preview-choice-trigger i,
    .pdf-layout-page .preview-handout-icon { display: none; }
    .pdf-layout-page .preview-choice-list { counter-reset: pdf-choice; }
    .pdf-layout-page .preview-choice-item { counter-increment: pdf-choice; }
    .pdf-layout-page .preview-choice-trigger::after {
      flex: none;
      margin-left: auto;
      color: #5f7777;
      content: "CHOICE " counter(pdf-choice, decimal-leading-zero);
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-micro);
      font-weight: 800;
      white-space: nowrap;
    }
    /* Handouts nest their body inside the heading wrapper, unlike other cards. */
    .pdf-layout-page .preview-handout-head {
      min-height: 0;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: inherit;
      box-shadow: none;
    }
    .pdf-layout-page :is(.preview-handout, .preview-secret-ho) { display: block; }
    .pdf-layout-page .preview-handout-row { display: block; width: 100%; }
    .pdf-layout-page .preview-handout-title { display: inline; font: inherit; transform: none; }
    .pdf-layout-page .preview-handout-body {
      border-top: 0;
      color: #17262b;
      font-size: var(--pdf-font-body);
    }
    .pdf-layout-page .preview-prelude-ho-body { font-size: var(--pdf-font-body); }
    .pdf-layout-page .preview-prelude-ho-section-label {
      display: flex;
      align-items: center;
      gap: 1.5mm;
      margin-bottom: 1mm;
      color: var(--pdf-heading-ink);
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-child-heading);
      font-weight: 800;
    }
    .pdf-layout-page .preview-prelude-ho-section-label::after {
      content: "";
      flex: 1;
      min-width: 0;
      border-bottom: var(--pdf-structural-width) dotted var(--pdf-border-color);
    }
    .pdf-layout-page .preview-prelude-ho-badge {
      gap: 1mm;
      padding: 0.5mm 1mm;
      border: 0;
      background: #ffffff;
      font-size: var(--pdf-font-micro);
      line-height: 1.2;
    }
    .pdf-layout-page .preview-prelude-ho-badge svg { width: 8px; height: 8px; }
    .pdf-layout-page .preview-skill-base { color: #17262b; font-size: var(--pdf-font-body); }
    .pdf-layout-page .preview-skill-base + .preview-skill-grid { margin-top: var(--pdf-nested-gap); }
    /* PDFではコピー操作を提供しないため、案内文とその予約領域を外す。 */
    .pdf-layout-page :is(.preview-handout-copy, .preview-secret-ho-copy) { display: none !important; }
    /* 飛び出しタブは印刷面積を無駄にするため、PDFでは本体内の見出し帯にする。 */
    .pdf-layout-page .preview-secret-ho { margin: 0; overflow: hidden; }
    .pdf-layout-page .preview-secret-ho-tab {
      position: static;
      display: flex;
      align-items: center;
      width: 100%;
      max-width: none;
      min-height: 0;
      box-sizing: border-box;
      padding: .75mm 1.5mm;
      border: 0;
      border-radius: 0;
      background: var(--preview-secret-ho-tab);
      color: var(--preview-secret-ho-tab-text);
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-child-heading);
      line-height: 1.35;
      overflow: visible;
      text-overflow: clip;
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .pdf-layout-page .preview-secret-ho-tab::after {
      flex: none;
      margin-left: auto;
      padding-left: 2mm;
      color: inherit;
      content: "SECRET";
      font-size: var(--pdf-font-micro);
      opacity: .78;
      white-space: nowrap;
    }
    .pdf-layout-page .preview-secret-ho-body {
      display: block;
      white-space: normal;
      font-size: var(--pdf-font-body);
    }
    .pdf-layout-page .preview-secret-ho-content { display: block; white-space: pre-wrap; }
    .pdf-layout-page .preview-article :is(
      .preview-prelude-ho-card,
      .preview-character-card,
      .preview-image-card,
      .preview-explore-item,
      .preview-item-table,
      .preview-item-card,
      .preview-ending-item,
      .preview-choice-item,
      .preview-skill-item,
      .preview-qa-item,
      .preview-secret-ho,
      .preview-handout,
      .preview-opposed,
      .preview-opposed-meta,
      .preview-explore-index
    ) { border-color: var(--pdf-border-color); border-width: var(--pdf-structural-width); }
    /* PDFでは外枠を使わず、背景・見出し・内側の区切りでカードを判別する。 */
    .pdf-layout-page .preview-article :is(
      .preview-prelude-ho-card,
      .preview-character-card,
      .preview-handout,
      .preview-secret-ho,
      .preview-ending-item,
      .preview-choice-item,
      .preview-skill-item,
      .preview-qa-item,
      .preview-chat-item,
      .preview-item-card
    ) {
      border: 0;
      /* These elements are pagination containers. Painting them leaves a ghost
         fragment behind when their protected opening moves to the next column. */
      background: transparent;
    }
    /* Keep dialogue distinct from prose without painting the pagination container. */
    .pdf-layout-page .preview-chat-lines { padding-top: 0; }
    .pdf-layout-page .preview-chat-item { position: static; display: block; padding: 0; }
    .pdf-layout-page .preview-chat-item.is-continuation { --pdf-item-gap: 1mm; }
    .pdf-layout-page .preview-chat-item.is-speaker-change { --pdf-item-gap: 2mm; }
    .pdf-layout-page .preview-chat-name {
      position: static;
      display: inline-block;
      width: fit-content;
      min-height: 0;
      margin: 0 0 1.2mm;
      padding: 0.5mm 1.8mm;
      border: 0;
      border-radius: 0;
      background: var(--quote-tone-border);
      color: var(--color-secret-ho-tab-text);
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-child-heading);
      font-weight: 800;
      letter-spacing: 0;
      line-height: 1.35;
      break-after: avoid-column;
      page-break-after: avoid;
    }
    .pdf-layout-page .preview-chat-item.is-continuation .preview-chat-name { display: none; }
    .pdf-layout-page .preview-chat-item .preview-chat-bubble {
      position: static;
      display: block;
      width: fit-content;
      max-width: 100%;
      margin: 0;
      padding: 1.5mm 2.5mm;
      border: 1px solid var(--quote-tone-border);
      border-radius: 1mm 3mm 3mm 3mm;
      background: transparent;
      box-shadow: none;
      color: #17262b;
      font-size: var(--pdf-font-body);
      line-height: 1.65;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .pdf-layout-page .preview-chat-bubble::before { content: none; }
    .pdf-layout-page .preview-chat-item .preview-chat-comment {
      display: block;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: #52676a;
      font-size: var(--pdf-font-label);
      line-height: 1.6;
      text-align: left;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .pdf-layout-page .preview-chat-name,
    .pdf-layout-page .preview-chat-item .preview-chat-bubble,
    .pdf-layout-page .preview-chat-item .preview-chat-comment {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .pdf-layout-page .preview-chat-item:has(.preview-chat-name):has(.preview-chat-comment) { display: block; padding: 0; }
    /* Only the name and portrait opening stay together; stats and skills may flow. */
    .pdf-layout-page .pdf-character-intro {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 30%);
      gap: 2mm;
      align-items: start;
      padding: 1.5mm 0;
      border-top: 1px dotted var(--pdf-border-color);
      border-bottom: 1px dotted var(--pdf-border-color);
      background: transparent;
    }
    .pdf-layout-page .pdf-character-intro .preview-character-summary {
      grid-column: 1;
      grid-row: 1;
    }
    .pdf-layout-page .pdf-character-intro .preview-character-media {
      grid-column: 2;
      grid-row: 1;
      float: none;
      width: 100%;
      aspect-ratio: 3 / 4;
      object-fit: cover;
      object-position: center top;
      margin: 0;
    }
    .pdf-layout-page .preview-character-card.has-image .preview-character-media {
      break-inside: avoid;
      page-break-inside: avoid;
      margin-top: 0;
    }
    .pdf-layout-page .preview-character-stats {
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 1.8mm 1mm;
      margin-top: 2mm;
    }
    .pdf-layout-page .preview-article :is(
      .preview-character-stat,
      .preview-character-extra-item
    ) { border: 0; }
    .pdf-layout-page .preview-character-extra-item {
      padding: 0;
      background: transparent;
    }
    .pdf-layout-page .preview-character-stat {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: flex-start;
      min-height: 0;
      padding: 0;
      gap: 0;
      background: transparent;
      color: #285d58;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-label);
      line-height: 1.35;
    }
    .pdf-layout-page .preview-character-stat-label {
      min-width: 0;
      inline-size: auto;
      font-family: Consolas, "Courier New", monospace;
      font-size: 1.08em;
      letter-spacing: 0;
      font-weight: 800;
      white-space: nowrap;
    }
    .pdf-layout-page .preview-character-stat-label::after { content: "："; }
    .pdf-layout-page .preview-character-stat-value {
      overflow-wrap: anywhere;
      color: #17262b;
      font-weight: 800;
    }
    .pdf-layout-page .preview-character-stat.danger,
    .pdf-layout-page .preview-character-stat.danger .preview-character-stat-value {
      color: var(--color-text-danger-alt);
    }
    /* Exploration blocks use the same text baseline as other PDF content. */
    .pdf-layout-page .preview-explore-index {
      margin: 0 0 3mm;
      padding: 0;
      border: 0;
      background: transparent;
      overflow: visible;
    }
    .pdf-layout-page .preview-explore-index-title {
      display: none;
      align-items: center;
      min-height: 0;
      margin: 0 0 1mm;
      padding: 0;
      color: #3a5058;
      background: transparent;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-label);
      font-weight: 800;
      letter-spacing: 0.08em;
      line-height: 1.35;
    }
    .pdf-layout-page .preview-explore-index-title::before {
      display: none;
    }
    .pdf-layout-page .preview-explore-index-list {
      gap: 0;
      margin: 0;
    }
    .pdf-layout-page .preview-explore-index > .preview-explore-index-list > .preview-toc-link {
      min-height: 0;
      padding: 0.8mm 0;
      color: #31515a;
      font-size: var(--pdf-font-label);
      line-height: 1.35;
      text-decoration: underline;
      text-decoration-color: var(--pdf-border-color);
      text-decoration-thickness: 1px;
      text-underline-offset: 1.5px;
    }
    .pdf-layout-page .preview-explore-index > .preview-explore-index-list > .preview-toc-link.is-subheading {
      padding-left: 2mm;
    }
    .pdf-layout-page .preview-explore-index > .preview-explore-index-list > .preview-toc-link::after {
      display: none;
    }
    .pdf-layout-page .preview-explore-list { display: block; margin: 0; }
    .pdf-layout-page .preview-explore-list > .preview-explore-item + .preview-explore-item { margin-top: 4.5mm; }
    /* Let a long exploration child start in available space and continue naturally. */
    .pdf-layout-page .preview-child-anchor:has(.preview-explore-item),
    .pdf-layout-page .preview-block:has(.preview-explore-item) {
      break-inside: auto;
      page-break-inside: auto;
    }
    .pdf-layout-page .preview-block:has(.preview-explore-item) > .tag {
      break-after: avoid-column;
      page-break-after: avoid;
    }
    .pdf-layout-page .preview-explore-item {
      --preview-explore-inset: 0;
      --preview-explore-detail-gap: var(--pdf-nested-gap);
      border: 0;
      background: transparent;
      overflow: visible;
      break-inside: auto;
      page-break-inside: auto;
    }
    .pdf-layout-page :is(.preview-explore-item, .pdf-flow-opening) > :is(summary, .preview-explore-summary) {
      padding: 0;
      break-after: avoid-column;
      page-break-after: avoid;
    }
    .pdf-layout-page .preview-explore-detail-list { display: block; }
    .pdf-layout-page .preview-explore-summary + .preview-explore-detail-list { margin-top: 2mm; }
    .pdf-layout-page .preview-explore-detail-list > * + * { margin-top: var(--preview-explore-detail-gap); }
    .pdf-layout-page .preview-explore-heading {
      min-height: 0;
      padding: .75mm 2mm;
      border: 0;
      background: var(--pdf-heading-ink);
      color: #ffffff;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-child-heading);
      font-weight: 800;
      letter-spacing: 0;
      line-height: 1.35;
    }
    .pdf-layout-page .preview-explore-item > .preview-backtoc {
      margin: 3mm 0 0;
      padding: 0;
    }
    .pdf-layout-page .preview-explore-item > .preview-backtoc .preview-toc-link {
      min-height: 0;
      gap: 1.5mm;
      padding: 0;
      border: 0;
      background: transparent;
      color: #31515a;
      font-size: var(--pdf-font-label);
      line-height: 1.35;
    }
    /* Nested exploration skills share the compact label treatment. */
    .pdf-layout-page .preview-article .preview-explore-mini > :is(.tag.tag-skill, .pdf-flow-opening > .tag.tag-skill) {
      display: block;
      width: fit-content;
      max-width: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      color: #31515a;
      font-family: "Noto Sans JP", sans-serif;
      font-size: 8pt;
      font-weight: 800;
      letter-spacing: 0;
      line-height: 1.35;
    }
    .pdf-layout-page .preview-article .preview-explore-mini > .tag.tag-skill + .preview-explore-skill-content {
      margin-top: var(--pdf-label-content-gap);
      padding-top: 0;
    }
    .pdf-layout-page .preview-explore-skill-content { display: block; }
    .pdf-layout-page .preview-character-body {
      padding: 0;
      background: transparent;
    }
    .pdf-layout-page .preview-character-card.has-image > .preview-character-body {
      padding-top: 0;
    }
    /* Align the unpainted body text with each compact heading band. */
    .pdf-layout-page .preview-article :is(
      .preview-prelude-ho-body,
      .preview-handout-body,
      .preview-secret-ho-body,
      .preview-ending-body,
      .preview-choice-answer,
      .preview-skill-text
    ) { padding: 1mm 1.5mm 0; background: transparent; }
    .pdf-layout-page .preview-choice-answer { border-top: 0; }
    /* PDF favors a stable reading order over the live preview's compact two-column meta grid. */
    .pdf-layout-page .preview-item-meta { grid-template-columns: minmax(0, 1fr); }
    .pdf-layout-page :is(.preview-item-panels, .preview-item-meta) {
      gap: 0;
      border: 0;
      background: transparent;
    }
    .pdf-layout-page .preview-item-text {
      min-height: 0;
      padding: 0;
      background: transparent;
    }
    .pdf-layout-page :is(.preview-item-meta-row, .preview-item-effect) {
      min-height: 0;
      padding: 0;
      border: 0;
      background: transparent;
    }
    .pdf-layout-page :is(
      .preview-item-text,
      .preview-item-meta-row strong,
      .preview-item-effect > div,
      .preview-item-meta-row span,
      .preview-item-effect span
    ) { font-size: var(--pdf-font-body); }
    .pdf-layout-page :is(.preview-item-meta-row span, .preview-item-effect span) {
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-label);
      letter-spacing: 0.04em;
    }
    /* A quiet question band keeps Q/A aligned without adding a full card. */
    .pdf-layout-page .preview-qa-item {
      overflow: visible;
      background: transparent;
    }
    .pdf-layout-page .preview-qa-row {
      grid-template-columns: 6mm minmax(0, 1fr);
      align-items: start;
      min-height: 0;
      padding: 1mm;
      background: transparent;
    }
    .pdf-layout-page .preview-qa-row:has(> .preview-qa-mark.q) {
      padding-top: 1.5mm;
      padding-bottom: 1.5mm;
      background: var(--pdf-card-surface);
    }
    .pdf-layout-page .preview-qa-row + .preview-qa-row {
      margin-top: 1mm;
      border-top: 0;
    }
    .pdf-layout-page .preview-qa-mark {
      min-height: 0;
      justify-content: flex-start;
      align-items: flex-start;
      padding: .2mm 0 0;
      border: 0;
      background: transparent;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-label);
      line-height: 1.35;
    }
    .pdf-layout-page .preview-qa-text {
      padding: 0;
      background: transparent;
      color: #17262b;
      font-size: var(--pdf-font-body);
      line-height: 1.65;
    }
    .pdf-layout-page .preview-article :is(
      .preview-prelude-ho-title,
      .preview-character-name,
      .preview-ending-title,
      .preview-choice-trigger,
      .preview-handout-row,
      .preview-skill-head,
      .preview-choice-answer,
      .preview-handout-body,
      .preview-skill-content
    ) { border-color: var(--pdf-border-color); }
    .pdf-layout-page .preview-skill-head { justify-content: flex-start; white-space: normal; }
    .pdf-layout-page .preview-skill-head::before {
      position: static;
      width: auto;
      height: auto;
      flex: none;
      order: 1;
      margin: 0 0 0 auto;
      background: transparent;
      font-size: var(--pdf-font-micro);
      line-height: inherit;
    }
    /* Print the opposed roll as a compact, non-interactive reading aid. */
    .pdf-layout-page .preview-opposed {
      padding: 0;
      border: 0;
      background: transparent;
    }
    .pdf-layout-page .preview-opposed-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 1mm 3mm;
      border: 0;
      background: transparent;
    }
    .pdf-layout-page :is(.preview-opposed-chip, .preview-opposed-result) {
      display: inline-flex;
      flex: 0 1 auto;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 1mm;
      height: auto;
      min-height: 0;
      max-width: 100%;
      margin: 0;
      padding: 1mm 0;
      border: 0;
      background: transparent;
      color: #31515a;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-label);
      font-weight: 800;
      line-height: 1.35;
      text-align: left;
      white-space: normal;
      overflow-wrap: anywhere;
      box-shadow: none;
    }
    .pdf-layout-page .preview-opposed-separator { display: none; }
    .pdf-layout-page .pdf-opposed-value,
    .pdf-layout-page .preview-opposed-result strong {
      min-width: 0;
      color: #17262b;
      font-family: "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", serif;
      font-size: var(--pdf-font-body);
      font-weight: 700;
      text-align: left;
    }
    .pdf-layout-page .preview-opposed-result strong:empty { display: none; }
    .pdf-layout-page .preview-opposed-result.auto-success,
    .pdf-layout-page .preview-opposed-result.success,
    .pdf-layout-page .preview-opposed-result.auto-fail,
    .pdf-layout-page .preview-opposed-result.failure { background: transparent; color: #31515a; }
    .pdf-layout-page .preview-child-content > .preview-character-card + .preview-character-card {
      margin-top: 4mm;
    }
    .pdf-layout-page .preview-block,
    .pdf-layout-page .preview-prelude-item { margin: 0; padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; color: #17262b; font-size: inherit; line-height: inherit; }
    .pdf-layout-page .preview-prelude-item + .preview-prelude-item { margin-top: 4mm; }
    .pdf-layout-page .preview-block > :not(.tag):not(.preview-child-note):not(.preview-scenechange):not(.preview-subheading-heading):not(.preview-subheading2-heading):not(.preview-handout),
    .pdf-layout-page .preview-block > .preview-child-content { width: auto; margin-left: 0; margin-right: 0; }
    .pdf-layout-page .preview-block > .preview-handout { width: 100%; margin-left: 0; margin-right: 0; }
    .pdf-layout-page .preview-block > .preview-child-content { display: block; }
    /* Keep special judgement labels noticeable without letting their preview-sized
       minimum height dominate the compact PDF rhythm. */
    .pdf-layout-page .preview-sancheck .tag {
      display: inline-flex;
      align-items: center;
      min-height: 0;
      margin: 0;
      padding: 0.8mm 2.4mm 0.8mm 1.8mm;
      border: 1px solid currentColor;
      border-radius: 0;
      background: #ffffff;
      box-shadow: none;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-label);
      line-height: 1.3;
    }
    .pdf-layout-page .preview-trigger,
    .pdf-layout-page .preview-trigger-body {
      font-family: "Noto Sans JP", sans-serif;
    }
    .pdf-layout-page .preview-trigger {
      min-height: 0;
      padding: 0 0 0 6mm;
      font-size: var(--pdf-font-child-heading);
      box-shadow: none;
    }
    .pdf-layout-page .preview-trigger-body {
      padding: 0.8mm 2mm;
      line-height: 1.3;
    }
    .pdf-layout-page .preview-scenechange {
      display: inline-flex;
      align-items: center;
      min-height: 0;
      margin: 0;
      padding: 0.8mm 2.4mm 0.8mm 1.8mm;
      border: 1px solid var(--color-border-scenechange);
      border-radius: 0;
      background: var(--color-surface-scenechange);
      color: var(--color-text-scenechange);
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-label);
      font-weight: 800;
      line-height: 1.3;
    }
    .pdf-layout-page :is(.pdf-flow-opening, .pdf-flow-heading-chain) > .preview-subheading-heading + .tag {
      margin-top: 4mm;
    }
    .pdf-layout-page :is(.preview-prelude-item, .pdf-flow-opening) > .preview-prelude-item-title::after {
      content: none;
    }
    body.accordion-editor-ui.pdf-layout-page :is(.preview-prelude-item, .pdf-flow-opening) > .preview-prelude-item-title,
    body.accordion-editor-ui.pdf-layout-page :is(.preview-block, .pdf-flow-opening, .pdf-flow-heading-chain) > .tag:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem) {
      display: block;
      width: fit-content;
      max-width: 100%;
      min-height: 0;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: #31515a;
      box-shadow: none;
      font-family: "Noto Sans JP", sans-serif;
      font-size: var(--pdf-font-child-heading);
      font-weight: 800;
      gap: 0;
      letter-spacing: 0;
      line-height: 1.35;
      break-after: avoid-column;
    }
    body.accordion-editor-ui.pdf-layout-page :is(.preview-prelude-item, .pdf-flow-opening) > .preview-prelude-item-title,
    body.accordion-editor-ui.pdf-layout-page :is(.preview-block, .pdf-flow-opening, .pdf-flow-heading-chain) > .tag.pdf-flow-child-label:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem) {
      width: 100%;
      padding-bottom: 0.8mm;
      border-bottom: var(--pdf-structural-width) dotted var(--pdf-border-color);
      box-sizing: border-box;
    }
    .pdf-layout-page :is(.preview-prelude-item, .pdf-flow-opening) > .preview-prelude-item-title::before,
    body.accordion-editor-ui.pdf-layout-page :is(.preview-block, .pdf-flow-opening, .pdf-flow-heading-chain) > .tag:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem)::before,
    .pdf-layout-page .preview-article .preview-explore-mini > :is(.tag.tag-skill, .pdf-flow-opening > .tag.tag-skill)::before {
      display: inline-block;
      width: auto;
      height: auto;
      margin: 0 1.5mm 0 0;
      background: transparent;
      color: #31515a;
      content: "▶";
      font-family: "Noto Sans JP", sans-serif;
      font-size: 6pt;
      line-height: 1;
      vertical-align: 0.1em;
    }
    .pdf-layout-page :is(.preview-prelude-item, .pdf-flow-opening) > .preview-prelude-item-title + * {
      margin-top: var(--pdf-label-content-gap);
    }
    body.accordion-editor-ui.pdf-layout-page :is(.preview-block, .pdf-flow-opening) > .tag:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem) + * {
      margin-top: var(--pdf-label-content-gap);
    }
    body.accordion-editor-ui.pdf-layout-page :is(.preview-block, .pdf-flow-opening) > .tag:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem) + .preview-child-content,
    body.accordion-editor-ui.pdf-layout-page :is(.preview-block, .pdf-flow-opening) > .tag:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem) + .preview-quote-content {
      padding-top: 0;
    }
    /* Card titles and their text remain separate flow boxes, but may not split
       directly between the two. The text itself keeps the shared three-line rule. */
    .pdf-layout-page :is(
      .preview-skill-head + .preview-skill-text,
      .preview-ending-title + .preview-ending-body,
      .preview-choice-trigger + .preview-choice-answer
    ) {
      break-before: avoid-column;
      page-break-before: avoid;
    }
    body.accordion-editor-ui.pdf-layout-page .preview-block > * + .preview-child-note {
      margin: var(--pdf-label-content-gap) 0 0;
    }
    .pdf-layout-page .preview-kp-info { --pdf-label-content-gap: 1mm; }
    .pdf-layout-page .preview-kp-info .preview-blockquote {
      margin: 0;
      padding: 1.5mm 2mm;
      border: 0;
      background: var(--pdf-private-surface);
      color: var(--pdf-private-ink);
      font-family: "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", serif;
      font-size: var(--font-size-preview-label);
      font-weight: 400;
      line-height: 1.7;
    }
    .pdf-layout-page .preview-prelude-ho-body > .preview-child-note,
    .pdf-layout-page .preview-section > h2 + .preview-section-note {
      margin: var(--pdf-label-content-gap) 0 3mm;
    }
    .pdf-layout-page :is(.preview-section-note, .preview-child-note, .preview-memo) {
      margin: 0 0 3mm;
      padding: 1.5mm 2mm;
      border: 0;
      border-radius: 0;
      background: var(--pdf-card-surface);
      color: #17262b;
      font-family: "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", serif;
      font-size: var(--pdf-font-label);
      font-weight: 400;
      line-height: 1.7;
    }
    .pdf-layout-page :is(.preview-section-note, .preview-child-note, .preview-memo)::before {
      display: block;
      width: fit-content;
      margin: -1.5mm -2mm 1.5mm;
      padding: .6mm 2mm;
      background: var(--pdf-private-surface);
      color: var(--pdf-private-ink);
      font-family: "Noto Sans JP", sans-serif;
      font-size: 7pt;
      line-height: 1.2;
    }
    .pdf-layout-page .preview-child-anchor:has(.preview-item-table) { column-span: all; }
    /* A handout image belongs to its column, not across both text columns. */
    .pdf-layout-page .preview-child-anchor:has(.preview-block-image) { column-span: none; }
    .pdf-layout-page .preview-image-card.download {
      height: auto;
      overflow: visible;
    }
    .pdf-layout-page .preview-image-card.download::before,
    .pdf-layout-page .preview-image-card.download::after { display: none; }
    .pdf-layout-page .preview-image-card.download .preview-image-ticket-shell {
      display: block;
      height: auto;
      overflow: visible;
      -webkit-mask-image: none;
      mask-image: none;
    }
    .pdf-layout-page .preview-image-card.download .preview-image-media {
      height: 38mm;
      border-right: 0;
      border-bottom: 0;
    }
    .pdf-layout-page .preview-image-card.download .preview-image-media::after {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 1;
      border-top: var(--pdf-structural-width) dashed var(--pdf-border-color);
      content: "";
      pointer-events: none;
    }
    .pdf-layout-page .preview-image-card.download .preview-image-media img {
      object-fit: cover;
    }
    .pdf-layout-page .preview-image-card.download .preview-image-body {
      gap: 1.5mm;
      padding: 2.5mm;
    }
    .pdf-layout-page .preview-character-card.has-image .preview-character-media {
      box-sizing: border-box;
      border: 0;
    }
    .pdf-layout-page .preview-character-stats,
    .pdf-layout-page .preview-character-stat {
      font-family: "Noto Sans JP", sans-serif;
    }
    .pdf-layout-page .preview-divider {
      width: 42%;
      height: 0;
      margin: 3mm auto;
      border-top: 1px dashed var(--pdf-border-color);
      border-radius: 0;
      background: none;
    }
    .pdf-layout-page .preview-copy-button,
    .pdf-layout-page .preview-backtoc,
    .pdf-layout-page .preview-outline-toggle,
    .pdf-layout-page .preview-outline-panel,
    .pdf-layout-page .preview-outline-spacer,
    .pdf-layout-page .preview-toc { display: none !important; }
    @media screen and (max-width: 760px) {
      body.pdf-layout-page { padding: 12px; }
      .pdf-layout-page .export-preview-panel { min-height: auto; padding: 18px; }
      .pdf-layout-page .pdf-layout-flow,
      .pdf-layout-page .preview-prelude-body,
      .pdf-layout-page .preview-section-children { column-count: 1; }
    }
    /* Leave page margins entirely to the browser's print settings. */
    @page { size: A4; }
    @media print {
      html, body.pdf-layout-page { background: #ffffff !important; color: #17262b !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      body.accordion-editor-ui.pdf-layout-page { width: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; }
      body.accordion-editor-ui.pdf-layout-page > .export-preview-panel,
      body.accordion-editor-ui.pdf-layout-page .export-preview-shell,
      body.accordion-editor-ui.pdf-layout-page .preview-article { width: 100% !important; max-width: none !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; box-sizing: border-box; }
      body.accordion-editor-ui.pdf-layout-page > .export-preview-panel { background: transparent; box-shadow: none; }
      .pdf-layout-page .pdf-layout-flow { display: block !important; column-count: 2 !important; column-gap: 11mm; column-fill: auto; }
      .pdf-layout-page .preview-prelude-body { display: block !important; column-count: initial !important; }
      .pdf-layout-page .preview-section-children { display: block !important; column-count: initial !important; }
      .pdf-layout-page .preview-block-stack { display: block !important; }
      .pdf-layout-page .preview-hero,
      .pdf-layout-page .scenario-info-table,
      .pdf-layout-page .preview-toc,
      .pdf-layout-page .preview-section-note,
      .pdf-layout-page .preview-child-note,
      .pdf-layout-page .preview-image-card,
      .pdf-layout-page .preview-item-table,
      .pdf-layout-page .preview-opposed,
      .pdf-layout-page .preview-opposed-meta { break-inside: avoid-page; page-break-inside: avoid; }
      /* Flatten NPC wrappers only for print so long profiles can continue naturally. */
      .pdf-layout-page .preview-prelude-item:has(.preview-character-card) { display: contents; }
      /* The flattened wrapper no longer supplies its own spacing. */
      .pdf-layout-page .preview-prelude-item-title:has(+ .preview-prelude-npc-list),
      .pdf-layout-page .preview-prelude-item + .preview-prelude-item .pdf-flow-prelude-start { margin-top: 4mm; }
      .pdf-layout-page .preview-character-card { break-inside: auto; page-break-inside: auto; overflow: visible; }
      .pdf-layout-page .preview-child-anchor { break-inside: auto; page-break-inside: auto; }
      .pdf-layout-page .preview-prelude-item--text { break-inside: auto; page-break-inside: auto; }
      .pdf-layout-page .preview-section > h2,
      .pdf-layout-page .pdf-flow-opening > .pdf-flow-section-heading,
      .pdf-layout-page .pdf-flow-heading-chain > .pdf-flow-section-heading,
      .pdf-layout-page .preview-prelude > summary,
      .pdf-layout-page .preview-block > .tag,
      .pdf-layout-page .preview-prelude-item-title { break-after: avoid-page; page-break-after: avoid; }
      /* Override the generic page-only rule above: PDF headings must not end a column alone. */
      .pdf-layout-page .preview-article .pdf-flow-heading {
        break-after: avoid-column;
        page-break-after: avoid;
      }
      .pdf-layout-page :is(p, li, blockquote, .pdf-flow-text) { orphans: 3; widows: 3; }
    }
  `}function st(e){return`<div class="pdf-layout-flow">${e}</div>`}function ct(e){return String(e||``).replace(/<\/style/gi,`<\\/style`)}function lt(e){return String(e||``).replace(/<\/script/gi,`<\\/script`)}function ut(){return`
    function openPrintDialog() { window.print(); }
    async function waitForPrintableAssets() {
      const images = Array.from(document.images || []);
      await Promise.all(images.map((image) => {
        if (image.complete) return Promise.resolve();
        return new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        });
      }));
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    }
    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-pdf-print]")) openPrintDialog();
    });
    window.addEventListener("load", async () => {
      await waitForPrintableAssets();
      requestAnimationFrame(() => window.setTimeout(openPrintDialog, 80));
    }, { once: true });
  `}function dt({state:e,preview:t,flushRichTextEditors:n,syncFixedInputsToState:r,flushPendingPreviewRender:i,escapeHtml:a,showNotice:o}){async function s(){if(!le(`pdf-export`))return o?.(`PDF保存は会員向けの機能です。`,{tone:`info`}),!1;let s=window.open(``,`_blank`);if(!s)return o?.(`印刷用ページを開けませんでした。ブラウザのポップアップ設定を確認してください。`,{tone:`error`,duration:4200}),!1;s.opener=null;try{n(),r();let o=await Pe({escapeInlineStyle:ct});i();let c=nt({title:`${e.title||`新規シナリオ`} - PDF保存`,stylesheetMarkup:o,frameCss:ot(),previewHtml:st(tt(t,{expandDetails:!0,pdfLayout:!0})),outlineHtml:``,pageScript:ut(),bodyClass:`accordion-editor-ui export-page pdf-layout-page`,escapeHtml:a,escapeInlineStyle:ct,escapeInlineScript:lt});return s.document.open(),s.document.write(c),s.document.close(),!0}catch(e){return s.close(),console.error(`PDF export failed:`,e),o?.(`PDFの印刷用ページを作成できませんでした。もう一度お試しください。`,{tone:`error`,duration:4200}),!1}}return{exportPdf:s}}function ft({preview:e,buildPreviewHtml:t,updatePreviewChild:n,updatePreviewPrelude:r,syncPreviewCharacterSkillWraps:i,renderPreviewOutline:a,syncPreviewOutlineToggle:o,measurePreviewViewportAnchor:s,restorePreviewViewportAnchor:c,syncScenarioCoverEditor:l,syncPreludeEntryPanels:u,renderPreludeHoEditor:d,renderPreludeItemsEditor:f,renderPreludeNpcEditor:p,renderEditor:m,updateEditorSection:h,updateEditorChild:g,normalizeAccordionLabelShells:_,decorateActionButtons:v,syncRichTextEditors:y,hideFloatingTooltip:b,flushRichTextEditors:x,scheduleActiveStickyAddChildRowSync:S}){let C=0;function w(){window.clearTimeout(C),C=0,e.innerHTML=t(),i(),a(),o()}function T(){if(document.documentElement.hasAttribute(`data-native-sticker`)){w();return}let e=s();w(),c(e)}function E(){window.clearTimeout(C),C=window.setTimeout(T,150)}function D(e){e.target.matches(`textarea, input:not([type=checkbox], [type=radio], [type=file])`)?E():T()}function O(){C&&T()}function k(){l(),u(),d(),f(),p(),m(),_(document),v(document),y(document)}function A(e=null){w(),c(e)}let j={npc:p,ho:d,item:f};function M({flushRichText:e=!0,editorSection:t=null,editorChild:i=null,previousChildType:a=i?.type,preludeList:o=``}={}){if(b(),e){if(!i&&!o)x();else{let e=document.activeElement;e?.matches(`[data-rich-text-editor-surface]`)&&x(e.parentElement)}}if(Object.hasOwn(j,o)){j[o](),r();return}let s=t&&i&&g(t,i);!s&&(!t||!h(t))&&k(),S(),s&&!C&&a!==`ending`&&i.type!==`ending`&&n(t,i,a)||A()}return{renderPreview:w,renderPreviewAfterInput:D,flushPendingPreviewRender:O,renderEditorSurface:k,renderPreviewSurface:A,renderAll:M}}function pt({renderAll:e,getEditorScrollContainer:t,getPreviewScrollViewport:n,restorePanelScrollPosition:r,resetPendingScrollState:i}){function a(e){return String(e||``).replace(/\\/g,`\\\\`).replace(/"/g,`\\"`)}function o(e){if(!(e instanceof HTMLElement))return``;let{sectionId:t,childId:n,exploreId:r,exploreDetailId:i}=e.dataset;if(!t||!n||!r||!i)return``;let o=[`[data-section-id="${a(t)}"]`,`[data-child-id="${a(n)}"]`,`[data-explore-id="${a(r)}"]`,`[data-explore-detail-id="${a(i)}"]`].join(``);return e.dataset.exploreDetailField?`${e.tagName.toLowerCase()}[data-explore-detail-field="${a(e.dataset.exploreDetailField)}"]${o}`:e.dataset.exploreDetailSkillField?`${e.tagName.toLowerCase()}[data-explore-detail-skill-field="${a(e.dataset.exploreDetailSkillField)}"]${o}`:e.dataset.action===`set-explore-detail-type`?`button[data-action="set-explore-detail-type"][data-value="${a(e.dataset.value)}"]${o}`:``}function s(t,n){let r=o(t),i=typeof t?.selectionStart==`number`?t.selectionStart:null,a=typeof t?.selectionEnd==`number`?t.selectionEnd:null;if(e(n),!r)return;let s=document.querySelector(r);s instanceof HTMLElement&&(s.focus({preventScroll:!0}),i!==null&&a!==null&&typeof s.setSelectionRange==`function`&&s.setSelectionRange(i,a))}function c(a){let o=t(),s=n(),c=o?o.scrollTop:0,l=s?s.scrollTop:0;i(),e(a),r(o,c),a?.preludeList||r(s,l)}return{renderAllPreservingExploreDetailFocus:s,renderAllPreservingPanelScroll:c}}function mt(){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=null;function n(e){e===t&&(t=null,cancelAnimationFrame(e.frame),e.expandingPanel?.removeAttribute(`data-scroll-with-expansion`))}function r(){if(!t)return;let{moving:e,expandingPanel:r}=t;if(n(t),!r)for(let{panel:t}of e)t.scrollTo({top:t.scrollTop,behavior:`instant`})}function i(i,a,{instant:o=!1}={}){r();let s=i.flatMap(({panel:e,top:t})=>{if(!e||!Number.isFinite(t))return[];let n=Math.max(0,Math.min(e.scrollHeight-e.clientHeight,t));return Math.abs(e.scrollTop-n)>1?[{panel:e,top:n}]:[]}),c=!o&&!e.matches&&s.length>0,l={frame:0,moving:c?s:[]};t=l;for(let{panel:e,top:t}of s)e.scrollTo({top:t,behavior:c?`smooth`:`instant`});let u=performance.now()+1500,d=0;function f(e){l===t&&(d=l.moving.every(({panel:e,top:t})=>{let n=Math.min(t,Math.max(0,e.scrollHeight-e.clientHeight));return Math.abs(e.scrollTop-n)<=1})?d+1:0,d>=(c?3:1)?(n(l),a?.()):e>=u?r():l.frame=requestAnimationFrame(f))}l.frame=requestAnimationFrame(f)}function a(e,i,a){r();let o=e.scrollTop,s={frame:0,moving:[{panel:e}],expandingPanel:e};t=s,e.setAttribute(`data-scroll-with-expansion`,``);let c=!1;a.finished.then(()=>{c=!0},()=>n(s));function l(){if(s!==t)return;let r=c?1:a.effect.getComputedTiming().progress??0,u=r*r*(3-2*r);e.scrollTo({top:o+(i-o)*u,behavior:`instant`}),c?n(s):s.frame=requestAnimationFrame(l)}s.frame=requestAnimationFrame(l)}return{move:i,followExpansion:a,cancel:r,isMoving:e=>t?.moving.some(t=>t.panel===e)??!1}}function ht({editorScrollFrame:e,sectionList:t,leftPanel:n,preview:r,app:i,resizeHandle:a}){let o=`trpgScenarioToolLeftPanelWidth`,s=null,c=0,l=document.documentElement.hasAttribute(`data-native-sticker`),u=window.matchMedia(`(width > 1080px)`),d=mt(),f=null,p=0,m=null,h=0;function g(){cancelAnimationFrame(p),p=0,f=null,d.cancel()}if(l){for(let e of[`wheel`,`pointerdown`,`touchstart`])document.addEventListener(e,g,{capture:!0,passive:!0});document.addEventListener(`keydown`,e=>{(e.key===`Tab`||e.key===`Escape`||!e.target?.closest?.(`input, textarea, select, [contenteditable]`)&&[`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `].includes(e.key))&&g()},!0),window.addEventListener(`resize`,g),document.addEventListener(`visibilitychange`,g)}function _(){g(),cancelAnimationFrame(c),c=0,s=null}function v(){return e||t?.closest(`.panel.left`)||null}function y(e){let t=window.getComputedStyle(e).overflowY;return t===`visible`||t===`clip`}function b(){let e=v();return l&&e&&y(e)?document.scrollingElement:e}function x(e){let t=v();if(!t)return;let n=`smooth`;y(t)?(t.closest(`.left`)||t).scrollIntoView({block:e,inline:`nearest`,behavior:n}):t.scrollTo({top:e===`start`?0:t.scrollHeight,behavior:n})}function S({behavior:e=`auto`}={}){let t=v(),n=E();t&&t.scrollTo({top:0,behavior:e}),n&&n.scrollTo({top:0,behavior:e})}function C(e,t){if(!e||!Number.isFinite(t)||d.isMoving(e))return;let n=Math.max(0,Math.min(t,e.scrollHeight-e.clientHeight));Math.abs(e.scrollTop-n)>.5&&e.scrollTo({top:n,behavior:`instant`})}function w(e){let t=window.innerWidth||1400,n=Math.min(860,Math.max(520,t-360));return Math.max(520,Math.min(n,e))}function T(e,{persist:t=!0}={}){let n=w(e);document.documentElement.style.setProperty(`--left-panel-width`,`${n}px`),t&&localStorage.setItem(o,String(n))}function E(){return r.closest(`.preview-scroll-frame`)||r.closest(`.preview-scroll-viewport`)}function D(){let e=E();if(!e)return null;let t=e.getBoundingClientRect(),n=Array.from(r.querySelectorAll([`.preview-prelude`,`.preview-section[id]`,`.preview-block[id]`,`[data-preview-child-id]`,`[data-preview-qa-id]`,`[data-preview-quote-id]`,`[data-preview-choice-id]`,`[data-preview-ending-id]`,`[data-preview-explore-detail-id]`,`[data-preview-character-entry-id]`,`[data-preview-attack-id]`].join(`,`))).find(e=>e.getBoundingClientRect().bottom>t.top+4);if(!n)return null;let i=``;return n.id?i=`#${n.id}`:n.dataset.previewChildId?i=`[data-preview-child-id="${n.dataset.previewChildId}"]`:n.dataset.previewQaId?i=`[data-preview-qa-id="${n.dataset.previewQaId}"]`:n.dataset.previewQuoteId?i=`[data-preview-quote-id="${n.dataset.previewQuoteId}"]`:n.dataset.previewChoiceId?i=`[data-preview-choice-id="${n.dataset.previewChoiceId}"]`:n.dataset.previewEndingId?i=`[data-preview-ending-id="${n.dataset.previewEndingId}"]`:n.dataset.previewExploreDetailId?i=`[data-preview-explore-detail-id="${n.dataset.previewExploreDetailId}"]`:n.dataset.previewCharacterEntryId?i=`[data-preview-character-entry-id="${n.dataset.previewCharacterEntryId}"]`:n.dataset.previewAttackId&&(i=`[data-preview-attack-id="${n.dataset.previewAttackId}"]`),i?{selector:i,topOffset:n.getBoundingClientRect().top-t.top}:null}function O(e){if(!e?.selector)return;let t=E();if(!t)return;let n=L(r,e.selector);if(!n)return;let i=t.getBoundingClientRect(),a=n.getBoundingClientRect().top-i.top-e.topOffset;Math.abs(a)>.5&&C(t,t.scrollTop+a)}function k(e=``,t=``,{focusSelector:n=``,kind:r=`detail`,feedback:i=!1}={}){if(l){_(),f={editorSelector:e,previewSelector:t,focusSelector:n,kind:r,feedback:i},p=requestAnimationFrame(()=>{let e=f;f=null,p=0,e&&oe(e)});return}s={editorSelector:e,previewSelector:t},n&&(s.editorFocusSelector=n),J()}function A(e){if(f){f.focusSelector=e;return}s??={},s.editorFocusSelector=e,J()}function j(e){s??={},s.editorRevealTarget=e,J()}function M(e){k(`[data-editor-section-id="${e}"]`,`#section-${e}`,{kind:`block`})}function N(e){k(`[data-editor-child-id="${e}"]`,`[data-preview-child-id="${e}"]`,{kind:`block`})}function P(e,t,n){k(`[data-editor-explore-id="${n}"]`,`#explore-${t}-${n}`,{kind:`entry`})}function F(e,t){k(`[data-editor-quote-id="${e}"]`,`[data-preview-quote-id="${e}"]`,{kind:`entry`})}function I(e,t,n=`[data-preview-child-id="${t}"]`){k(e,n,{kind:`entry`})}function L(e,t){return!e||!t?null:e.querySelector(t)}function R(e,t,{align:n=`nearest`,offset:r=0,behavior:i=`smooth`}={}){if(!e||!t)return;let a=r+(e===E()&&(n===`start`||n===`nearest`)?z():0),o=e.getBoundingClientRect(),s=t.getBoundingClientRect(),c=e.scrollTop,l=s.top-o.top+c,u=l+s.height,d=c,f=c+e.clientHeight,p=c;if(n===`start`)p=l-a;else if(n===`center`)p=l-Math.max(0,(e.clientHeight-s.height)/2)-r;else if(n===`end`)p=u-e.clientHeight-r;else if(l-a<d)p=l-a;else if(u>f)p=u-e.clientHeight;else return;e.scrollTo({top:Math.max(0,p),behavior:i})}function z(){let e=E(),t=e?.querySelector(`.preview-fixed-head`);if(!e||!t||window.getComputedStyle(t).position!==`sticky`)return 0;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();return Math.max(0,r.bottom-n.top+12)}function B(e){if(!e||e===`#`)return null;let t=``;try{t=decodeURIComponent(e.slice(1))}catch{t=e.slice(1)}if(!t)return null;let n=document.getElementById(t);return n&&r.contains(n)?n:null}function V(e,{behavior:t=`smooth`}={}){let n=E(),r=B(e);return!n||!r?!1:y(n)?(r.scrollIntoView({block:`start`,inline:`nearest`,behavior:t}),!0):(R(n,r,{align:`start`,behavior:t}),!0)}function H(e){let{action:t}=e;return t===`scroll-to-top-toolbar`?(x(`start`),!0):t===`scroll-to-bottom-toolbar`&&(x(`end`),!0)}function U(e,t,n){let r=12,i=e=>{if(!e)return;let t=window.getComputedStyle(e),n=Number.parseFloat(t.top);t.position===`sticky`&&Number.isFinite(n)&&(r=Math.max(r,n+e.offsetHeight+12))};i(e.querySelector(`#topToolbar`));for(let n=t.parentElement?.closest(`.accordion-section, .accordion-item`);n&&e.contains(n);n=n.parentElement?.closest(`.accordion-section, .accordion-item`))i(n.querySelector(`:scope > :is(.accordion-section-header, .accordion-label-shell)`));let a=(t.closest(`[data-editor-section-id]`)?.querySelector(`:scope > .accordion-body > .add-child-row`))?.getBoundingClientRect(),o=a?.height&&a.bottom>=n.bottom-12&&a.top<n.bottom?n.bottom-a.top+12:12;return{top:r,bottom:o}}function W(e,{owner:t,target:n,isBlockFallback:r},i,a){let o=e.getBoundingClientRect(),{top:s,bottom:c}=i?{top:Math.max(12,z()),bottom:12}:U(e,t,o),l=Math.max(0,e.clientHeight-s-c),u=o.top+s+l*(i?.5:.4),f=n.getBoundingClientRect(),p=i?null:n.closest(`.accordion-section-header, .accordion-label-shell`),m=p?t.getBoundingClientRect().top+p.offsetHeight/2:f.top+(r?0:f.height/2);d.move([{panel:e,top:e.scrollTop+m-u}],a)}function G(e,t,n){if(!e||!t||!e.clientHeight)return null;let r=t.getBoundingClientRect();if(!r.height||!r.width)return null;let i=e.getBoundingClientRect(),{top:a,bottom:o}=n?U(e,t,i):{top:Math.max(12,z()),bottom:12},s=i.top+a,c=i.top+e.clientHeight-o;if(c<=s)return null;let l=r.top+Math.min(r.height,c-s,96),u=r.top<s?r.top-s:Math.max(0,l-c);if(Math.abs(u)<=1)return null;let d=e.scrollTop,f=Math.max(0,Math.min(e.scrollHeight-e.clientHeight,d+u));return Math.abs(f-d)>1?f:null}function K(e,t){let n=L(e,t),r=n?.hidden&&n.nextElementSibling?.matches(`details.custom-select`)?n.nextElementSibling:null;return n?._richTextEditorSurface||r?.querySelector(`summary`)||n}function q(e){return e?.getClientRects().length&&(e.checkVisibility?.()??!0)}function ee(e){return e===`block`||e===`entry`||e===`field-card`||e===`note`}function te(e){let t=e?.querySelector(`:scope > .accordion-body`);if(!t)return null;let n=[`input:not([type], [readonly], [disabled])`,`input[type='text']:not([readonly], [disabled])`,`input[type='number']:not([readonly], [disabled])`,`textarea:not([readonly], [disabled])`].join(`, `);for(let e of t.querySelectorAll(n)){let t=e._richTextEditorSurface||e;if(q(t))return t}return null}function ne(e,t,n,{opening:r=!1}={}){if(n)return{top:12,bottom:document.documentElement.clientHeight-12};let i=e.getBoundingClientRect(),a=U(e,t,i),o=t.closest(`[data-editor-section-id]`)?.querySelector(`:scope > .accordion-body > .add-child-row`),s=o&&getComputedStyle(o),c=s?.position===`sticky`||r&&o?.closest(`.accordion-section.is-opening`)?o.offsetHeight+Math.max(0,parseFloat(s.bottom)||0)+12:0;return{top:i.top+a.top,bottom:i.top+e.clientHeight-Math.max(a.bottom,c)}}function re(e){if(!l)return null;let t=v();if(!t?.contains(e))return null;let n=e.parentElement,r=n.querySelector(`:scope > :is(.accordion-section-header, .accordion-label-shell)`);if(!r)return null;let i=y(t),a=i?document.scrollingElement:t;if(!a)return null;let o=ne(t,n,i,{opening:!0}),s=r.getBoundingClientRect(),c=e.getBoundingClientRect(),u=o.bottom-o.top,f=Math.min(c.height,u-s.height);if(f<=0||s.top<o.top+u/2||s.top>=o.bottom||Math.max(0,Math.min(c.bottom,o.bottom)-Math.max(c.top,o.top))>=f/2)return null;let p=Math.min(a.scrollHeight-a.clientHeight,a.scrollTop+s.top-o.top);return p-a.scrollTop<Math.min(96,u*.2)?null:e=>{e?d.followExpansion(a,p,e):d.move([{panel:a,top:p}],void 0,{instant:!0})}}function ie(e,t,n,{kind:r,inPreview:i=!1}){if(!q(t)||n.bottom<=n.top)return null;let a=t.getBoundingClientRect();if(!a.width||!a.height)return null;let o=n.bottom-n.top,s=r===`block`,c=!i&&ee(r),l=i&&s||r===`entry`&&u.matches,d=!i&&r===`note`&&a.top>n.top+o*.5,f=r===`status`,p=Math.min(a.height,o,c?160:48),m=a.top+p,h=a.top>=n.top-1&&m<=n.bottom+1,g=f&&m>n.top+o*.75;if(h&&!l&&!d&&!g)return null;let _=f?n.top+Math.min(o*.52,o-p):c||l?n.top+Math.min(o*.3,o-p):a.top<n.top?n.top:n.bottom-p,v=e.scrollTop+a.top-_,y=h&&l&&!i?16:1;return Math.abs(v-e.scrollTop)>y?v:null}function ae(e){e?.isConnected&&(clearTimeout(h),m?.classList.remove(`is-new-editor-input`),m=e,e.classList.add(`is-new-editor-input`),h=window.setTimeout(()=>{e.classList.remove(`is-new-editor-input`),m=null},850))}function oe(e){let t=v();if(!t)return;let n=K(t,e.focusSelector),i=q(n)?n:null;i?.focus({preventScroll:!0});let a=L(t,e.editorSelector),o=ee(e.kind),s=i||(o?te(a):null),c=(o?(s||a)?.closest(`.field, .result-card, .speaker-item`):null)||s||a?.querySelector(`:scope > :is(.accordion-section-header, .accordion-label-shell)`)||a,l=t&&y(t),f=[];if(c){let n=l?document.scrollingElement:t,r=ne(t,c,l);f.push({panel:n,top:ie(n,c,r,e)})}if(u.matches){let t=E(),n=L(r,e.previewSelector);if(t&&q(n)){let r=t.getBoundingClientRect(),i={top:r.top+Math.max(12,z()),bottom:r.top+t.clientHeight-12};f.push({panel:t,top:ie(t,n,i,{kind:e.kind,inPreview:!0})})}}let p=c?.querySelector(`:scope > .notes-head`)||c;d.move(f,e.feedback?()=>ae(p):void 0)}function se(e){if(!e)return;let n=v(),i=E(),a=K(l?n:t,e.editorFocusSelector),o=e.editorRevealTarget,s=o===document.activeElement&&n?.contains(o)?o:null,c=a||s||L(n,e.editorSelector),u=L(r,e.previewSelector),f=G(n,c,!0),p=G(i,u,!1);a?.focus({preventScroll:!0}),f!==null&&!d.isMoving(n)&&n.scrollTo({top:f,behavior:`instant`}),p!==null&&i.scrollTo({top:p,behavior:`instant`})}function J(){!s||c||(c=requestAnimationFrame(()=>{let e=s;s=null,c=0,se(e)}))}function ce(){let e=Number.parseInt(localStorage.getItem(o)||``,10);if(Number.isFinite(e)&&T(e,{persist:!1}),!a)return;let t=!1,n=()=>{t&&(t=!1,document.body.classList.remove(`is-resizing`))};a.addEventListener(`pointerdown`,e=>{window.innerWidth<=1080||(t=!0,document.body.classList.add(`is-resizing`),a.setPointerCapture(e.pointerId),e.preventDefault())}),a.addEventListener(`pointermove`,e=>{if(!t||window.innerWidth<=1080||!i)return;let n=i.getBoundingClientRect();T(e.clientX-n.left)}),a.addEventListener(`pointerup`,n),a.addEventListener(`pointercancel`,n),window.addEventListener(`pointerup`,n),window.addEventListener(`resize`,()=>{let e=Number.parseInt(getComputedStyle(document.documentElement).getPropertyValue(`--left-panel-width`),10);Number.isFinite(e)&&T(e)})}return{resetPendingScrollState:_,resetPanelScrollPositions:S,restorePanelScrollPosition:C,getEditorScrollViewport:v,getEditorScrollContainer:b,scrollEditorToEdge:x,getPreviewScrollViewport:E,measurePreviewViewportAnchor:D,restorePreviewViewportAnchor:O,scheduleSectionScroll:M,scheduleChildScroll:N,scheduleExploreScroll:P,scheduleQuoteScroll:F,scheduleNestedScroll:I,scheduleScrollTargets:k,queueEditorFieldFocus:A,queueEditorFocusReveal:j,prepareAccordionScroll:re,scrollPanelToTarget:R,scrollPanelToLinkedHeading:W,scrollPreviewToHash:V,handleEditorScrollAction:H,initializeResizablePanels:ce}}function gt({decorateActionButtons:e,prepareAccordionScroll:t}){function n(e){return String(e||``).trim().toLowerCase().replace(/[^a-z0-9_-]+/g,`-`).replace(/-+/g,`-`).replace(/^-|-$/g,``)}function r(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let r=t.dataset.depth||``,i=t.dataset.variant||``,a=(t.dataset.labelShellClasses||``).split(/\s+/).map(e=>e.trim()).filter(Boolean);if(e.className=Array.from(e.classList).filter(e=>!/^accordion-label-shell--depth-/.test(e)&&!/^accordion-label-shell--variant-/.test(e)&&!/^accordion-label-shell--custom-/.test(e)).join(` `),e.classList.contains(`accordion-label-shell`)||e.classList.add(`accordion-label-shell`),r?(e.dataset.depth=r,e.classList.add(`accordion-label-shell--depth-${r}`)):delete e.dataset.depth,i){let t=n(i);e.dataset.variant=i,t&&e.classList.add(`accordion-label-shell--variant-${t}`)}else delete e.dataset.variant;a.forEach(t=>{let r=n(t);r&&e.classList.add(`accordion-label-shell--custom-${r}`)})}function i(e=document){e?.querySelectorAll&&e.querySelectorAll(`.accordion-item, .accordion-block, .accordion-entry`).forEach(e=>{e.classList.add(`accordion-item`);let t=e.querySelector(`:scope > .accordion-label-shell`),n=t?t.querySelector(`:scope > .accordion-controls`):e.querySelector(`:scope > .accordion-controls`),i=t?t.querySelector(`:scope > .accordion-title-row`):e.querySelector(`:scope > .accordion-title-row`);if(t){r(t,e),i&&t.appendChild(i),n&&t.appendChild(n);return}if(n&&i){let t=i.nextSibling,a=document.createElement(`div`);a.className=`accordion-label-shell`,r(a,e),e.insertBefore(a,i),a.appendChild(i),a.appendChild(n),t&&t.parentNode===e&&e.insertBefore(a,t);return}if(i){let t=document.createElement(`div`);t.className=`accordion-label-shell`,r(t,e),e.insertBefore(t,i),t.appendChild(i)}})}function a(e,t){!e||!(e instanceof HTMLElement)||(e.classList.toggle(`is-collapsed`,!!t),e.classList.toggle(`panel-collapsed`,!!t))}function o(e){return e?.dataset.toggleState||((e?.textContent||``).includes(`開く`)?`collapsed`:`expanded`)}function s(e){if(!e||!(e instanceof HTMLElement))return null;let t=e.lastElementChild;return t instanceof HTMLElement?t:null}let c=new WeakMap;function l(e,n,r){if(!e){r?.();return}let i=n===`expand`,a=c.get(e);if(a?.mode===n)return;function o(){let t=getComputedStyle(e);return{blockSize:t.blockSize,marginBlockStart:t.marginBlockStart,marginBlockEnd:t.marginBlockEnd}}let s=a?o():null,l=a?getComputedStyle(e).opacity:null;a?.animation.cancel(),c.delete(e),i&&e.classList.remove(`collapsed-body`);let u=i?t?.(e):null;if(typeof e.animate!=`function`||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){delete e.dataset.accordionMotion,u?.(),r?.();return}let d=getComputedStyle(e),f=o(),p=e.getBoundingClientRect().height,m=[d.paddingBlockStart,d.paddingBlockEnd,d.borderBlockStartWidth,d.borderBlockEndWidth].reduce((e,t)=>e+(parseFloat(t)||0),0),h={blockSize:d.boxSizing===`border-box`?`${m}px`:`0px`,marginBlockStart:`0px`,marginBlockEnd:`${-m}px`},g=!!e.closest(`#preludeBody`),_=(g?i?160:145:i?240:220)+Math.min(g?45:200,Math.max(0,(p-600)*.08)),v=d.opacity,y=l??(i?0:v),b=10/_,x=58/_,S=i?[{offset:b,opacity:y},{offset:x,opacity:v}]:[{offset:1-x,opacity:y},{offset:1-b,opacity:0}];e.dataset.accordionMotion=n;let C=e.animate([{...s??(i?h:f),opacity:y,easing:`ease`},...S,{...i?f:h,opacity:i?v:0}],{duration:_,fill:`both`});c.set(e,{mode:n,animation:C}),u?.(C),C.onfinish=()=>{c.get(e)?.animation===C&&(c.delete(e),delete e.dataset.accordionMotion,C.cancel(),r?.())}}function u(e,t){l(e,`expand`,t)}function d(e,t){l(e,`collapse`,t)}function f(t,n){t&&(t.dataset.toggleState=n?`collapsed`:`expanded`,e(t.parentElement||t))}return{sanitizeAccordionVariantClassName:n,applyAccordionLabelShellMeta:r,normalizeAccordionLabelShells:i,setRootCollapsedState:a,getToggleStateFromButton:o,getCollapsibleBody:s,animateExpandBody:u,animateCollapseBody:d,syncToggleButtonDom:f}}function _t({leftPanel:e,getToggleStateFromButton:t,getCollapsibleBody:n,setRootCollapsedState:r,syncToggleButtonDom:i,animateExpandBody:a,animateCollapseBody:o,scheduleActiveStickyAddChildRowSync:s}){let c=null;function l(e){let t=e?.dataset.action;if(!t)return null;switch(t){case`section-toggle`:return e.closest(`[data-editor-section-id]`);case`child-toggle`:return e.closest(`[data-editor-child-id]`);case`qa-toggle`:return e.closest(`[data-editor-qa-id]`);case`quote-toggle`:return e.closest(`[data-editor-quote-id]`);case`choice-toggle`:return e.closest(`[data-editor-choice-id]`);case`ending-toggle`:return e.closest(`[data-editor-ending-id]`);case`explore-toggle`:return e.closest(`[data-editor-explore-id]`);case`explore-detail-toggle`:return e.closest(`[data-editor-explore-detail-id]`);case`character-entry-toggle`:return e.closest(`[data-editor-character-entry-id]`);case`character-stats-toggle`:case`character-attacks-toggle`:case`character-image-toggle`:return e.closest(`[data-character-panel]`);case`prelude-item-toggle`:return e.closest(`.accordion-prelude-entry`);case`prelude-ho-toggle`:return e.closest(`.accordion-prelude-entry[data-prelude-ho-id]`);case`prelude-npc-toggle`:return e.closest(`[data-prelude-npc-entry-id]`);case`prelude-npc-stats-toggle`:return e.closest(`[data-prelude-npc-stats-panel]`);case`prelude-npc-attacks-toggle`:return e.closest(`[data-prelude-npc-attacks-panel]`);case`prelude-npc-image-toggle`:return e.closest(`[data-prelude-npc-image-panel]`);default:return null}}function u(){if(!c)return;let{row:e,timer:t}=c;t&&window.clearTimeout(t),e?.classList.remove(`is-sticky-reveal`,`is-sticky-reveal-visible`),c=null}function d(t,n){if(!(t instanceof HTMLElement)||!(n instanceof HTMLElement)||!(e instanceof HTMLElement))return;let r=n.querySelector(`:scope > .add-child-row`);if(!(r instanceof HTMLElement))return;let i=e.getBoundingClientRect();r.getBoundingClientRect().bottom<=i.bottom+1||(r.classList.add(`is-sticky-reveal`),t.classList.remove(`is-opening`),r.offsetHeight,requestAnimationFrame(()=>{r.isConnected&&r.classList.add(`is-sticky-reveal-visible`)}),c={row:r,timer:window.setTimeout(()=>{r.classList.remove(`is-sticky-reveal`,`is-sticky-reveal-visible`),c?.row===r&&(c=null)},260)})}function f(e,c,f){u();let p=t(e)===`collapsed`,m=l(e),h=n(m);if(p){c(),r(m,!1),i(e,!1);let t=m?.classList.contains(`accordion-section`);t&&m.classList.add(`is-opening`),a(h,()=>{t&&(d(m,h),m.classList.remove(`is-opening`)),s()});return}o(h,()=>{c(),h&&h.classList.add(`collapsed-body`),m?.classList.remove(`is-opening`),r(m,!0),i(e,!0),s()})}return{getCurrentToggleRoot:l,runToggleAnimation:f}}var vt=[`attack`,`explore-detail`,`explore`,`qa`,`quote`,`choice`,`ending`,`character-entry`,`child`];function yt({state:e,preview:t,sectionList:n,setRootCollapsedState:r,getCollapsibleBody:i,syncToggleButtonDom:a,scheduleActiveStickyAddChildRowSync:o,flushPendingPreviewRender:s,resetPendingScrollState:c,getEditorScrollViewport:l,getPreviewScrollViewport:u,scrollPanelToTarget:d}){function f(e){let t=u();return!e||!t?!1:(c(),d(t,e,{align:`center`,behavior:`instant`}),!0)}function p(e,t){r(e,!1),e.dataset.collapsed=`false`,i(e)?.classList.remove(`collapsed-body`),a(e.querySelector(`button[data-action="${t}"]`),!1)}function m(t){let r=e.sections.find(e=>e.children.some(e=>e.id===t));if(!r)return;let i=r.children.find(e=>e.id===t);if(!i)return;let a=n.querySelector(`[data-editor-child-id="${CSS.escape(t)}"]`);if(a){if(r.collapsed){let e=a.closest(`[data-editor-section-id]`);e&&p(e,`section-toggle`),r.collapsed=!1}return i.collapsed&&=(p(a,`child-toggle`),!1),o(),a}}function h(e){let t=l();if(!t)return;let n=m(e);n&&(c(),d(t,n,{align:`start`,offset:80,behavior:`instant`}))}function g(e){e&&(s(),f(t.querySelector(`[data-preview-child-id="${e}"]`)))}function _(e){if(!(e instanceof HTMLElement))return!1;s();for(let n of vt){let r=`data-editor-${n}-id`,i=e.closest(`[${r}]`)?.getAttribute(r);if(i&&f(t.querySelector(`[data-preview-${n}-id="${CSS.escape(i)}"]`)))return!0}return!1}return{revealEditorChild:m,scrollEditorToChild:h,scrollPreviewToChild:g,scrollPreviewToEditorTarget:_}}var bt=`data-editor-section-id`,xt=`data-panel-link-key`,St=[...vt.map(e=>`[data-editor-${e}-id]`),`[${bt}]`,`[${xt}]`].join(`, `),Ct=`.preview-section[id^='section-']`,wt=[...vt.map(e=>`[data-preview-${e}-id]`),Ct,`[${xt}]`].join(`, `),Tt=[`.preview-section > h2`,`.tag`,`.preview-subheading-heading`,`.preview-subheading2-heading`,`.preview-explore-heading`,`.preview-qa-mark`,`.preview-choice-trigger`,`.preview-ending-title`,`.preview-chat-name`,`.preview-character-name`,`.preview-character-skill-main`,`[data-preview-disclosure-link]`,`.preview-panel-heading--scenario`,`.preview-prelude-item-title`].join(`, `),Et=`.accordion-section-header[data-section-kind] .accordion-heading, .accordion-title-row .accordion-title, .field[data-panel-link-key] label`,Dt=`.accordion-section-header, .accordion-label-shell`;function Ot(e,t,n){let r=t?`editor`:`preview`,i=t?`preview`:`editor`,a=e.closest(t?St:wt);if(!a)return null;let o=a.getAttribute(xt);if(o)return n.querySelector(`[${xt}="${CSS.escape(o)}"]`);if(t&&a.hasAttribute(bt)){let e=CSS.escape(`section-${a.getAttribute(bt)}`);return n.querySelector(`#${e}`)}if(!t&&a.matches(Ct)){let e=CSS.escape(a.id.slice(8));return n.querySelector(`[${bt}="${e}"]`)}for(let e of vt){let t=a.getAttribute(`data-${r}-${e}-id`);if(t)return n.querySelector(`[data-${i}-${e}-id="${CSS.escape(t)}"]`)}return null}function kt(e){return[...e.querySelectorAll(Tt)].find(t=>t.closest(wt)===e)}function At(e,t){let n=t?wt:St;do{let r=t?kt(e):e.querySelector(`:scope > .accordion-section-header .accordion-heading, :scope > .accordion-label-shell .accordion-title`)??(e.matches(`.field`)?e.querySelector(`label`):null),i=r??e;if(i.getClientRects().length&&(i.checkVisibility?.()??!0))return{owner:e,target:i,isBlockFallback:!r};e=e.parentElement?.closest(n)}while(e);return null}function jt(e,t,n,r){let i=e.getBoundingClientRect(),a=t.getBoundingClientRect(),o=Math.max(0,a.left+t.clientLeft),s=Math.max(0,a.top+t.clientTop),c=Math.min(document.documentElement.clientWidth,a.left+t.clientLeft+t.clientWidth),l=Math.min(document.documentElement.clientHeight,a.top+t.clientTop+t.clientHeight),u=Math.max(i.left,o),d=Math.min(i.right,c),f=Math.max(i.top,s),p=Math.min(n?i.top+24:i.bottom,i.bottom,l);if(d-u<8||p-f<8)return null;let m=(f+p)/2;if(![u+4,(u+d)/2].some(t=>e.contains(document.elementFromPoint(t,m))))return null;let h=(r?null:e.closest(Dt)?.querySelector(`.mini-buttons`))?.getBoundingClientRect().right;return{x:r?u-14:Math.min(h?h+14:d+18,document.documentElement.clientWidth-10),y:m}}function Mt(e,t,n,{revealEditorChild:r,revealEditorPrelude:i,flushPendingPreviewRender:a,resetPendingScrollState:o,scrollPanelToLinkedHeading:s}){if(!e||!n)return;let c=window.matchMedia(`(width > 1080px)`),l=null;function u(){l?.remove(),l=null}function d({target:e,isBlockFallback:t},n,r){if(!c.matches||document.hidden||!e.isConnected)return;let i=jt(e,n,t,r);if(!i)return;let a=document.createElement(`span`);a.className=`panel-link-marker`,a.setAttribute(`aria-hidden`,`true`),a.toggleAttribute(`data-points-left`,!r),a.style.left=`${i.x}px`,a.style.top=`${i.y}px`,a.addEventListener(`animationend`,()=>{l===a&&u()},{once:!0}),l=a,document.body.append(a)}function f(l,f){if(!c.matches||!(l.target instanceof Element)||l.target.closest(`a, button:not([data-preview-disclosure-link]), input, textarea, select, [data-copy-text]`))return;let p=l.target.closest(f?Et:Tt);if(!p&&!f&&!l.target.closest(`summary, details`)&&(p=l.target.closest(`[data-preview-child-id]`)),!p)return;p.closest(`[data-preview-linked-disclosure]`)&&l.preventDefault(),u(),f&&a();let m=Ot(p,f,f?t:e);if(!m)return;if(f)for(let e=m.parentElement?.closest(`details`);e&&t.contains(e);e=e.parentElement?.closest(`details`))e.open=!0;else{let e=m.closest(`[data-editor-child-id]`)?.dataset.editorChildId;e?r(e):i(m)}let h=At(m,f);if(!h)return;let g=f?n:e;o(),s(g,h,f,()=>d(h,g,f))}e.addEventListener(`click`,e=>f(e,!0)),t.addEventListener(`click`,e=>f(e,!1)),document.addEventListener(`scroll`,u,{capture:!0,passive:!0}),window.addEventListener(`resize`,u),document.addEventListener(`visibilitychange`,u)}function Nt({sectionList:e,leftPanel:t,topToolbar:n}){let r=0;function i(r){let i=r.getBoundingClientRect(),a=t?.getBoundingClientRect(),o=a?.top??0,s=a?.bottom??window.innerHeight,c=n?.getBoundingClientRect(),l=c&&c.bottom>o&&c.top<s,u=l?c.bottom:o,d=l&&c.top<=o+16,f=[...e.querySelectorAll(`.add-child-row.is-sticky-active`)].map(e=>e.getBoundingClientRect()).filter(e=>e.top>i.bottom&&e.top<s).reduce((e,t)=>Math.min(e,t.top),s);return{rect:i,panelTop:o,toolbarEdge:u,toolbarBottom:u+8,toolbarIsSticky:d,bottom:f-8,visibleBottom:f}}function a(e){let t=i(e),n=Math.max(0,t.rect.top-t.toolbarBottom),r=!t.toolbarIsSticky&&n<360;return{...t,top:r?t.panelTop+8:t.toolbarBottom,visibleTop:r?t.panelTop:t.toolbarEdge,overlaysToolbar:r}}function o(e){if(!e)return;if(e.classList.remove(`open-up`),e.classList.remove(`custom-select-over-toolbar`),e.style.removeProperty(`--custom-select-menu-max-height`),!e.open){e.removeAttribute(`data-command-menu-sized`),e.style.removeProperty(`--command-menu-width`);return}let t=a(e),n=Math.max(0,t.rect.top-t.top),r=Math.max(0,t.bottom-t.rect.bottom),i=n>r,o=i?n:r;e.classList.toggle(`open-up`,i),e.classList.toggle(`custom-select-over-toolbar`,t.overlaysToolbar),e.style.setProperty(`--custom-select-menu-max-height`,`${Math.max(120,Math.floor(o-6))}px`);let s=e.matches(`.add-child-main > .console-child-type-picker`)?e.nextElementSibling:null;if(s?.matches(`.add-child-button`)){let n=s.getBoundingClientRect().right-t.rect.left;e.style.setProperty(`--command-menu-width`,`${n}px`),e.setAttribute(`data-command-menu-sized`,``)}}function s(e){if(!(e instanceof HTMLElement))return;let t=e.closest(`.add-child-row`);if(!(t instanceof HTMLElement))return;let n=t.querySelector(`details.custom-select[open]`)!==null;t.classList.toggle(`has-open-custom-select`,n)}function c(){e.querySelectorAll(`.accordion-section`).forEach(e=>{let t=e.querySelector(`.add-child-row`);if(!(t instanceof HTMLElement))return;let n=t.querySelector(`details.custom-select[open]`)!==null;t.classList.toggle(`has-open-custom-select`,n)})}function l(){e.querySelectorAll(`details.custom-select[open]:not([data-native-option-picker])`).forEach(e=>{let t=a(e);if(!(t.rect.top>=t.visibleTop&&t.rect.bottom<=t.visibleBottom)){e.open=!1,e.classList.remove(`open-up`),e.classList.remove(`custom-select-over-toolbar`),e.style.removeProperty(`--custom-select-menu-max-height`),s(e);return}o(e)})}function u(){r||=window.requestAnimationFrame(()=>{r=0,l()})}function d(t=null){e.querySelectorAll(`details.custom-select[open]`).forEach(e=>{t&&e===t||(e.open=!1,e.classList.remove(`open-up`),e.classList.remove(`custom-select-over-toolbar`),e.style.removeProperty(`--custom-select-menu-max-height`),s(e))})}return{updateCustomSelectDirection:o,syncAddChildCustomSelectState:s,syncAllAddChildCustomSelectStates:c,scheduleOpenCustomSelectLayoutSync:u,closeCustomSelects:d}}function Pt({queueEditorFieldFocus:e,scheduleScrollTargets:t}){function n(e,n){t(e,n,{focusSelector:e,kind:`note`,feedback:!0})}function r(e){n(`textarea[data-section-field="notes"][data-section-id="${CSS.escape(e)}"]`,`#${CSS.escape(`section-${e}`)} > .preview-section-note`)}function i(e,t){let r=CSS.escape(t);n(`textarea[data-child-field="notes"][data-section-id="${CSS.escape(e)}"][data-child-id="${r}"]`,`[data-preview-child-id="${r}"] .preview-child-note`)}return{focusEditorFieldAfterRender:e,focusSectionNotesAfterRender:r,focusChildNotesAfterRender:i}}function Ft(e){if(!e||!document.documentElement.hasAttribute(`data-native-sticker`))return null;let t=new WeakMap,n=`.native-resize-grip`,r=0,i=null,a=0;function o(e){return e.target.closest?.(n)}function s(e){let t=Math.round(e.getBoundingClientRect().height),n=getComputedStyle(e),r=Math.ceil(parseFloat(n.minHeight)||32),i=Math.floor(parseFloat(n.maxHeight)||Math.max(1600,t));return{surface:e,height:t,min:r,max:Math.max(r,i)}}function c(e,{min:t,max:n},r){e.setAttribute(`aria-valuemin`,String(t)),e.setAttribute(`aria-valuemax`,String(n)),e.setAttribute(`aria-valuenow`,String(r)),e.setAttribute(`aria-valuetext`,`高さ ${r} ピクセル`)}function l(e,t,n){let r=Math.round(Math.max(t.min,Math.min(t.max,n))),i=`${r}px`;t.surface.style.height!==i&&(t.surface.style.height=i,c(e,t,r))}function u(){a=0,i?.grip.isConnected&&l(i.grip,i,i.height+i.y-i.startY)}e.addEventListener(`pointerdown`,e=>{let n=o(e),r=t.get(n);!r||i||!e.isPrimary||e.button!==0||r.disabled||r.readOnly||(e.preventDefault(),i={...s(r),grip:n,pointer:e.pointerId,startY:e.clientY,y:e.clientY},n.setPointerCapture(e.pointerId),n.classList.add(`is-dragging`))}),e.addEventListener(`pointermove`,e=>{i?.pointer===e.pointerId&&(i.y=e.clientY,a||=requestAnimationFrame(u))});function d(e){i?.pointer===e.pointerId&&(a&&(cancelAnimationFrame(a),u()),i.grip.classList.remove(`is-dragging`),i=null)}for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,d);return e.addEventListener(`focusin`,e=>{let n=o(e),r=t.get(n);if(!r)return;let i=s(r);c(n,i,i.height)}),e.addEventListener(`keydown`,e=>{let n=o(e),r=t.get(n);if(!r||r.disabled||r.readOnly||![`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key))return;e.preventDefault();let i=s(r),a=e.shiftKey?40:16,c={Home:i.min,End:i.max,ArrowUp:i.height-a,ArrowDown:i.height+a}[e.key];l(n,i,c)}),function(e){if(e.hidden||e.disabled||e.readOnly||e.nextElementSibling?.matches(n))return;e.id||=`pilemicon-resize-surface-${++r}`;let i=document.createElement(`div`);i.className=`native-resize-grip`,i.tabIndex=0,i.setAttribute(`role`,`separator`),i.setAttribute(`aria-label`,`入力欄の高さを調整`),i.setAttribute(`aria-controls`,e.id),i.setAttribute(`aria-orientation`,`horizontal`),t.set(i,e),e.after(i)}}function It({leftPanel:e,sectionList:t}){let n=0;function r(){if(!(e instanceof HTMLElement)||!t)return``;let n=e.getBoundingClientRect().bottom-4,r=``;return t.querySelectorAll(`.accordion-section[data-editor-section-id]`).forEach(e=>{let t=e.querySelector(`:scope > .accordion-body:not(.collapsed-body)`)?.querySelector(`:scope > .add-child-row`);if(!(t instanceof HTMLElement))return;let i=e.getBoundingClientRect();t.getBoundingClientRect().top<=n&&i.bottom>n&&(r=e.dataset.editorSectionId||``)}),r}function i(){if(!t)return;let e=r();t.querySelectorAll(`.accordion-section[data-editor-section-id]`).forEach(t=>{let n=t.querySelector(`:scope > .accordion-body > .add-child-row`);n instanceof HTMLElement&&n.classList.toggle(`is-sticky-active`,t.dataset.editorSectionId===e)})}function a(){n||=window.requestAnimationFrame(()=>{n=0,i()})}return{scheduleActiveStickyAddChildRowSync:a}}function Lt({escapeHtml:e,findEndingTargetByTitle:t,endingAnchorId:n,findChild:r,addResizeGrip:i}){function a(e){return/<\s*\/?\s*(strong|b|em|i|br|div|p|span)\b/i.test(String(e||``))}function o(t){let n=String(t||``).replace(/\r\n?/g,`
`);return n?a(n)?n:e(n).replace(/\n/g,`<br>`):``}function s(e){let t=String(e.style?.fontWeight||``).trim().toLowerCase();if(!t)return!1;if(t===`bold`||t===`bolder`)return!0;let n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=600}function c(e){return String(e.style?.fontStyle||``).trim().toLowerCase()===`italic`}function l(e){let t=String(e||``).replace(/\r\n?/g,`
`);if(!t)return``;let n=t.replace(/(?:<br>\s*){3,}/g,`<br><br>`);return/^(?:\s|<br>)*$/i.test(n)?``:n}function u(e){let t=String(e||``).replace(/\r\n?/g,`
`);return t?t.replace(/\n{3,}/g,`

`):``}function d(r){let i=String(r||``);return i?i.split(/(\[\[[^[\]]+\]\])/g).map(r=>{let i=r.match(/^\[\[([^[\]]+)\]\]$/);if(!i)return e(r).replace(/\n/g,`<br>`);let a=t(i[1]);return a?`<a class="preview-inline-link" href="#${e(n(a.childId,a.itemId))}">${e(a.title)}</a>`:e(r).replace(/\n/g,`<br>`)}).join(``):``}function f(t,n={}){let{withEndingLinks:r=!1,plainText:i=!1}=n;if(t.nodeType===Node.TEXT_NODE){let n=t.textContent||``;return n?i?n:r?d(n):e(n).replace(/\n/g,`<br>`):``}if(t.nodeType!==Node.ELEMENT_NODE)return``;let a=t,o=a.tagName.toLowerCase();if(o===`br`)return i?`
`:`<br>`;if(o===`div`||o===`p`){let e=Array.from(a.childNodes).map(e=>f(e,n)).join(``);return i?e?`${e}${e.endsWith(`
`)?``:`
`}`:`
`:e?`${e}<br>`:`<br>`}let l=Array.from(a.childNodes).map(e=>f(e,n)).join(``);return l?i?l:((o===`em`||o===`i`||c(a))&&(l=`<em>${l}</em>`),(o===`strong`||o===`b`||s(a))&&(l=`<strong>${l}</strong>`),l):``}function p(e){let t=document.createElement(`template`);return t.innerHTML=o(e),l(Array.from(t.content.childNodes).map(e=>f(e)).join(``))}function m(e,{withEndingLinks:t=!1}={}){let n=p(e);if(!n)return``;let r=document.createElement(`template`);return r.innerHTML=n,l(Array.from(r.content.childNodes).map(e=>f(e,{withEndingLinks:t})).join(``)).replace(/<br>\s*<br>/g,`<br><span class="rich-text-paragraph-break" aria-hidden="true"></span>`)}function h(e){let t=p(e);if(!t)return``;let n=document.createElement(`template`);return n.innerHTML=t,u(Array.from(n.content.childNodes).map(e=>f(e,{plainText:!0})).join(``))}function g(e){return p(e?e.innerHTML:``)}function _(e){return m(e)}function v(e){return m(e,{withEndingLinks:le(`ending-links`)})}function y(e){if(!(e instanceof HTMLTextAreaElement)||e.dataset.richText===`off`||e.classList.contains(`line`))return!1;let t=e.dataset.sectionId,n=e.dataset.childId;if(t&&n&&e.dataset.childField===`body`){let e=r(t,n);if(e&&e.type===`list`)return!1}return!0}function b(e,{force:t=!1}={}){if(!(e instanceof HTMLTextAreaElement))return;let n=e._richTextEditorSurface;if(!(n instanceof HTMLElement)||!t&&document.activeElement===n)return;let r=p(e.value);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.placeholder=e.getAttribute(`placeholder`)||``,n.className=[`rich-text-editor`,...Array.from(e.classList).filter(e=>e!==`rich-text-source`)].join(` `).trim()}function x(e){e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function S(e,{dispatch:t=!1,normalizeSurface:n=!1}={}){if(!(e instanceof HTMLTextAreaElement))return;let r=e._richTextEditorSurface;if(!(r instanceof HTMLElement))return;let i=g(r);e.value!==i&&(e.value=i,t&&x(e)),(n||!i)&&b(e,{force:!0})}function C(e){if(!y(e))return;let t=e._richTextEditorSurface;t instanceof HTMLElement||(t=document.createElement(`div`),t.contentEditable=`true`,t.dataset.richTextEditorSurface=`true`,t.setAttribute(`role`,`textbox`),t.setAttribute(`aria-multiline`,`true`),e.classList.add(`rich-text-source`),e.setAttribute(`aria-hidden`,`true`),e.tabIndex=-1,e.insertAdjacentElement(`afterend`,t),e._richTextEditorSurface=t,t._richTextSource=e),b(e,{force:!0})}function w(e=document){e.querySelectorAll(`textarea`).forEach(e=>{C(e),i?.(e._richTextEditorSurface||e)})}function T(e=document){e.querySelectorAll(`[data-rich-text-editor-surface='true']`).forEach(e=>{let t=e._richTextSource;t instanceof HTMLTextAreaElement&&S(t,{dispatch:!0})})}function E(e){if(document.queryCommandSupported&&document.queryCommandSupported(`insertHTML`))return document.execCommand(`insertHTML`,!1,e);let t=window.getSelection();if(!t||!t.rangeCount)return!1;let n=t.getRangeAt(0);n.deleteContents();let r=n.createContextualFragment(e),i=r.lastChild;return n.insertNode(r),i&&(n.setStartAfter(i),n.collapse(!0),t.removeAllRanges(),t.addRange(n)),!0}function D(){return document.queryCommandSupported&&document.queryCommandSupported(`insertLineBreak`)?document.execCommand(`insertLineBreak`):E(`<br>`)}function O(t){return E(e(String(t||``).replace(/\r\n?/g,`
`)).replace(/\n/g,`<br>`))}function k(e){let t=window.getSelection();if(!t||t.isCollapsed||!t.rangeCount)return!1;let n=t.getRangeAt(0);return e.contains(n.commonAncestorContainer)}function A(e){let t=window.getSelection();if(!t||!t.rangeCount)return!1;let n=t.getRangeAt(0);if(!e.contains(n.commonAncestorContainer))return!1;let r=new Set([`B`,`STRONG`,`I`,`EM`]),i=n.endContainer.nodeType===Node.ELEMENT_NODE?n.endContainer:n.endContainer.parentElement;for(;i&&i.parentElement&&i.parentElement!==e&&r.has(i.parentElement.tagName);)i=i.parentElement;if(i&&i!==e&&r.has(i.tagName)){let e=document.createRange();return e.setStartAfter(i),e.collapse(!0),t.removeAllRanges(),t.addRange(e),!0}return n.collapse(!1),t.removeAllRanges(),t.addRange(n),!0}function j(e,t){return k(e)?(document.execCommand(t,!1),A(e),document.queryCommandState&&document.queryCommandState(t)&&document.execCommand(t,!1),!0):!1}return{nl2br:_,renderTextWithEndingLinks:v,richTextToPlainText:h,shouldUseRichTextEditor:y,syncRichTextEditorValue:S,syncRichTextEditors:w,flushRichTextEditors:T,insertRichTextLineBreak:D,insertPlainTextIntoRichText:O,applyRichTextInlineCommand:j}}function Rt({entry:e,extraHtml:t=``,attrs:n=``,escapeHtml:r,nl2br:i}){return`
    <div class="preview-character-card${e.imageUrl?` has-image`:``}"${n?` ${n}`:``}>
      ${e.name?`<div class="preview-character-name">${r(e.name)}</div>`:``}
      <div class="preview-character-body">
        ${e.imageUrl?`<img class="preview-character-media" src="${r(e.imageUrl)}" alt="${r(e.name||`character`)}">`:``}
        <div class="preview-character-summary">
          ${e.summary?`<p>${i(e.summary)}</p>`:``}
          ${e.status?`<div class="preview-character-profile">${i(e.status)}</div>`:``}
        </div>
        ${t?`<div class="preview-character-details">${t}</div>`:``}
      </div>
    </div>
  `}function zt({entry:e,escapeHtml:t,createDefaultCharacterStats:n,characterStatOptions:r}){let i={...n(),...e.characterStats||{}},a=(Array.isArray(e.activeCharacterStats)?e.activeCharacterStats:r.map(e=>e.key).filter(e=>i[e])).map(e=>{let t=r.find(t=>t.key===e);return t?[e,t.label,i[e]]:null}).filter(Boolean);return a.length?`
    <div class="preview-character-stats">
      ${a.map(([e,n,r])=>`
              <div class="preview-character-stat${[`HP`,`MP`,`SAN値`,`DB`].includes(n)?` danger`:``}" data-preview-character-stat="${t(e)}"><span class="preview-character-stat-label">${t(n)}</span><span class="preview-character-stat-value">${t(r||``)}</span></div>
      `).join(``)}
    </div>
  `:``}function Bt({entry:e,escapeHtml:t,buildCharacterAttackRows:n}){return!Array.isArray(e.characterAttacks)||!e.characterAttacks.length?``:`
    <div class="preview-character-extra">
      ${n(e.characterAttacks).map(e=>`
        <div class="preview-character-extra-row${e.type===`pair`?` is-pair`:` is-single`}">
          ${e.items.map(e=>`
            <div class="preview-character-extra-item" data-preview-attack-id="${t(e.id)}">
              <div class="preview-character-skill-main">${t(e.name||`所持技能`)}${e.damage?`：${t(e.damage)}%`:``}</div>
              ${e.note?`<div class="preview-character-skill-note">${t(e.note)}</div>`:``}
            </div>
          `).join(``)}
        </div>
      `).join(``)}
    </div>
  `}var Vt=[[[`edition`,`バージョン`],[`secretHo`,`秘匿HO`]],[[`players`,`プレイ人数`],[`playTime`,`プレイ時間`]],[[`trend`,`シナリオ傾向`],[`lossRate`,`ロスト率`]],[[`explorer`,`探索者について`]],[[`recommendedSkill`,`推奨技能・その他`]]];function Ht({state:e,escapeHtml:t}){let n=Vt.filter(t=>t.some(([t])=>e.info[t])).map(n=>`
      <div class="scenario-info-${n.length===1?`row`:`pair`}">
        ${n.map(([n,r])=>`
          <div class="scenario-info-label" data-scenario-info-key="${n}">${t(r)}</div>
          <div class="scenario-info-value">${t(e.info[n]||``)}</div>
        `).join(``)}
      </div>
    `);return n.length?`
    <div class="scenario-info-table" data-panel-link-key="scenario-info">
      <div class="preview-panel-heading preview-panel-heading--scenario">シナリオ概要</div>
      ${n.join(``)}
    </div>
  `:``}function Ut({state:e,escapeHtml:t}){return e.coverImageUrl?`
    <div class="preview-cover">
      <img src="${t(e.coverImageUrl)}" alt="サムネイル">
      <div class="preview-cover-classification" aria-label="機密情報">
        CONFIDENTIAL
      </div>
    </div>
  `:``}function Wt({state:e,escapeHtml:t}){let n=[e.info.edition,e.info.secretHo?`秘匿HO：${e.info.secretHo}`:``,e.info.players,e.info.playTime,e.info.trend,e.info.lossRate?`ロスト率：${e.info.lossRate}`:``].filter(Boolean);return`
    <section class="preview-hero${e.coverImageUrl?` has-cover`:` is-empty`}">
      ${e.coverImageUrl?Ut({state:e,escapeHtml:t}):`
          <div class="preview-cover preview-cover-placeholder">
            <div class="preview-cover-placeholder-mark" aria-label="サムネイル未設定">
              <i class="fa-regular fa-image" aria-hidden="true"></i>
              <div>
                <span>COVER IMAGE</span>
                <strong>NO IMAGE SELECTED</strong>
              </div>
            </div>
          </div>
        `}
      <div class="preview-hero-body">
        <h1>${t(e.title||`新規シナリオ`)}</h1>
        ${n.length?`
          <div class="preview-hero-meta">
            ${n.map(e=>`<span class="preview-hero-chip">${t(e)}</span>`).join(``)}
          </div>
        `:``}
      </div>
    </section>
  `}function Gt(e,t){return t(e.body||``).split(`
`).map(e=>e.trim()).filter(Boolean)}function Kt(e){return e===`circle`||e===`dot`?`circle`:e===`number`?`number`:`check`}function qt(e,t){return e===`circle`||e===`dot`?`<span class="preview-list-marker" aria-hidden="true"><i class="fa-regular fa-circle preview-list-circle"></i></span>`:e===`number`?`<span class="preview-list-marker preview-list-number" aria-hidden="true">${t+1}：</span>`:`<span class="preview-list-marker" aria-hidden="true"><i class="fa-solid fa-check preview-list-check"></i></span>`}function Jt({child:e,richTextToPlainText:t,renderTextWithEndingLinks:n}){let r=e.listStyle||`check`,i=Gt(e,t);return i.length?i.map((e,t)=>`
    <div class="preview-list-item preview-list-item-${Kt(r)}">
      ${qt(r,t)}
      <span class="preview-list-text">${n(e)}</span>
    </div>
  `).join(``):``}function Yt(e,{open:t=!0,headingClass:n=``,summaryClass:r=``}={}){let i=`<button type="button" class="preview-disclosure-link" data-preview-disclosure-link>${e}</button>`;return`<summary class="${r}" data-preview-linked-disclosure tabindex="-1">${n?`<span class="${n}" role="heading" aria-level="3">${i}</span>`:i}<button type="button" class="preview-disclosure-toggle" data-preview-disclosure-toggle aria-expanded="${t}" aria-label="${t?`閉じる`:`開く`}"></button></summary>`}function Xt(e){let{child:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,ensureExploreDetailSkillState:a,skillTitleText:o,renderTextWithEndingLinks:s,nl2br:c,sancheckToneClass:l,sancheckKindLabel:u,richTextToPlainText:d,handoutIconClass:f,handoutIconLabel:p}=e;if(t.type!==`explore`)return null;let m=e=>{a(e);let t=e.skillResults||{},n=!!String(e.body||``).trim(),i=e.activeSkillResults.some(e=>!!t[e]),c=`<div class="preview-skill-grid">${[`success`,`failure`,`critical`,`fumble`].map(n=>e.activeSkillResults.includes(n)&&t[n]?`<div class="preview-skill-item"><div class="preview-skill-head ${n}">${{success:`成功`,failure:`失敗`,critical:`クリティカル`,fumble:`ファンブル`}[n]}</div><div class="preview-skill-text">${s(t[n])}</div></div>`:``).join(``)}</div>`;return`<div class="preview-explore-mini" data-preview-explore-detail-id="${r(e.id)}"><div class="tag tag-skill">${r(o(e.title,e.body2))}</div>${n||i?`<div class="preview-child-content preview-explore-skill-content">${n?`<p class="preview-explore-detail-text preview-skill-base">${s(e.body)}</p>`:``}${i?c:``}</div>`:``}</div>`},h=e=>{if(e.type===`skill`)return m(e);if(e.type===`sancheck`)return`<div class="preview-explore-mini" data-preview-explore-detail-id="${r(e.id)}"><div class="preview-sancheck"><span class="tag ${l(e.kind||`san`)}">${r(u(e.kind||`san`))}：${e.body?r(e.body):`未入力`}</span></div></div>`;if(e.type===`handout`){let t=d(e.body||``),n=e.title?`${e.title}\n${t}`.trim():t;return`<div class="preview-explore-mini" data-preview-explore-detail-id="${r(e.id)}"><button type="button" class="preview-handout" data-copy-text="${r(n)}"><div class="preview-handout-head"><span class="preview-handout-row"><span class="preview-handout-icon"><i class="${f(e.handoutIcon||`book`)}" aria-hidden="true"></i></span><span class="preview-handout-title">${r(e.title||p(e.handoutIcon||`book`))}</span><span class="preview-handout-copy" data-copy-feedback>クリックでコピー</span></span><span class="preview-handout-body">${e.body?c(e.body):`情報を入力してください。`}</span></div></button></div>`}return`<div class="preview-explore-mini" data-preview-explore-detail-id="${r(e.id)}">${e.body?`<p class="preview-explore-detail-text">${s(e.body)}</p>`:``}</div>`},g=t.exploreItems&&t.exploreItems.length?t.exploreItems:[];return`<div class="preview-block">${n(t)?`<div class="tag tag-explore">${r(i(t))}</div>`:``}${g.length?`<div class="preview-child-content"><div class="preview-explore-index" id="explore-index-${r(t.id)}"><div class="preview-explore-index-title">探索箇所一覧</div><div class="preview-explore-index-list">${g.map((e,n)=>`<a class="preview-toc-link is-subheading" data-navigation-number="${String(n+1).padStart(2,`0`)}" href="#explore-${r(t.id)}-${r(e.id)}">${r(e.title||`探索箇所${n+1}`)}</a>`).join(``)}</div></div><div class="preview-explore-list">${g.map((n,i)=>{let a=r(n.title||`探索箇所${i+1}`),o=e.linkedDisclosure?Yt(a,{headingClass:`preview-explore-heading`}):`<summary><h3 class="preview-explore-heading">${a}</h3></summary>`,s=n.detailBlocks?.length?n.detailBlocks:[{type:`text`,body:n.detail||``,body2:``,title:``,kind:`san`,collapsed:!1}];return`<details class="preview-explore-item" id="explore-${r(t.id)}-${r(n.id)}" data-preview-explore-id="${r(n.id)}" open>
        ${o}
        <div class="preview-explore-detail-list">${s.map(h).join(``)}</div>
        <div class="preview-backtoc"><a class="preview-toc-link" href="#explore-index-${r(t.id)}">探索箇所一覧に戻る</a></div>
      </details>`}).join(``)}</div></div>`:``}${t.notes?`<p class="muted preview-child-note">${c(t.notes)}</p>`:``}</div>`}function Zt({child:e,mode:t,escapeHtml:n,renderChild:r}){let i=r(e,t);return i.trim()?`<div class="preview-child-anchor" id="child-${n(e.id)}" data-preview-child-id="${n(e.id)}">${i}</div>`:``}function Qt({children:e,mode:t,escapeHtml:n,renderChild:r}){let i=e.map(e=>Zt({child:e,mode:t,escapeHtml:n,renderChild:r})).join(``);return i?`<div class="preview-block-stack">${i}</div>`:``}function $t({state:e,escapeHtml:t,nl2br:n,renderScenarioHero:r,renderScenarioInfo:i,renderScenarioPrelude:a,renderScenarioToc:o,renderSectionChildren:s}){return`
    ${r()}
    ${i()}
    ${a()}
    ${o()}
    ${e.sections.length===0?``:e.sections.map(e=>`
        <div class="preview-section" id="section-${t(e.id)}">
          <h2>${t(e.title||`大見出し`)}</h2>
          ${e.notes?`<p class="muted preview-section-note">${n(e.notes)}</p>`:``}
          ${e.children.length?`<div class="preview-section-children">${s(e.children)}</div>`:``}
        </div>
      `).join(``)}
  `}function en({state:e,escapeHtml:t,linkClass:n}){let r=0,i=0,a=0;return e.sections.map(e=>(r+=1,i=0,a=0,`
    <a class="${n}" data-navigation-number="${String(r).padStart(2,`0`)}" href="#section-${t(e.id)}">${t(e.title||`大見出し`)}</a>
    ${(e.children||[]).filter(e=>e.type===`subheading`||e.type===`subheading2`).map((e,r)=>{let o=e.type===`subheading2`,s=o?String(++a).padStart(2,`0`):String(++i).padStart(2,`0`);return o||(a=0),`
        <a class="${n} is-subheading ${o?`is-subheading2`:``}" data-navigation-number="${s}" href="#${o?`subheading2-${t(e.id)}`:`subheading-${t(e.id)}`}">${t(e.title||`${o?`小見出し`:`中見出し`}${r+1}`)}</a>
      `}).join(``)}
  `)).join(``)}function tn({state:e,escapeHtml:t}){return e.sections.length?`
    <div class="preview-toc" id="scenario-toc">
      <div class="preview-toc-title preview-panel-heading">目次</div>
      <div class="preview-toc-list">
        ${en({state:e,escapeHtml:t,linkClass:`preview-toc-link`})}
      </div>
    </div>
  `:``}function nn({state:e,escapeHtml:t}){return e.sections.length?en({state:e,escapeHtml:t,linkClass:`preview-outline-link`}):``}function rn({state:e,linkedDisclosure:t,escapeHtml:n,nl2br:r,ensureCharacterAttackState:i,renderPreviewCharacterCard:a,buildCharacterStatusMarkup:o,buildCharacterAttacksMarkup:s}){let c=[];return e.prelude.url&&c.push(`
      <div class="preview-prelude-item" data-panel-link-key="prelude-url">
        <div class="preview-prelude-item-title">シナリオ配布場所</div>
        <a class="preview-prelude-link" href="${n(e.prelude.url)}" target="_blank" rel="noopener noreferrer">${n(e.prelude.url)}</a>
      </div>
    `),e.prelude.notice&&c.push(`
      <div class="preview-prelude-item preview-prelude-item--text" data-panel-link-key="prelude-notice">
        <div class="preview-prelude-item-title">事前に伝えたいこと</div>
        <div>${r(e.prelude.notice)}</div>
      </div>
    `),e.prelude.background&&c.push(`
      <div class="preview-prelude-item preview-prelude-item--text" data-panel-link-key="prelude-background">
        <div class="preview-prelude-item-title">シナリオ背景</div>
        <div>${r(e.prelude.background)}</div>
      </div>
    `),(e.prelude.npcEntries||[]).length&&c.push(`
      <div class="preview-prelude-item" data-panel-link-key="prelude-npc">
        <div class="preview-prelude-item-title">NPC情報</div>
        <div class="preview-prelude-npc-list">
          ${(e.prelude.npcEntries||[]).map(e=>(i(e),a(e,`
              ${o(e)}
              ${s(e)}
            `,`data-preview-character-entry-id="${n(e.id)}" data-panel-link-key="prelude-npc:${n(e.id)}"`))).join(``)}
        </div>
      </div>
    `),(e.prelude.hoEntries||[]).length&&c.push(`
      <div class="preview-prelude-item" data-panel-link-key="prelude-ho">
        <div class="preview-prelude-item-title">ハンドアウト</div>
        <div class="preview-prelude-ho-list">
          ${(e.prelude.hoEntries||[]).map((e,t)=>`
            <div class="preview-prelude-ho-card" data-panel-link-key="prelude-ho:${n(e.id)}">
              <div class="preview-character-name preview-prelude-ho-title">
                <span class="preview-prelude-ho-title-text">HO${t+1}${e.name?`：${n(e.name)}`:``}</span>
                <span class="preview-prelude-ho-badge ${e.secretType===`open`?`is-open`:`is-secret`}">
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="${e.secretType===`open`?`M5 7V4.5a3 3 0 0 1 6 0M3 7h10v7H3z`:`M5 7V5a3 3 0 0 1 6 0v2M3 7h10v7H3z`}"/></svg>
                  ${e.secretType===`open`?`秘匿なし`:`秘匿あり`}
                </span>
              </div>
              <div class="preview-prelude-ho-body">
                ${e.summary?`
                  <div class="preview-prelude-ho-section">
                    <div class="preview-prelude-ho-section-label">概要</div>
                    <div>${r(e.summary)}</div>
                  </div>
                `:``}
                ${e.secretType!==`open`&&e.secret?`
                  <div class="preview-prelude-ho-section">
                    <div class="preview-prelude-ho-section-label">秘匿</div>
                    <div>${r(e.secret)}</div>
                  </div>
                `:``}
                ${e.notes?`<p class="muted preview-child-note">${r(e.notes)}</p>`:``}
              </div>
            </div>
          `).join(``)}
        </div>
      </div>
    `),(e.prelude.items||[]).forEach((e,t)=>{!e.title&&!e.body||c.push(`
      <div class="preview-prelude-item preview-prelude-item--text" data-panel-link-key="prelude-item:${n(e.id)}">
        <div class="preview-prelude-item-title">${n(e.title||`項目 ${t+1}`)}</div>
        <div>${e.body?r(e.body):``}</div>
      </div>
    `)}),c.length?`
    <details class="preview-prelude" data-panel-link-key="prelude"${e.prelude.collapsed?``:` open`}>
      ${t?Yt(`シナリオを始めるにあたって`,{open:!e.prelude.collapsed,summaryClass:`preview-panel-heading`}):`<summary class="preview-panel-heading">シナリオを始めるにあたって</summary>`}
      <div class="preview-prelude-body">
        ${c.join(``)}
      </div>
    </details>
  `:``}function an({child:e,shouldRenderPreviewLabel:t,escapeHtml:n,effectiveBlockTitle:r,nl2br:i}){if(e.type!==`qa`)return null;let a=(e.qaItems||[]).filter(e=>String(e?.q||``).trim()||String(e?.a||``).trim());return`
      <div class="preview-block">
        ${t(e)?`<div class="tag tag-qa">${n(r(e))}</div>`:``}
        ${a.length?`
          <div class="preview-child-content">
            <div class="preview-qa-lines">
            ${a.map(e=>{let t=!!String(e.q||``).trim(),r=!!String(e.a||``).trim();return`
              <div class="preview-qa-item" data-preview-qa-id="${n(e.id)}">
                ${t?`
                  <div class="preview-qa-row">
                    <div class="preview-qa-mark q">Q</div>
                    <div class="preview-qa-text">${i(e.q)}</div>
                  </div>
                `:``}
                ${r?`
                  <div class="preview-qa-row">
                    <div class="preview-qa-mark a">A</div>
                    <div class="preview-qa-text">${i(e.a)}</div>
                  </div>
                `:``}
              </div>
            `}).join(``)}
            </div>
          </div>
        `:``}
        ${e.notes?`<p class="muted preview-child-note">${i(e.notes)}</p>`:``}
      </div>
    `}function on({child:e,computeOpposedRoll:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,renderTextWithEndingLinks:a,renderListItemsMarkup:o,sancheckToneClass:s,nl2br:c}){let l=dn({child:e,computeOpposedRoll:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,nl2br:c});if(l!==null)return l;switch(e.type){case`divider`:return`<div class="preview-divider" aria-hidden="true"></div>`;case`toc`:return`
          <div class="preview-block">
            <div class="preview-backtoc">
              <a class="preview-toc-link" href="#scenario-toc">目次に戻る</a>
            </div>
          </div>
        `;case`scene`:return`
          <div class="preview-block preview-block--flowable">
            ${n(e)?`<div class="tag tag-scene">${r(i(e))}</div>`:``}
            ${e.body?`<div class="preview-child-content"><p>${a(e.body)}</p></div>`:``}
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`prose`:return`
          <div class="preview-block preview-block--flowable">
            ${e.body?`<p>${a(e.body)}</p>`:``}
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`subheading`:return`
          <div class="preview-block" id="subheading-${r(e.id)}">
            <h3 class="preview-subheading-heading">${r(e.title||`中見出し`)}</h3>
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`subheading2`:return`
          <div class="preview-block" id="subheading2-${r(e.id)}">
            <h4 class="preview-subheading2-heading">${r(e.title||`小見出し`)}</h4>
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`scenechange`:return`
          <div class="preview-block">
            <div class="preview-scenechange">シーン変更${e.body?`：${r(e.body)}`:``}</div>
          </div>
        `;case`sancheck`:return`
          <div class="preview-block">
            <div class="preview-sancheck">
              ${n(e)?`<span class="tag ${s(e.sancheckKind||`san`)}">${r(i(e))}：${e.body?r(e.body):`未入力`}</span>`:`<span>${e.body?r(e.body):`未入力`}</span>`}
            </div>
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`checkitem`:return`
          <div class="preview-block">
            <div class="preview-sancheck">
              ${n(e)?`<span class="tag tag-checkitem ${r(e.checkitemKind||`confirm`)}">${r(i(e))}：${e.body?r(e.body):`未入力`}</span>`:`<span>${e.body?r(e.body):`未入力`}</span>`}
            </div>
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`trigger`:return`
          <div class="preview-block">
            <div class="preview-trigger ${r(e.triggerTone||`purple`)}">
              <span class="preview-trigger-body">${e.body?r(e.body):`未入力`}</span>
            </div>
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`description`:return`
          <div class="preview-block preview-block--flowable">
            ${n(e)?`<div class="tag tag-desc">${r(i(e))}</div>`:``}
            ${e.body||e.body2?`<div class="preview-child-content">${e.body?`<p>${a(e.body)}</p>`:``}${e.body2?`<p>${a(e.body2)}</p>`:``}</div>`:``}
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`truth`:return`
          <div class="preview-block preview-block--flowable preview-kp-info">
            ${n(e)?`<div class="tag tag-truth">${r(i(e))}</div>`:``}
            ${e.body||e.body2?`<div class="preview-child-content">${e.body?`<blockquote class="preview-blockquote">${a(e.body)}</blockquote>`:``}${e.body2?`<p>${a(e.body2)}</p>`:``}</div>`:``}
          </div>
        `;case`memo`:return`
          <div class="preview-block preview-block--flowable">
            ${n(e)?`<div class="tag tag-memo">${r(i(e))}</div>`:``}
            ${e.body||e.body2?`<div class="preview-child-content">${e.body?`<p>${a(e.body)}</p>`:``}${e.body2?`<p>${a(e.body2)}</p>`:``}</div>`:``}
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `;case`list`:{let t=o(e);return`
          <div class="preview-block preview-block--flowable">
            ${n(e)?`<div class="tag tag-memo">${r(i(e))}</div>`:``}
            ${t?`<div class="preview-child-content"><div class="preview-list-bullets">${t}</div></div>`:``}
            ${e.notes?`<p class="muted preview-child-note">${c(e.notes)}</p>`:``}
          </div>
        `}default:return null}}function sn({child:e,shouldRenderPreviewLabel:t,escapeHtml:n,effectiveBlockTitle:r,renderTextWithEndingLinks:i,nl2br:a}){if(e.type!==`choices`)return null;let o=e.choiceItems&&e.choiceItems.length?e.choiceItems:e.body?e.body.split(`
`).map(e=>({text:e,destination:``})):[];return`
      <div class="preview-block">
        ${t(e)?`<div class="tag tag-choice">${n(r(e))}</div>`:``}
        ${o.length?`
          <div class="preview-child-content">
            <div class="preview-choice-list">
            ${o.map(e=>`
              <div class="preview-choice-item" data-preview-choice-id="${n(e.id)}">
                <div class="preview-choice-trigger" role="button" tabindex="0" aria-expanded="false">
                  <i class="fa-solid fa-caret-right" aria-hidden="true"></i>${n(e.text||`未入力`)}
                </div>
                <div class="preview-choice-answer">${e.destination?i(e.destination):``}</div>
              </div>
            `).join(``)}
            </div>
          </div>
        `:``}
        ${e.notes?`<p class="muted preview-child-note">${a(e.notes)}</p>`:``}
      </div>
    `}function cn({child:e,ensureEndingState:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,endingAnchorId:a,renderTextWithEndingLinks:o,nl2br:s}){return e.type===`ending`?(t(e),`
      <div class="preview-block">
        ${n(e)?`<div class="tag tag-memo">${r(i(e))}</div>`:``}
        ${e.endingItems.length?`
          <div class="preview-child-content">
            <div class="preview-ending-list">
            ${e.endingItems.map((t,n)=>{let i=!!String(t.body||``).trim();return`
                <div class="preview-ending-item" id="${r(a(e.id,t.id))}" data-preview-ending-id="${r(t.id)}">
                  <div class="preview-ending-title">${r(t.title||`END ${n+1}`)}</div>
                  ${i?`<div class="preview-ending-body">${o(t.body)}</div>`:``}
                </div>
              `}).join(``)}
            </div>
          </div>
        `:``}
        ${e.notes?`<p class="muted preview-child-note">${s(e.notes)}</p>`:``}
      </div>
    `):null}function ln({child:e,shouldRenderPreviewLabel:t,escapeHtml:n,effectiveBlockTitle:r,speakerLabel:i,quoteToneForSpeaker:a,nl2br:o}){if(e.type!==`quote`)return null;let s=e.quoteItems&&e.quoteItems.length?e.quoteItems:[];return`
      <div class="preview-block">
        ${t(e)?`<div class="tag tag-quote">${n(r(e))}</div>`:``}
        ${s.length?`
          <div class="preview-child-content preview-quote-content">
            <div class="preview-chat-lines">
            ${s.map((t,r)=>{let c=i(e,t),l=a(e,t.speakerId,c),u=s[r-1],d=u?i(e,u):``,f=t.kind!==`comment`&&u?.kind!==`comment`&&!!t.line&&!!u?.line,p=f&&!!c&&c===d&&t.speakerId===u.speakerId;return`
              <div class="preview-chat-item tone-${l}${p?` is-continuation`:``}${f&&c&&d&&!p?` is-speaker-change`:``}" data-preview-quote-id="${n(t.id)}">
                ${c?`<div class="preview-chat-name">${n(c)}</div>`:``}
                ${t.line?t.kind===`comment`?`<div class="preview-chat-comment">${o(t.line)}</div>`:`<div class="preview-chat-bubble tone-${l}">${o(t.line)}</div>`:``}
              </div>
            `}).join(``)}
            </div>
          </div>
        `:``}
        ${e.notes?`<p class="muted preview-child-note">${o(e.notes)}</p>`:``}
      </div>
    `}function un({child:e,ensureSkillState:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,renderTextWithEndingLinks:a,nl2br:o}){if(e.type!==`skill`)return null;t(e);let s=e.skillResults||{},c=e.activeSkillResults.some(e=>!!s[e]);return`
      <div class="preview-block">
        ${n(e)?`<div class="tag tag-skill">${r(i(e))}</div>`:``}
        ${e.body||c?`<div class="preview-child-content preview-skill-content">
        ${e.body?`<p class="preview-skill-base">${a(e.body)}</p>`:``}
        <div class="preview-skill-grid">
          ${e.activeSkillResults.includes(`success`)&&s.success?`
            <div class="preview-skill-item">
              <div class="preview-skill-head success">成功</div>
              <div class="preview-skill-text">${a(s.success)}</div>
            </div>
          `:``}
          ${e.activeSkillResults.includes(`failure`)&&s.failure?`
            <div class="preview-skill-item">
              <div class="preview-skill-head failure">失敗</div>
              <div class="preview-skill-text">${a(s.failure)}</div>
            </div>
          `:``}
          ${e.activeSkillResults.includes(`critical`)&&s.critical?`
            <div class="preview-skill-item">
              <div class="preview-skill-head critical">クリティカル</div>
              <div class="preview-skill-text">${a(s.critical)}</div>
            </div>
          `:``}
          ${e.activeSkillResults.includes(`fumble`)&&s.fumble?`
            <div class="preview-skill-item">
              <div class="preview-skill-head fumble">ファンブル</div>
              <div class="preview-skill-text">${a(s.fumble)}</div>
            </div>
          `:``}
        </div>
        </div>`:``}
        ${e.notes?`<p class="muted preview-child-note">${o(e.notes)}</p>`:``}
      </div>
    `}function dn({child:e,computeOpposedRoll:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,nl2br:a}){if(e.type!==`opposedroll`)return null;let o=t(e.opposedActive,e.opposedPassive);return`
      <div class="preview-block">
        ${n(e)?`<div class="tag tag-opposedroll">${r(i(e))}</div>`:``}
        <div class="preview-child-content">
          <div class="preview-opposed">
            <div class="preview-opposed-meta">
              <label class="preview-opposed-chip">対抗先（受動側） <span class="preview-opposed-separator">|</span> <input type="text" value="${r(e.opposedPassive||``)}" data-preview-opposed="passive" data-child-id="${e.id}" placeholder="18"></label>
              <label class="preview-opposed-chip">探索者（能動側） <span class="preview-opposed-separator">|</span> <input type="text" value="${r(e.opposedActive||``)}" data-preview-opposed="active" data-child-id="${e.id}" placeholder="12"></label>
              <div class="preview-opposed-result${o&&o.status!==`normal`?` ${o.status}`:``}">
                <span data-preview-opposed-label="${e.id}">${o===null?`成功値`:o.status===`normal`?`${o.label}：`:`${o.label}！`}</span>
                <strong data-preview-opposed-result="${e.id}">${o!==null&&o.status===`normal`?`${o.value}％`:``}</strong>
              </div>
            </div>
          </div>
        </div>
        ${e.notes?`<p class="muted preview-child-note">${a(e.notes)}</p>`:``}
      </div>
    `}function fn({child:e,ensureItemState:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,renderTextWithEndingLinks:a,nl2br:o}){if(e.type!==`item`)return null;t(e);let s=!!(e.itemDescription||e.itemObtainAt||e.itemUseAt||e.itemEffect);return`
      <div class="preview-block">
        ${n(e)?`<div class="tag tag-item">${r(i(e))}</div>`:``}
        ${s?`
          <div class="preview-child-content">
            <div class="preview-item-list">
            <div class="preview-item-card">
              ${e.itemDescription?`<div class="preview-item-text">${a(e.itemDescription)}</div>`:``}
              <div class="preview-item-panels">
                <div class="preview-item-meta">
                  ${e.itemObtainAt?`<div class="preview-item-meta-row"><span>GET</span><strong>${r(e.itemObtainAt)}</strong></div>`:``}
                  ${e.itemUseAt?`<div class="preview-item-meta-row"><span>USE</span><strong>${r(e.itemUseAt)}</strong></div>`:``}
                </div>
                ${e.itemEffect?`<div class="preview-item-effect"><span>EFFECT</span><div>${a(e.itemEffect)}</div></div>`:``}
              </div>
            </div>
            </div>
          </div>
        `:``}
        ${e.notes?`<p class="muted preview-child-note">${o(e.notes)}</p>`:``}
      </div>
    `}function pn({child:e,ensureCharacterEntries:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,ensureCharacterAttackState:a,renderPreviewCharacterCard:o,buildCharacterStatusMarkup:s,buildCharacterAttacksMarkup:c,nl2br:l}){return e.type===`character`?(t(e),`
      <div class="preview-block">
        ${n(e)?`<div class="tag tag-character">${r(i(e))}</div>`:``}
        ${e.characterEntries.length?`<div class="preview-child-content">${e.characterEntries.map(e=>(a(e),o(e,`
            ${s(e)}
            ${c(e)}
          `,`data-preview-character-entry-id="${r(e.id)}"`))).join(``)}</div>`:``}
        ${e.notes?`<p class="muted preview-child-note">${l(e.notes)}</p>`:``}
      </div>
    `):null}function mn({child:e,shouldRenderPreviewLabel:t,escapeHtml:n,effectiveBlockTitle:r,imageModeLabel:i,nl2br:a}){if(e.type!==`image`)return null;let o=!!e.imageUrl,s=e.title||i(e.imageMode||`download`),c=e.title||`画像`,l=String(e.imageUsage||``).trim(),u=String(e.imageDescription||e.notes||``).trim(),d=l||`PLAYER SHARE`,f=e.imageMode===`scene`,p=f&&e.title?` title="${n(e.title)}"`:``;return`
      <div class="preview-block preview-block-image">
        ${t(e)?`<div class="tag tag-image">${n(r(e))}</div>`:``}
        ${o?`
          <div class="preview-child-content">
            <div class="preview-image-card ${n(e.imageMode||`download`)}"${p}>
            ${f?``:`<div class="preview-image-ticket-shell">`}
            ${e.imageUrl?`
              <div class="preview-image-media ${n(e.imageMode||`download`)}">
                ${f?``:`
                  <a class="preview-image-download" href="${n(e.imageUrl)}" download="${n(s)}" aria-label="ダウンロード" data-tooltip="ダウンロード">
                    <i class="fa-solid fa-download" aria-hidden="true"></i>
                  </a>
                `}
                <img src="${n(e.imageUrl)}" alt="${n(c)}">
              </div>
            `:``}
            ${f?``:`
              <div class="preview-image-body">
                <div class="preview-image-header">
                  <span class="preview-image-eyebrow">${n(d)}</span>
                  <strong class="preview-image-title">${n(s)}</strong>
                </div>
                ${u?`
                  <div class="preview-image-meta">
                    <p class="preview-image-description">${a(u)}</p>
                  </div>
                `:``}
              </div>
            `}
            ${f?``:`</div>`}
            </div>
          </div>
        `:``}
        ${e.notes&&f?`<p class="muted preview-child-note">${a(e.notes)}</p>`:``}
      </div>
    `}function hn({child:e,richTextToPlainText:t,escapeHtml:n,handoutIconClass:r,handoutIconLabel:i,nl2br:a}){if(e.type!==`handout`)return null;let o=t(e.body||``);return`
      <div class="preview-block">
        <button type="button" class="preview-handout" data-copy-text="${n(e.title?`${e.title}\n${o}`.trim():o)}">
          <div class="preview-handout-head">
            <span class="preview-handout-row">
              <span class="preview-handout-icon"><i class="${r(e.handoutIcon||`book`)}" aria-hidden="true"></i></span>
              <span class="preview-handout-title">${n(e.title||i(e.handoutIcon||`book`))}</span>
              <span class="preview-handout-copy" data-copy-feedback>クリックでコピー</span>
            </span>
            <span class="preview-handout-body">${e.body?a(e.body):`情報を入力してください`}</span>
          </div>
        </button>
        ${e.notes?`<p class="muted preview-child-note">${a(e.notes)}</p>`:``}
      </div>
    `}function gn({child:e,richTextToPlainText:t,shouldRenderPreviewLabel:n,escapeHtml:r,effectiveBlockTitle:i,nl2br:a}){if(e.type!==`secretho`)return null;let o=t(e.body||``),s=e.title?`${e.title}\n${o}`.trim():o,c=e.title?`秘匿HO：${e.title}`:`秘匿HO`;return`
      <div class="preview-block">
        ${n(e)?`<div class="tag tag-secretho">${r(i(e))}</div>`:``}
        <div class="preview-child-content">
          <button type="button" class="preview-secret-ho ${r(e.secretHoTone||`blue`)}" data-copy-text="${r(s)}">
          <span class="preview-secret-ho-tab">${r(c)}</span>
          <span class="preview-secret-ho-body">
            <span class="preview-secret-ho-copy" data-copy-feedback>クリックでコピー</span>
            <span class="preview-secret-ho-content">${e.body?a(e.body):`情報を入力してください`}</span>
          </span>
          </button>
        </div>
        ${e.notes?`<p class="muted preview-child-note">${a(e.notes)}</p>`:``}
      </div>
    `}function _n({child:e,ensureSkillState:t,ensureCharacterEntries:n,ensureCharacterAttackState:r,ensureEndingState:i,ensureItemState:a,shouldRenderPreviewLabel:o,escapeHtml:s,effectiveBlockTitle:c,renderTextWithEndingLinks:l,endingAnchorId:u,speakerLabel:d,quoteToneForSpeaker:f,renderPreviewCharacterCard:p,buildCharacterStatusMarkup:m,buildCharacterAttacksMarkup:h,imageModeLabel:g,richTextToPlainText:_,handoutIconClass:v,handoutIconLabel:y,nl2br:b}){let x={child:e,shouldRenderPreviewLabel:o,escapeHtml:s,effectiveBlockTitle:c,nl2br:b},S=[()=>un({...x,ensureSkillState:t,renderTextWithEndingLinks:l}),()=>pn({...x,ensureCharacterEntries:n,ensureCharacterAttackState:r,renderPreviewCharacterCard:p,buildCharacterStatusMarkup:m,buildCharacterAttacksMarkup:h}),()=>an(x),()=>ln({...x,speakerLabel:d,quoteToneForSpeaker:f}),()=>sn({...x,renderTextWithEndingLinks:l}),()=>cn({...x,ensureEndingState:i,endingAnchorId:u,renderTextWithEndingLinks:l}),()=>fn({...x,ensureItemState:a,renderTextWithEndingLinks:l}),()=>mn({...x,imageModeLabel:g}),()=>hn({...x,richTextToPlainText:_,handoutIconClass:v,handoutIconLabel:y}),()=>gn({...x,richTextToPlainText:_})];for(let e of S){let t=e();if(t!==null)return t}return null}function vn({state:e,preview:t,previewOutline:n,getPreviewScrollViewport:r,restorePanelScrollPosition:i,escapeHtml:a,nl2br:o,createDefaultCharacterStats:s,characterStatOptions:c,buildCharacterAttackRows:l,ensureCharacterAttackState:u,richTextToPlainText:d,renderTextWithEndingLinks:f,computeOpposedRoll:p,shouldRenderPreviewLabel:m,effectiveBlockTitle:h,sancheckToneClass:g,ensureSkillState:_,ensureCharacterEntries:v,ensureEndingState:y,ensureItemState:b,speakerLabel:x,quoteToneForSpeaker:S,imageModeLabel:C,handoutIconClass:w,handoutIconLabel:T,ensureExploreDetailSkillState:E,skillTitleText:D,sancheckKindLabel:O,endingAnchorId:k,renderChild:A}){function j(e,t=``,n=``){return Rt({entry:e,extraHtml:t,attrs:n,escapeHtml:a,nl2br:o})}function M(e){return zt({entry:e,escapeHtml:a,createDefaultCharacterStats:s,characterStatOptions:c})}function N(e){return Bt({entry:e,escapeHtml:a,buildCharacterAttackRows:l})}let P=0;function F(e=t){if(!e)return;let n=e.querySelectorAll(`.preview-character-extra-item`);if(!n.length)return;let r=e.closest?.(`.preview-article`)||e,i=r instanceof HTMLElement&&r.clientWidth<=720,a=[];for(let e of n){let t=e.querySelector(`.preview-character-skill-main`),n=e.querySelector(`.preview-character-skill-note`);if(!(t instanceof HTMLElement)||!(n instanceof HTMLElement)){e.classList.remove(`is-wrapped`);continue}e.classList.toggle(`is-wrapped`,i),i||a.push({item:e,main:t,note:n})}let o=a.filter(({main:e,note:t})=>t.offsetTop>e.offsetTop+1);for(let{item:e}of o)e.classList.add(`is-wrapped`)}function I(e=t){window.cancelAnimationFrame(P),P=window.requestAnimationFrame(()=>{P=0,F(e)})}function L(){return tn({state:e,escapeHtml:a})}function R(){n&&(n.innerHTML=nn({state:e,escapeHtml:a}))}function z(){return Ht({state:e,escapeHtml:a})}function B(){return Wt({state:e,escapeHtml:a})}function V(){return rn({state:e,linkedDisclosure:document.documentElement.hasAttribute(`data-native-sticker`),escapeHtml:a,nl2br:o,ensureCharacterAttackState:u,renderPreviewCharacterCard:j,buildCharacterStatusMarkup:M,buildCharacterAttacksMarkup:N})}function H(e,t){let n=r(),a=e&&n?.scrollTop?e.getBoundingClientRect().top:null,o=a!==null&&a<=n.getBoundingClientRect().top;t(),o&&i(n,n.scrollTop+e.getBoundingClientRect().top-a)}function U(){let e=t.querySelector(`:scope > .preview-prelude`),n=t.querySelector(`:scope > .preview-toc, :scope > .preview-section`),r=document.createElement(`template`);r.innerHTML=V();let i=r.content.firstElementChild;H(n,()=>{if(e&&i){let t=i.querySelector(`.preview-prelude-body`);e.querySelector(`.preview-prelude-body`).replaceWith(t),F(t)}else e?e.remove():i&&(t.insertBefore(i,n),F(i))})}function W(){let n=t.querySelector(`:scope > .preview-prelude`);!n||n.open===!e.prelude.collapsed||H(t.querySelector(`:scope > .preview-toc, :scope > .preview-section`),()=>{n.open=!e.prelude.collapsed})}function G(e){return Jt({child:e,richTextToPlainText:d,renderTextWithEndingLinks:f})}function K(e){return on({child:e,computeOpposedRoll:p,shouldRenderPreviewLabel:m,escapeHtml:a,effectiveBlockTitle:h,renderTextWithEndingLinks:f,renderListItemsMarkup:G,sancheckToneClass:g,nl2br:o})}function q(e){return _n({child:e,ensureSkillState:_,ensureCharacterEntries:v,ensureCharacterAttackState:u,ensureEndingState:y,ensureItemState:b,shouldRenderPreviewLabel:m,escapeHtml:a,effectiveBlockTitle:h,renderTextWithEndingLinks:f,endingAnchorId:k,speakerLabel:x,quoteToneForSpeaker:S,renderPreviewCharacterCard:j,buildCharacterStatusMarkup:M,buildCharacterAttacksMarkup:N,imageModeLabel:C,richTextToPlainText:d,handoutIconClass:w,handoutIconLabel:T,nl2br:o})}function ee(e){return Xt({child:e,linkedDisclosure:document.documentElement.hasAttribute(`data-native-sticker`),shouldRenderPreviewLabel:m,escapeHtml:a,effectiveBlockTitle:h,ensureExploreDetailSkillState:E,skillTitleText:D,renderTextWithEndingLinks:f,nl2br:o,sancheckToneClass:g,sancheckKindLabel:O,richTextToPlainText:d,handoutIconClass:w,handoutIconLabel:T})}function te(e,t=`preview`){return Qt({children:e,mode:t,escapeHtml:a,renderChild:A})}function ne(e,n,r){let i=t.querySelector(`:scope > #${CSS.escape(`section-${e.id}`)}`);if(!i)return!1;let o=i.querySelector(`:scope > .preview-section-children`);if(!e.children.length)o?.remove();else{o||(o=document.createElement(`div`),o.className=`preview-section-children`,i.append(o));let t=e.children.indexOf(n),r=t<0?``:Zt({child:n,mode:`preview`,escapeHtml:a,renderChild:A}),s=o.querySelector(`:scope > .preview-block-stack`),c=e=>s?.querySelector(`:scope > #${CSS.escape(`child-${e}`)}`),l=c(n.id);if(!r)l?.remove(),s&&!s.childElementCount&&s.remove();else{s||(s=document.createElement(`div`),s.className=`preview-block-stack`,o.append(s));let n=document.createElement(`template`);n.innerHTML=r;let i=n.content.firstElementChild;if(l)l.replaceWith(i);else{let n=e.children.slice(t+1).map(e=>c(e.id)).find(Boolean);s.insertBefore(i,n||null)}F(i)}}if([n.type,r].some(e=>e===`subheading`||e===`subheading2`)){let e=t.querySelector(`:scope > #scenario-toc`);e&&(e.outerHTML=L()),R()}return!0}function re(){return $t({state:e,escapeHtml:a,nl2br:o,renderScenarioHero:B,renderScenarioInfo:z,renderScenarioPrelude:V,renderScenarioToc:L,renderSectionChildren:te})}return{syncPreviewCharacterSkillWraps:F,schedulePreviewCharacterSkillWrapSync:I,renderPreviewOutline:R,updatePreviewChild:ne,updatePreviewPrelude:U,syncPreviewPreludeOpen:W,renderTextPreviewChild:K,renderStructuredPreviewChild:q,renderExplorePreviewChild:ee,buildPreviewHtml:re}}function yn({previewOutlineToggle:e,syncIconButtonTooltip:t}){function n(){return(window.scrollY||document.documentElement.scrollTop||document.body.scrollTop||0)>4}function r(){if(!e)return;let r=document.querySelector(`.right`)?.classList.contains(`outline-collapsed`)?`ナビを開く`:`ナビを閉じる`;e.setAttribute(`aria-label`,r),n()?e.removeAttribute(`data-tooltip`):t(e,r),e.innerHTML=`<i class="fa-solid fa-bars-staggered" aria-hidden="true"></i><span class="preview-outline-toggle-label">目次</span>`}return{syncPreviewOutlineToggle:r}}function bn(){return typeof document<`u`&&document.documentElement.hasAttribute(`data-native-sticker`)}function xn({options:e,selectedKey:t,action:n,fieldAttribute:r,entryAttributes:i,escapeHtml:a}){if(!e.length)return``;let o=bn(),s=N(e,t),c=`
    <select ${r}="characterStatAddType" ${i}${o?` aria-label="追加するステータス"`:``}>
      ${e.map(({key:e,label:t})=>`<option value="${a(e)}"${e===s?` selected`:``}>${a(t)}</option>`).join(``)}
    </select>
  `;return`
    <div class="character-status-add">
      ${o?c:`<div class="field"><label>追加ステータス</label>${c}</div>`}
      <button class="button-tone-secondary button-size-mini${o?` console-add-compact`:``}" type="button" data-action="${n}" ${i}>${o?`ステータスを追加`:`追加`}</button>
    </div>
  `}function Sn({action:e,entryAttributes:t}){return`<button class="button-tone-secondary button-size-mini${bn()?` console-add-slot`:``}" type="button" data-action="${e}" ${t}>所持技能を追加</button>`}function Cn({ensureCharacterEntries:e,ensureCharacterAttackState:t,escapeHtml:n,bodyPlaceholder:r,accordionMetaAttrs:i,createDefaultCharacterStats:a,characterStatOptions:o,getImageAccess:s,renderImageAccessLock:c}){function l(e,t,r){let s={...a(),...r.characterStats||{}},c=Array.isArray(r.activeCharacterStats)?r.activeCharacterStats:o.map(e=>e.key),l=o.filter(e=>!c.includes(e.key));return`
                                    <div class="accordion-block accordion-item${r.characterStatsCollapsed?` is-collapsed`:``}" data-character-panel="stats" ${i({depth:3,variant:`person-panel`,collapsed:r.characterStatsCollapsed})}>
                                      <div class="accordion-controls">
                                        <div class="mini-buttons">
                                          <button class="button-tone-secondary button-size-icon" type="button" data-action="character-stats-toggle" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-toggle-state="${r.characterStatsCollapsed?`collapsed`:`expanded`}">${r.characterStatsCollapsed?`開く`:`閉じる`}</button>
                                        </div>
                                      </div>
                                      <div class="accordion-title-row">
                                        <div class="accordion-title">ステータス</div>
                                      </div>
                                    <div class="accordion-body${r.characterStatsCollapsed?` collapsed-body`:``}">
                                      ${c.length?`
                                        <div class="status-inline-list">
                                          ${c.map(i=>{let a=o.find(e=>e.key===i);return`
                                              <div class="status-inline-row">
                                                <div class="status-inline-label">${n(a?a.label:i)}</div>
                                                <div class="status-inline-separator">|</div>
                                                <div class="field">
                                                  <input type="text" data-character-stat="${i}" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" value="${n(s[i]||``)}" placeholder="${n(a?a.label:i)}">
                                                </div>
                                                <div class="mini-buttons">
                                                  <button class="button-tone-danger button-size-icon delete-variant-inline" type="button" data-action="character-stat-remove" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-character-stat="${i}"><i class="fa-solid fa-xmark" aria-hidden="true"></i><span class="visually-hidden">削除</span></button>
                                                </div>
                                              </div>
                                            `}).join(``)}
                                        </div>
                                      `:``}
                                      ${xn({options:l,selectedKey:r.characterStatAddType,action:`character-stat-add`,fieldAttribute:`data-character-entry-field`,entryAttributes:`data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}"`,escapeHtml:n})}
                                    </div>
                                  </div>
      `}function u(e,t,r){let a=s(`character`),o=!!r.imageUrl;return`
                                    <div class="accordion-block accordion-item${r.characterImageCollapsed?` is-collapsed`:``}" data-character-panel="image" ${i({depth:3,variant:`person-panel`,collapsed:r.characterImageCollapsed})}>
                                      <div class="accordion-controls">
                                        <div class="mini-buttons">
                                          <button class="button-tone-secondary button-size-icon" type="button" data-action="character-image-toggle" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-toggle-state="${r.characterImageCollapsed?`collapsed`:`expanded`}">${r.characterImageCollapsed?`開く`:`閉じる`}</button>
                                        </div>
                                      </div>
                                      <div class="accordion-title-row">
                  <div class="accordion-title">画像</div>
                                      </div>
                                    <div class="accordion-body${r.characterImageCollapsed?` collapsed-body`:``}">
                                      <div class="image-dropzone${a.canManage?``:` image-dropzone--locked`}"${a.canManage?` data-dropzone="character-image" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}"`:``}>
                                        ${o?`<img class="image-dropzone-preview" src="${n(r.imageUrl)}" alt="${n(r.name||`character`)}">`:``}
                                        ${a.canManage&&!o?`<p class="muted">画像をここにドラッグ＆ドロップ、または下のボタンから選択できます。</p>`:``}
                                        ${a.canManage?`
                                          <div class="mini-buttons">
                                            <button class="button-tone-secondary button-size-mini" type="button" data-action="character-image-pick" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}">画像を選ぶ</button>
                                            ${o?`<button class="button-tone-danger button-size-mini" type="button" data-action="character-image-clear" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}">画像を削除</button>`:``}
                                          </div>
                                          <input type="file" accept="image/*" hidden data-character-image-input data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}">
                                        `:c({label:`登場人物画像`,hasImage:o})}
                                      </div>
                                    </div>
                                  </div>
      `}function d(e,t,r){return`
                                  <div class="accordion-block accordion-item${r.characterAttacksCollapsed?` is-collapsed`:``}" data-character-panel="attacks" ${i({depth:3,variant:`person-panel`,collapsed:r.characterAttacksCollapsed})}>
                                      <div class="accordion-controls">
                                        <div class="mini-buttons">
                                          <button class="button-tone-secondary button-size-icon" type="button" data-action="character-attacks-toggle" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-toggle-state="${r.characterAttacksCollapsed?`collapsed`:`expanded`}">${r.characterAttacksCollapsed?`開く`:`閉じる`}</button>
                                        </div>
                                      </div>
                                      <div class="accordion-title-row">
                                        <div class="accordion-title">所持技能</div>
                                      </div>
                                    <div class="accordion-body${r.characterAttacksCollapsed?` collapsed-body`:``}">
                                      ${r.characterAttacks.length?`
                                        <div class="accordion-list" data-list-kind="character-attack" data-list-depth="4">
                                          ${r.characterAttacks.map((a,o)=>`
                                            <div class="accordion-block accordion-item" data-editor-attack-id="${a.id}" ${i({depth:4,variant:`person-skill-entry`,collapsed:!1})}>
                                              <div class="accordion-controls">
                                                <div class="mini-buttons">
                                                  <button class="button-tone-danger button-size-icon delete-variant-nested" type="button" data-action="character-attack-delete" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-attack-id="${a.id}">削除</button>
                                                </div>
                                              </div>
                                              <div class="accordion-title-row">
                                                <div class="accordion-title">所持技能 ${o+1}</div>
                                              </div>
                                              <div class="accordion-body">
                                              <div class="character-attack-row">
                                                <div class="field">
                                                  <label>名称</label>
                                                  <input type="text" data-attack-field="name" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-attack-id="${a.id}" value="${n(a.name||``)}" placeholder="例：ナイフ / 目星">
                                                </div>
                                                <div class="field">
                                                  <label>成功値</label>
                                                  <input type="text" data-attack-field="damage" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-attack-id="${a.id}" value="${n(a.damage||``)}" placeholder="例：10 / 80">
                                                </div>
                                              </div>
                                              <div class="field">
                                                <label>補足</label>
                                                <input type="text" data-attack-field="note" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}" data-attack-id="${a.id}" value="${n(a.note||``)}" placeholder="例：命中率 / ダメージ">
                                              </div>
                                              </div>
                                            </div>
                                          `).join(``)}
                                        </div>
                                      `:``}
                                      <div class="mini-buttons accordion-list-action-row">${Sn({action:`character-attack-add`,entryAttributes:`data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${r.id}"`})}</div>
                                    </div>
                                  </div>
      `}function f(e,t){return e.name?`登場人物：${e.name}`:`登場人物 ${t+1}`}function p(e,t,i){return`
                                <div class="accordion-entry-basic-fields">
                                <div class="field">
                                  <label>名前</label>
                                  <input type="text" data-character-entry-field="name" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${i.id}" value="${n(i.name)}" placeholder="例：博士 / 少女">
                                </div>
                                <div class="field">
                                    <label>概要</label>
                                  <textarea class="medium" data-character-entry-field="summary" data-section-id="${e.id}" data-child-id="${t.id}" data-entry-id="${i.id}" placeholder="${n(r(t.type))}">${n(i.summary)}</textarea>
                                </div>
                                </div>
      `}function m(e,r,a,o){return t(a),`
                              <div class="accordion-block accordion-item accordion-entry${a.collapsed?` is-collapsed`:``}" data-editor-character-entry-id="${a.id}" data-section-id="${e.id}" data-child-id="${r.id}" ${i({depth:2,variant:`character-entry`,collapsed:a.collapsed})}>
                                <div class="accordion-controls">
                                  <div class="mini-buttons">
                                    <button class="button-tone-secondary button-size-icon" type="button" data-action="character-entry-toggle" data-section-id="${e.id}" data-child-id="${r.id}" data-entry-id="${a.id}" data-toggle-state="${a.collapsed?`collapsed`:`expanded`}">${a.collapsed?`開く`:`閉じる`}</button>
                                    <button class="button-tone-danger button-size-icon delete-variant-nested" type="button" data-action="character-entry-delete" data-section-id="${e.id}" data-child-id="${r.id}" data-entry-id="${a.id}">削除</button>
                                  </div>
                                </div>
                                <div class="accordion-title-row">
                                  <button class="drag-handle drag-handle--nested" type="button" draggable="true" tabindex="-1" data-drag-type="character-entry" data-section-id="${e.id}" data-child-id="${r.id}" data-entry-id="${a.id}" aria-label="登場人物をドラッグして移動" title="ドラッグして移動">
                                    <i class="fa-solid fa-grip-vertical" aria-hidden="true"></i>
                                  </button>
                                  <div class="accordion-title">${n(f(a,o))}</div>
                                </div>
                                <div class="accordion-body${a.collapsed?` collapsed-body`:``}">
                                ${p(e,r,a)}
                                <div class="accordion-list" data-list-kind="character-panel" data-list-role="subcontent" data-list-depth="3">
                                  ${l(e,r,a)}
                                  ${d(e,r,a)}
                                  ${u(e,r,a)}
                                </div>
                                </div>
                              </div>
      `}function h(t,n){return n.type===`character`?(e(n),`
                    <div class="accordion-list" data-list-kind="character-entry" data-list-role="entry-list" data-list-depth="2">
                      ${n.characterEntries.length?n.characterEntries.map((e,r)=>m(t,n,e,r)).join(``):``}
                      <div class="mini-buttons accordion-list-action-row">
                        <button class="button-tone-secondary button-size-mini console-add-slot" type="button" data-action="character-entry-add" data-section-id="${t.id}" data-child-id="${n.id}">登場人物を追加</button>
                      </div>
                    </div>
      `):``}return{renderEditorCharacterFields:h,renderEditorCharacterBasicFields:p,getEditorCharacterEntryTitle:f,renderEditorCharacterImagePanel:u,renderEditorCharacterAttacksPanel:d,renderEditorCharacterStatsPanel:l}}function wn({renderChildTypePicker:e,supportsPreviewLabelToggle:t}){function n(n,r){return`
        <div class="field"><label>種類</label>${e({selectedValue:r.type,sectionId:n.id,childId:r.id})}</div>
        ${t(r.type)?`<div class="field"><label class="checkbox-row"><input type="checkbox" data-child-field="showLabel" data-section-id="${n.id}" data-child-id="${r.id}" ${r.showLabel===!1?``:`checked`}><span>プレビューでラベルを表示</span></label></div>`:``}
      `}return{renderEditorChildBodyCommonFields:n}}function Tn({escapeHtml:e,getEditorChildTitle:t}){function n(n,r){return`
        <div class="accordion-label-shell">
          <div class="accordion-controls"><div class="mini-buttons"><button class="button-tone-secondary button-size-icon" data-action="child-toggle" data-section-id="${n.id}" data-child-id="${r.id}">${r.collapsed?`開く`:`閉じる`}</button><button class="button-tone-secondary button-size-icon" data-action="child-copy" data-section-id="${n.id}" data-child-id="${r.id}">複製</button><button class="button-tone-danger button-size-icon delete-variant-child" data-action="child-delete" data-section-id="${n.id}" data-child-id="${r.id}">削除</button></div></div>
          <div class="accordion-title-row"><button class="drag-handle" type="button" draggable="true" tabindex="-1" data-drag-type="child" data-section-id="${n.id}" data-child-id="${r.id}" aria-label="子コンテンツをドラッグして移動" title="ドラッグして移動"><i class="fa-solid fa-grip-vertical" aria-hidden="true"></i></button><div class="accordion-title">${e(t(r))}</div></div>
        </div>
      `}return{renderEditorChildHeader:n}}function En({shouldShowBodyField:e,bodyLabel:t,textareaClass:n,bodyPlaceholder:r,shouldShowBody2Field:i,body2Label:a,body2Placeholder:o,escapeHtml:s}){let c=new Set([`image`,`skill`,`sancheck`,`checkitem`,`trigger`,`opposedroll`,`qa`,`quote`,`choices`,`ending`,`item`,`explore`,`character`]);function l(e){return e&&!c.has(e.type)}function u(e,t){let n=t.listStyle||`check`;return`<div class="list-style-options icon-picker" role="radiogroup" aria-label="箇条書きの表示">${[[`check`,`fa-solid fa-check`,``],[`circle`,`fa-regular fa-circle`,` list-style-option-circle`],[`number`,``,` list-style-option-number`]].map(([r,i,a])=>`<label class="list-style-option icon-picker-button${(r===`circle`?n===`circle`||n===`dot`:n===r)?` is-checked`:``}"><input type="radio" aria-label="${r}" name="listStyle-${e.id}-${t.id}" data-child-field="listStyle" data-section-id="${e.id}" data-child-id="${t.id}" value="${r}" ${(r===`circle`?n===`circle`||n===`dot`:n===r)?`checked`:``}><span class="list-style-option-icon${a}" aria-hidden="true">${r===`number`?`1`:`<i class="${i}"></i>`}</span></label>`).join(``)}</div>`}function d(c,d){return l(d)?`${e(d.type)?`<div class="field"><label>${t(d.type)}</label>${d.type===`list`?u(c,d):``}${d.type===`scenechange`?`<input type="text" data-child-field="body" data-section-id="${c.id}" data-child-id="${d.id}" value="${s(d.body)}" placeholder="${s(r(d.type))}">`:`<textarea class="${n(d.type,`body`)}" data-child-field="body" data-section-id="${c.id}" data-child-id="${d.id}" placeholder="${s(r(d.type))}">${s(d.body)}</textarea>`}</div>`:``}${i(d.type)?`<div class="field"><label>${a(d.type)}</label><textarea class="${n(d.type,`body2`)}" data-child-field="body2" data-section-id="${c.id}" data-child-id="${d.id}" placeholder="${s(o(d.type))}">${s(d.body2)}</textarea></div>`:``}`:``}return{renderEditorChildBodyFields:d}}function Dn({escapeHtml:e}){function t(t,n){return[`truth`,`divider`,`toc`].includes(n.type)?``:n.showNotes?`<div class="field"><div class="notes-head"><label>注記</label><button class="button-tone-danger button-size-icon delete-variant-child" type="button" data-action="notes-remove" data-section-id="${t.id}" data-child-id="${n.id}" aria-label="削除" data-tooltip="削除"><i class="fa-solid fa-trash" aria-hidden="true" style=></i></button></div><textarea data-child-field="notes" data-section-id="${t.id}" data-child-id="${n.id}" placeholder="必要なら注記" data-editor-notes-field="true">${e(n.notes)}</textarea></div>`:`<div class="mini-buttons notes-row notes-row--child-note${n.type===`opposedroll`?` notes-row-opposedroll`:``}"><button class="button-tone-secondary button-size-mini" data-action="notes-add" data-section-id="${t.id}" data-child-id="${n.id}">注記を追加</button></div>`}return{renderEditorChildNotesField:t}}function On({escapeHtml:e,getEditorSectionTitle:t,renderChildTypePicker:n}){function r(e){let t=document.createElement(`div`);return t.className=`accordion-section${e.collapsed?` is-collapsed`:``}${e.children.length===0?` is-empty-children`:``}`,t.dataset.editorSectionId=e.id,t.dataset.depth=`0`,t.dataset.variant=`section`,t.dataset.collapsed=e.collapsed?`true`:`false`,t}function i(n){return`
          <div class="accordion-header accordion-section-header dai-section" data-section-kind="user-section">
            <div class="accordion-header-main">
              <span class="accordion-header-kind">SECTION</span>
              <button class="drag-handle drag-handle--section" type="button" draggable="true" tabindex="-1" data-drag-type="section" data-section-id="${n.id}" aria-label="大見出しをドラッグして移動" title="ドラッグして移動">
                <i class="fa-solid fa-grip-vertical" aria-hidden="true"></i>
              </button>
              <div class="accordion-heading">${e(t(n))}</div>
            </div>
            <div class="mini-buttons">
              <button class="button-tone-secondary button-size-icon" data-action="section-toggle" data-section-id="${n.id}" data-toggle-state="${n.collapsed?`collapsed`:`expanded`}">${n.collapsed?`開く`:`閉じる`}</button>
              <button class="button-tone-danger button-size-icon delete-variant-nested" data-action="section-delete" data-section-id="${n.id}">削除</button>
            </div>
          </div>
      `}function a(t){return`
            <div class="field">
              <label>大見出し</label>
              <input type="text" data-section-field="title" data-section-id="${t.id}" value="${e(t.title)}" placeholder="例：導入 / エンディング">
            </div>

            ${t.showNotes||t.notes?`
              <div class="field section-memo">
                <div class="notes-head">
                  <label>メモ</label>
                  <button class="button-tone-danger button-size-icon delete-variant-child" data-action="section-notes-remove" data-section-id="${t.id}" aria-label="削除" data-tooltip="削除">削除</button>
                </div>
                <textarea data-section-field="notes" data-section-id="${t.id}" data-editor-section-notes="true" placeholder="この大見出し全体の補足">${e(t.notes)}</textarea>
              </div>
            `:`
              <div class="mini-buttons notes-row section-memo section-memo-add">
                <button class="button-tone-secondary button-size-mini" data-action="section-notes-add" data-section-id="${t.id}">メモを追加</button>
              </div>
            `}
      `}function o(e){return`
            <div class="accordion-list" data-list-kind="children" data-list-depth="1">
            ${e}
            </div>
      `}function s(e){let t=document.documentElement.hasAttribute(`data-native-sticker`);return`
            <div class="add-child-row">
              <div class="add-child-main">
                ${n({selectedValue:e.newChildType||`description`,sectionId:e.id})}
                <button class="button-tone-secondary button-size-default add-child-button" data-action="add-child" data-section-id="${e.id}">子コンテンツ追加</button>
              </div>
              ${t?`<button class="button-tone-secondary button-size-default thread-section-add" data-action="section-insert-after" data-section-id="${e.id}" type="button">大見出しを追加</button>`:``}
              <button class="button-tone-secondary button-size-toolbar-icon button-role-scroll toolbar-icon-button scroll-top-button scroll-icon-button" data-action="scroll-to-top-toolbar" type="button" aria-label="一番上へ" data-tooltip="一番上へ">
                <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
              </button>
            </div>
      `}function c(e,t){let n=r(e),c=e.children.length===0?``:e.children.map(n=>t(e,n)).join(``);return n.innerHTML=`
          ${i(e)}

          <div class="accordion-body${e.collapsed?` collapsed-body`:``}">
            ${a(e)}

            ${o(c)}

            ${s(e)}
          </div>
        `,n}return{createSectionEditorElement:r,renderEditorSectionHeader:i,renderEditorSectionBodyFields:a,renderEditorSectionChildrenList:o,renderEditorSectionAddChildRow:s,createRenderedSectionElement:c}}function kn({accordionMetaAttrs:e,renderEditorChildHeader:t,renderEditorChildBodyCommonFields:n,renderEditorHandoutFields:r,renderEditorImageMetaFields:i,renderEditorImageDropzone:a,renderEditorSecretHoFields:o,shouldShowTitleField:s,titleLabel:c,escapeHtml:l,titlePlaceholder:u,renderEditorSancheckFields:d,renderEditorCheckitemFields:f,renderEditorTriggerFields:p,renderEditorOpposedRollFields:m,renderEditorQaFields:h,renderEditorQuoteFields:g,renderEditorChoiceFields:_,renderEditorEndingFields:v,renderEditorItemFields:y,renderEditorExploreFields:b,renderEditorCharacterFields:x,renderEditorSkillFields:S,renderEditorChildBodyFields:C,renderEditorChildNotesField:w}){function T(T,E){return`
        <div class="accordion-block accordion-item${E.collapsed?` is-collapsed`:``}" data-editor-child-id="${E.id}" ${e({depth:1,variant:`child-${E.type}`,collapsed:E.collapsed})}>
        ${t(T,E)}

          <div class="accordion-body${E.collapsed?` collapsed-body`:``}">
            ${n(T,E)}

            ${r(T,E)}

            ${E.type===`image`?`
            ${i(T,E)}
            ${a(T,E)}
            `:``}

            ${o(T,E)}

            ${s(E.type)&&E.type!==`handout`&&E.type!==`secretho`?`
              <div class="field">
                <label>${c(E.type)}</label>
                <input type="text" data-child-field="title" data-section-id="${T.id}" data-child-id="${E.id}" value="${l(E.title)}" placeholder="${l(u(E.type))}">
              </div>
            `:``}

            ${d(T,E)}

            ${f(T,E)}

            ${p(T,E)}

            ${m(T,E)}

            ${h(T,E)}

            ${g(T,E)}

            ${_(T,E)}

            ${v(T,E)}

            ${y(T,E)}

            ${b(T,E)}

            ${x(T,E)}

            ${E.type===`skill`?S(T,E):C(T,E)}

            ${w(T,E)}
          </div>
        </div>
      `}return{renderEditorChildBlock:T}}function An({accordionMetaAttrs:e,escapeHtml:t}){function n(n,r){return r.type===`qa`?`<div class="accordion-list" data-list-kind="qa" data-list-depth="2">${r.qaItems&&r.qaItems.length?r.qaItems.map((i,a)=>`<div class="accordion-block accordion-item${i.collapsed?` is-collapsed`:``}" data-editor-qa-id="${i.id}" data-section-id="${n.id}" data-child-id="${r.id}" ${e({depth:2,variant:`qa-item`,collapsed:i.collapsed})}><div class="accordion-controls"><div class="mini-buttons"><button class="button-tone-secondary button-size-icon" data-action="qa-toggle" data-section-id="${n.id}" data-child-id="${r.id}" data-qa-id="${i.id}" data-toggle-state="${i.collapsed?`collapsed`:`expanded`}">${i.collapsed?`開く`:`閉じる`}</button><button class="button-tone-danger button-size-icon delete-variant-nested" data-action="qa-delete" data-section-id="${n.id}" data-child-id="${r.id}" data-qa-id="${i.id}">削除</button></div></div><div class="accordion-title-row"><button class="drag-handle drag-handle--nested" type="button" draggable="true" tabindex="-1" data-drag-type="qa" data-section-id="${n.id}" data-child-id="${r.id}" data-qa-id="${i.id}" aria-label="Q&Aをドラッグして移動" title="ドラッグして移動"><i class="fa-solid fa-grip-vertical" aria-hidden="true"></i></button><div class="accordion-title">Q&A ${a+1}</div></div><div class="accordion-body${i.collapsed?` collapsed-body`:``}"><div class="field"><label>Q</label><textarea class="short" data-qa-field="q" data-section-id="${n.id}" data-child-id="${r.id}" data-qa-id="${i.id}" placeholder="質問を書く">${t(i.q||``)}</textarea></div><div class="field"><label>A</label><textarea class="medium" data-qa-field="a" data-section-id="${n.id}" data-child-id="${r.id}" data-qa-id="${i.id}" placeholder="返答を書く">${t(i.a||``)}</textarea></div></div></div>`).join(``):``}<div class="mini-buttons accordion-list-action-row"><button class="button-tone-secondary button-size-mini console-add-slot" data-action="qa-add" data-section-id="${n.id}" data-child-id="${r.id}">Q&Aを追加</button></div></div>`:``}return{renderEditorQaFields:n}}function jn({accordionMetaAttrs:e,escapeHtml:t,getEditorChoiceTitle:n}){function r(r,i){return i.type===`choices`?`<div class="accordion-list" data-list-kind="choices" data-list-depth="2">${i.choiceItems&&i.choiceItems.length?i.choiceItems.map((a,o)=>`<div class="accordion-block accordion-item${a.collapsed?` is-collapsed`:``}" data-editor-choice-id="${a.id}" data-section-id="${r.id}" data-child-id="${i.id}" ${e({depth:2,variant:`choice-item`,collapsed:a.collapsed})}><div class="accordion-controls"><div class="mini-buttons"><button class="button-tone-secondary button-size-icon" data-action="choice-toggle" data-section-id="${r.id}" data-child-id="${i.id}" data-choice-id="${a.id}" data-toggle-state="${a.collapsed?`collapsed`:`expanded`}">${a.collapsed?`開く`:`閉じる`}</button><button class="button-tone-danger button-size-icon delete-variant-nested" data-action="choice-delete" data-section-id="${r.id}" data-child-id="${i.id}" data-choice-id="${a.id}">削除</button></div></div><div class="accordion-title-row"><button class="drag-handle drag-handle--nested" type="button" draggable="true" tabindex="-1" data-drag-type="choice" data-section-id="${r.id}" data-child-id="${i.id}" data-choice-id="${a.id}" aria-label="選択肢をドラッグして移動" title="ドラッグして移動"><i class="fa-solid fa-grip-vertical" aria-hidden="true"></i></button><div class="accordion-title">${t(n(a,o))}</div></div><div class="accordion-body${a.collapsed?` collapsed-body`:``}"><div class="field"><label>選択肢</label><input type="text" data-choice-field="text" data-section-id="${r.id}" data-child-id="${i.id}" data-choice-id="${a.id}" value="${t(a.text||``)}" placeholder="例：扉を開ける / 逃げる"></div><div class="field"><label>内容</label><textarea class="medium" data-choice-field="destination" data-section-id="${r.id}" data-child-id="${i.id}" data-choice-id="${a.id}" placeholder="例：おばけがいた！SAN値チェック 1/1D3">${t(a.destination||``)}</textarea></div></div></div>`).join(``):``}<div class="mini-buttons accordion-list-action-row"><button class="button-tone-secondary button-size-mini console-add-slot" data-action="choice-add" data-section-id="${r.id}" data-child-id="${i.id}">選択肢を追加</button></div></div>`:``}return{renderEditorChoiceFields:r}}function Mn({accordionMetaAttrs:e,escapeHtml:t,getEditorEndingTitle:n}){function r(r,i){return i.type===`ending`?`<div class="accordion-list" data-list-kind="ending" data-list-depth="2"><p class="editor-support-copy editor-support-copy--ending">エンディングタイトルを <code>[[ ]]</code> で囲むと、同名のエンディングへリンクできます。例：<code>[[END A]]</code></p>${i.endingItems&&i.endingItems.length?i.endingItems.map((a,o)=>`<div class="accordion-block accordion-item${a.collapsed?` is-collapsed`:``}" data-editor-ending-id="${a.id}" data-section-id="${r.id}" data-child-id="${i.id}" ${e({depth:2,variant:`ending-item`,collapsed:a.collapsed})}><div class="accordion-controls"><div class="mini-buttons"><button class="button-tone-secondary button-size-icon" data-action="ending-toggle" data-section-id="${r.id}" data-child-id="${i.id}" data-ending-id="${a.id}" data-toggle-state="${a.collapsed?`collapsed`:`expanded`}">${a.collapsed?`開く`:`閉じる`}</button><button class="button-tone-danger button-size-icon delete-variant-nested" data-action="ending-delete" data-section-id="${r.id}" data-child-id="${i.id}" data-ending-id="${a.id}">削除</button></div></div><div class="accordion-title-row"><button class="drag-handle drag-handle--nested" type="button" draggable="true" tabindex="-1" data-drag-type="ending" data-section-id="${r.id}" data-child-id="${i.id}" data-ending-id="${a.id}" aria-label="エンディングをドラッグして移動" title="ドラッグして移動"><i class="fa-solid fa-grip-vertical" aria-hidden="true"></i></button><div class="accordion-title">${t(n(a,o))}</div></div><div class="accordion-body${a.collapsed?` collapsed-body`:``}"><div class="field"><label>タイトル</label><input type="text" data-ending-field="title" data-section-id="${r.id}" data-child-id="${i.id}" data-ending-id="${a.id}" value="${t(a.title||``)}" placeholder="END A / TRUE END / BAD END"></div><div class="field"><label>内容</label><textarea class="medium" data-ending-field="body" data-section-id="${r.id}" data-child-id="${i.id}" data-ending-id="${a.id}" placeholder="エンディング内容を書く">${t(a.body||``)}</textarea></div></div></div>`).join(``):``}<div class="mini-buttons accordion-list-action-row"><button class="button-tone-secondary button-size-mini console-add-slot" data-action="ending-add" data-section-id="${r.id}" data-child-id="${i.id}">エンディングを追加</button></div></div>`:``}return{renderEditorEndingFields:r}}function Nn({ensureQuoteState:e,accordionMetaAttrs:t,escapeHtml:n,speakerLabel:r}={}){let i=[`cream`,`rose`,`blue`,`green`,`gray`];function a(e,t,n=``){let r=t&&Array.isArray(e?.quoteSpeakers)?e.quoteSpeakers.findIndex(e=>e.id===t):-1;if(r>=0)return i[r%i.length];let a=String(n||``).trim();if(!a)return`cream`;let o=[...a].reduce((e,t)=>e+(t.codePointAt(0)||0),0);return i[o%i.length]}function o(t,r){return e(r),`
        <div class="speaker-panel">
          <h4 class="editor-support-heading">人物一覧</h4>
          <p class="editor-support-copy">ここで登録した人物を、下のセリフから選べます。</p>
          <p class="editor-support-copy">人物一覧で登録した名前ごとに、発言者として選べます。</p>
          <div class="speaker-list${r.quoteSpeakers.length?` has-items`:``}">
            ${r.quoteSpeakers.map(e=>`<div class="speaker-item"><div class="speaker-chip tone-${a(r,e.id,e.name)}" aria-hidden="true"></div><input type="text" data-speaker-id="${e.id}" data-section-id="${t}" data-child-id="${r.id}" value="${n(e.name)}" placeholder="例：兄 / 妹"><button class="button-tone-danger button-size-icon delete-variant-inline" data-action="speaker-delete" data-section-id="${t}" data-child-id="${r.id}" data-speaker-id="${e.id}">削除</button></div>`).join(``)}
          </div>
        </div>
        <div class="mini-buttons accordion-list-action-row"><button class="button-tone-secondary button-size-mini console-add-slot" data-action="speaker-add" data-section-id="${t}" data-child-id="${r.id}">人物を追加</button></div>
      `}function s(e,i){return i.type===`quote`?`
        <div class="accordion-list" data-list-kind="quote" data-list-depth="2">
          ${o(e.id,i)}
          ${i.quoteItems&&i.quoteItems.length?i.quoteItems.map((a,o)=>`
            <div class="accordion-block accordion-item${a.collapsed?` is-collapsed`:``}" data-editor-quote-id="${a.id}" data-section-id="${e.id}" data-child-id="${i.id}" ${t({depth:2,variant:`quote-item`,collapsed:a.collapsed})}>
              <div class="accordion-controls">
                <div class="mini-buttons">
                  <button class="button-tone-secondary button-size-icon" data-action="quote-toggle" data-section-id="${e.id}" data-child-id="${i.id}" data-quote-id="${a.id}" data-toggle-state="${a.collapsed?`collapsed`:`expanded`}">${a.collapsed?`開く`:`閉じる`}</button>
                  <button class="button-tone-danger button-size-icon delete-variant-nested" data-action="quote-delete" data-section-id="${e.id}" data-child-id="${i.id}" data-quote-id="${a.id}"><i class="fa-solid fa-xmark" aria-hidden="true"></i><span class="visually-hidden">削除</span></button>
                </div>
              </div>
              <div class="accordion-title-row">
                <button class="drag-handle drag-handle--nested" type="button" draggable="true" tabindex="-1" data-drag-type="quote" data-section-id="${e.id}" data-child-id="${i.id}" data-quote-id="${a.id}" aria-label="セリフをドラッグして移動" title="ドラッグして移動">
                  <i class="fa-solid fa-grip-vertical" aria-hidden="true"></i>
                </button>
                <div class="accordion-title">${n(r(i,a)||(a.kind===`comment`?`コメント`:`セリフ${o+1}`))}</div>
              </div>
              <div class="accordion-body${a.collapsed?` collapsed-body`:``}">
                <div class="meta-row layout-split-row">
                  <div class="field">
                    <label>人物</label>
                    <div class="speaker-select-row">
                      <select data-quote-field="speakerId" data-section-id="${e.id}" data-child-id="${i.id}" data-quote-id="${a.id}">
                        <option value="">人物を選択</option>
                        ${i.quoteSpeakers.map(e=>`
                          <option value="${e.id}" ${e.id===a.speakerId?`selected`:``}>${n(e.name||`未命名`)}</option>
                        `).join(``)}
                      </select>
                    </div>
                  </div>
                  <div class="field">
                    <label>種類</label>
                    <select data-quote-field="kind" data-section-id="${e.id}" data-child-id="${i.id}" data-quote-id="${a.id}">
                      <option value="line" ${a.kind===`comment`?``:`selected`}>セリフ</option>
                      <option value="comment" ${a.kind===`comment`?`selected`:``}>コメント</option>
                    </select>
                  </div>
                </div>
                <div class="field">
                  <label>${a.kind===`comment`?`コメント`:`セリフ`}</label>
                  <textarea class="medium" data-quote-field="line" data-section-id="${e.id}" data-child-id="${i.id}" data-quote-id="${a.id}" placeholder="${a.kind===`comment`?`コメントを書く`:`セリフを書く`}">${n(a.line||``)}</textarea>
                </div>
              </div>
            </div>
          `).join(``):``}
          <div class="mini-buttons accordion-list-action-row">
            <button class="button-tone-secondary button-size-mini console-add-slot" data-action="quote-add" data-section-id="${e.id}" data-child-id="${i.id}">セリフを追加</button>
          </div>
        </div>
      `:``}return{quoteToneForSpeaker:a,renderEditorQuoteFields:s}}function Pn({ensureItemState:e,escapeHtml:t}){function n(n,r){return r.type===`item`?(e(r),`
        <div class="field"><label>アイテム名</label><input type="text" data-child-field="itemName" data-section-id="${n.id}" data-child-id="${r.id}" value="${t(r.itemName||``)}" placeholder="例：書斎の鍵"></div>
        <div class="meta-row layout-split-row"><div class="field"><label>取得場所</label><input type="text" data-child-field="itemObtainAt" data-section-id="${n.id}" data-child-id="${r.id}" value="${t(r.itemObtainAt||``)}" placeholder="例：最初の部屋"></div><div class="field"><label>使用場所</label><input type="text" data-child-field="itemUseAt" data-section-id="${n.id}" data-child-id="${r.id}" value="${t(r.itemUseAt||``)}" placeholder="例：書斎の扉"></div></div>
        <div class="field"><label>説明</label><textarea class="short" data-child-field="itemDescription" data-section-id="${n.id}" data-child-id="${r.id}" placeholder="見た目や何のアイテムかを書く">${t(r.itemDescription||``)}</textarea></div>
        <div class="field"><label>使用時の効果</label><textarea class="medium" data-child-field="itemEffect" data-section-id="${n.id}" data-child-id="${r.id}" placeholder="例：書斎に入れるようになる">${t(r.itemEffect||``)}</textarea></div>
      `):``}return{renderEditorItemFields:n}}function Fn({sancheckKindOptions:e,escapeHtml:t,bodyPlaceholder:n}){function r(r,i){return i.type===`sancheck`?`
        <div class="sancheck-meta-row layout-split-row">
          <div class="field"><label>内容</label><select data-child-field="sancheckKind" data-section-id="${r.id}" data-child-id="${i.id}">${e.map(e=>`<option value="${e.value}" ${e.value===(i.sancheckKind||`san`)?`selected`:``}>${e.label}</option>`).join(``)}</select></div>
          <div class="field"><label>値</label><input type="text" data-child-field="body" data-section-id="${r.id}" data-child-id="${i.id}" value="${t(i.body)}" placeholder="${t(n(i.type))}"></div>
        </div>
      `:``}return{renderEditorSancheckFields:r}}function In({checkitemKindOptions:e,escapeHtml:t,bodyPlaceholder:n}){function r(r,i){return i.type===`checkitem`?`
        <div class="trigger-meta-row layout-split-row">
          <div class="field"><label>事項</label><select data-child-field="checkitemKind" data-section-id="${r.id}" data-child-id="${i.id}">${e.map(e=>`<option value="${e.value}" ${e.value===(i.checkitemKind||`confirm`)?`selected`:``}>${e.label}</option>`).join(``)}</select></div>
          <div class="field"><label>内容</label><input type="text" data-child-field="body" data-section-id="${r.id}" data-child-id="${i.id}" value="${t(i.body)}" placeholder="${t(n(i.type))}"></div>
        </div>
      `:``}return{renderEditorCheckitemFields:r}}function Ln({triggerToneOptions:e,escapeHtml:t,bodyPlaceholder:n}){function r(r,i){return i.type===`trigger`?`
        <div class="trigger-meta-row layout-split-row">
          <div class="field"><label>色</label><select data-child-field="triggerTone" data-section-id="${r.id}" data-child-id="${i.id}">${e.map(e=>`<option value="${e.value}" ${e.value===(i.triggerTone||`purple`)?`selected`:``}>${e.label}</option>`).join(``)}</select></div>
          <div class="field"><label>内容</label><input type="text" data-child-field="body" data-section-id="${r.id}" data-child-id="${i.id}" value="${t(i.body)}" placeholder="${t(n(i.type))}"></div>
        </div>
      `:``}return{renderEditorTriggerFields:r}}function Rn({escapeHtml:e}){function t(t,n){return n.type===`opposedroll`?`
        <div class="sancheck-meta-row layout-split-row">
          <div class="field"><label>対抗先（受動側）</label><input type="text" data-child-field="opposedPassive" data-section-id="${t.id}" data-child-id="${n.id}" value="${e(n.opposedPassive||``)}" placeholder="例：18"></div>
          <div class="field"><label>探索者（能動側）</label><input type="text" data-child-field="opposedActive" data-section-id="${t.id}" data-child-id="${n.id}" value="${e(n.opposedActive||``)}" placeholder="例：12"></div>
        </div>
      `:``}return{renderEditorOpposedRollFields:t}}function zn({handoutIconOptions:e,normalizeHandoutIcon:t,handoutIconClass:n,secretHoToneOptions:r,titleLabel:i,titlePlaceholder:a,escapeHtml:o}){function s(r,i){return i.type===`handout`?`<div class="field"><label>アイコン</label><div class="icon-picker">${e.map(e=>`<button type="button" class="icon-picker-button${e.value===t(i.handoutIcon||`book`)?` is-selected`:``}" data-action="set-handout-icon" data-section-id="${r.id}" data-child-id="${i.id}" data-value="${e.value}" aria-label="${o(e.label)}" title="${o(e.label)}"><i class="${n(e.value)}" aria-hidden="true"></i></button>`).join(``)}</div></div><div class="field"><label>タイトル</label><input type="text" data-child-field="title" data-section-id="${r.id}" data-child-id="${i.id}" value="${o(i.title)}" placeholder="${o(a(i.type))}"></div>`:``}function c(e,t){return t.type===`secretho`?`<div class="secret-ho-meta-row layout-split-row"><div class="field"><label>色</label><select data-child-field="secretHoTone" data-section-id="${e.id}" data-child-id="${t.id}">${r.map(e=>`<option value="${e.value}" ${e.value===(t.secretHoTone||`blue`)?`selected`:``}>${e.label}</option>`).join(``)}</select></div><div class="field"><label>${i(t.type)}</label><input type="text" data-child-field="title" data-section-id="${e.id}" data-child-id="${t.id}" value="${o(t.title)}" placeholder="${o(a(t.type))}"></div></div>`:``}return{renderEditorHandoutFields:s,renderEditorSecretHoFields:c}}function Bn({escapeHtml:e,imageModeOptions:t,renderOptionPicker:n,titlePlaceholder:r,getImageAccess:i,renderImageAccessLock:a}){function o(i,a){if(a.type!==`image`)return``;let o=`
          <div class="field">
            <label>タイトル</label>
            <input type="text" data-child-field="title" data-section-id="${i.id}" data-child-id="${a.id}" value="${e(a.title||``)}" placeholder="${e(r(a.type))}">
          </div>`;return`
        <div class="field">
          <label>表示タイプ</label>
          ${n({selectedValue:a.imageMode||`download`,options:t,action:`set-child-image-mode`,buttonAttributes:`data-section-id="${i.id}" data-child-id="${a.id}"`})}
        </div>
        ${a.imageMode===`scene`?o:`
          <div class="field">
            <label>用途</label>
            <input type="text" data-child-field="imageUsage" data-section-id="${i.id}" data-child-id="${a.id}" value="${e(a.imageUsage||``)}" placeholder="例：プレイヤー配布用 / 場面共有用">
          </div>
          ${o}
          <div class="field">
            <label>画像詳細</label>
            <textarea class="medium" data-child-field="imageDescription" data-section-id="${i.id}" data-child-id="${a.id}" placeholder="例：プレイヤー全体配布用の画像です。シナリオ進行に合わせて提示してください。">${e(a.imageDescription||a.notes||``)}</textarea>
          </div>
        `}
      `}function s(t,n){if(n.type!==`image`)return``;let r=i(`child`),o=!!n.imageUrl;return`
        <div class="field">
          <label>画像</label>
          <div class="image-dropzone child-image-dropzone${r.canManage?``:` image-dropzone--locked`}"${r.canManage?` data-dropzone="child-image" data-section-id="${t.id}" data-child-id="${n.id}"`:``}>
            ${o?`<img class="image-dropzone-preview" src="${e(n.imageUrl)}" alt="">`:``}
            ${r.canManage&&!o?`<p class="muted">画像をここにドラッグ＆ドロップ、または下のボタンから選択できます。</p>`:``}
            ${r.canManage?`
              <div class="mini-buttons">
                <button class="button-tone-secondary button-size-mini" type="button" data-action="child-image-pick" data-section-id="${t.id}" data-child-id="${n.id}">画像を選ぶ</button>
                ${o?`<button class="button-tone-danger button-size-mini" type="button" data-action="child-image-clear" data-section-id="${t.id}" data-child-id="${n.id}">画像を削除</button>`:``}
              </div>
              <input type="file" accept="image/*" hidden data-child-image-input data-section-id="${t.id}" data-child-id="${n.id}">
            `:a({label:`本文画像`,hasImage:o})}
          </div>
        </div>
      `}return{renderEditorImageMetaFields:o,renderEditorImageDropzone:s}}function Vn({ensureSkillState:e,skillResultOptions:t,skillResultLabel:n,escapeHtml:r}){function i(i,a){e(a);let o=a.activeSkillResults||[],s=t.filter(e=>!o.includes(e.value));return`
        <div class="meta-row layout-split-row">
          <div class="field"><label>技能名</label><input type="text" data-child-field="title" data-section-id="${i.id}" data-child-id="${a.id}" value="${r(a.title)}" placeholder="例：目星"></div>
          <div class="field"><label>初期値</label><input type="text" data-child-field="body2" data-section-id="${i.id}" data-child-id="${a.id}" value="${r(a.body2||``)}" placeholder="例：25"></div>
        </div>
        <div class="field"><label>基本情報</label><textarea class="short" data-child-field="body" data-section-id="${i.id}" data-child-id="${a.id}" placeholder="技能を振る場面の基本情報を書く">${r(a.body)}</textarea></div>
        ${o.map(e=>`<div class="result-card" data-editor-skill-result="${e}"><div class="result-card-head"><label>${n(e)}</label></div><textarea class="${e===`success`||e===`failure`?`medium`:`short`}" data-rich-text="off" data-skill-field="${e}" data-section-id="${i.id}" data-child-id="${a.id}" placeholder="${r(n(e)+`時の情報`)}">${r(a.skillResults&&a.skillResults[e]||``)}</textarea><div class="result-card-actions mini-buttons"><button class="button-tone-danger button-size-icon delete-variant-inline" type="button" data-action="skill-remove-result" data-section-id="${i.id}" data-child-id="${a.id}" data-skill-result="${e}">削除</button></div></div>`).join(``)}
        ${s.length?`<div class="skill-add-row" data-editor-skill-add-row="true"><select class="inline-select" data-child-field="skillAddType" data-section-id="${i.id}" data-child-id="${a.id}">${s.map(e=>`<option value="${e.value}" ${e.value===a.skillAddType?`selected`:``}>${e.label}</option>`).join(``)}</select><button class="button-tone-secondary button-size-mini console-add-compact" data-action="skill-add-result" data-section-id="${i.id}" data-child-id="${a.id}">結果を追加</button></div>`:``}
      `}return{renderEditorSkillFields:i}}function Hn({effectiveBlockTitle:e,checkitemKindLabel:t,childTypeLabel:n}){function r(e){return e.title||`大見出し`}function i(r){return r.type===`skill`||r.type===`scenechange`||r.type===`sancheck`||r.type===`opposedroll`?e(r):r.type===`trigger`?`トリガー：${r.body?r.body:`内容`}`:r.type===`checkitem`?`${t(r.checkitemKind)}：${r.body?r.body:`内容`}`:r.type===`handout`?r.title?`渡す情報：${r.title}`:`渡す情報`:r.type===`secretho`?r.title?`秘匿HO：${r.title}`:`秘匿HO`:r.type===`item`?r.itemName?`アイテム：${r.itemName}`:`アイテム`:r.type===`image`?r.title?`画像：${r.title}`:`画像`:r.type===`list`?r.title?`リスト：${r.title}`:`リスト`:r.type===`subheading`?r.title?`中見出し：${r.title}`:`中見出し`:r.type===`subheading2`?r.title?`小見出し：${r.title}`:`小見出し`:n(r.type)}function a(e,t){return e.text?`選択肢：${e.text}`:`選択肢 ${t+1}`}function o(e,t){return e.title?`END：${e.title}`:`END ${t+1}`}return{getEditorSectionTitle:r,getEditorChildTitle:i,getEditorChoiceTitle:a,getEditorEndingTitle:o}}function Un({state:e,sectionList:t,renderEditorExploreFields:n,createSectionInsertRow:r,decorateActionButtons:i,normalizeAccordionLabelShells:a,syncRichTextEditors:o,accordionMetaAttrs:s,shouldShowTitleField:c,titleLabel:l,escapeHtml:u,titlePlaceholder:d,imageModeOptions:f,renderOptionPicker:p,handoutIconOptions:m,normalizeHandoutIcon:h,handoutIconClass:g,secretHoToneOptions:_,ensureItemState:v,effectiveBlockTitle:y,checkitemKindLabel:b,childTypeLabel:x,renderChildTypePicker:S,supportsPreviewLabelToggle:C,sancheckKindOptions:w,checkitemKindOptions:T,triggerToneOptions:E,ensureQuoteState:D,speakerLabel:O,ensureSkillState:k,ensureExploreDetailSkillState:A,skillResultOptions:j,skillResultLabel:M,shouldShowBodyField:N,bodyLabel:P,textareaClass:F,bodyPlaceholder:I,shouldShowBody2Field:L,body2Label:R,body2Placeholder:z,skillTitleText:B,createDefaultCharacterStats:V,characterStatOptions:H,ensureCharacterEntries:U,ensureCharacterAttackState:W,getImageAccess:G,renderImageAccessLock:K}){let{getEditorSectionTitle:q,getEditorChildTitle:ee,getEditorChoiceTitle:te,getEditorEndingTitle:ne}=Hn({effectiveBlockTitle:y,checkitemKindLabel:b,childTypeLabel:x}),{createRenderedSectionElement:re}=On({escapeHtml:u,getEditorSectionTitle:q,renderChildTypePicker:S}),{quoteToneForSpeaker:ie,renderEditorQuoteFields:ae}=Nn({ensureQuoteState:D,accordionMetaAttrs:s,escapeHtml:u,speakerLabel:O}),{renderEditorItemFields:oe}=Pn({ensureItemState:v,escapeHtml:u}),{renderEditorSancheckFields:se}=Fn({sancheckKindOptions:w,escapeHtml:u,bodyPlaceholder:I}),{renderEditorCheckitemFields:J}=In({checkitemKindOptions:T,escapeHtml:u,bodyPlaceholder:I}),{renderEditorTriggerFields:ce}=Ln({triggerToneOptions:E,escapeHtml:u,bodyPlaceholder:I}),{renderEditorOpposedRollFields:le}=Rn({escapeHtml:u}),{renderEditorHandoutFields:ue,renderEditorSecretHoFields:de}=zn({handoutIconOptions:m,normalizeHandoutIcon:h,handoutIconClass:g,secretHoToneOptions:_,titleLabel:l,titlePlaceholder:d,escapeHtml:u}),{renderEditorChildNotesField:fe}=Dn({escapeHtml:u}),{renderEditorChildBodyCommonFields:pe}=wn({renderChildTypePicker:S,supportsPreviewLabelToggle:C}),{renderEditorChildHeader:me}=Tn({escapeHtml:u,getEditorChildTitle:ee}),{renderEditorChildBodyFields:he}=En({shouldShowBodyField:N,bodyLabel:P,textareaClass:F,bodyPlaceholder:I,shouldShowBody2Field:L,body2Label:R,body2Placeholder:z,escapeHtml:u}),{renderEditorQaFields:ge}=An({accordionMetaAttrs:s,escapeHtml:u}),{renderEditorChoiceFields:_e}=jn({accordionMetaAttrs:s,escapeHtml:u,getEditorChoiceTitle:te}),{renderEditorEndingFields:ve}=Mn({accordionMetaAttrs:s,escapeHtml:u,getEditorEndingTitle:ne}),{renderEditorSkillFields:ye}=Vn({ensureSkillState:k,skillResultOptions:j,skillResultLabel:M,escapeHtml:u}),{renderEditorImageMetaFields:be,renderEditorImageDropzone:xe}=Bn({escapeHtml:u,imageModeOptions:f,renderOptionPicker:p,titlePlaceholder:d,getImageAccess:G,renderImageAccessLock:K}),{renderEditorCharacterFields:Se,renderEditorCharacterBasicFields:Ce,getEditorCharacterEntryTitle:we,renderEditorCharacterImagePanel:Te,renderEditorCharacterAttacksPanel:Ee,renderEditorCharacterStatsPanel:De}=Cn({ensureCharacterEntries:U,ensureCharacterAttackState:W,escapeHtml:u,bodyPlaceholder:I,accordionMetaAttrs:s,createDefaultCharacterStats:V,characterStatOptions:H,getImageAccess:G,renderImageAccessLock:K}),{renderEditorChildBlock:Oe}=kn({accordionMetaAttrs:s,renderEditorChildHeader:me,renderEditorChildBodyCommonFields:pe,renderEditorHandoutFields:ue,renderEditorImageMetaFields:be,renderEditorImageDropzone:xe,renderEditorSecretHoFields:de,shouldShowTitleField:c,titleLabel:l,escapeHtml:u,titlePlaceholder:d,renderEditorSancheckFields:se,renderEditorCheckitemFields:J,renderEditorTriggerFields:ce,renderEditorOpposedRollFields:le,renderEditorQaFields:ge,renderEditorQuoteFields:ae,renderEditorChoiceFields:_e,renderEditorEndingFields:ve,renderEditorItemFields:oe,renderEditorExploreFields:n,renderEditorCharacterFields:Se,renderEditorSkillFields:ye,renderEditorChildBodyFields:he,renderEditorChildNotesField:fe});function ke(){let n=e.sections[e.sections.length-1]?.id||``;t.appendChild(r(n)),a(t),o(t)}function Ae(){e.sections.forEach(e=>{Ne(e)}),ke()}function je(){t.innerHTML=``,e.sections.length!==0&&Ae()}function Me(e){let t=re(e,Oe);return i(t),t}function Ne(e){t.appendChild(Me(e))}function Pe(e){return t.querySelector(`:scope > [data-editor-section-id="${CSS.escape(e)}"]`)}function Fe(e,t){let n=Pe(e.id),r=n?.querySelector(`:scope > .accordion-body > [data-list-kind="children"]`);if(!r)return!1;let s=e=>r.querySelector(`:scope > [data-editor-child-id="${CSS.escape(e)}"]`),c=s(t.id),l=e.children.indexOf(t);if(l<0)c?.remove();else{let n=document.createElement(`template`);n.innerHTML=Oe(e,t);let u=n.content.firstElementChild;if(c)c.replaceWith(u);else{let t=e.children[l+1],n=t&&s(t.id);r.insertBefore(u,n||null)}i(u),a(u),o(u)}return n.classList.toggle(`is-empty-children`,!e.children.length),!0}function Ie(n){let i=e.sections.indexOf(n);if(i<0)return!1;let s=Pe(n.id),c=e.sections[i+1],l=!s&&c?Pe(c.id):null;if(!s&&c&&!l)return!1;let u=Me(n);if(s)s.replaceWith(u);else if(l)l.before(u);else{let e=t.querySelector(`:scope > .section-insert`);e?(e.before(u),e.replaceWith(r(n.id))):t.append(u,r(n.id))}return a(u),o(u),!0}return{finishRenderedEditorSections:ke,renderEditorSections:Ae,renderEditor:je,updateEditorSection:Ie,updateEditorChild:Fe,renderEditorChildBlock:Oe,quoteToneForSpeaker:ie,getEditorSectionTitle:q,getEditorChildTitle:ee,getEditorCharacterEntryTitle:we,getEditorChoiceTitle:te,getEditorEndingTitle:ne,renderEditorCharacterFields:Se}}function Wn({escapeHtml:e,accordionMetaAttrs:t,createDefaultCharacterStats:n,characterStatOptions:r,getImageAccess:i,renderImageAccessLock:a}){function o(t){return`
                <div class="field">
                  <label>タイトル</label>
                  <input type="text" data-prelude-item-field="title" data-prelude-item-id="${t.id}" value="${e(t.title||``)}" placeholder="例：あとがき / 注意事項">
                </div>
                <div class="field">
                  <label>本文</label>
                  <textarea class="medium" data-prelude-item-field="body" data-prelude-item-id="${t.id}" placeholder="本文を書く">${e(t.body||``)}</textarea>
                </div>
      `}function s(n,r){return`
            <div class="accordion-block accordion-item accordion-entry accordion-prelude-entry accordion-prelude-entry--item${n.collapsed?` is-collapsed`:``}" data-prelude-item-id="${n.id}" data-panel-link-key="prelude-item:${e(n.id)}" data-label-shell-classes="prelude-special-label prelude-item-label" ${t({depth:2,variant:`prelude-item-entry`,collapsed:n.collapsed})}>
              <div class="accordion-label-shell">
                <div class="accordion-title-row">
                  <div class="accordion-title">${e(n.title||`項目 ${r+1}`)}</div>
                </div>
                <div class="accordion-controls">
                  <div class="mini-buttons">
                    <button class="button-tone-secondary button-size-icon prelude-entry-toggle" type="button" data-action="prelude-item-toggle" data-prelude-item-id="${n.id}" data-toggle-state="${n.collapsed?`collapsed`:`expanded`}">${n.collapsed?`開く`:`閉じる`}</button>
                    <button class="button-tone-danger button-size-icon delete-variant-child prelude-entry-delete" type="button" data-action="prelude-item-delete" data-prelude-item-id="${n.id}">削除</button>
                  </div>
                </div>
              </div>
              <div class="accordion-body${n.collapsed?` collapsed-body`:``}">
                <div class="prelude-entry-content">
                  ${o(n)}
                </div>
              </div>
            </div>
      `}function c(e){return e.length?e.map((e,t)=>s(e,t)).join(``):``}function l(t){return`
                <div class="prelude-ho-meta-grid">
                  <div class="field">
                    <label>名前</label>
                    <input type="text" data-prelude-ho-field="name" data-prelude-ho-id="${t.id}" value="${e(t.name||``)}" placeholder="HO名を入力">
                  </div>
                  <div class="field">
                    <label>秘匿の有無</label>
                    <select data-prelude-ho-field="secretType" data-prelude-ho-id="${t.id}">
                      <option value="secret" ${t.secretType===`open`?``:`selected`}>秘匿あり</option>
                      <option value="open" ${t.secretType===`open`?`selected`:``}>秘匿なし</option>
                    </select>
                  </div>
                </div>
      `}function u(t){return`
                <div class="field">
                  <label>概要</label>
                  <textarea class="medium" data-prelude-ho-field="summary" data-prelude-ho-id="${t.id}" placeholder="HOの概要を書く">${e(t.summary||``)}</textarea>
                </div>
                ${t.secretType===`open`?``:`
                  <div class="field">
                    <label>秘匿</label>
                  <textarea class="medium" data-prelude-ho-field="secret" data-prelude-ho-id="${t.id}" placeholder="秘匿HOの内容を書く">${e(t.secret||``)}</textarea>
                  </div>
                `}
      `}function d(t){return!t.showNotes&&!t.notes?``:`
                  <div class="field">
                    <div class="notes-head">
                    <label>注記</label>
                      <button class="button-tone-danger button-size-icon delete-variant-child" type="button" data-action="prelude-ho-notes-remove" data-prelude-ho-id="${t.id}" aria-label="削除" data-tooltip="削除">削除</button>
                    </div>
                  <textarea data-prelude-ho-field="notes" data-prelude-ho-id="${t.id}" data-editor-prelude-ho-notes="true" placeholder="必要なら注記">${e(t.notes||``)}</textarea>
                  </div>
      `}function f(n,r){return`
            <div class="accordion-block accordion-item accordion-entry accordion-prelude-entry accordion-prelude-entry--ho${n.collapsed?` is-collapsed`:``}" data-prelude-ho-id="${n.id}" data-panel-link-key="prelude-ho:${e(n.id)}" data-label-shell-classes="prelude-special-label prelude-ho-label" ${t({depth:2,variant:`prelude-ho-entry`,collapsed:n.collapsed})}>
              <div class="accordion-label-shell">
                <div class="accordion-title-row">
                    <div class="accordion-title">HO${r+1}${n.name?`：${e(n.name)}`:``}</div>
                </div>
                <div class="accordion-controls">
                  <div class="mini-buttons">
                    <button class="button-tone-secondary button-size-icon prelude-entry-toggle" type="button" data-action="prelude-ho-toggle" data-prelude-ho-id="${n.id}" data-toggle-state="${n.collapsed?`collapsed`:`expanded`}">${n.collapsed?`開く`:`閉じる`}</button>
                    <button class="button-tone-danger button-size-icon delete-variant-child prelude-entry-delete" type="button" data-action="prelude-ho-delete" data-prelude-ho-id="${n.id}">削除</button>
                  </div>
                </div>
              </div>
              <div class="accordion-body${n.collapsed?` collapsed-body`:``}">
                <div class="prelude-entry-content">
                  ${l(n)}
                  ${u(n)}
                  ${d(n)}
                </div>
              </div>
            </div>
      `}function p(e){return e.length?e.map((e,t)=>f(e,t)).join(``):``}function m(n){let r=i(`prelude-character`),o=!!n.imageUrl;return`
                    <div class="accordion-block accordion-item${n.imageCollapsed?` is-collapsed`:``}" data-prelude-npc-image-panel="${n.id}" ${t({depth:3,variant:`person-panel`,collapsed:n.imageCollapsed})}>
                        <div class="accordion-controls">
                          <div class="mini-buttons">
                            <button class="button-tone-secondary button-size-icon" type="button" data-action="prelude-npc-image-toggle" data-prelude-npc-id="${n.id}" data-toggle-state="${n.imageCollapsed?`collapsed`:`expanded`}">${n.imageCollapsed?`開く`:`閉じる`}</button>
                          </div>
                        </div>
                        <div class="accordion-title-row">
                  <div class="accordion-title">画像</div>
                        </div>
                      <div class="accordion-body${n.imageCollapsed?` collapsed-body`:``}">
                        <div class="image-dropzone${r.canManage?``:` image-dropzone--locked`}"${r.canManage?` data-dropzone="prelude-npc-image" data-prelude-npc-id="${n.id}"`:``}>
                          ${o?`<img class="image-dropzone-preview" src="${e(n.imageUrl)}" alt="${e(n.name||`npc`)}">`:``}
                          ${r.canManage&&!o?`<p class="muted">画像をここにドラッグ＆ドロップ、または下のボタンから選択できます。</p>`:``}
                          ${r.canManage?`
                            <div class="mini-buttons">
                              <button class="button-tone-secondary button-size-mini" type="button" data-action="prelude-npc-image-pick" data-prelude-npc-id="${n.id}">画像を選ぶ</button>
                              ${o?`<button class="button-tone-danger button-size-mini" type="button" data-action="prelude-npc-image-clear" data-prelude-npc-id="${n.id}">画像を削除</button>`:``}
                            </div>
                            <input type="file" accept="image/*" hidden data-prelude-npc-image-input data-prelude-npc-id="${n.id}">
                          `:a({label:`NPC画像`,hasImage:o})}
                        </div>
                      </div>
                    </div>
      `}function h(n){let r=Array.isArray(n.characterAttacks)?n.characterAttacks:[];return`
                    <div class="accordion-block accordion-item${n.characterAttacksCollapsed?` is-collapsed`:``}" data-prelude-npc-attacks-panel="${n.id}" ${t({depth:3,variant:`person-panel`,collapsed:n.characterAttacksCollapsed})}>
                        <div class="accordion-controls">
                          <div class="mini-buttons">
                            <button class="button-tone-secondary button-size-icon" type="button" data-action="prelude-npc-attacks-toggle" data-prelude-npc-id="${n.id}" data-toggle-state="${n.characterAttacksCollapsed?`collapsed`:`expanded`}">${n.characterAttacksCollapsed?`開く`:`閉じる`}</button>
                          </div>
                        </div>
                        <div class="accordion-title-row">
                          <div class="accordion-title">所持技能</div>
                        </div>
                      <div class="accordion-body${n.characterAttacksCollapsed?` collapsed-body`:``}">
                        ${r.length?`
                          <div class="accordion-list" data-list-kind="prelude-npc-attack" data-list-depth="4">
                            ${r.map((r,i)=>`
                              <div class="accordion-block accordion-item" data-prelude-npc-attack-id="${r.id}" ${t({depth:4,variant:`person-skill-entry`,collapsed:!1})}>
                                <div class="accordion-controls">
                                  <div class="mini-buttons">
                                    <button class="button-tone-danger button-size-icon delete-variant-nested" type="button" data-action="prelude-npc-attack-delete" data-prelude-npc-id="${n.id}" data-attack-id="${r.id}">削除</button>
                                  </div>
                                </div>
                                <div class="accordion-title-row">
                                  <div class="accordion-title">所持技能 ${i+1}</div>
                                </div>
                                <div class="accordion-body">
                                <div class="character-attack-row">
                                  <div class="field">
                                    <label>技能名</label>
                                    <input type="text" data-prelude-npc-attack-field="name" data-prelude-npc-id="${n.id}" data-attack-id="${r.id}" value="${e(r.name||``)}" placeholder="例：ナイフ / 目星">
                                  </div>
                                  <div class="field">
                                    <label>成功率（％）</label>
                                    <input type="text" data-prelude-npc-attack-field="damage" data-prelude-npc-id="${n.id}" data-attack-id="${r.id}" value="${e(r.damage||``)}" placeholder="例：10 / 80">
                                  </div>
                                </div>
                                <div class="field">
                                  <label>補足</label>
                                <input type="text" data-prelude-npc-attack-field="note" data-prelude-npc-id="${n.id}" data-attack-id="${r.id}" value="${e(r.note||``)}" placeholder="例：命中率 / ダメージ">
                                </div>
                                </div>
                              </div>
                            `).join(``)}
                        </div>
                      `:``}
                        <div class="mini-buttons accordion-list-action-row">${Sn({action:`prelude-npc-attack-add`,entryAttributes:`data-prelude-npc-id="${n.id}"`})}</div>
                      </div>
                    </div>
      `}function g(i){let a={...n(),...i.characterStats||{}},o=Array.isArray(i.activeCharacterStats)?i.activeCharacterStats:r.map(e=>e.key),s=r.filter(e=>!o.includes(e.key));return`
                    <div class="accordion-block accordion-item${i.characterStatsCollapsed?` is-collapsed`:``}" data-prelude-npc-stats-panel="${i.id}" ${t({depth:3,variant:`person-panel`,collapsed:i.characterStatsCollapsed})}>
                        <div class="accordion-controls">
                          <div class="mini-buttons">
                            <button class="button-tone-secondary button-size-icon" type="button" data-action="prelude-npc-stats-toggle" data-prelude-npc-id="${i.id}" data-toggle-state="${i.characterStatsCollapsed?`collapsed`:`expanded`}">${i.characterStatsCollapsed?`開く`:`閉じる`}</button>
                          </div>
                        </div>
                        <div class="accordion-title-row">
                          <div class="accordion-title">ステータス</div>
                        </div>
                      <div class="accordion-body${i.characterStatsCollapsed?` collapsed-body`:``}">
                        ${o.length?`
                          <div class="status-inline-list">
                            ${o.map(t=>{let n=r.find(e=>e.key===t);return`
                                <div class="status-inline-row" data-prelude-npc-stat-item="${t}" data-prelude-npc-id="${i.id}">
                                  <div class="status-inline-label">${e(n?n.label:t)}</div>
                                  <div class="status-inline-separator">|</div>
                                  <div class="field">
                                    <input type="text" data-prelude-npc-stat="${t}" data-prelude-npc-id="${i.id}" value="${e(a[t]||``)}" placeholder="${e(n?n.label:t)}">
                                  </div>
                                  <div class="mini-buttons">
                                    <button class="button-tone-danger button-size-icon delete-variant-inline" type="button" data-action="prelude-npc-stat-remove" data-prelude-npc-id="${i.id}" data-character-stat="${t}">削除</button>
                                  </div>
                                </div>
                              `}).join(``)}
                          </div>
                        `:``}
                        ${xn({options:s,selectedKey:i.characterStatAddType,action:`prelude-npc-stat-add`,fieldAttribute:`data-prelude-npc-field`,entryAttributes:`data-prelude-npc-id="${i.id}"`,escapeHtml:e})}
                      </div>
                    </div>
      `}function _(t){return`
                <div class="field">
                  <label>名前</label>
                  <input type="text" data-prelude-npc-field="name" data-prelude-npc-id="${t.id}" value="${e(t.name||``)}" placeholder="例：博士 / 少女">
                </div>
                <div class="field">
                  <label>概要</label>
                  <textarea class="medium" data-prelude-npc-field="summary" data-prelude-npc-id="${t.id}" placeholder="NPCの概要や印象を書く">${e(t.summary||``)}</textarea>
                </div>
      `}function v(n,r){return`
              <div class="accordion-block accordion-item accordion-entry accordion-prelude-entry accordion-prelude-entry--npc${n.collapsed?` is-collapsed`:``}" data-prelude-npc-entry-id="${n.id}" data-panel-link-key="prelude-npc:${e(n.id)}" data-label-shell-classes="prelude-special-label prelude-npc-label" ${t({depth:2,variant:`prelude-npc-entry`,collapsed:n.collapsed})}>
                <div class="accordion-controls">
                  <div class="mini-buttons">
                    <button class="button-tone-secondary button-size-icon prelude-entry-toggle" type="button" data-action="prelude-npc-toggle" data-prelude-npc-id="${n.id}" data-toggle-state="${n.collapsed?`collapsed`:`expanded`}">${n.collapsed?`開く`:`閉じる`}</button>
                    <button class="button-tone-danger button-size-icon delete-variant-child prelude-entry-delete" type="button" data-action="prelude-npc-delete" data-prelude-npc-id="${n.id}">削除</button>
                  </div>
                </div>
                <div class="accordion-title-row">
                  <div class="accordion-title">${e(n.name||`NPC ${r+1}`)}</div>
                </div>
                <div class="accordion-body${n.collapsed?` collapsed-body`:``}">
                  ${_(n)}
                  <div class="accordion-list" data-list-kind="prelude-npc-panel" data-list-role="subcontent" data-list-depth="3">
                    ${g(n)}
                    ${h(n)}
                    ${m(n)}
                  </div>
                </div>
              </div>
            `}function y(e){return e.length?e.map((e,t)=>v(e,t)).join(``):``}return{renderPreludeItemEntries:c,renderPreludeHoEntries:p,renderPreludeNpcEntries:y}}function Gn({accordionMetaAttrs:e,renderOptionPicker:t,escapeHtml:n,sancheckKindOptions:r,handoutIconOptions:i,normalizeHandoutIcon:a,ensureExploreDetailSkillState:o,skillResultOptions:s,skillResultLabel:c,skillTitleText:l,sancheckKindLabel:u}){function d(e){return e.detailBlocks&&e.detailBlocks.length?e.detailBlocks:[{id:`__fallback__`,type:`text`,body:e.detail||``,body2:``,title:``,kind:`san`}]}function f(e,n,r,i){return`
                                <div class="field">
                                  <label>内容種類</label>
                                  ${t({selectedValue:i.type,options:[{value:`text`,label:`文章`},{value:`skill`,label:`技能`},{value:`sancheck`,label:`SAN値チェック`},{value:`handout`,label:`渡す情報`}],action:`set-explore-detail-type`,buttonAttributes:`tabindex="-1" data-section-id="${e.id}" data-child-id="${n.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}"`})}
                                  <select hidden data-explore-detail-field="type" data-section-id="${e.id}" data-child-id="${n.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}">
                                      <option value="text" ${i.type===`text`?`selected`:``}>文章</option>
                                    <option value="skill" ${i.type===`skill`?`selected`:``}>技能</option>
                                      <option value="sancheck" ${i.type===`sancheck`?`selected`:``}>SAN値チェック</option>
                                      <option value="handout" ${i.type===`handout`?`selected`:``}>渡す情報</option>
                                    </select>
                                  </div>
      `}function p(e,t,r,i){return`
                                    <div class="field">
                                      <label>文章</label>
                                      <textarea class="medium" data-rich-text="off" data-explore-detail-field="body" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}" placeholder="この場所で見つかる情報や描写を書く">${n(i.body||``)}</textarea>
                                    </div>
      `}function m(e,t,i,a){return`
                                    <div class="sancheck-meta-row layout-split-row">
                                      <div class="field">
                                        <label>内容</label>
                                        <select data-explore-detail-field="kind" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${i.id}" data-explore-detail-id="${a.id}">
                                          ${r.map(e=>`
                                            <option value="${e.value}" ${e.value===(a.kind||`san`)?`selected`:``}>${e.label}</option>
                                          `).join(``)}
                                        </select>
                                      </div>
                                      <div class="field">
                                        <label>値</label>
                                        <input type="text" data-explore-detail-field="body" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${i.id}" data-explore-detail-id="${a.id}" value="${n(a.body||``)}" placeholder="例：1/1d3">
                                      </div>
                                    </div>
      `}function h(e,t,r,o){return`
                                    <div class="field">
                                      <label>アイコン</label>
                                      <div class="icon-picker" data-explore-detail-field="handoutIcon" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${o.id}">
                                        ${i.map(i=>`
                                          <button
                                            type="button"
                                            class="icon-option${a(o.handoutIcon||`book`)===i.value?` is-selected`:``}"
                                            data-action="set-explore-detail-handout-icon"
                                            data-section-id="${e.id}"
                                            data-child-id="${t.id}"
                                            data-explore-id="${r.id}"
                                            data-explore-detail-id="${o.id}"
                                            data-value="${i.value}"
                                            aria-label="${n(i.label)}"
                                            title="${n(i.label)}"
                                          >
                                            <i class="fa-solid fa-${i.value}" aria-hidden="true"></i>
                                          </button>
                                        `).join(``)}
                                      </div>
                                    </div>
                                    <div class="field">
                                      <label>タイトル</label>
                                      <input type="text" data-explore-detail-field="title" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${o.id}" value="${n(o.title||``)}" placeholder="例：手記/ 調査報告書">
                                    </div>
                                    <div class="field">
                                      <label>内容</label>
                                      <textarea class="medium" data-rich-text="off" data-explore-detail-field="body" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" placeholder="PLに渡したい情報を書く" data-explore-detail-id="${o.id}">${n(o.body||``)}</textarea>
                                    </div>
      `}function g(e,t,r,i){o(i);let a=i.activeSkillResults||[],l=s.filter(e=>!a.includes(e.value));return`
                                    <div class="meta-row layout-split-row">
                                      <div class="field">
                                        <label>技能名</label>
                                        <input type="text" data-explore-detail-field="title" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}" value="${n(i.title||``)}" placeholder="例：目星">
                                      </div>
                                      <div class="field">
                                        <label>初期値</label>
                                        <input type="text" data-explore-detail-field="body2" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}" value="${n(i.body2||``)}" placeholder="例：25">
                                      </div>
                                    </div>
                                    <div class="field">
                                      <label>基本情報</label>
                                      <textarea class="medium" data-rich-text="off" data-explore-detail-field="body" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}" placeholder="技能を振る場面の基本情報を書く">${n(i.body||``)}</textarea>
                                    </div>
                                    ${a.map(a=>`
                                      <div class="result-card" data-editor-explore-detail-skill-result="${a}">
                                        <div class="result-card-head">
                                          <label>${c(a)}</label>
                                        </div>
                                        <textarea class="${a===`success`||a===`failure`?`medium`:`short`}" data-rich-text="off" data-explore-detail-skill-field="${a}" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}" placeholder="${n(c(a)+`時の情報`)}">${n(i.skillResults&&i.skillResults[a]||``)}</textarea>
                                        <div class="result-card-actions mini-buttons">
                                          <button class="button-tone-danger button-size-icon delete-variant-inline" type="button" data-action="explore-detail-skill-remove-result" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}" data-skill-result="${a}">削除</button>
                                        </div>
                                      </div>
                                    `).join(``)}
                                    ${l.length?`
                                      <div class="skill-add-row" data-editor-explore-detail-skill-add-row="true">
                                        <select class="inline-select" data-explore-detail-field="skillAddType" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}">
                                          ${l.map(e=>`
                                            <option value="${e.value}" ${e.value===i.skillAddType?`selected`:``}>${e.label}</option>
                                          `).join(``)}
                                        </select>
                                        <button class="button-tone-secondary button-size-mini console-add-compact" type="button" data-action="explore-detail-skill-add-result" data-section-id="${e.id}" data-child-id="${t.id}" data-explore-id="${r.id}" data-explore-detail-id="${i.id}">結果を追加</button>
                                      </div>
                                    `:``}
      `}function _(e){return e.type===`skill`?l(e.title,e.body2):e.type===`sancheck`?u(e.kind||`san`):e.type===`handout`?e.title?`渡す情報：${e.title}`:`渡す情報`:`文章`}function v(t,r,i,a){return`
                              <div class="accordion-block accordion-item${a.collapsed?` is-collapsed`:``}" data-editor-explore-detail-id="${a.id}" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}" ${e({depth:3,variant:`explore-detail-${a.type||`text`}`,collapsed:a.collapsed})}>
                                <div class="accordion-controls">
                                  <div class="mini-buttons">
                                    <button class="button-tone-secondary button-size-icon" data-action="explore-detail-toggle" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}" data-explore-detail-id="${a.id}" data-toggle-state="${a.collapsed?`collapsed`:`expanded`}">${a.collapsed?`開く`:`閉じる`}</button>
                                    <button class="button-tone-danger button-size-icon delete-variant-nested" data-action="explore-detail-delete" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}" data-explore-detail-id="${a.id}">削除</button>
                                  </div>
                                </div>
                                <div class="accordion-title-row">
                                  <button class="drag-handle drag-handle--nested" type="button" draggable="true" tabindex="-1" data-drag-type="explore-detail" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}" data-explore-detail-id="${a.id}" aria-label="探索内容をドラッグして移動" title="ドラッグして移動">
                                    <i class="fa-solid fa-grip-vertical" aria-hidden="true"></i>
                                  </button>
                                  <div class="accordion-title">${n(_(a))}</div>
                                </div>
                                <div class="accordion-body${a.collapsed?` collapsed-body`:``}">
                                  ${f(t,r,i,a)}
                                  ${a.type===`skill`?`
                                    ${g(t,r,i,a)}
                                  `:a.type===`sancheck`?`
                                    ${m(t,r,i,a)}
                                  `:a.type===`handout`?`
                                    ${h(t,r,i,a)}
                                  `:`
                                    ${p(t,r,i,a)}
                                  `}
                                </div>
                              </div>
      `}function y(t,r,i,a){return`
                        <div class="accordion-block accordion-item${i.collapsed?` is-collapsed`:``}" data-editor-explore-id="${i.id}" data-section-id="${t.id}" data-child-id="${r.id}" ${e({depth:2,variant:`explore-item`,collapsed:i.collapsed})}>
                          <div class="accordion-controls">
                            <div class="mini-buttons">
                              <button class="button-tone-secondary button-size-icon" data-action="explore-toggle" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}" data-toggle-state="${i.collapsed?`collapsed`:`expanded`}">${i.collapsed?`開く`:`閉じる`}</button>
                              <button class="button-tone-danger button-size-icon delete-variant-nested" data-action="explore-delete" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}">削除</button>
                            </div>
                          </div>
                          <div class="accordion-title-row">
                            <button class="drag-handle drag-handle--nested" type="button" draggable="true" tabindex="-1" data-drag-type="explore" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}" aria-label="探索箇所をドラッグして移動" title="ドラッグして移動">
                              <i class="fa-solid fa-grip-vertical" aria-hidden="true"></i>
                            </button>
                            <div class="accordion-title">${n(i.title||`探索箇所 ${a+1}`)}</div>
                          </div>
                          <div class="accordion-body${i.collapsed?` collapsed-body`:``}">
                            <div class="accordion-entry-basic-fields">
                            <div class="field">
                            <label>探索箇所名</label>
                              <input type="text" data-explore-field="title" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}" value="${n(i.title||``)}" placeholder="例：本棚/ キッチン">
                            </div>
                            </div>
                            <div class="accordion-list" data-list-kind="explore-detail" data-list-role="subcontent" data-list-depth="3">
                            ${d(i).map(e=>v(t,r,i,e)).join(``)}
                            </div>
                            <div class="mini-buttons notes-row">
                              <button class="button-tone-secondary button-size-mini" data-action="explore-detail-add-text" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}">文章</button>
                              <button class="button-tone-secondary button-size-mini" data-action="explore-detail-add-skill" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}">技能</button>
                              <button class="button-tone-secondary button-size-mini" data-action="explore-detail-add-sancheck" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}">SAN値・HP</button>
                              <button class="button-tone-secondary button-size-mini" data-action="explore-detail-add-handout" data-section-id="${t.id}" data-child-id="${r.id}" data-explore-id="${i.id}">渡す情報</button>
                            </div>
                          </div>
                        </div>
      `}function b(e,t){return t.type===`explore`?`
                    <div class="accordion-list" data-list-kind="explore" data-list-role="entry-list" data-list-depth="2">
                      ${t.exploreItems&&t.exploreItems.length?t.exploreItems.map((n,r)=>y(e,t,n,r)).join(``):``}
                      <div class="mini-buttons accordion-list-action-row">
                        <button class="button-tone-secondary button-size-mini console-add-slot" data-action="explore-add" data-section-id="${e.id}" data-child-id="${t.id}">探索箇所を追加</button>
                      </div>
                    </div>
      `:``}return{renderEditorExploreFields:b,getEditorExploreDetailTitle:_}}function Kn({sectionList:e,findSection:t,findChild:n,findChoiceItem:r,findEndingItem:i,findCharacterEntry:a,findExploreDetailBlock:o,getEditorSectionTitle:s,getEditorChildTitle:c,getEditorCharacterEntryTitle:l,getEditorChoiceTitle:u,getEditorEndingTitle:d,getEditorExploreDetailTitle:f}){function p(t,n){let r=e?.querySelector(t)?.querySelector(`.accordion-title`);r&&(r.textContent=n)}function m(t,r){if(!e)return;let i=n(t,r);i&&p(`[data-editor-child-id="${r}"]`,c(i))}function h(n){if(!e)return;let r=t(n);if(!r)return;let i=e.querySelector(`[data-editor-section-id="${n}"]`)?.querySelector(`.accordion-heading`);i&&(i.textContent=s(r))}function g(e,t,r){let i=n(e,t),o=a(e,t,r);if(!i||!o)return;let s=(i.characterEntries||[]).findIndex(e=>e.id===r);s<0||p(`[data-editor-character-entry-id="${r}"]`,l(o,s))}function _(e,t,i){let a=n(e,t),o=r(e,t,i);if(!a||!o)return;let s=(a.choiceItems||[]).findIndex(e=>e.id===i);s<0||p(`[data-editor-choice-id="${i}"]`,u(o,s))}function v(e,t,r){let a=n(e,t),o=i(e,t,r);if(!a||!o)return;let s=(a.endingItems||[]).findIndex(e=>e.id===r);s<0||p(`[data-editor-ending-id="${r}"]`,d(o,s))}function y(e,t,n,r){let i=o(e,t,n,r);i&&p(`[data-editor-explore-detail-id="${r}"]`,f(i))}return{syncEditorSectionTitle:h,syncEditorChildTitle:m,syncEditorCharacterEntryTitle:g,syncEditorChoiceTitle:_,syncEditorEndingTitle:v,syncEditorExploreDetailTitle:y}}function qn({state:e,preludeItemList:t,preludeHoList:n,preludeNpcList:r,renderPreludeItemEntries:i,renderPreludeHoEntries:a,renderPreludeNpcEntries:o,normalizeAccordionLabelShells:s,decorateActionButtons:c,syncRichTextEditors:l}){function u(e){s(e),c(e),l(e)}function d(){t&&(t.innerHTML=i(e.prelude.items||[]),u(t))}function f({list:e,entries:t,id:n,selector:r,getTitle:i}){if(!e)return;let a=t.find(e=>e.id===n);if(!a)return;let o=e.querySelector(r(n));if(!o)return;let s=o.querySelector(`.accordion-title`);s&&(s.textContent=i(a,t.findIndex(e=>e.id===n)))}function p(n){f({list:t,entries:e.prelude.items||[],id:n,selector:e=>`[data-prelude-item-id="${e}"]`,getTitle:(e,t)=>e.title||`項目 ${t+1}`})}function m(t){f({list:n,entries:e.prelude.hoEntries||[],id:t,selector:e=>`[data-prelude-ho-id="${e}"]`,getTitle:(e,t)=>`HO${t+1}${e.name?`：${e.name}`:``}`})}function h(t){f({list:r,entries:e.prelude.npcEntries||[],id:t,selector:e=>`[data-prelude-npc-entry-id="${e}"]`,getTitle:(e,t)=>e.name||`NPC ${t+1}`})}function g(){r&&(r.innerHTML=o(e.prelude.npcEntries||[]),u(r))}function _(){n&&(n.innerHTML=a(e.prelude.hoEntries||[]),u(n))}return{renderPreludeItemsEditor:d,syncPreludeItemTitleLabel:p,syncPreludeHoTitleLabel:m,syncPreludeNpcTitleLabel:h,renderPreludeNpcEditor:g,renderPreludeHoEditor:_}}function Jn({state:e,scenarioInfoBody:t,scenarioInfoToggleButton:n,preludeBody:r,preludeToggleButton:i,preludeNpcBody:a,preludeNpcPanel:o,preludeNpcToggleButton:s,preludeHoBody:c,preludeHoPanel:l,preludeHoToggleButton:u,preludeItemBody:d,preludeItemPanel:f,preludeItemToggleButton:p,syncIconButtonTooltip:m}){function h(){t.className=`accordion-body${e.scenarioInfoCollapsed?` collapsed-body`:``}`,t.closest(`.accordion-section`)?.classList.toggle(`is-collapsed`,!!e.scenarioInfoCollapsed),n.dataset.toggleState=e.scenarioInfoCollapsed?`collapsed`:`expanded`;let r=e.scenarioInfoCollapsed?`開く`:`閉じる`;n.setAttribute(`aria-label`,r),n.setAttribute(`aria-expanded`,String(!e.scenarioInfoCollapsed)),m(n,r),n.innerHTML=`<i class="fa-solid ${e.scenarioInfoCollapsed?`fa-angle-down`:`fa-angle-up`}" aria-hidden="true"></i>`}function g(){r.className=`accordion-body${e.prelude.collapsed?` collapsed-body`:``}`,r.closest(`.accordion-section`)?.classList.toggle(`is-collapsed`,!!e.prelude.collapsed),i.dataset.toggleState=e.prelude.collapsed?`collapsed`:`expanded`;let t=e.prelude.collapsed?`開く`:`閉じる`;i.setAttribute(`aria-label`,t),i.setAttribute(`aria-expanded`,String(!e.prelude.collapsed)),m(i,t),i.innerHTML=`<i class="fa-solid ${e.prelude.collapsed?`fa-angle-down`:`fa-angle-up`}" aria-hidden="true"></i>`}function _(e,t,n,r){t.className=`accordion-body${r?` collapsed-body`:``}`,e.classList.toggle(`is-collapsed`,r),e.classList.toggle(`panel-collapsed`,r),n.dataset.toggleState=r?`collapsed`:`expanded`;let i=r?`開く`:`閉じる`;n.setAttribute(`aria-label`,i),n.setAttribute(`aria-expanded`,String(!r)),m(n,i),n.innerHTML=`<i class="fa-solid ${r?`fa-angle-down`:`fa-angle-up`}" aria-hidden="true"></i>`}function v(){_(o,a,s,!!e.prelude.npcCollapsed),_(l,c,u,!!e.prelude.hoCollapsed),_(f,d,p,!!e.prelude.itemCollapsed)}return{syncScenarioInfoPanel:h,syncPreludePanel:g,syncPreludeEntryPanels:v}}function Yn(){function e({state:e,preview:t,previewOutline:n,previewOutlineToggle:r,setDirty:i,syncPreviewOutlineToggle:a,copyToClipboard:o,flashCopyFeedback:s,scrollPreviewToHash:c,scrollEditorToChild:l,normalizeOpposedValue:u,computeOpposedRoll:d}){t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-preview-linked-disclosure]`);if(!t)return;let n=e.target.closest(`[data-preview-disclosure-toggle]`),r=e.target.closest(`[data-preview-disclosure-link]`),i=t.parentElement;e.preventDefault(),(n||r&&!window.matchMedia(`(width > 1080px)`).matches)&&(i.open=!i.open)}),r?.addEventListener(`click`,()=>{let e=r.closest(`.right`);e&&(e.classList.toggle(`outline-collapsed`),a())}),t.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-copy-text]`);t&&(e.preventDefault(),await o(t.dataset.copyText||``)&&s(t))}),t.addEventListener(`click`,e=>{let n=e.target.closest(`a[href^="#"]`);!n||!t.contains(n)||c(n.getAttribute(`href`)||``)&&(e.preventDefault(),history.replaceState(null,``,window.location.pathname+window.location.search))}),n?.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);!t||!n.contains(t)||c(t.getAttribute(`href`)||``)&&(e.preventDefault(),history.replaceState(null,``,window.location.pathname+window.location.search))}),t.addEventListener(`click`,e=>{let t=e.target.closest(`.preview-choice-trigger`);if(!t)return;e.preventDefault();let n=t.closest(`.preview-choice-item`);if(!n)return;let r=n.classList.toggle(`is-open`);t.setAttribute(`aria-expanded`,String(r))}),t.addEventListener(`keydown`,e=>{let t=e.target.closest(`.preview-choice-trigger`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t.click())}),t.addEventListener(`click`,e=>{if(document.documentElement.hasAttribute(`data-native-sticker`)||e.target.closest(`[data-copy-text], a, input, textarea, select, button, summary, details, .preview-choice-trigger`))return;let t=e.target.closest(`[data-preview-child-id]`);t&&l(t.dataset.previewChildId)}),t.addEventListener(`toggle`,t=>{let n=t.target;if(!(n instanceof HTMLDetailsElement))return;let r=n.querySelector(`:scope > summary > [data-preview-disclosure-toggle]`);r?.setAttribute(`aria-expanded`,String(n.open)),r?.setAttribute(`aria-label`,n.open?`閉じる`:`開く`),n.matches(`.preview-prelude`)&&(e.prelude.collapsed=!n.open)},!0),t.addEventListener(`input`,n=>{let r=n.target.closest(`[data-preview-opposed]`);if(!r)return;let a=e.sections.flatMap(e=>e.children).find(e=>e.id===r.dataset.childId);if(!a)return;let o=u(r.value);r.value=o,i(),r.dataset.previewOpposed===`active`&&(a.opposedActive=o),r.dataset.previewOpposed===`passive`&&(a.opposedPassive=o);let s=t.querySelector(`[data-preview-opposed-result="${a.id}"]`),c=t.querySelector(`[data-preview-opposed-label="${a.id}"]`);if(!s)return;let l=d(a.opposedActive,a.opposedPassive),f=s.closest(`.preview-opposed-result`);f&&(f.classList.remove(`auto-success`,`auto-fail`),l&&l.status!==`normal`&&f.classList.add(l.status)),s.textContent=l!==null&&l.status===`normal`?`${l.value}％`:``,c&&(c.textContent=l===null?`成功値`:l.status===`normal`?`${l.label}：`:`${l.label}！`)})}return{attachPreviewEventHandlers:e}}function Xn(){function e({preview:e,renderPreview:t,syncPreviewOutlineToggle:n,schedulePreviewCharacterSkillWrapSync:r}){requestAnimationFrame(()=>t()),typeof ResizeObserver==`function`&&e&&new ResizeObserver(()=>r()).observe(e),window.addEventListener(`hashchange`,()=>{window.location.hash&&window.setTimeout(()=>{history.replaceState(null,``,window.location.pathname+window.location.search)},0)}),window.addEventListener(`resize`,()=>r(),{passive:!0}),window.addEventListener(`scroll`,()=>n(),{passive:!0}),window.addEventListener(`load`,()=>t(),{once:!0})}return{attachPreviewWindowEventHandlers:e}}function Zn(){function e({state:e,scenarioTitle:t,scenarioInfoFields:n,preludeFields:r,scenarioCoverPickButton:i,scenarioCoverClearButton:a,scenarioCoverInput:o,scenarioCoverDropzone:s,readImageFile:c,applyScenarioCoverImage:l,setDirty:u,syncWorkspaceTitle:d,renderPreviewAfterInput:f}){t.addEventListener(`input`,t=>{e.title=t.target.value,d(e.title),u(),f(t)}),i&&o&&i.addEventListener(`click`,()=>o.click()),a&&a.addEventListener(`click`,()=>{o&&(o.value=``),l(``)}),o&&o.addEventListener(`change`,e=>{let t=e.target.files&&e.target.files[0];t&&(c(t,e=>l(e)),e.target.value=``)}),s&&(s.addEventListener(`dragover`,e=>{e.preventDefault(),s.classList.add(`dragover`)}),s.addEventListener(`dragleave`,()=>{s.classList.remove(`dragover`)}),s.addEventListener(`drop`,e=>{e.preventDefault(),s.classList.remove(`dragover`);let t=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];t&&c(t,e=>l(e))})),n.forEach(([t,n])=>{let r=t=>{e.info[n]!==t.target.value&&(e.info[n]=t.target.value,u(),f(t))};t.addEventListener(`input`,r),t.addEventListener(`change`,r)}),r.forEach(([t,n])=>{let r=t=>{e.prelude[n]!==t.target.value&&(e.prelude[n]=t.target.value,u(),f(t))};t.addEventListener(`input`,r),t.addEventListener(`change`,r)})}return{attachFixedFormEventHandlers:e}}function Qn(){function e(e){e.sections=[]}function t({state:t,scenarioInfoToggleButton:n,scenarioInfoBody:r,preludeToggleButton:i,preludeBody:a,preludeNpcToggleButton:o,preludeNpcBody:s,preludeHoToggleButton:c,preludeHoBody:l,preludeItemToggleButton:u,preludeItemBody:d,createPreludeNpcEntry:f,createPreludeHo:p,createPreludeItem:m,resetButton:h,getToggleStateFromButton:g,setDirty:_,syncScenarioInfoPanel:v,syncPreludePanel:y,syncPreludeEntryPanels:b,animateExpandBody:x,animateCollapseBody:S,syncPreviewPreludeOpen:C,renderAll:w,resetPanelScrollPositions:T,showNotice:E=()=>{}}){n.addEventListener(`click`,()=>{let e=g(n)===`collapsed`;if(_(),e){t.scenarioInfoCollapsed=!1,v(),x(r);return}S(r,()=>{t.scenarioInfoCollapsed=!0,v()})}),i.addEventListener(`click`,()=>{let e=g(i)===`collapsed`;if(_(),e){t.prelude.collapsed=!1,y(),C(),x(a);return}S(a,()=>{t.prelude.collapsed=!0,y(),C()})});function D(e,t,n,r,i){!e||!t||e.addEventListener(`click`,()=>{let a=g(e)===`collapsed`;if(_(),a){r?.()&&w({preludeList:n}),i(!1),b(),x(t);return}S(t,()=>{i(!0),b()})})}D(o,s,`npc`,()=>!t.prelude.npcEntries.length&&(t.prelude.npcEntries.push(f()),!0),e=>{t.prelude.npcCollapsed=e}),D(c,l,`ho`,()=>!t.prelude.hoEntries.length&&(t.prelude.hoEntries.push(p()),!0),e=>{t.prelude.hoCollapsed=e}),D(u,d,`item`,()=>!t.prelude.items.length&&(t.prelude.items.push(m()),!0),e=>{t.prelude.itemCollapsed=e}),h.addEventListener(`click`,()=>{confirm(`大見出しと子コンテンツをすべて削除しますか？`)&&(e(t),_(),w(),T?.(),E(`大見出しと子コンテンツを削除しました。`,{tone:`info`}))})}return{attachFixedPanelEventHandlers:t}}function $n(){function e({state:e,addSectionButton:t,saveJsonButton:n,saveCloudButton:r,loadJsonButton:i,exportHtmlButton:a,exportPdfButton:o,scrollBottomButton:s,loadJsonInput:c,createSection:l,setDirty:u,scheduleSectionScroll:d,renderAll:f,saveBackup:p,saveCloudScenario:m,exportHtml:h,exportPdf:g,loadBackupFromInputEvent:_,applyLoadedJsonData:v,syncScenarioInputsFromState:y,normalizeLoadedSectionAndChildIds:b,resetPendingScrollState:x,syncScenarioInfoPanel:S,syncPreludePanel:C,syncPreludeEntryPanels:w,resetPanelScrollPositions:T,onScenarioLoaded:E,flushRichTextEditors:D,syncFixedInputsToState:O,getCurrentSchemaVersion:k,scrollEditorToEdge:A,onBackupSaved:j,showNotice:M}){t?.addEventListener(`click`,()=>{let t=l();e.sections.push(t),u(),d(t.id),f({editorSection:t})}),n?.addEventListener(`click`,()=>p(e,{flushRichTextEditors:D,syncFixedInputsToState:O,getCurrentSchemaVersion:k,setDirty:u,onSaved:j,showNotice:M})),r?.addEventListener(`click`,()=>m()),a?.addEventListener(`click`,async()=>{await h(),M?.(`HTML保存を開始しました。`,{tone:`success`})}),o?.addEventListener(`click`,async()=>{await g()&&M?.(`印刷用ページを開きました。`,{tone:`success`})}),i?.addEventListener(`click`,()=>c?.click()),c?.addEventListener(`change`,e=>_(e,{applyLoadedJsonData:v,syncScenarioInputsFromState:y,normalizeLoadedSectionAndChildIds:b,resetPendingScrollState:x,syncScenarioInfoPanel:S,syncPreludePanel:C,syncPreludeEntryPanels:w,setDirty:u,renderAll:f,resetPanelScrollPositions:T,onScenarioLoaded:E,showNotice:M})),s?.addEventListener(`click`,()=>A(`end`))}return{attachToolbarEventHandlers:e}}function er(){function e(e,{state:t,findSection:n,createSection:r,runToggleAnimation:i,scheduleSectionScroll:a,focusSectionNotesAfterRender:o,renderAllPreservingPanelScroll:s,renderAll:c}){let{action:l,button:u,sectionId:d}=e;if(!d)return!1;if(l===`section-toggle`){let e=n(d);return e&&i(u,()=>{e.collapsed=!e.collapsed},c),!0}if(l===`section-delete`)return t.sections=t.sections.filter(e=>e.id!==d),c(),!0;if(l===`section-notes-add`){let e=n(d);return!e||(e.showNotes=!0,s({editorSection:e}),typeof o==`function`&&o(d),!0)}if(l===`section-notes-remove`){let e=n(d);return!e||(e.showNotes=!1,e.notes=``,s({editorSection:e}),!0)}if(l===`section-insert-after`){let e=t.sections.findIndex(e=>e.id===d);if(e<0)return!0;let n=r();return t.sections.splice(e+1,0,n),a(n.id),c({editorSection:n}),!0}return!1}return{handleSectionEditorAction:e}}function tr({state:e,sectionList:t}){function n(e,t){if(!t)return``;let n=Array.isArray(e?.quoteSpeakers)?e.quoteSpeakers.find(e=>e.id===t):null;return n?n.name:``}function r(e,t){return n(e,t.speakerId)||t.speaker||``}function i(t){let n=String(t||``).trim();if(!n)return null;for(let t of e.sections)for(let e of t.children){if(e.type!==`ending`||!Array.isArray(e.endingItems))continue;let t=e.endingItems.find(e=>String(e.title||``).trim()===n);if(t)return{childId:e.id,itemId:t.id,title:n}}return null}function a(e,n,r){let i=`listStyle-${e}-${n}`,a=r===`dot`?`circle`:r||`check`;t.querySelectorAll(`input[name="${i}"]`).forEach(e=>{let t=e.closest(`.list-style-option`);t&&t.classList.toggle(`is-checked`,e.value===a&&e.checked)})}function o(e,n,r,i){let a=String(i||``).trim()||`未命名`;t.querySelectorAll(`select[data-quote-field="speakerId"]`).forEach(t=>{t.dataset.sectionId===e&&t.dataset.childId===n&&Array.from(t.options).forEach(e=>{e.value===r&&(e.textContent=a)})})}return{speakerNameById:n,speakerLabel:r,findEndingTargetByTitle:i,syncListStyleOptionState:a,syncQuoteSpeakerOptionLabels:o}}function nr(){function e({state:e,preludeNpcAddButton:t,preludeHoAddButton:n,preludeItemAddButton:r,preludeItemList:i,preludeHoList:a,preludeNpcList:o,setDirty:s,renderAll:c,renderPreviewAfterInput:l,renderAllPreservingPanelScroll:u,syncPreludeItemTitleLabel:d,syncPreludeHoTitleLabel:f,syncPreludeNpcTitleLabel:p,runToggleAnimation:m,scheduleScrollTargets:h,createPreludeNpcEntry:g,createPreludeHo:_,createPreludeItem:v,createDefaultCharacterStats:y,characterStatOptions:b,ensureCharacterAttackLayoutState:x,appendCharacterAttack:S,readImageFile:C,moveItemToPosition:w,dropPositionForElement:T,showFloatingDropIndicator:E,clearPreludeItemDragIndicators:D,clearPreludeNpcDragIndicators:O,getDragState:k,setDragState:A,setActiveDragElement:j,getCurrentDropTarget:M,getCurrentDropPosition:P,setCurrentDropTarget:F,setCurrentDropPosition:I}){t&&t.addEventListener(`click`,()=>{let t=g();e.prelude.npcEntries.push(t),s(),h(`[data-prelude-npc-entry-id="${t.id}"]`,`[data-panel-link-key="prelude-npc:${t.id}"]`,{kind:`entry`}),c({preludeList:`npc`})}),n&&n.addEventListener(`click`,()=>{let t=_();e.prelude.hoEntries.push(t),s(),h(`[data-prelude-ho-id="${t.id}"]`,`[data-panel-link-key="prelude-ho:${t.id}"]`,{kind:`entry`}),c({preludeList:`ho`})}),r&&r.addEventListener(`click`,()=>{let t=v();e.prelude.items.push(t),s(),h(`[data-prelude-item-id="${t.id}"]`,`[data-panel-link-key="prelude-item:${t.id}"]`,{kind:`entry`}),c({preludeList:`item`})}),i&&(i.addEventListener(`input`,t=>{let n=t.target.dataset.preludeItemField,r=t.target.dataset.preludeItemId;if(!n||!r)return;let i=(e.prelude.items||[]).find(e=>e.id===r);i&&(i[n]=t.target.value,s(),l(t),n===`title`&&d(r))}),i.addEventListener(`click`,t=>{let n=t.target.closest(`button[data-action]`);if(!n)return;let r=n.dataset.preludeItemId,i=e.prelude.items||[],a=i.findIndex(e=>e.id===r);if(!(a<0)){if(t.preventDefault(),t.stopPropagation(),s(),n.dataset.action===`prelude-item-delete`){i.splice(a,1),c({preludeList:`item`});return}n.dataset.action===`prelude-item-toggle`&&m(n,()=>{i[a].collapsed=!i[a].collapsed},c)}}),i.addEventListener(`dragstart`,e=>{let t=e.target.closest(`[data-drag-type='prelude-item']`);if(!t)return;let n=t.dataset.preludeItemId||``;if(!n)return;A({type:`prelude-item`,preludeItemId:n}),D();let r=t.closest(`[data-prelude-item-id]`);j(r),r&&r.classList.add(`is-dragging`),e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,`prelude-item:${n}`))}),i.addEventListener(`dragover`,e=>{let t=k();if(!t||t.type!==`prelude-item`)return;let n=e.target.closest(`[data-prelude-item-id]`);if(!n)return;let r=t.preludeItemId;if(!r||n.dataset.preludeItemId===r)return;e.preventDefault(),D();let i=T(n,e.clientY);F(n),I(i),n.classList.add(i===`before`?`drag-over-before`:`drag-over-after`),E(n,i)}),i.addEventListener(`drop`,t=>{let n=k();if(!n||n.type!==`prelude-item`)return;let r=M(),i=P();if(!r||!i){D(),A(null);return}t.preventDefault();let a=n.preludeItemId,o=r.dataset.preludeItemId;if(a&&o&&a!==o){let t=w(e.prelude.items||[],a,o,i);if(t){e.prelude.items=t,s(),c({preludeList:`item`}),A(null);return}}D(),A(null)}),i.addEventListener(`dragend`,()=>{let e=k();e&&e.type===`prelude-item`&&A(null),j(null),D()})),a&&(a.addEventListener(`input`,t=>{let n=t.target.dataset.preludeHoField,r=t.target.dataset.preludeHoId;if(!n||!r)return;let i=(e.prelude.hoEntries||[]).find(e=>e.id===r);i&&(i[n]=t.target.value,s(),n===`secretType`?u({preludeList:`ho`}):l(t),n===`name`&&f(r))}),a.addEventListener(`click`,t=>{let n=t.target.closest(`button[data-action]`);if(!n)return;let r=n.dataset.preludeHoId,i=e.prelude.hoEntries||[],a=i.findIndex(e=>e.id===r);if(!(a<0)){if(s(),n.dataset.action===`prelude-ho-delete`){i.splice(a,1),c({preludeList:`ho`});return}if(n.dataset.action===`prelude-ho-toggle`){m(n,()=>{i[a].collapsed=!i[a].collapsed},c);return}n.dataset.action===`prelude-ho-notes-remove`&&(i[a].showNotes=!1,i[a].notes=``,u({preludeList:`ho`}))}})),o&&(o.addEventListener(`input`,t=>{let n=t.target.dataset.preludeNpcField,r=t.target.dataset.preludeNpcId;if(!n||!r)return;let i=(e.prelude.npcEntries||[]).find(e=>e.id===r);i&&(i[n]=t.target.value,s(),l(t),n===`name`&&p(r))}),o.addEventListener(`input`,t=>{let n=t.target.dataset.preludeNpcStat,r=t.target.dataset.preludeNpcId;if(!n||!r)return;let i=(e.prelude.npcEntries||[]).find(e=>e.id===r);i&&(i.characterStats={...y(),...i.characterStats||{}},i.characterStats[n]=t.target.value,s(),l(t))}),o.addEventListener(`input`,t=>{let n=t.target.dataset.preludeNpcAttackField,r=t.target.dataset.preludeNpcId,i=t.target.dataset.attackId;if(!n||!r||!i)return;let a=(e.prelude.npcEntries||[]).find(e=>e.id===r);if(!a||!Array.isArray(a.characterAttacks))return;let o=a.characterAttacks.find(e=>e.id===i);o&&(o[n]=t.target.value,x(a.characterAttacks),s(),l(t))}),o.addEventListener(`change`,t=>{let n=t.target.closest(`input[data-prelude-npc-image-input]`);if(!n)return;let r=(e.prelude.npcEntries||[]).find(e=>e.id===n.dataset.preludeNpcId),i=n.files&&n.files[0];!r||!i||(C(i,e=>{r.imageUrl=e,r.imageStoragePath=``,s(),c({preludeList:`npc`})}),n.value=``)}),o.addEventListener(`dragstart`,e=>{let t=e.target.closest(`[data-drag-type='prelude-npc']`);if(!t)return;let n=t.dataset.preludeNpcId||``;if(!n)return;A({type:`prelude-npc`,preludeNpcId:n}),O();let r=t.closest(`[data-prelude-npc-entry-id]`);j(r),r&&r.classList.add(`is-dragging`),e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,`prelude-npc:${n}`))}),o.addEventListener(`dragover`,e=>{let t=k();if(!t||t.type!==`prelude-npc`)return;let n=e.target.closest(`[data-prelude-npc-entry-id]`);if(!n)return;let r=t.preludeNpcId;if(!r||n.dataset.preludeNpcEntryId===r)return;e.preventDefault(),O();let i=T(n,e.clientY);F(n),I(i),n.classList.add(i===`before`?`drag-over-before`:`drag-over-after`),E(n,i)}),o.addEventListener(`drop`,t=>{let n=k();if(!n||n.type!==`prelude-npc`)return;let r=M(),i=P();if(!r||!i){O(),A(null);return}t.preventDefault();let a=n.preludeNpcId,o=r.dataset.preludeNpcEntryId;if(a&&o&&a!==o&&w(e.prelude.npcEntries||[],a,o,i)){s(),c({preludeList:`npc`}),A(null);return}O(),A(null)}),o.addEventListener(`dragend`,()=>{let e=k();e&&e.type===`prelude-npc`&&A(null),j(null),O()}),o.addEventListener(`dragover`,e=>{let t=k();if(t&&t.type===`prelude-npc`)return;let n=e.target.closest(`[data-dropzone='prelude-npc-image']`);n&&(e.preventDefault(),n.classList.add(`dragover`))}),o.addEventListener(`dragleave`,e=>{let t=k();if(t&&t.type===`prelude-npc`)return;let n=e.target.closest(`[data-dropzone='prelude-npc-image']`);n&&n.classList.remove(`dragover`)}),o.addEventListener(`drop`,t=>{let n=k();if(n&&n.type===`prelude-npc`)return;let r=t.target.closest(`[data-dropzone='prelude-npc-image']`);if(!r)return;t.preventDefault(),r.classList.remove(`dragover`);let i=(e.prelude.npcEntries||[]).find(e=>e.id===r.dataset.preludeNpcId),a=t.dataTransfer&&t.dataTransfer.files&&t.dataTransfer.files[0];!i||!a||C(a,e=>{i.imageUrl=e,i.imageStoragePath=``,s(),c({preludeList:`npc`})})}),o.addEventListener(`click`,t=>{let n=t.target.closest(`button[data-action]`);if(!n)return;let r=n.dataset.preludeNpcId,i=e.prelude.npcEntries||[],a=i.findIndex(e=>e.id===r);if(!(a<0)){if(n.dataset.action===`prelude-npc-image-pick`){let e=o.querySelector(`input[data-prelude-npc-image-input][data-prelude-npc-id="${r}"]`);e&&e.click();return}if(s(),n.dataset.action===`prelude-npc-delete`&&i.splice(a,1),n.dataset.action===`prelude-npc-toggle`){m(n,()=>{i[a].collapsed=!i[a].collapsed},c);return}if(n.dataset.action===`prelude-npc-stats-toggle`){m(n,()=>{i[a].characterStatsCollapsed=!i[a].characterStatsCollapsed},c);return}if(n.dataset.action===`prelude-npc-stat-add`){i[a].characterStats={...y(),...i[a].characterStats||{}},i[a].activeCharacterStats=Array.isArray(i[a].activeCharacterStats)?i[a].activeCharacterStats:[];let e=i[a],t=N(b,e.characterStatAddType,e.activeCharacterStats);if(!t)return;e.activeCharacterStats.push(t),e.characterStatAddType=N(b,null,e.activeCharacterStats)||t;let n=`input[data-prelude-npc-stat="${t}"][data-prelude-npc-id="${r}"]`;u({preludeList:`npc`}),h(n,`[data-panel-link-key="prelude-npc:${r}"] [data-preview-character-stat="${t}"]`,{focusSelector:n,kind:`status`});return}if(n.dataset.action===`prelude-npc-stat-remove`){i[a].characterStats={...y(),...i[a].characterStats||{}},i[a].activeCharacterStats=Array.isArray(i[a].activeCharacterStats)?i[a].activeCharacterStats:[],i[a].characterStats[n.dataset.characterStat]=``,i[a].activeCharacterStats=i[a].activeCharacterStats.filter(e=>e!==n.dataset.characterStat);let e=b.map(e=>e.key).filter(e=>!i[a].activeCharacterStats.includes(e));i[a].characterStatAddType=e[0]||`str`,u({preludeList:`npc`});return}if(n.dataset.action===`prelude-npc-image-toggle`){m(n,()=>{i[a].imageCollapsed=!i[a].imageCollapsed},c);return}if(n.dataset.action===`prelude-npc-attacks-toggle`){m(n,()=>{i[a].characterAttacksCollapsed=!i[a].characterAttacksCollapsed},c);return}if(n.dataset.action===`prelude-npc-attack-add`){i[a].characterAttacks=Array.isArray(i[a].characterAttacks)?i[a].characterAttacks:[];let e=S(i[a].characterAttacks);h(`[data-prelude-npc-attack-id="${e.id}"]`,`[data-preview-attack-id="${e.id}"]`,{kind:`entry`})}n.dataset.action===`prelude-npc-attack-delete`&&(i[a].characterAttacks=Array.isArray(i[a].characterAttacks)?i[a].characterAttacks:[],i[a].characterAttacks=i[a].characterAttacks.filter(e=>e.id!==n.dataset.attackId),x(i[a].characterAttacks)),n.dataset.action===`prelude-npc-image-clear`&&(i[a].imageUrl=``,i[a].imageStoragePath=``),c({preludeList:`npc`})}}))}return{attachPreludeEventHandlers:e}}function rr(){function e(e,{sectionList:t,findChild:n,renderAll:r}){let{action:i,section:a,sectionId:o,childId:s,entryId:c}=e;if(i===`character-image-pick`&&a&&s&&c){let e=t.querySelector(`input[data-character-image-input][data-section-id="${o}"][data-child-id="${s}"][data-entry-id="${c}"]`);return e&&e.click(),!0}if(i===`child-image-pick`&&a&&s){let e=t.querySelector(`input[data-child-image-input][data-section-id="${o}"][data-child-id="${s}"]`);return e&&e.click(),!0}if(i===`child-image-clear`&&a&&s){let e=n(o,s);return!e||(e.imageUrl=``,e.imageStoragePath=``,r(),!0)}return!1}return{handleChildMediaEditorAction:e}}function ir(){function e({sectionList:e,findChild:t,findCharacterEntry:n,readImageFile:r,setDirty:i,renderAll:a}){e.addEventListener(`dragover`,e=>{let t=e.target.closest(`[data-dropzone='character-image']`);t&&(e.preventDefault(),t.classList.add(`dragover`))}),e.addEventListener(`dragover`,e=>{let t=e.target.closest(`[data-dropzone='child-image']`);t&&(e.preventDefault(),t.classList.add(`dragover`))}),e.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-dropzone='character-image']`);t&&t.classList.remove(`dragover`)}),e.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-dropzone='child-image']`);t&&t.classList.remove(`dragover`)}),e.addEventListener(`drop`,e=>{let t=e.target.closest(`[data-dropzone='character-image']`);if(!t)return;e.preventDefault(),t.classList.remove(`dragover`);let o=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0],s=n(t.dataset.sectionId,t.dataset.childId,t.dataset.entryId);!s||!o||r(o,e=>{s.imageUrl=e,s.imageStoragePath=``,i(),a()})}),e.addEventListener(`drop`,e=>{let n=e.target.closest(`[data-dropzone='child-image']`);if(!n)return;e.preventDefault(),n.classList.remove(`dragover`);let o=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0],s=t(n.dataset.sectionId,n.dataset.childId);!s||!o||r(o,e=>{s.imageUrl=e,s.imageStoragePath=``,i(),a()})})}return{attachEditorImageDropEventHandlers:e}}function ar(){function e({sectionList:e,leftPanel:t,closeCustomSelects:n,updateCustomSelectDirection:r,syncAddChildCustomSelectState:i,syncAllAddChildCustomSelectStates:a,scheduleOpenCustomSelectLayoutSync:o,scheduleActiveStickyAddChildRowSync:s}){function c(e){let t=e.target instanceof Element?e.target.closest(`details.custom-select`):null;!t||t.hasAttribute(`data-native-option-picker`)||(t.open&&n(t),r(t),i(t))}e.addEventListener(`toggle`,c,!0),e.addEventListener(`click`,e=>{let t=e.target.closest(`.custom-select > summary`);if(!t)return;let a=t.parentElement;requestAnimationFrame(()=>{a?.open&&n(a),r(a),i(a)})}),document.addEventListener(`click`,e=>{e.target.closest(`details.custom-select`)||n()});function l(e){return[...e.querySelectorAll(`.custom-select-option:not([disabled])`)]}function u(e,t){let n=l(e);if(!n.length)return;let r=n[Math.max(0,Math.min(t,n.length-1))];r.focus({preventScroll:!0}),r.scrollIntoView({block:`nearest`})}function d(e,t){e.open||(e.open=!0,n(e),r(e),i(e)),u(e,t)}e.addEventListener(`keydown`,e=>{let t=e.target instanceof HTMLElement?e.target:null;if(!t)return;let n=t.closest(`details.custom-select`);if(!(n instanceof HTMLDetailsElement))return;let r=l(n);if(!r.length)return;let i=n.querySelector(`:scope > summary`),a=r.indexOf(t);if(t===i){if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault(),d(n,Math.max(0,r.findIndex(e=>e.classList.contains(`is-selected`))));return}if(e.key===`Home`||e.key===`End`){e.preventDefault(),d(n,e.key===`Home`?0:r.length-1);return}e.key===`Escape`&&n.open&&(e.preventDefault(),n.open=!1,i.focus({preventScroll:!0}));return}if(a!==-1){if(e.key===`ArrowDown`){e.preventDefault(),u(n,a+1);return}if(e.key===`ArrowUp`){e.preventDefault(),u(n,a-1);return}if(e.key===`Home`||e.key===`End`){e.preventDefault(),u(n,e.key===`Home`?0:r.length-1);return}if(e.key===`Enter`||e.key===` `||e.key===`Spacebar`){e.preventDefault(),t.click();return}e.key===`Escape`&&(e.preventDefault(),n.open=!1,i?.focus({preventScroll:!0}))}}),t&&t.addEventListener(`scroll`,()=>{a(),o(),s?.()},{passive:!0}),window.addEventListener(`resize`,()=>{a(),o(),s?.()},{passive:!0})}return{attachAddChildRowEventHandlers:e}}function or(){function e({leftPanel:e,queueEditorFocusReveal:t,shouldUseRichTextEditor:n,syncRichTextEditorValue:r,applyRichTextInlineCommand:i,insertRichTextLineBreak:a,insertPlainTextIntoRichText:o}){let s=!1;document.addEventListener(`keydown`,e=>{s=e.key===`Tab`&&!e.altKey&&!e.ctrlKey&&!e.metaKey},!0),document.addEventListener(`pointerdown`,()=>{s=!1},!0),document.addEventListener(`focusin`,n=>{if(!s)return;s=!1;let r=n.target;e?.contains(r)&&t(r)},!0),document.addEventListener(`click`,e=>{let r=e.target.closest(`label[for]`);if(!r)return;let i=document.getElementById(r.getAttribute(`for`)||``);if(!(i instanceof HTMLTextAreaElement)||!n(i))return;let a=i._richTextEditorSurface;a instanceof HTMLElement&&(e.preventDefault(),a.focus({preventScroll:!0}),t(a))}),document.addEventListener(`input`,e=>{let t=e.target.closest(`[data-rich-text-editor-surface='true']`);if(!t)return;let n=t._richTextSource;n instanceof HTMLTextAreaElement&&r(n,{dispatch:!0})}),document.addEventListener(`focusout`,e=>{let t=e.target.closest(`[data-rich-text-editor-surface='true']`);if(!t)return;let n=t._richTextSource;n instanceof HTMLTextAreaElement&&r(n,{dispatch:!0,normalizeSurface:!0})}),document.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-rich-text-editor-surface='true']`);if(!t)return;let n=t._richTextSource;if(n instanceof HTMLTextAreaElement){if((e.ctrlKey||e.metaKey)&&!e.altKey){let a=String(e.key||``).toLowerCase(),o=a===`b`?`bold`:a===`i`?`italic`:``;if(o){if(!i(t,o))return;e.preventDefault(),requestAnimationFrame(()=>r(n,{dispatch:!0}));return}}e.key===`Enter`&&(e.preventDefault(),a(),requestAnimationFrame(()=>r(n,{dispatch:!0})))}}),document.addEventListener(`paste`,e=>{let t=e.target.closest(`[data-rich-text-editor-surface='true']`);if(!t)return;let n=t._richTextSource;n instanceof HTMLTextAreaElement&&(e.preventDefault(),o(e.clipboardData?e.clipboardData.getData(`text/plain`):``),requestAnimationFrame(()=>r(n,{dispatch:!0})))})}return{attachEditorFocusEventHandlers:e}}function sr(){function e(e,{findSection:t,findChild:n,createChild:r,cloneChild:i,resetChildContentForType:a,fixedTitleForType:o,ensureChildTypeState:s,runToggleAnimation:c,scheduleChildScroll:l,renderAllPreservingPanelScroll:u,renderAll:d}){let{action:f,button:p,section:m,sectionId:h,childId:g}=e;if(f===`set-handout-icon`&&h&&g){let e=n(h,g);return!e||(e.handoutIcon=p.dataset.value||`book`,u(),!0)}if(f===`set-new-child-type`&&h){let e=t(h);if(!e)return!0;e.newChildType=p.dataset.value||`description`;let n=p.closest(`details.custom-select`);if(n){let e=p.textContent.trim(),t=n.querySelector(`:scope > summary`);t?.firstChild?.nodeType===Node.TEXT_NODE&&(t.firstChild.nodeValue=e),t?.hasAttribute(`aria-label`)&&t.setAttribute(`aria-label`,`追加する子コンテンツ：${e}`);for(let e of n.querySelectorAll(`.custom-select-option`)){let t=e===p;e.classList.toggle(`is-selected`,t),e.hasAttribute(`aria-pressed`)&&e.setAttribute(`aria-pressed`,String(t))}n.open=!1}return!0}if(f===`set-child-type`&&h&&g){let e=n(h,g);if(!e)return!0;let t=e.type;if(t===p.dataset.value)return!0;e.type=p.dataset.value||`description`,a(e);let r=e.type===`secretho`?null:o(e.type);return r!==null&&(e.title=r),s(e),d({editorSection:m,editorChild:e,previousChildType:t}),!0}if(f===`set-child-image-mode`&&h&&g){let e=n(h,g);return!e||(e.imageMode=p.dataset.value||`download`,d({editorSection:m,editorChild:e}),!0)}if(f===`add-child`&&m){let e=r(m.newChildType||`description`);return m.children.push(e),l(e.id),d({editorSection:m,editorChild:e}),!0}if(f===`child-toggle`&&m&&g){let e=n(h,g);return e&&c(p,()=>{e.collapsed=!e.collapsed},d),!0}if(f===`child-delete`&&m&&g){let e=n(h,g);return!e||(m.children=m.children.filter(e=>e.id!==g),d({editorSection:m,editorChild:e}),!0)}if(f===`child-copy`&&m&&g){let e=n(h,g);if(!e)return!0;let t=m.children.findIndex(e=>e.id===g),r=i(e);return m.children.splice(t+1,0,r),l(r.id),d({editorSection:m,editorChild:r}),!0}return!1}return{handleCoreChildEditorAction:e}}function cr(){function e(e,{findChild:t,ensureSkillState:n,createEmptySkillResults:r,scheduleScrollTargets:i,focusChildNotesAfterRender:a,renderAllPreservingPanelScroll:o,renderAll:s}){let{action:c,button:l,section:u,sectionId:d,childId:f}=e;if(c===`notes-add`&&u&&f){let e=t(d,f);return!e||e.type===`truth`||(e.showNotes=!0,o({editorSection:u,editorChild:e}),typeof a==`function`&&a(d,f),!0)}if(c===`notes-remove`&&u&&f){let e=t(d,f);return!e||e.type===`truth`||(e.showNotes=!1,e.notes=``,o({editorSection:u,editorChild:e}),!0)}if(c===`skill-add-result`&&u&&f){let e=t(d,f);if(!e)return!0;n(e);let r=e.skillAddType;return e.activeSkillResults.includes(r)||e.activeSkillResults.push(r),n(e),i(`[data-editor-child-id="${f}"] [data-editor-skill-result="${r}"]`,`[data-preview-child-id="${f}"] .preview-skill-item:has(.preview-skill-head.${r})`,{focusSelector:`textarea[data-skill-field="${r}"][data-child-id="${f}"]`,kind:`field-card`}),s({editorSection:u,editorChild:e}),!0}if(c===`skill-remove-result`&&u&&f){let e=t(d,f);return!e||(n(e),e.skillResults={...r(),...e.skillResults||{}},e.skillResults[l.dataset.skillResult]=``,e.activeSkillResults=e.activeSkillResults.filter(e=>e!==l.dataset.skillResult),n(e),s({editorSection:u,editorChild:e}),!0)}return!1}return{handleChildDetailEditorAction:e}}function lr(){function e(e,{findQaItem:t,findChoiceItem:n,findEndingItem:r,syncEditorChoiceTitle:i,syncEditorEndingTitle:a,setDirty:o,renderPreviewAfterInput:s}){let c=e.target.dataset.sectionId,l=e.target.dataset.childId,u=e.target.dataset.qaField,d=e.target.dataset.choiceField,f=e.target.dataset.endingField;if(u&&c&&l&&e.target.dataset.qaId){let n=t(c,l,e.target.dataset.qaId);return!n||(n[u]=e.target.value,o(),s(e),!0)}if(d&&c&&l&&e.target.dataset.choiceId){let t=n(c,l,e.target.dataset.choiceId);return!t||(t[d]=e.target.value,o(),i(c,l,e.target.dataset.choiceId),s(e),!0)}if(f&&c&&l&&e.target.dataset.endingId){let t=r(c,l,e.target.dataset.endingId);return!t||(t[f]=e.target.value,o(),a(c,l,e.target.dataset.endingId),s(e),!0)}return!1}function t(e,{uid:t,findChild:n,ensureEndingState:r,runToggleAnimation:i,scheduleNestedScroll:a,focusEditorFieldAfterRender:o,renderAll:s}){let{action:c,button:l,section:u,sectionId:d,childId:f}=e;if(c===`qa-add`&&u&&f){let e=n(d,f);if(!e)return!0;Array.isArray(e.qaItems)||(e.qaItems=[]);let r={id:t(),q:``,a:``,collapsed:!1};return e.qaItems.push(r),a(`[data-editor-qa-id="${r.id}"]`,f,`[data-preview-qa-id="${r.id}"]`),s({editorSection:u,editorChild:e}),o(`textarea[data-qa-field="q"][data-qa-id="${r.id}"]`),!0}if(c===`qa-toggle`&&u&&f){let e=n(d,f);if(!e||!Array.isArray(e.qaItems))return!0;let t=e.qaItems.find(e=>e.id===l.dataset.qaId);return t&&i(l,()=>{t.collapsed=!t.collapsed},s),!0}if(c===`qa-delete`&&u&&f){let e=n(d,f);return!e||!Array.isArray(e.qaItems)||(e.qaItems=e.qaItems.filter(e=>e.id!==l.dataset.qaId),s({editorSection:u,editorChild:e}),!0)}if(c===`choice-add`&&u&&f){let e=n(d,f);if(!e)return!0;Array.isArray(e.choiceItems)||(e.choiceItems=[]);let r={id:t(),text:``,destination:``,collapsed:!1};return e.choiceItems.push(r),a(`[data-editor-choice-id="${r.id}"]`,f,`[data-preview-choice-id="${r.id}"]`),s({editorSection:u,editorChild:e}),o(`input[data-choice-field="text"][data-choice-id="${r.id}"]`),!0}if(c===`choice-toggle`&&u&&f){let e=n(d,f);if(!e||!Array.isArray(e.choiceItems))return!0;let t=e.choiceItems.find(e=>e.id===l.dataset.choiceId);return t&&i(l,()=>{t.collapsed=!t.collapsed},s),!0}if(c===`choice-delete`&&u&&f){let e=n(d,f);return!e||!Array.isArray(e.choiceItems)||(e.choiceItems=e.choiceItems.filter(e=>e.id!==l.dataset.choiceId),s({editorSection:u,editorChild:e}),!0)}if(c===`ending-add`&&u&&f){let e=n(d,f);if(!e)return!0;r(e);let i={id:t(),title:``,body:``,collapsed:!1};return e.endingItems.push(i),a(`[data-editor-ending-id="${i.id}"]`,f,`[data-preview-ending-id="${i.id}"]`),s({editorSection:u,editorChild:e}),o(`input[data-ending-field="title"][data-ending-id="${i.id}"]`),!0}if(c===`ending-toggle`&&u&&f){let e=n(d,f);if(!e||!Array.isArray(e.endingItems))return!0;let t=e.endingItems.find(e=>e.id===l.dataset.endingId);return t&&i(l,()=>{t.collapsed=!t.collapsed},s),!0}if(c===`ending-delete`&&u&&f){let e=n(d,f);return!e||!Array.isArray(e.endingItems)||(e.endingItems=e.endingItems.filter(e=>e.id!==l.dataset.endingId),s({editorSection:u,editorChild:e}),!0)}return!1}return{handleNestedCollectionInput:e,handleNestedCollectionEditorAction:t}}function ur(){function e(e,{findChild:t,findQuoteItem:n,ensureQuoteState:r,speakerNameById:i,syncQuoteSpeakerOptionLabels:a,setDirty:o,renderAll:s,renderPreviewAfterInput:c}){let l=e.target.dataset.sectionId,u=e.target.dataset.childId,d=e.target.dataset.speakerId,f=e.target.dataset.quoteField,p=e.target.dataset.quoteId;if(d&&l&&u){let n=t(l,u);if(!n)return!0;r(n);let i=n.quoteSpeakers.find(e=>e.id===d);return!i||(i.name=e.target.value,a(l,u,d,i.name),o(),c(e),!0)}if(f&&l&&u&&p){let r=t(l,u);if(!r)return!0;let a=n(l,u,p);return!a||(a[f]=e.target.value,o(),f===`speakerId`?(a.speaker=i(r,a.speakerId),s(),!0):(c(e),!0))}return!1}function t(e,{uid:t,findChild:n,ensureQuoteState:r,createSpeaker:i,runToggleAnimation:a,scheduleQuoteScroll:o,scheduleScrollTargets:s,focusEditorFieldAfterRender:c,renderAllPreservingPanelScroll:l,renderAll:u}){let{action:d,button:f,section:p,sectionId:m,childId:h}=e;if(d===`speaker-add`&&p&&h){let e=n(m,h);if(!e)return!0;r(e);let t=i(``);e.quoteSpeakers.push(t);let a=`input[data-speaker-id="${t.id}"]`;return l({editorSection:p,editorChild:e}),s(a,``,{focusSelector:a,kind:`entry`,feedback:!0}),!0}if(d===`speaker-delete`&&p&&h){let e=n(m,h);return!e||(r(e),e.quoteSpeakers=e.quoteSpeakers.filter(e=>e.id!==f.dataset.speakerId),e.quoteItems.forEach(e=>{e.speakerId===f.dataset.speakerId&&(e.speakerId=``,e.speaker=``)}),u({editorSection:p,editorChild:e}),!0)}if(d===`quote-add`&&p&&h){let e=n(m,h);if(!e)return!0;Array.isArray(e.quoteItems)||(e.quoteItems=[]);let r={id:t(),speaker:``,kind:`line`,line:``,collapsed:!1};return e.quoteItems.push(r),o(r.id,h),u({editorSection:p,editorChild:e}),c(`select[data-quote-field="speakerId"][data-quote-id="${r.id}"]`),!0}if(d===`quote-toggle`&&p&&h){let e=n(m,h);if(!e||!Array.isArray(e.quoteItems))return!0;let t=e.quoteItems.find(e=>e.id===f.dataset.quoteId);return t&&a(f,()=>{t.collapsed=!t.collapsed},u),!0}if(d===`quote-delete`&&p&&h){let e=n(m,h);return!e||!Array.isArray(e.quoteItems)||(e.quoteItems=e.quoteItems.filter(e=>e.id!==f.dataset.quoteId),u({editorSection:p,editorChild:e}),!0)}return!1}return{handleQuoteInput:e,handleQuoteEditorAction:t}}function dr(){function e(e,{findExploreItem:t,setDirty:n,renderPreviewAfterInput:r}){let i=e.target.dataset.sectionId,a=e.target.dataset.childId,o=e.target.dataset.exploreId,s=e.target.dataset.exploreField;if(!s||!i||!a||!o)return!1;let c=t(i,a,o);return!c||(c[s]=e.target.value,n(),r(e),!0)}function t(e,{findExploreDetailBlock:t,setDirty:n,syncEditorExploreDetailTitle:r,renderAllPreservingExploreDetailFocus:i,renderPreviewAfterInput:a}){let o=e.target.dataset.sectionId,s=e.target.dataset.childId,c=e.target.dataset.exploreId,l=e.target.dataset.exploreDetailId,u=e.target.dataset.exploreDetailField;if(!u||!o||!s||!c||!l)return!1;let d=t(o,s,c,l);return!d||(d[u]=e.target.value,n(),(u===`title`||u===`body2`)&&r(o,s,c,l),u===`type`||u===`kind`?(u===`type`&&d.type===`handout`&&!d.handoutIcon&&(d.handoutIcon=`book`),i(e.target)):a(e),!0)}function n(e,{findExploreDetailBlock:t,ensureExploreDetailSkillState:n,setDirty:r,renderPreviewAfterInput:i}){let a=e.target.dataset.sectionId,o=e.target.dataset.childId,s=e.target.dataset.exploreId,c=e.target.dataset.exploreDetailId,l=e.target.dataset.exploreDetailSkillField;if(!l||!a||!o||!s||!c)return!1;let u=t(a,o,s,c);return!u||(n(u),u.skillResults[l]=e.target.value,r(),i(e),!0)}function r(e,{findChild:t,findExploreItem:n,createDefaultExploreItems:r,createDefaultExploreDetailBlock:i,findExploreDetailBlock:a,ensureExploreDetailSkillState:o,createEmptySkillResults:s,runToggleAnimation:c,scheduleExploreScroll:l,scheduleNestedScroll:u,scheduleScrollTargets:d,focusEditorFieldAfterRender:f,setDirty:p,renderAllPreservingPanelScroll:m,renderAllPreservingExploreDetailFocus:h,renderAll:g}){let{action:_,button:v,section:y,sectionId:b,childId:x}=e;if(_===`explore-add`&&y&&x){let e=t(b,x);if(!e)return!0;Array.isArray(e.exploreItems)||(e.exploreItems=[]);let n=r()[0];return e.exploreItems.push(n),l(b,x,n.id),g({editorSection:y,editorChild:e}),f(`input[data-explore-field="title"][data-explore-id="${n.id}"]`),!0}if(_===`explore-toggle`&&y&&x){let e=n(b,x,v.dataset.exploreId);return e&&c(v,()=>{e.collapsed=!e.collapsed},g),!0}if(_===`explore-delete`&&y&&x){let e=t(b,x);return!e||!Array.isArray(e.exploreItems)||(e.exploreItems=e.exploreItems.filter(e=>e.id!==v.dataset.exploreId),g({editorSection:y,editorChild:e}),!0)}if((_===`explore-detail-add-text`||_===`explore-detail-add-skill`||_===`explore-detail-add-sancheck`||_===`explore-detail-add-handout`)&&y&&x){let e=t(b,x),r=n(b,x,v.dataset.exploreId);if(!e||!r)return!0;Array.isArray(r.detailBlocks)||(r.detailBlocks=[]);let a=_===`explore-detail-add-skill`?`skill`:_===`explore-detail-add-sancheck`?`sancheck`:_===`explore-detail-add-handout`?`handout`:`text`,o=i(a);return r.detailBlocks.push(o),u(`[data-editor-explore-detail-id="${o.id}"]`,x,`[data-preview-explore-detail-id="${o.id}"]`),g({editorSection:y,editorChild:e}),f({text:`textarea[data-explore-detail-field="body"][data-explore-detail-id="${o.id}"]`,skill:`input[data-explore-detail-field="title"][data-explore-detail-id="${o.id}"]`,sancheck:`select[data-explore-detail-field="kind"][data-explore-detail-id="${o.id}"]`,handout:`input[data-explore-detail-field="title"][data-explore-detail-id="${o.id}"]`}[a]),!0}if(_===`explore-detail-toggle`&&y&&x){let e=a(b,x,v.dataset.exploreId,v.dataset.exploreDetailId);return e&&c(v,()=>{e.collapsed=!e.collapsed},g),!0}if(_===`set-explore-detail-handout-icon`&&y&&x){let e=a(b,x,v.dataset.exploreId,v.dataset.exploreDetailId);return!e||(e.handoutIcon=v.dataset.value||`book`,m(),!0)}if(_===`set-explore-detail-type`&&y&&x){let e=t(b,x),n=a(b,x,v.dataset.exploreId,v.dataset.exploreDetailId);return!e||!n||n.type===v.dataset.value||(n.type=v.dataset.value||`text`,n.type===`handout`&&!n.handoutIcon&&(n.handoutIcon=`book`),n.type===`skill`&&o(n),p(),h(v,{editorSection:y,editorChild:e}),!0)}if(_===`explore-detail-skill-add-result`&&y&&x){let e=t(b,x),n=a(b,x,v.dataset.exploreId,v.dataset.exploreDetailId);if(!e||!n)return!0;o(n);let r=n.skillAddType;return n.activeSkillResults.includes(r)||n.activeSkillResults.push(r),o(n),d(`[data-editor-explore-detail-id="${n.id}"] [data-editor-explore-detail-skill-result="${r}"]`,`[data-preview-explore-detail-id="${n.id}"] .preview-skill-item:has(.preview-skill-head.${r})`,{focusSelector:`textarea[data-explore-detail-skill-field="${r}"][data-explore-detail-id="${n.id}"]`,kind:`field-card`}),g({editorSection:y,editorChild:e}),!0}if(_===`explore-detail-skill-remove-result`&&y&&x){let e=t(b,x),n=a(b,x,v.dataset.exploreId,v.dataset.exploreDetailId);return!e||!n||(o(n),n.skillResults={...s(),...n.skillResults||{}},n.skillResults[v.dataset.skillResult]=``,n.activeSkillResults=n.activeSkillResults.filter(e=>e!==v.dataset.skillResult),o(n),g({editorSection:y,editorChild:e}),!0)}if(_===`explore-detail-delete`&&y&&x){let e=t(b,x),r=n(b,x,v.dataset.exploreId);return!e||!r||!Array.isArray(r.detailBlocks)||(r.detailBlocks=r.detailBlocks.filter(e=>e.id!==v.dataset.exploreDetailId),r.detailBlocks.length===0&&r.detailBlocks.push(i(`text`)),g({editorSection:y,editorChild:e}),!0)}return!1}return{handleExploreInput:e,handleExploreDetailInput:t,handleExploreDetailSkillInput:n,handleExploreEditorAction:r}}function fr(){function e(e,{findChild:t,findCharacterEntry:n,ensureCharacterEntries:r,createDefaultCharacterEntry:i,createDefaultCharacterStats:a,characterStatOptions:o,ensureCharacterAttackState:s,ensureCharacterAttackLayoutState:c,appendCharacterAttack:l,runToggleAnimation:u,scheduleNestedScroll:d,scheduleScrollTargets:f,focusEditorFieldAfterRender:p,renderAllPreservingPanelScroll:m,renderAll:h}){let{action:g,button:_,section:v,sectionId:y,childId:b,entryId:x}=e;if(g===`character-entry-add`&&v&&b){let e=t(y,b);if(!e)return!0;r(e);let n=i();return e.characterEntries.push(n),d(`[data-editor-character-entry-id="${n.id}"]`,b,`[data-preview-character-entry-id="${n.id}"]`),h({editorSection:v,editorChild:e}),p(`input[data-character-entry-field="name"][data-entry-id="${n.id}"]`),!0}if(g===`character-entry-delete`&&v&&b&&x){let e=t(y,b);return!e||!Array.isArray(e.characterEntries)||(e.characterEntries=e.characterEntries.filter(e=>e.id!==x),h({editorSection:v,editorChild:e}),!0)}if(g===`character-entry-toggle`&&v&&b&&x){let e=n(y,b,x);return e&&u(_,()=>{e.collapsed=!e.collapsed},h),!0}if(g===`character-image-clear`&&v&&b&&x){let e=n(y,b,x);return!e||(e.imageUrl=``,e.imageStoragePath=``,h(),!0)}if(g===`character-stat-add`&&v&&b&&x){let e=n(y,b,x);if(!e)return!0;e.characterStats={...a(),...e.characterStats||{}},e.activeCharacterStats=Array.isArray(e.activeCharacterStats)?e.activeCharacterStats:[];let r=N(o,e.characterStatAddType,e.activeCharacterStats);if(!r)return!0;e.activeCharacterStats.push(r),e.characterStatAddType=N(o,null,e.activeCharacterStats)||r;let i=`input[data-character-stat="${r}"][data-entry-id="${x}"][data-child-id="${b}"]`;return m({editorSection:v,editorChild:t(y,b)}),f(i,`[data-preview-character-entry-id="${x}"] [data-preview-character-stat="${r}"]`,{focusSelector:i,kind:`status`}),!0}if(g===`character-stat-remove`&&v&&b&&x){let e=n(y,b,x);return!e||(e.characterStats={...a(),...e.characterStats||{}},e.activeCharacterStats=Array.isArray(e.activeCharacterStats)?e.activeCharacterStats:[],e.characterStats[_.dataset.characterStat]=``,e.activeCharacterStats=e.activeCharacterStats.filter(e=>e!==_.dataset.characterStat),e.characterStatAddType=o.map(e=>e.key).filter(t=>!e.activeCharacterStats.includes(t))[0]||`str`,m(),!0)}if(g===`character-stats-toggle`&&v&&b&&x){let e=n(y,b,x);return e&&u(_,()=>{e.characterStatsCollapsed=!e.characterStatsCollapsed},h),!0}if(g===`character-attacks-toggle`&&v&&b&&x){let e=n(y,b,x);return e&&u(_,()=>{e.characterAttacksCollapsed=!e.characterAttacksCollapsed},h),!0}if(g===`character-image-toggle`&&v&&b&&x){let e=n(y,b,x);return e&&u(_,()=>{e.characterImageCollapsed=!e.characterImageCollapsed},h),!0}if(g===`character-attack-add`&&v&&b&&x){let e=n(y,b,x);if(!e)return!0;s(e);let r=l(e.characterAttacks);return d(`[data-editor-attack-id="${r.id}"]`,b,`[data-preview-attack-id="${r.id}"]`),h({editorSection:v,editorChild:t(y,b)}),!0}if(g===`character-attack-delete`&&v&&b&&x){let e=n(y,b,x);return!e||!Array.isArray(e.characterAttacks)||(e.characterAttacks=e.characterAttacks.filter(e=>e.id!==_.dataset.attackId),c(e.characterAttacks),h(),!0)}return!1}return{handleCharacterEditorAction:e}}function pr(){function e(e,{findSection:t}){let n=e.dataset.sectionId;return{button:e,action:e.dataset.action,sectionId:n,childId:e.dataset.childId,entryId:e.dataset.entryId,section:n?t(n):null}}function t({state:t,sectionList:n,uid:r,findSection:i,findChild:a,findExploreItem:o,findExploreDetailBlock:s,findCharacterEntry:c,createSection:l,createChild:u,cloneChild:d,resetChildContentForType:f,fixedTitleForType:p,ensureChildTypeState:m,ensureQuoteState:h,createSpeaker:g,ensureEndingState:_,createDefaultExploreItems:v,createDefaultExploreDetailBlock:y,ensureExploreDetailSkillState:b,createEmptySkillResults:x,skillResultOptions:S,ensureCharacterEntries:C,createDefaultCharacterEntry:w,createDefaultCharacterStats:T,characterStatOptions:E,ensureCharacterAttackState:D,ensureCharacterAttackLayoutState:O,appendCharacterAttack:k,ensureSkillState:A,handleCoreChildEditorAction:j,handleQuoteEditorAction:M,handleNestedCollectionEditorAction:N,handleExploreEditorAction:P,handleCharacterEditorAction:F,handleChildDetailEditorAction:I,handleChildMediaEditorAction:L,handleSectionEditorAction:R,handleEditorScrollAction:z,runToggleAnimation:B,scheduleSectionScroll:V,scheduleChildScroll:H,scheduleQuoteScroll:U,scheduleNestedScroll:W,scheduleExploreScroll:G,scheduleScrollTargets:K,focusEditorFieldAfterRender:q,focusSectionNotesAfterRender:ee,focusChildNotesAfterRender:te,setDirty:ne,scrollPreviewToChild:re,scrollPreviewToEditorTarget:ie,renderAllPreservingPanelScroll:ae,renderAllPreservingExploreDetailFocus:oe,renderAll:se}){n.addEventListener(`click`,e=>{if(document.documentElement.hasAttribute(`data-native-sticker`)||e.target.closest(`button, a, input, textarea, select, summary, [data-rich-text-editor-surface='true']`))return;let t=e.target.closest(`.accordion-title-row .accordion-title`);if(!t||ie(t))return;let n=t.closest(`[data-editor-child-id]`);n&&re(n.dataset.editorChildId)}),n.addEventListener(`click`,re=>{let ie=re.target.closest(`button[data-action]`);if(!ie)return;let J=e(ie,{findSection:i});L(J,{sectionList:n,findChild:a,renderAll:se})||z(J)||(ne(),!R(J,{state:t,findSection:i,createSection:l,runToggleAnimation:B,scheduleSectionScroll:V,focusSectionNotesAfterRender:ee,renderAllPreservingPanelScroll:ae,renderAll:se})&&(j(J,{findSection:i,findChild:a,createChild:u,cloneChild:d,resetChildContentForType:f,fixedTitleForType:p,ensureChildTypeState:m,runToggleAnimation:B,scheduleChildScroll:H,renderAllPreservingPanelScroll:ae,renderAll:se})||M(J,{uid:r,findChild:a,ensureQuoteState:h,createSpeaker:g,runToggleAnimation:B,scheduleQuoteScroll:U,scheduleScrollTargets:K,focusEditorFieldAfterRender:q,renderAllPreservingPanelScroll:ae,renderAll:se})||N(J,{uid:r,findChild:a,ensureEndingState:_,runToggleAnimation:B,scheduleNestedScroll:W,focusEditorFieldAfterRender:q,renderAll:se})||P(J,{findChild:a,findExploreItem:o,createDefaultExploreItems:v,createDefaultExploreDetailBlock:y,findExploreDetailBlock:s,ensureExploreDetailSkillState:b,createEmptySkillResults:x,skillResultOptions:S,runToggleAnimation:B,scheduleExploreScroll:G,scheduleNestedScroll:W,scheduleScrollTargets:K,focusEditorFieldAfterRender:q,setDirty:ne,renderAllPreservingPanelScroll:ae,renderAllPreservingExploreDetailFocus:oe,renderAll:se})||F(J,{findChild:a,findCharacterEntry:c,ensureCharacterEntries:C,createDefaultCharacterEntry:w,createDefaultCharacterStats:T,characterStatOptions:E,ensureCharacterAttackState:D,ensureCharacterAttackLayoutState:O,appendCharacterAttack:k,runToggleAnimation:B,scheduleNestedScroll:W,scheduleScrollTargets:K,focusEditorFieldAfterRender:q,renderAllPreservingPanelScroll:ae,renderAll:se})||I(J,{findChild:a,ensureSkillState:A,createEmptySkillResults:x,skillResultOptions:S,scheduleScrollTargets:K,focusEditorFieldAfterRender:q,focusChildNotesAfterRender:te,renderAllPreservingPanelScroll:ae,renderAll:se})))})}return{attachEditorActionEventHandlers:t}}function mr(){function e({sectionList:e,findSection:t,findChild:n,findQuoteItem:r,findCharacterEntry:i,findCharacterAttack:a,findQaItem:o,findChoiceItem:s,findEndingItem:c,findExploreItem:l,findExploreDetailBlock:u,handleExploreInput:d,handleExploreDetailInput:f,handleExploreDetailSkillInput:p,handleQuoteInput:m,handleNestedCollectionInput:h,ensureQuoteState:g,speakerNameById:_,syncQuoteSpeakerOptionLabels:v,resetChildContentForType:y,fixedTitleForType:b,ensureChildTypeState:x,ensureSkillState:S,createDefaultCharacterStats:C,ensureCharacterAttackLayoutState:w,ensureExploreDetailSkillState:T,normalizeOpposedValue:E,readImageFile:D,setDirty:O,renderEditor:k,renderAll:A,renderPreview:j,renderPreviewAfterInput:M,renderAllPreservingExploreDetailFocus:N,normalizeAccordionLabelShells:P,decorateActionButtons:F,syncEditorSectionTitle:I,syncEditorChildTitle:L,syncEditorCharacterEntryTitle:R,syncEditorChoiceTitle:z,syncEditorEndingTitle:B,syncEditorExploreDetailTitle:V,syncListStyleOptionState:H}){e.addEventListener(`input`,e=>{let D=e.target.dataset.sectionId,j=e.target.dataset.childId,H=e.target.dataset.entryId,U=e.target.dataset.characterStat,W=e.target.dataset.attackId,G=e.target.dataset.sectionField,K=e.target.dataset.childField,q=e.target.dataset.characterEntryField,ee=e.target.dataset.attackField,te=e.target.dataset.skillField;if(!m(e,{findChild:n,findQuoteItem:r,ensureQuoteState:g,speakerNameById:_,syncQuoteSpeakerOptionLabels:v,setDirty:O,renderAll:A,renderPreviewAfterInput:M})){if(G&&D){let n=t(D);if(!n)return;n[G]=e.target.value,O(),G===`newChildType`?(k(),P(document),F(document)):(G===`title`&&I(D),M(e));return}if(K&&D&&j){if(K===`listStyle`)return;let t=n(D,j);if(!t)return;let r=K===`showLabel`?e.target.checked:e.target.value;if(t.type===`opposedroll`&&(K===`opposedActive`||K===`opposedPassive`)&&(r=E(r),e.target.value=r),t[K]=r,O(),K===`type`){y(t);let e=t.type===`secretho`?null:b(t.type);e!==null&&(t.title=e),x(t),A()}else K===`imageMode`?A():(L(D,j),M(e));return}if(te&&D&&j){let t=n(D,j);if(!t)return;S(t),t.skillResults[te]=e.target.value,O(),M(e);return}if(q&&D&&j&&H){let t=i(D,j,H);if(!t)return;t[q]=e.target.value,O(),R(D,j,H),M(e);return}if(U&&D&&j&&H){let t=i(D,j,H);if(!t)return;t.characterStats={...C(),...t.characterStats||{}},t.characterStats[U]=e.target.value,O(),M(e);return}if(ee&&D&&j&&H&&W){let t=a(D,j,H,W);if(!t)return;t[ee]=e.target.value;let n=i(D,j,H);n&&w(n.characterAttacks),O(),M(e);return}h(e,{findQaItem:o,findChoiceItem:s,findEndingItem:c,syncEditorChoiceTitle:z,syncEditorEndingTitle:B,setDirty:O,renderPreviewAfterInput:M})||d(e,{findExploreItem:l,setDirty:O,renderPreviewAfterInput:M})||f(e,{findExploreDetailBlock:u,setDirty:O,syncEditorExploreDetailTitle:V,renderAllPreservingExploreDetailFocus:N,renderPreviewAfterInput:M})||p(e,{findExploreDetailBlock:u,ensureExploreDetailSkillState:T,setDirty:O,renderPreviewAfterInput:M})}}),e.addEventListener(`change`,e=>{let t=e.target.dataset.childField,r=e.target.dataset.sectionId,a=e.target.dataset.childId;if(t&&r&&a){if(t===`listStyle`)return;let i=n(r,a);if(!i)return;let o=t===`showLabel`?e.target.checked:e.target.value;if(i.type===`opposedroll`&&(t===`opposedActive`||t===`opposedPassive`)&&(o=E(o),e.target.value=o),t!==`imageMode`&&i[t]===o)return;i[t]=o,O(),t===`imageMode`?A():(L(r,a),M(e));return}let o=e.target.dataset.exploreDetailField;if(o&&r&&a&&e.target.dataset.exploreId&&e.target.dataset.exploreDetailId){let t=u(r,a,e.target.dataset.exploreId,e.target.dataset.exploreDetailId);if(!t)return;t[o]=e.target.value,O(),o===`type`||o===`kind`||o===`skillAddType`?(o===`type`&&t.type===`handout`&&!t.handoutIcon&&(t.handoutIcon=`book`),o===`type`&&t.type===`skill`&&T(t),A()):M(e);return}let s=e.target.closest(`input[data-character-image-input]`);if(s){let e=i(s.dataset.sectionId,s.dataset.childId,s.dataset.entryId),t=s.files&&s.files[0];if(!e||!t)return;D(t,t=>{e.imageUrl=t,e.imageStoragePath=``,O(),A()}),s.value=``;return}let c=e.target.closest(`input[data-child-image-input]`);if(!c)return;let l=n(c.dataset.sectionId,c.dataset.childId),d=c.files&&c.files[0];!l||!d||(D(d,e=>{l.imageUrl=e,l.imageStoragePath=``,O(),A()}),c.value=``)}),e.addEventListener(`change`,e=>{let t=e.target.dataset.childField,r=e.target.dataset.sectionId,i=e.target.dataset.childId;if(t!==`listStyle`||!r||!i)return;let a=n(r,i);a&&(a.listStyle=e.target.value===`dot`?`circle`:e.target.value,O(),H(r,i,a.listStyle),j())})}return{attachEditorInputEventHandlers:e}}function hr(e){return e?e.childIdForNested||e.qaId||e.quoteId||e.choiceId||e.endingId||e.exploreDetailId||e.exploreId||e.attackId||e.entryIdForNested||e.childId||e.sectionId:``}function gr(e){return{section:`.accordion-section`,child:`[data-editor-child-id]`,qa:`[data-editor-qa-id]`,quote:`[data-editor-quote-id]`,choice:`[data-editor-choice-id]`,ending:`[data-editor-ending-id]`,explore:`[data-editor-explore-id]`,"explore-detail":`[data-editor-explore-detail-id]`,"character-entry":`[data-editor-character-entry-id]`,"character-attack":`[data-editor-attack-id]`}[e]||``}function _r(e,t){return t&&{section:t.dataset.editorSectionId,child:t.dataset.editorChildId,qa:t.dataset.editorQaId,quote:t.dataset.editorQuoteId,choice:t.dataset.editorChoiceId,ending:t.dataset.editorEndingId,explore:t.dataset.editorExploreId,"explore-detail":t.dataset.editorExploreDetailId,"character-entry":t.dataset.editorCharacterEntryId,"character-attack":t.dataset.editorAttackId}[e]||``}function vr(){return{getDragItemId:hr,dragTargetSelector:gr,dragTargetId:_r}}function yr({sectionList:e,preludeNpcList:t,preludeItemList:n,floatingDropIndicator:r}){let i=null,a=null,o=``,s=null;function c(){return i}function l(e){i=e}function u(e){}function d(){return a}function f(e){a=e}function p(){return o}function m(e){o=e}function h(){return s}function g(e){s=e}function _(){r.classList.remove(`is-visible`)}function v(){a=null,o=``,s=null}function y(){_(),v(),e.querySelectorAll(`.is-dragging, .drag-over-before, .drag-over-after, .drag-over-container`).forEach(e=>{e.classList.remove(`is-dragging`,`drag-over-before`,`drag-over-after`,`drag-over-container`)})}function b(){_(),v(),e.querySelectorAll(`.drag-over-before, .drag-over-after, .drag-over-container`).forEach(e=>{e.classList.remove(`drag-over-before`,`drag-over-after`,`drag-over-container`)})}function x(){t&&(_(),v(),t.querySelectorAll(`.is-dragging, .drag-over-before, .drag-over-after`).forEach(e=>{e.classList.remove(`is-dragging`,`drag-over-before`,`drag-over-after`)}))}function S(){n&&(_(),v(),n.querySelectorAll(`.is-dragging, .drag-over-before, .drag-over-after`).forEach(e=>{e.classList.remove(`is-dragging`,`drag-over-before`,`drag-over-after`)}))}function C(e,t=`before`){if(!e)return;let n=e.getBoundingClientRect(),i=t===`after`?n.bottom-2:n.top-2;r.style.left=`${n.left}px`,r.style.top=`${i}px`,r.style.width=`${n.width}px`,r.classList.add(`is-visible`)}function w(e,t){let n=e.getBoundingClientRect();return t<n.top+n.height/2?`before`:`after`}return{getDragState:c,setDragState:l,setActiveDragElement:u,getCurrentDropTarget:d,setCurrentDropTarget:f,getCurrentDropPosition:p,setCurrentDropPosition:m,getCurrentDropContainer:h,setCurrentDropContainer:g,clearDragIndicators:y,clearDropIndicators:b,clearPreludeNpcDragIndicators:x,clearPreludeItemDragIndicators:S,hideFloatingDropIndicator:_,showFloatingDropIndicator:C,dropPositionForElement:w}}function br({state:e,findSection:t,findChild:n,findExploreItem:r,findCharacterEntry:i}){function a(t,n,r){let i=e.sections.findIndex(e=>e.id===t),a=e.sections.findIndex(e=>e.id===n);if(i<0||a<0||i===a)return!1;let[o]=e.sections.splice(i,1),s=e.sections.findIndex(e=>e.id===n);return s<0?(e.sections.push(o),!0):(r===`after`&&(s+=1),e.sections.splice(s,0,o),!0)}function o(e,n,r,i=``,a=`end`){let o=t(e),s=t(r);if(!o||!s)return!1;let c=o.children.findIndex(e=>e.id===n);if(c<0)return!1;let[l]=o.children.splice(c,1);if(a===`end`||!i)return s.children.push(l),!0;let u=s.children.findIndex(e=>e.id===i);return u<0?(s.children.push(l),!0):(a===`after`&&(u+=1),s.children.splice(u,0,l),!0)}function s(e){if(!e)return null;if(e.type===`qa`){let t=n(e.sectionId,e.childId);return t?t.qaItems:null}if(e.type===`quote`){let t=n(e.sectionId,e.childId);return t?t.quoteItems:null}if(e.type===`choice`){let t=n(e.sectionId,e.childId);return t?t.choiceItems:null}if(e.type===`ending`){let t=n(e.sectionId,e.childId);return t?t.endingItems:null}if(e.type===`explore`){let t=n(e.sectionId,e.childId);return t?t.exploreItems:null}if(e.type===`explore-detail`){let t=r(e.sectionId,e.childId,e.exploreId);return t?t.detailBlocks:null}if(e.type===`character-entry`){let t=n(e.sectionId,e.childId);return t?t.characterEntries:null}if(e.type===`character-attack`){let t=i(e.sectionId,e.childId,e.entryId);return t?t.characterAttacks:null}return null}return{moveSectionToPosition:a,moveChildToPosition:o,getNestedDragArray:s}}function xr(){function e({sectionList:e,getDragState:t,setDragState:n,setActiveDragElement:r,getCurrentDropTarget:i,setCurrentDropTarget:a,getCurrentDropPosition:o,setCurrentDropPosition:s,getCurrentDropContainer:c,setCurrentDropContainer:l,clearDropIndicators:u,clearDragIndicators:d,hideFloatingDropIndicator:f,showFloatingDropIndicator:p,dropPositionForElement:m,moveSectionToPosition:h,moveChildToPosition:g,getNestedDragArray:_,moveItemToPosition:v,setDirty:y,renderAll:b,getDragItemId:x,dragTargetSelector:S,dragTargetId:C}){function w(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return!1;let n=e.nextElementSibling;for(;n&&!(n instanceof HTMLElement);)n=n.nextElementSibling;return n===t}function T(t,n){if(!t||!n)return null;let r=x(t);return Array.from(e.querySelectorAll(n)).find(e=>e instanceof HTMLElement&&C(t.type,e)===r)||null}function E(e,t){if(!(e instanceof HTMLElement))return null;let n=e.previousElementSibling;for(;n;){if(n instanceof HTMLElement&&n.matches(t))return n;n=n.previousElementSibling}return null}function D(e,t,n,r){return w(e,T(n,r))?`before`:m(e,t)}function O(t,n){if(!t||t.type!==`section`)return null;let r=e.querySelector(`.accordion-section[data-editor-section-id]`),i=T(t,`.accordion-section[data-editor-section-id]`),a=E(i,`.accordion-section[data-editor-section-id]`);if(!r||!i||a!==r)return null;let o=i.getBoundingClientRect();return n<o.top+Math.min(Math.max(o.height*.45,96),220)?r:null}e.addEventListener(`dragstart`,e=>{let t=e.target.closest(`[data-drag-type]`);if(!t)return;let i={type:t.dataset.dragType,sectionId:t.dataset.sectionId||``,childId:t.dataset.childId||``,qaId:t.dataset.qaId||``,quoteId:t.dataset.quoteId||``,choiceId:t.dataset.choiceId||``,endingId:t.dataset.endingId||``,exploreId:t.dataset.exploreId||``,exploreDetailId:t.dataset.exploreDetailId||``,entryId:t.dataset.entryId||``,attackId:t.dataset.attackId||``};i.type===`explore`&&(i.childIdForNested=i.exploreId),i.type===`character-entry`&&(i.entryIdForNested=i.entryId),n(i);let a=i.type===`section`?t.closest(`.accordion-section`):t.closest(S(i.type));r(a),a&&a.classList.add(`is-dragging`),e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,`${i.type}:${i.sectionId}:${i.childId}`))}),e.addEventListener(`dragover`,n=>{let r=t();if(!r)return;if(u(),r.type===`section`){let t=e.querySelector(`.accordion-section[data-editor-section-id]`),i=O(r,n.clientY);if(i){n.preventDefault(),a(i),s(`before`),i.classList.add(`drag-over-before`),p(i,`before`);return}if(t&&t.dataset.editorSectionId!==r.sectionId){let e=t.getBoundingClientRect();if(n.clientY<e.top+24){n.preventDefault(),a(t),s(`before`),t.classList.add(`drag-over-before`),p(t,`before`);return}}let o=n.target.closest(`.accordion-section`);if(!o||o.dataset.editorSectionId===r.sectionId)return;n.preventDefault();let c=D(o,n.clientY,r,`.accordion-section[data-editor-section-id]`);a(o),s(c),o.classList.add(c===`before`?`drag-over-before`:`drag-over-after`),p(o,c);return}if(r.type===`child`){let e=n.target.closest(`[data-editor-child-id]`);if(e){if(l(null),e.dataset.editorChildId===r.childId){a(null),s(``),f();return}n.preventDefault();let t=D(e,n.clientY,r,`[data-editor-child-id]`);a(e),s(t),e.classList.add(t===`before`?`drag-over-before`:`drag-over-after`),p(e,t);return}let t=n.target.closest(`.accordion-list[data-list-kind="children"]`);t&&(n.preventDefault(),a(null),s(``),l(t),t.classList.add(`drag-over-container`));return}let i=S(r.type);if(!i)return;let o=n.target.closest(i),c=x(r);if(o&&C(r.type,o)!==c){n.preventDefault();let e=D(o,n.clientY,r,i);a(o),s(e),o.classList.add(e===`before`?`drag-over-before`:`drag-over-after`),p(o,e)}}),e.addEventListener(`drop`,e=>{let r=t();if(r){if(e.preventDefault(),r.type===`section`){let t=i(),n=o();if(!t){let i=O(r,e.clientY);i&&(t=i,n=`before`)}t&&t.dataset.editorSectionId!==r.sectionId&&h(r.sectionId,t.dataset.editorSectionId,n)&&(y(),b())}if(r.type===`child`){let e=i();if(e&&e.dataset.editorChildId!==r.childId){let t=e.closest(`.accordion-section`);t&&g(r.sectionId,r.childId,t.dataset.editorSectionId,e.dataset.editorChildId,o())&&(y(),b())}else if(!i()){let e=c(),t=e?e.closest(`.accordion-section`):null;e&&t&&g(r.sectionId,r.childId,t.dataset.editorSectionId,``,`end`)&&(y(),b())}}if(![`section`,`child`].includes(r.type)){let e=i(),t=x(r);if(e&&C(r.type,e)!==t){let n=e.dataset.sectionId===r.sectionId,i=(e.dataset.childId||``)===r.childId,a=(e.dataset.exploreId||``)===r.exploreId,s=(e.dataset.entryId||``)===r.entryId;if(r.type===`explore`?n&&i:r.type===`explore-detail`?n&&i&&a:r.type===`character-attack`?n&&i&&s:n&&i){let n=_(r);n&&v(n,t,C(r.type,e),o())&&(y(),b())}}}n(null),d()}}),e.addEventListener(`dragend`,()=>{r(null),n(null),d()})}return{attachEditorDragEventHandlers:e}}var X=R(),Sr=document.getElementById(`scenarioTitle`),Cr=document.getElementById(`editorWorkspaceTitle`),wr=document.getElementById(`editorSaveStatus`),Tr=document.getElementById(`scenarioTrend`),Er=document.getElementById(`scenarioEdition`),Dr=document.getElementById(`scenarioPlayers`),Or=document.getElementById(`scenarioSecret`),kr=document.getElementById(`scenarioLoss`),Ar=document.getElementById(`scenarioTime`),jr=document.getElementById(`scenarioExplorer`),Mr=document.getElementById(`scenarioRecommendedSkill`);function Nr(e){Cr&&(Cr.textContent=String(e||``).trim()||`新規シナリオ`)}var Pr=document.getElementById(`scenarioCoverDropzone`),Fr=document.getElementById(`scenarioCoverPreview`),Ir=document.getElementById(`scenarioCoverHint`),Lr=document.getElementById(`scenarioCoverInput`),Rr=document.getElementById(`scenarioCoverPickButton`),zr=document.getElementById(`scenarioCoverClearButton`),Br=document.getElementById(`scenarioInfoBody`),Vr=document.getElementById(`scenarioInfoToggleButton`),Hr=document.getElementById(`preludeUrl`),Ur=document.getElementById(`preludeNotice`),Wr=document.getElementById(`preludeBackground`),Gr=document.getElementById(`preludeBody`),Kr=document.getElementById(`preludeToggleButton`),qr=document.getElementById(`preludeNpcPanel`),Jr=document.getElementById(`preludeNpcBody`),Yr=document.getElementById(`preludeNpcToggleButton`),Xr=document.getElementById(`preludeNpcList`),Zr=document.getElementById(`preludeNpcAddButton`),Qr=document.getElementById(`preludeHoPanel`),$r=document.getElementById(`preludeHoBody`),ei=document.getElementById(`preludeHoToggleButton`),ti=document.getElementById(`preludeHoList`),ni=document.getElementById(`preludeHoAddButton`),ri=document.getElementById(`preludeItemPanel`),ii=document.getElementById(`preludeItemBody`),ai=document.getElementById(`preludeItemToggleButton`),oi=document.getElementById(`preludeItemList`),si=document.getElementById(`preludeItemAddButton`),ci=document.getElementById(`topToolbar`),li=document.getElementById(`scrollBottomButton`),ui=document.getElementById(`themeToggleButton`),Z=document.getElementById(`sectionList`),di=document.getElementById(`editorScrollFrame`),fi=di||Z?.closest(`.panel.left`)||null,pi=document.getElementById(`preview`),mi=document.getElementById(`previewOutline`),hi=document.getElementById(`previewOutlineToggle`),gi=document.getElementById(`loadJsonInput`),_i=document.querySelector(`.app`),vi=document.getElementById(`resizeHandle`),yi=!1;function bi(e){if(!wr)return;let t={new:`未保存`,dirty:`未保存`,"backup-saved":`バックアップ保存済み`,"cloud-saved":`クラウド保存済み`,loaded:`読込済み`,"cloud-loaded":`クラウド読込済み`},n=e.endsWith(`saved`)||e.endsWith(`loaded`)?e===`backup-saved`||e===`cloud-saved`?`saved`:`loaded`:e,r=t[e]||t.new;(wr.dataset.state!==n||wr.textContent!==r)&&(wr.dataset.state=n,wr.textContent=r)}window.addEventListener(`beforeunload`,e=>{yi&&(e.preventDefault(),e.returnValue=``)});var{childTypeOptions:xi,childTypeGroups:Si,imageModeOptions:Ci,sancheckKindOptions:wi,checkitemKindOptions:Ti,triggerToneOptions:Ei,secretHoToneOptions:Di,handoutIconOptions:Oi,characterStatOptions:ki,skillResultOptions:Ai,escapeHtml:ji,endingAnchorId:Mi,titleLabel:Ni,bodyLabel:Pi,imageModeLabel:Fi,sancheckKindLabel:Ii,sancheckToneClass:Li,checkitemKindLabel:Ri,normalizeHandoutIcon:zi,handoutIconLabel:Bi,handoutIconClass:Vi,skillTitleText:Hi,body2Label:Ui,shouldShowTitleField:Wi,fixedTitleForType:Gi,effectiveBlockTitle:Ki,shouldShowBody2Field:qi,shouldShowBodyField:Ji,supportsPreviewLabelToggle:Yi,shouldRenderPreviewLabel:Xi,bodyPlaceholder:Zi,body2Placeholder:Qi,textareaClass:$i,childTypeLabel:ea,renderChildTypePicker:ta,renderOptionPicker:na,skillResultLabel:ra}=U();function ia({depth:e=0,variant:t=`default`,collapsed:n=!1}={}){return`data-depth="${e}" data-variant="${ji(String(t))}" data-collapsed="${n?`true`:`false`}"`}var aa=document.createElement(`div`);aa.className=`floating-drop-indicator`,document.body.appendChild(aa);var{syncIconButtonTooltip:oa,decorateActionButtons:sa,hideFloatingTooltip:ca}=ne(),{saveBackup:la,loadBackupFromInputEvent:ua,buildSavedScenarioData:da,applyScenarioData:fa}=ke(),{resetPendingScrollState:pa,resetPanelScrollPositions:ma,restorePanelScrollPosition:ha,getEditorScrollViewport:ga,getEditorScrollContainer:_a,getPreviewScrollViewport:va,measurePreviewViewportAnchor:ya,restorePreviewViewportAnchor:ba,scheduleSectionScroll:xa,scheduleChildScroll:Sa,scheduleExploreScroll:Ca,scheduleQuoteScroll:wa,scheduleNestedScroll:Ta,scheduleScrollTargets:Ea,queueEditorFieldFocus:Da,queueEditorFocusReveal:Oa,prepareAccordionScroll:ka,scrollPanelToTarget:Aa,scrollPanelToLinkedHeading:ja,scrollPreviewToHash:Ma,scrollEditorToEdge:Na,handleEditorScrollAction:Pa,initializeResizablePanels:Fa}=ht({editorScrollFrame:di,sectionList:Z,leftPanel:fi,preview:pi,app:_i,resizeHandle:vi}),{normalizeAccordionLabelShells:Ia,setRootCollapsedState:La,getToggleStateFromButton:Ra,getCollapsibleBody:za,animateExpandBody:Ba,animateCollapseBody:Va,syncToggleButtonDom:Ha}=gt({decorateActionButtons:sa,prepareAccordionScroll:ka}),{getDragState:Ua,setDragState:Wa,setActiveDragElement:Ga,getCurrentDropTarget:Ka,setCurrentDropTarget:qa,getCurrentDropPosition:Ja,setCurrentDropPosition:Ya,getCurrentDropContainer:Xa,setCurrentDropContainer:Za,clearDragIndicators:Qa,clearDropIndicators:$a,clearPreludeNpcDragIndicators:eo,clearPreludeItemDragIndicators:to,hideFloatingDropIndicator:no,showFloatingDropIndicator:ro,dropPositionForElement:io}=yr({sectionList:Z,preludeNpcList:Xr,preludeItemList:oi,floatingDropIndicator:aa}),{uid:ao,normalizeLoadedSectionAndChildIds:oo}=z({state:X}),{findSection:so,findChild:co,findQaItem:lo,findQuoteItem:uo,findChoiceItem:fo,findEndingItem:po,findExploreItem:mo,findExploreDetailBlock:ho,findCharacterEntry:go,findCharacterAttack:_o}=w({state:X}),{moveSectionToPosition:vo,moveChildToPosition:yo,getNestedDragArray:bo}=br({state:X,findSection:so,findChild:co,findExploreItem:mo,findCharacterEntry:go}),{getDragItemId:xo,dragTargetSelector:So,dragTargetId:Co}=vr(),{createDefaultItemData:wo,createPreludeItem:To,createPreludeHo:Eo,createPreludeNpcEntry:Do,createDefaultCharacterStats:Oo,createDefaultCharacterAttack:ko,createEmptySkillResults:Ao,createDefaultQaItems:jo,createSpeaker:Mo,createDefaultQuoteSpeakers:No,createDefaultQuoteItems:Po,createDefaultChoiceItems:Fo,createDefaultEndingItems:Io,createDefaultItemEntries:Lo,createDefaultExploreItems:Ro,createDefaultExploreDetailBlock:zo,createDefaultCharacterEntry:Bo,createSection:Vo}=T({uid:ao,characterStatOptions:ki}),{ensureCharacterAttackLayoutState:Ho,appendCharacterAttack:Uo,buildCharacterAttackRows:Wo}=M({createDefaultCharacterAttack:ko}),{showNotice:Go}=q({statusElement:document.getElementById(`appStatus`)}),{copyToClipboard:Ko,flashCopyFeedback:qo}=ee({showNotice:Go}),{speakerNameById:Jo,speakerLabel:Yo,findEndingTargetByTitle:Xo,syncListStyleOptionState:Zo,syncQuoteSpeakerOptionLabels:Qo}=tr({state:X,sectionList:Z}),{nl2br:$o,renderTextWithEndingLinks:es,richTextToPlainText:ts,shouldUseRichTextEditor:ns,syncRichTextEditorValue:rs,syncRichTextEditors:is,flushRichTextEditors:as,insertRichTextLineBreak:os,insertPlainTextIntoRichText:ss,applyRichTextInlineCommand:cs}=Lt({escapeHtml:ji,findEndingTargetByTitle:Xo,endingAnchorId:Mi,findChild:co,addResizeGrip:Ft(fi)}),{updateCustomSelectDirection:ls,syncAddChildCustomSelectState:us,syncAllAddChildCustomSelectStates:ds,scheduleOpenCustomSelectLayoutSync:fs,closeCustomSelects:ps}=Nt({sectionList:Z,leftPanel:fi,topToolbar:ci}),{focusEditorFieldAfterRender:ms,focusSectionNotesAfterRender:hs,focusChildNotesAfterRender:gs}=Pt({queueEditorFieldFocus:Da,scheduleScrollTargets:Ea}),{scheduleActiveStickyAddChildRowSync:_s}=It({leftPanel:fi,sectionList:Z}),{readImageFile:vs,syncScenarioCoverEditor:ys,applyScenarioCoverImage:bs}=oe({state:X,scenarioCoverDropzone:Pr,scenarioCoverPreview:Fr,scenarioCoverHint:Ir,scenarioCoverClearButton:zr,setDirty:$,renderPreview:el,showNotice:Go}),{normalizeLegacyChild:xs,normalizeLoadedScenarioInfo:Ss,normalizeLoadedPrelude:Cs,normalizeLoadedImageState:ws,normalizeLoadedChildBaseState:Ts,normalizeLoadedCharacterState:Es,normalizeLoadedCharacterEntry:Ds,normalizeLoadedCharacterChildState:Os,normalizeCharacterAttacks:ks,normalizeLoadedSkillState:As,normalizeLoadedExploreDetailBlock:js,normalizeLoadedExploreItem:Ms,normalizeLoadedExploreItems:Ns,normalizeLoadedItemEntries:Ps,normalizeLoadedItemState:Fs,normalizeLoadedQuoteItems:Is,normalizeLoadedQuoteSpeakers:Ls,normalizeQuoteSpeakers:Rs,normalizeLoadedChoiceItems:zs,normalizeLoadedEndingItems:Bs,normalizeLoadedQaItems:Vs,normalizeLoadedSection:Hs,ensureSkillState:Us,ensureExploreDetailSkillState:Ws,ensureEndingState:Gs}=D({uid:ao,createDefaultCharacterEntry:Bo,createDefaultCharacterStats:Oo,characterStatOptions:ki,normalizeHandoutIcon:zi,createEmptySkillResults:Ao,skillResultOptions:Ai,createDefaultItemEntries:Lo,createDefaultChoiceItems:Fo,createDefaultEndingItems:Io,createDefaultExploreItems:Ro,createDefaultQuoteSpeakers:No}),{migrateLoadedJson:Ks}=E({getCurrentSchemaVersion:V}),{ensureCharacterEntries:qs,ensureCharacterAttackState:Js}=P({uid:ao,createDefaultCharacterEntry:Bo,createDefaultCharacterStats:Oo,characterStatOptions:ki,normalizeCharacterAttacks:ks,ensureCharacterAttackLayoutState:Ho}),{normalizeLoadedChild:Ys,syncScenarioInputsFromState:Xs,syncFixedInputsToState:Zs,applyLoadedJsonData:Qs}=O({state:X,normalizeLegacyChild:xs,normalizeLoadedScenarioInfo:Ss,normalizeLoadedPrelude:Cs,normalizeLoadedImageState:ws,normalizeLoadedChildBaseState:Ts,normalizeLoadedCharacterChildState:Os,normalizeLoadedSkillState:As,normalizeLoadedExploreItems:Ns,normalizeLoadedItemState:Fs,normalizeLoadedQuoteItems:Is,normalizeLoadedQuoteSpeakers:Ls,normalizeQuoteSpeakers:Rs,normalizeLoadedChoiceItems:zs,normalizeLoadedEndingItems:Bs,normalizeLoadedQaItems:Vs,normalizeLoadedSection:Hs,migrateLoadedJson:Ks,scenarioTitle:Sr,scenarioCoverInput:Lr,scenarioTrend:Tr,scenarioEdition:Er,scenarioPlayers:Dr,scenarioSecret:Or,scenarioLoss:kr,scenarioTime:Ar,scenarioExplorer:jr,scenarioRecommendedSkill:Mr,preludeUrl:Hr,preludeNotice:Ur,preludeBackground:Wr,syncRichTextEditorValue:rs,syncWorkspaceTitle:Nr}),{exportHtml:$s}=at({state:X,preview:pi,previewOutline:mi,flushRichTextEditors:as,syncFixedInputsToState:Zs,flushPendingPreviewRender:nl,escapeHtml:ji}),{exportPdf:ec}=dt({state:X,preview:pi,flushRichTextEditors:as,syncFixedInputsToState:Zs,flushPendingPreviewRender:nl,escapeHtml:ji,showNotice:Go}),{ensureQuoteState:tc,ensureItemState:nc,ensureChildTypeState:rc,createChild:ic,resetChildContentForType:ac}=F({uid:ao,createDefaultItemData:wo,createDefaultCharacterStats:Oo,createEmptySkillResults:Ao,createDefaultQaItems:jo,createDefaultQuoteSpeakers:No,createDefaultQuoteItems:Po,createDefaultChoiceItems:Fo,createDefaultEndingItems:Io,createDefaultItemEntries:Lo,createDefaultExploreItems:Ro,createDefaultCharacterEntry:Bo,characterStatOptions:ki,normalizeLoadedQuoteSpeakers:Ls,normalizeLoadedQuoteItems:Is,normalizeLoadedItemState:Fs,ensureSkillState:Us}),{cloneChild:oc}=I({uid:ao,normalizeHandoutIcon:zi,createDefaultQaItems:jo,createDefaultQuoteSpeakers:No,createDefaultQuoteItems:Po,createDefaultChoiceItems:Fo,createDefaultEndingItems:Io,createDefaultExploreItems:Ro,createDefaultExploreDetailBlock:zo,createEmptySkillResults:Ao,createDefaultCharacterStats:Oo,createDefaultCharacterEntry:Bo,normalizeCharacterAttacks:ks,characterStatOptions:ki,skillResultOptions:Ai});function sc(e){let t=document.createElement(`div`);return t.className=`section-insert`,t.innerHTML=`<button class="button-tone-secondary button-size-default button-role-section-insert console-add-slot" data-action="section-insert-after" data-section-id="${e}" type="button">大見出しを追加</button>`,sa(t),t}var{renderPreludeItemEntries:cc,renderPreludeHoEntries:lc,renderPreludeNpcEntries:uc}=Wn({escapeHtml:ji,accordionMetaAttrs:ia,createDefaultCharacterStats:Oo,characterStatOptions:ki,getImageAccess:n,renderImageAccessLock:t}),{renderEditorExploreFields:dc,getEditorExploreDetailTitle:fc}=Gn({accordionMetaAttrs:ia,renderOptionPicker:na,escapeHtml:ji,sancheckKindOptions:wi,handoutIconOptions:Oi,normalizeHandoutIcon:zi,ensureExploreDetailSkillState:Ws,skillResultOptions:Ai,skillResultLabel:ra,skillTitleText:Hi,sancheckKindLabel:Ii}),{createSectionEditorElement:pc,renderEditor:mc,renderEditorChildBlock:hc,updateEditorSection:gc,updateEditorChild:_c,quoteToneForSpeaker:vc,getEditorSectionTitle:yc,getEditorChildTitle:bc,getEditorCharacterEntryTitle:xc,getEditorChoiceTitle:Sc,getEditorEndingTitle:Cc,renderEditorCharacterFields:wc}=Un({state:X,sectionList:Z,renderEditorExploreFields:dc,createSectionInsertRow:sc,decorateActionButtons:sa,normalizeAccordionLabelShells:Ia,syncRichTextEditors:is,accordionMetaAttrs:ia,shouldShowTitleField:Wi,titleLabel:Ni,escapeHtml:ji,titlePlaceholder:W,imageModeOptions:Ci,renderOptionPicker:na,handoutIconOptions:Oi,normalizeHandoutIcon:zi,handoutIconClass:Vi,secretHoToneOptions:Di,ensureItemState:nc,effectiveBlockTitle:Ki,checkitemKindLabel:Ri,childTypeLabel:ea,renderChildTypePicker:ta,supportsPreviewLabelToggle:Yi,sancheckKindOptions:wi,checkitemKindOptions:Ti,triggerToneOptions:Ei,ensureQuoteState:tc,speakerLabel:Yo,ensureSkillState:Us,ensureExploreDetailSkillState:Ws,skillResultOptions:Ai,skillResultLabel:ra,shouldShowBodyField:Ji,bodyLabel:Pi,textareaClass:$i,bodyPlaceholder:Zi,shouldShowBody2Field:qi,body2Label:Ui,body2Placeholder:Qi,skillTitleText:Hi,createDefaultCharacterStats:Oo,characterStatOptions:ki,ensureCharacterEntries:qs,ensureCharacterAttackState:Js,getImageAccess:n,renderImageAccessLock:t}),{syncEditorSectionTitle:Tc,syncEditorChildTitle:Ec,syncEditorCharacterEntryTitle:Dc,syncEditorChoiceTitle:Oc,syncEditorEndingTitle:kc,syncEditorExploreDetailTitle:Ac}=Kn({sectionList:Z,findSection:so,findChild:co,findChoiceItem:fo,findEndingItem:po,findCharacterEntry:go,findExploreDetailBlock:ho,getEditorSectionTitle:yc,getEditorChildTitle:bc,getEditorCharacterEntryTitle:xc,getEditorChoiceTitle:Sc,getEditorEndingTitle:Cc,getEditorExploreDetailTitle:fc}),{renderPreludeItemsEditor:jc,syncPreludeItemTitleLabel:Mc,syncPreludeHoTitleLabel:Nc,syncPreludeNpcTitleLabel:Pc,renderPreludeNpcEditor:Fc,renderPreludeHoEditor:Ic}=qn({state:X,preludeItemList:oi,preludeHoList:ti,preludeNpcList:Xr,renderPreludeItemEntries:cc,renderPreludeHoEntries:lc,renderPreludeNpcEntries:uc,normalizeAccordionLabelShells:Ia,decorateActionButtons:sa,syncRichTextEditors:is});function Lc(e,t=`preview`){let n=Wc(e);if(n!==null)return n;let r=Gc(e);if(r!==null)return r;let i=Kc(e);return i===null?``:i}var{syncPreviewCharacterSkillWraps:Rc,schedulePreviewCharacterSkillWrapSync:zc,renderPreviewOutline:Bc,updatePreviewChild:Vc,updatePreviewPrelude:Hc,syncPreviewPreludeOpen:Uc,renderTextPreviewChild:Wc,renderStructuredPreviewChild:Gc,renderExplorePreviewChild:Kc,buildPreviewHtml:qc}=vn({state:X,preview:pi,previewOutline:mi,getPreviewScrollViewport:va,restorePanelScrollPosition:ha,escapeHtml:ji,nl2br:$o,createDefaultCharacterStats:Oo,characterStatOptions:ki,buildCharacterAttackRows:Wo,ensureCharacterAttackState:Js,richTextToPlainText:ts,renderTextWithEndingLinks:es,computeOpposedRoll:K,shouldRenderPreviewLabel:Xi,effectiveBlockTitle:Ki,sancheckToneClass:Li,ensureSkillState:Us,ensureCharacterEntries:qs,ensureEndingState:Gs,ensureItemState:nc,speakerLabel:Yo,quoteToneForSpeaker:vc,imageModeLabel:Fi,handoutIconClass:Vi,handoutIconLabel:Bi,ensureExploreDetailSkillState:Ws,skillTitleText:Hi,sancheckKindLabel:Ii,endingAnchorId:Mi,renderChild:Lc}),{syncPreviewOutlineToggle:Jc}=yn({previewOutlineToggle:hi,syncIconButtonTooltip:oa}),{syncScenarioInfoPanel:Yc,syncPreludePanel:Xc,syncPreludeEntryPanels:Zc}=Jn({state:X,scenarioInfoBody:Br,scenarioInfoToggleButton:Vr,preludeBody:Gr,preludeToggleButton:Kr,preludeNpcBody:Jr,preludeNpcPanel:qr,preludeNpcToggleButton:Yr,preludeHoBody:$r,preludeHoPanel:Qr,preludeHoToggleButton:ei,preludeItemBody:ii,preludeItemPanel:ri,preludeItemToggleButton:ai,syncIconButtonTooltip:oa}),{runToggleAnimation:Qc}=_t({leftPanel:fi,getToggleStateFromButton:Ra,getCollapsibleBody:za,setRootCollapsedState:La,syncToggleButtonDom:Ha,animateExpandBody:Ba,animateCollapseBody:Va,scheduleActiveStickyAddChildRowSync:_s}),$c=ft({preview:pi,buildPreviewHtml:qc,updatePreviewChild:Vc,updatePreviewPrelude:Hc,syncPreviewCharacterSkillWraps:Rc,renderPreviewOutline:Bc,syncPreviewOutlineToggle:Jc,measurePreviewViewportAnchor:ya,restorePreviewViewportAnchor:ba,syncScenarioCoverEditor:ys,syncPreludeEntryPanels:Zc,renderPreludeHoEditor:Ic,renderPreludeItemsEditor:jc,renderPreludeNpcEditor:Fc,renderEditor:mc,updateEditorSection:gc,updateEditorChild:_c,normalizeAccordionLabelShells:Ia,decorateActionButtons:sa,syncRichTextEditors:is,hideFloatingTooltip:ca,flushRichTextEditors:as,scheduleActiveStickyAddChildRowSync:_s});function el(){return $c.renderPreview()}function tl(e){return $c.renderPreviewAfterInput(e)}function nl(){return $c.flushPendingPreviewRender()}function Q(e={}){return $c.renderAll(e)}window.addEventListener(e,()=>{Q()}),window.addEventListener(se,()=>{Q()});var{renderAllPreservingExploreDetailFocus:rl,renderAllPreservingPanelScroll:il}=pt({renderAll:Q,getEditorScrollContainer:_a,getPreviewScrollViewport:va,restorePanelScrollPosition:ha,resetPendingScrollState:pa});function $(e=!0){yi=e,e&&bi(`dirty`)}var al=``;function ol(){let e=document.getElementById(`saveCloudButton`);if(!e)return;let t=al?`クラウドに上書き保存`:`クラウドに新規保存`;e.setAttribute(`aria-label`,t),oa(e,t)}function sl(e=``){al=e,ol()}function cl(){let e=new URL(window.location.href).searchParams.get(`cloud`)||``;return/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e)?e:``}function ll(){if(!pi)return Promise.resolve();let e=[...pi.querySelectorAll(`img`)];return Promise.all(e.map(e=>e.complete?Promise.resolve():new Promise(t=>{let n=()=>t();e.addEventListener(`load`,n,{once:!0}),e.addEventListener(`error`,n,{once:!0})})))}async function ul(){let e=cl();if(!e)return!1;let{data:t,error:n}=await c(e);if(n||!t?.scenario_data)return Go(`クラウド保存を読み込めませんでした。ログイン状態と保管庫を確認してください。`,{tone:`error`,duration:4200}),!1;fa(t.scenario_data,{applyLoadedJsonData:Qs,syncScenarioInputsFromState:Xs,normalizeLoadedSectionAndChildIds:oo,resetPendingScrollState:pa,syncScenarioInfoPanel:Yc,syncPreludePanel:Xc,syncPreludeEntryPanels:Zc,setDirty:$,renderAll:Q,resetPanelScrollPositions:ma}),await ll(),sl(t.id),bi(`cloud-loaded`);let r=new URL(window.location.href);return r.searchParams.delete(`cloud`),window.history.replaceState({},``,r),Go(`「${t.title||`無題のシナリオ`}」をクラウドから読み込みました。`,{tone:`success`}),!0}Fa(),window.TrpgThemeUi.initializeThemeUi({toggleButton:ui});var{revealEditorChild:dl,scrollEditorToChild:fl,scrollPreviewToChild:pl,scrollPreviewToEditorTarget:ml}=yt({state:X,preview:pi,sectionList:Z,setRootCollapsedState:La,getCollapsibleBody:za,syncToggleButtonDom:Ha,scheduleActiveStickyAddChildRowSync:_s,flushPendingPreviewRender:nl,resetPendingScrollState:pa,getEditorScrollViewport:ga,getPreviewScrollViewport:va,scrollPanelToTarget:Aa});document.documentElement.hasAttribute(`data-native-sticker`)&&Mt(ga(),pi,va(),{revealEditorChild:dl,revealEditorPrelude(e){if(!Gr.contains(e))return;(X.prelude.collapsed||Gr.classList.contains(`collapsed-body`))&&(X.prelude.collapsed=!1,Xc());let t=[[Jr,`npcCollapsed`],[$r,`hoCollapsed`],[ii,`itemsCollapsed`]].find(([t])=>t?.contains(e));t&&(X.prelude[t[1]]||t[0].classList.contains(`collapsed-body`))&&(X.prelude[t[1]]=!1,Zc())},flushPendingPreviewRender:nl,resetPendingScrollState:pa,scrollPanelToLinkedHeading:ja});var{attachToolbarEventHandlers:hl}=$n();hl({state:X,addSectionButton:document.getElementById(`addSectionButton`),saveJsonButton:document.getElementById(`saveJsonButton`),saveCloudButton:document.getElementById(`saveCloudButton`),loadJsonButton:document.getElementById(`loadJsonButton`),exportHtmlButton:document.getElementById(`exportHtmlButton`),exportPdfButton:document.getElementById(`exportPdfButton`),scrollBottomButton:li,loadJsonInput:gi,createSection:Vo,setDirty:$,scheduleSectionScroll:xa,renderAll:Q,saveBackup:la,saveCloudScenario:async()=>{let e=document.getElementById(`saveCloudButton`);e&&(e.disabled=!0);let t=!!al,n=da(X,{flushRichTextEditors:as,syncFixedInputsToState:Zs,getCurrentSchemaVersion:V}),r=t?await o({id:al,title:n.title,scenarioData:n}):await l({title:n.title,scenarioData:n});if(e&&(e.disabled=!1),r.error){Go(`クラウド保存に失敗しました。ログイン状態と接続を確認してください。`,{tone:`error`,duration:4200});return}sl(r.data.id),s(X,r.scenarioData),$(!1),bi(`cloud-saved`),Go(t?`クラウドに上書き保存しました。`:`クラウドに新規保存しました。保管庫から確認できます。`,{tone:`success`})},exportHtml:$s,exportPdf:ec,loadBackupFromInputEvent:ua,applyLoadedJsonData:Qs,syncScenarioInputsFromState:Xs,normalizeLoadedSectionAndChildIds:oo,resetPendingScrollState:pa,syncScenarioInfoPanel:Yc,syncPreludePanel:Xc,syncPreludeEntryPanels:Zc,resetPanelScrollPositions:ma,onScenarioLoaded:()=>{sl(),bi(`loaded`)},flushRichTextEditors:as,syncFixedInputsToState:Zs,getCurrentSchemaVersion:V,scrollEditorToEdge:Na,onBackupSaved:()=>bi(`backup-saved`),showNotice:Go});var{attachFixedPanelEventHandlers:gl}=Qn(),{attachFixedFormEventHandlers:_l}=Zn();gl({state:X,scenarioInfoToggleButton:Vr,scenarioInfoBody:Br,preludeToggleButton:Kr,preludeBody:Gr,preludeNpcToggleButton:Yr,preludeNpcBody:Jr,preludeHoToggleButton:ei,preludeHoBody:$r,preludeItemToggleButton:ai,preludeItemBody:ii,createPreludeNpcEntry:Do,createPreludeHo:Eo,createPreludeItem:To,resetButton:document.getElementById(`resetButton`),getToggleStateFromButton:Ra,setDirty:$,syncScenarioInfoPanel:Yc,syncPreludePanel:Xc,syncPreludeEntryPanels:Zc,animateExpandBody:Ba,animateCollapseBody:Va,syncPreviewPreludeOpen:Uc,renderAll:Q,resetPanelScrollPositions:ma,showNotice:Go}),_l({state:X,scenarioTitle:Sr,scenarioInfoFields:[[Tr,`trend`],[Er,`edition`],[Dr,`players`],[Or,`secretHo`],[kr,`lossRate`],[Ar,`playTime`],[jr,`explorer`],[Mr,`recommendedSkill`]],preludeFields:[[Hr,`url`],[Ur,`notice`],[Wr,`background`]],scenarioCoverPickButton:Rr,scenarioCoverClearButton:zr,scenarioCoverInput:Lr,scenarioCoverDropzone:Pr,readImageFile:vs,applyScenarioCoverImage:bs,setDirty:$,syncWorkspaceTitle:Nr,renderPreviewAfterInput:tl});var{attachPreludeEventHandlers:vl}=nr();vl({state:X,preludeNpcAddButton:Zr,preludeHoAddButton:ni,preludeItemAddButton:si,preludeItemList:oi,preludeHoList:ti,preludeNpcList:Xr,setDirty:$,renderAll:Q,renderPreviewAfterInput:tl,renderAllPreservingPanelScroll:il,syncPreludeItemTitleLabel:Mc,syncPreludeHoTitleLabel:Nc,syncPreludeNpcTitleLabel:Pc,runToggleAnimation:Qc,scheduleScrollTargets:Ea,createPreludeNpcEntry:Do,createPreludeHo:Eo,createPreludeItem:To,createDefaultCharacterStats:Oo,characterStatOptions:ki,ensureCharacterAttackLayoutState:Ho,appendCharacterAttack:Uo,readImageFile:vs,moveItemToPosition:B,dropPositionForElement:io,showFloatingDropIndicator:ro,clearPreludeItemDragIndicators:to,clearPreludeNpcDragIndicators:eo,getDragState:Ua,setDragState:Wa,setActiveDragElement:Ga,getCurrentDropTarget:Ka,getCurrentDropPosition:Ja,setCurrentDropTarget:qa,setCurrentDropPosition:Ya});var{attachPreviewEventHandlers:yl}=Yn(),{attachPreviewWindowEventHandlers:bl}=Xn();yl({state:X,preview:pi,previewOutline:mi,previewOutlineToggle:hi,setDirty:$,syncPreviewOutlineToggle:Jc,copyToClipboard:Ko,flashCopyFeedback:qo,scrollPreviewToHash:Ma,scrollEditorToChild:fl,normalizeOpposedValue:G,computeOpposedRoll:K});var{handleCoreChildEditorAction:xl}=sr(),{handleQuoteInput:Sl,handleQuoteEditorAction:Cl}=ur(),{handleNestedCollectionInput:wl,handleNestedCollectionEditorAction:Tl}=lr(),{handleExploreInput:El,handleExploreDetailInput:Dl,handleExploreDetailSkillInput:Ol,handleExploreEditorAction:kl}=dr(),{handleCharacterEditorAction:Al}=fr(),{handleChildDetailEditorAction:jl}=cr(),{attachEditorInputEventHandlers:Ml}=mr(),{attachEditorActionEventHandlers:Nl}=pr();Ml({sectionList:Z,findSection:so,findChild:co,findQuoteItem:uo,findCharacterEntry:go,findCharacterAttack:_o,findQaItem:lo,findChoiceItem:fo,findEndingItem:po,findExploreItem:mo,findExploreDetailBlock:ho,handleExploreInput:El,handleExploreDetailInput:Dl,handleExploreDetailSkillInput:Ol,handleQuoteInput:Sl,handleNestedCollectionInput:wl,ensureQuoteState:tc,speakerNameById:Jo,syncQuoteSpeakerOptionLabels:Qo,resetChildContentForType:ac,fixedTitleForType:Gi,ensureChildTypeState:rc,ensureSkillState:Us,createDefaultCharacterStats:Oo,ensureCharacterAttackLayoutState:Ho,ensureExploreDetailSkillState:Ws,normalizeOpposedValue:G,readImageFile:vs,setDirty:$,renderEditor:mc,renderAll:Q,renderPreview:el,renderPreviewAfterInput:tl,renderAllPreservingExploreDetailFocus:rl,normalizeAccordionLabelShells:Ia,decorateActionButtons:sa,syncEditorSectionTitle:Tc,syncEditorChildTitle:Ec,syncEditorCharacterEntryTitle:Dc,syncEditorChoiceTitle:Oc,syncEditorEndingTitle:kc,syncEditorExploreDetailTitle:Ac,syncListStyleOptionState:Zo});var{attachAddChildRowEventHandlers:Pl}=ar(),{attachEditorFocusEventHandlers:Fl}=or();Pl({sectionList:Z,leftPanel:fi,closeCustomSelects:ps,updateCustomSelectDirection:ls,syncAddChildCustomSelectState:us,syncAllAddChildCustomSelectStates:ds,scheduleOpenCustomSelectLayoutSync:fs,scheduleActiveStickyAddChildRowSync:_s}),Fl({leftPanel:fi,queueEditorFocusReveal:Oa,shouldUseRichTextEditor:ns,syncRichTextEditorValue:rs,applyRichTextInlineCommand:cs,insertRichTextLineBreak:os,insertPlainTextIntoRichText:ss});var{attachEditorDragEventHandlers:Il}=xr();Il({sectionList:Z,getDragState:Ua,setDragState:Wa,setActiveDragElement:Ga,getCurrentDropTarget:Ka,setCurrentDropTarget:qa,getCurrentDropPosition:Ja,setCurrentDropPosition:Ya,getCurrentDropContainer:Xa,setCurrentDropContainer:Za,clearDropIndicators:$a,clearDragIndicators:Qa,hideFloatingDropIndicator:no,showFloatingDropIndicator:ro,dropPositionForElement:io,moveSectionToPosition:vo,moveChildToPosition:yo,getNestedDragArray:bo,moveItemToPosition:B,setDirty:$,renderAll:Q,getDragItemId:xo,dragTargetSelector:So,dragTargetId:Co});var{handleSectionEditorAction:Ll}=er(),{handleChildMediaEditorAction:Rl}=rr(),{attachEditorImageDropEventHandlers:zl}=ir();Nl({state:X,sectionList:Z,uid:ao,findSection:so,findChild:co,findExploreItem:mo,findExploreDetailBlock:ho,findCharacterEntry:go,createSection:Vo,createChild:ic,cloneChild:oc,resetChildContentForType:ac,fixedTitleForType:Gi,ensureChildTypeState:rc,ensureQuoteState:tc,createSpeaker:Mo,ensureEndingState:Gs,createDefaultExploreItems:Ro,createDefaultExploreDetailBlock:zo,ensureExploreDetailSkillState:Ws,createEmptySkillResults:Ao,skillResultOptions:Ai,ensureCharacterEntries:qs,createDefaultCharacterEntry:Bo,createDefaultCharacterStats:Oo,characterStatOptions:ki,ensureCharacterAttackState:Js,ensureCharacterAttackLayoutState:Ho,appendCharacterAttack:Uo,ensureSkillState:Us,handleCoreChildEditorAction:xl,handleQuoteEditorAction:Cl,handleNestedCollectionEditorAction:Tl,handleExploreEditorAction:kl,handleCharacterEditorAction:Al,handleChildDetailEditorAction:jl,handleChildMediaEditorAction:Rl,handleSectionEditorAction:Ll,handleEditorScrollAction:Pa,runToggleAnimation:Qc,scheduleSectionScroll:xa,scheduleChildScroll:Sa,scheduleQuoteScroll:wa,focusEditorFieldAfterRender:ms,scheduleNestedScroll:Ta,scheduleExploreScroll:Ca,scheduleScrollTargets:Ea,focusSectionNotesAfterRender:hs,focusChildNotesAfterRender:gs,setDirty:$,scrollPreviewToChild:pl,scrollPreviewToEditorTarget:ml,renderAllPreservingPanelScroll:il,renderAllPreservingExploreDetailFocus:rl,renderAll:Q}),zl({sectionList:Z,findChild:co,findCharacterEntry:go,readImageFile:vs,setDirty:$,renderAll:Q}),Sr.value=``,Lr&&(Lr.value=``),Tr.value=``,Er.value=``,Dr.value=``,Or.value=``,kr.value=``,Ar.value=``,jr.value=``,Mr.value=``,Hr.value=``,Ur.value=``,Wr.value=``,X.title=Sr.value,Nr(X.title),X.coverImageUrl=``,X.coverImageStoragePath=``,X.info.trend=Tr.value,X.info.edition=Er.value,X.info.players=Dr.value,X.info.secretHo=Or.value,X.info.lossRate=kr.value,X.info.playTime=Ar.value,X.info.explorer=jr.value,X.info.recommendedSkill=Mr.value,Yc(),Xc(),Zc(),$(!1),bi(`new`),ys();var Bl=cl()?ul():Promise.resolve().then(()=>(Q(),!0));window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{Bl.then(e=>{e||Q()}).finally(()=>{document.body.dataset.editorReady=`true`})})}),bl({preview:pi,renderPreview:el,syncPreviewOutlineToggle:Jc,schedulePreviewCharacterSkillWrapSync:zc});function Vl(){try{window.sessionStorage.setItem(`pilemicon-home-auth-handoff`,String(Date.now()))}catch{}}function Hl(){try{window.sessionStorage.setItem(`pilemicon-library-auth-handoff`,String(Date.now()))}catch{}}function Ul({accountLink:e,memberMenuButton:t,saveCloudButton:n,exportPdfButton:r}){e&&(e.href=`login.html`,e.textContent=`ログイン`),t&&(t.hidden=!0),n&&(n.hidden=!0),r&&(r.hidden=!0)}function Wl({accountLink:e,memberMenuButton:t,saveCloudButton:n,exportPdfButton:r,displayName:i=``}){e&&(e.href=`library.html`,e.textContent=`マイページ`),i&&t&&(t.textContent=`${i}さん`,t.hidden=!1),n&&(n.hidden=!1),r&&(r.hidden=!1)}async function Gl(e,t){let{data:n,error:r}=await f();r||!n?.display_name||(d(e.id,n.display_name),Wl({...t,displayName:n.display_name}))}async function Kl(){if(!i){r(!1),ce(!1);return}let e=document.getElementById(`editorAccountLink`),t=document.getElementById(`editorMemberMenuButton`),n={accountLink:e,memberMenuButton:t,saveCloudButton:document.getElementById(`saveCloudButton`),exportPdfButton:document.getElementById(`exportPdfButton`)},{user:o}=await a();if(!o){r(!1),ce(!1),Ul(n);return}r(!0),ce(!0);let s=u(o.id);Wl({...n,displayName:s}),Gl(o,n),p({user:o,trigger:t,onProfileSaved:e=>Wl({...n,displayName:e}),onSignedOut:()=>{r(!1),ce(!1),Ul(n)}}),e?.addEventListener(`click`,Hl),document.querySelectorAll(`a[href="home.html"]`).forEach(e=>{e.addEventListener(`click`,Vl)})}var ql=new Set([`edition`,`secretHo`]),Jl=new Set([`explorer`,`recommendedSkill`]);function Yl(e,t,n){let r=e.createElement(`div`);r.className=`scenario-info-adaptive-field`;let i=e.createElement(`dt`),a=e.createElement(`dd`);return a.className=`scenario-info-adaptive-value`,i.textContent=t,a.textContent=n,r.append(i,a),{field:r,definition:a}}function Xl(e){if(!e)return;let t=e.ownerDocument,n,r=()=>{},i=new ResizeObserver(()=>r());function a(){let a=e.querySelector(`:scope > .scenario-info-table`);if(a===n||(n=a,i.disconnect(),r=()=>{},!n))return;let o=t.createElement(`div`);o.className=`scenario-info-adaptive`;let s=t.createElement(`dl`);s.className=`scenario-info-adaptive-grid`;let c=t.createElement(`dl`);c.className=`scenario-info-adaptive-grid scenario-info-adaptive-probes`,c.setAttribute(`aria-hidden`,`true`);let l=new Map([...n.querySelectorAll(`[data-scenario-info-key]`)].map(e=>[e.dataset.scenarioInfoKey,e.nextElementSibling?.textContent||``])),u=Vt.flat().map(([e,n])=>{let r=l.get(e)||``,i=!r.trim(),a=Yl(t,n,i?``:r);a.field.toggleAttribute(`data-empty`,i);let o=Jl.has(e),s=null;if(!i&&!o&&!ql.has(e)){let e=Yl(t,n,r);s=e.definition,c.append(e.field)}return{field:a.field,empty:i,alwaysWide:o,probe:s}});if(u.every(({empty:e})=>e))return;o.append(s,c),s.append(...u.map(({field:e})=>e)),o.setAttribute(`data-layout-ready`,``),n.append(o);let d=0,f=``;r=(e=!1)=>{let{width:t}=c.getBoundingClientRect();if(t||(d=0),!t||!e&&t===d)return;d=t;let n=u.map(({alwaysWide:e,probe:t})=>{if(!t)return e;let n=parseFloat(getComputedStyle(t).lineHeight);return t.getBoundingClientRect().height>n*2+1}),r=n.join(`,`);r!==f&&(f=r,u.forEach(({field:e},t)=>{e.classList.toggle(`is-wide`,n[t])}))},i.observe(o),r()}new MutationObserver(a).observe(e,{childList:!0}),t.fonts?.addEventListener(`loadingdone`,()=>r(!0)),a()}if(ae(document),Kl(),document.documentElement.hasAttribute(`data-native-sticker`)){Xl(document.getElementById(`preview`));let e=document.getElementById(`editorScrollFrame`);Ne(async()=>{let{trackDesignHeadings:e}=await import(`./editor-design-heading-bhqIT92e.js`);return{trackDesignHeadings:e}},[],import.meta.url).then(({trackDesignHeadings:t})=>{t(e)}),Ne(async()=>{let{installSelects:e}=await import(`./select-inputs-085JYtHd.js`);return{installSelects:e}},[],import.meta.url).then(({installSelects:e})=>{e(document,{nativeOnly:!0})})}var Zl=`pilemicon.palette-study.skin`,Ql=document.documentElement,$l=document.getElementById(`paletteStudyControl`),eu=document.getElementById(`paletteStudyButton`),tu=document.getElementById(`paletteStudyPanel`);if($l&&eu&&tu){let e=[...tu.querySelectorAll(`input[name="palette-study"]`)],t=e.find(e=>e.value===Ql.dataset.eventSkin)??e.find(e=>e.value===`sticker-canva54`);t&&(t.checked=!0);function n({restoreFocus:e=!1}={}){tu.hidden=!0,eu.setAttribute(`aria-expanded`,`false`),e&&eu.focus({preventScroll:!0})}eu.addEventListener(`click`,()=>{if(!tu.hidden){n();return}let e=eu.getBoundingClientRect().bottom+8;$l.style.setProperty(`--palette-study-top`,`${Math.round(e)}px`),tu.hidden=!1,eu.setAttribute(`aria-expanded`,`true`),tu.querySelector(`input:checked`)?.focus({preventScroll:!0})}),tu.addEventListener(`change`,t=>{if(!(!e.includes(t.target)||!t.target.checked)){Ql.dataset.eventSkin=t.target.value;try{localStorage.setItem(Zl,t.target.value)}catch{}}}),$l.addEventListener(`keydown`,e=>{e.key!==`Escape`||tu.hidden||(e.preventDefault(),n({restoreFocus:!0}))}),document.addEventListener(`pointerdown`,e=>{!tu.hidden&&!$l.contains(e.target)&&n()}),$l.addEventListener(`focusout`,e=>{!tu.hidden&&e.relatedTarget&&!$l.contains(e.relatedTarget)&&n()}),window.addEventListener(`resize`,()=>n()),window.addEventListener(`scroll`,()=>n(),{passive:!0})}export{H as n,U as t};