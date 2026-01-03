(window.webpackJsonp=window.webpackJsonp||[]).push([[4],{
483:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
var o=function(e,t,n){
return t&&i(e.prototype,t),n&&i(e,n),e
}
;
function i(e,t){
for(var n=0;
n<t.length;
n++){
var o=t[n];
o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,r=n(57),s=d(n(58)),a=d(n(148)),c=d(n(51));
function d(e){
return e&&e.__esModule?e:{
default:e
}

}
var u=function(e,t,n,o){
var i,r=arguments.length,s=r<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var a=e.length-1;
0<=a;
a--)(i=e[a])&&(s=(r<3?i(s):3<r?i(t,n,s):i(t,n))||s);
return 3<r&&s&&Object.defineProperty(t,n,s),s
}
,p=(n(520),function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(h,r.Vue),o(h,[{
key:"onListChanged",value:function(){
0<this.list.length?this.chooseThisItem(this.list[0]):this.chooseThisItem({

}
)
}

}
,{
key:"created",value:function(){
this.tipStringLocal=this.tipString,this.tipStringDefault=this.tipString
}

}
,{
key:"mounted",value:function(){
this.renderTreeView(),this.handleCloseItems()
}

}
,{
key:"updated",value:function(){
this.handleTreeview()
}

}
,{
key:"handleCloseItems",value:function(){
var n=this;
(0,c.default)("body").delegate(".el-dialog.el-dialog--center","click",function(e){
var t=(0,c.default)(e.target);
if(t.hasClass("jq-comunity-e-choose-item")||t.hasClass("jq-comunity-e-choose-item-tip")||t.hasClass("icon"))return!1;
n.closeItems()
}
)
}

}
,{
key:"renderTreeView",value:function(){
"treeview"===this.type&&(this.$tree=(0,c.default)("#treeview"),this.$tree.treeview({
levels:1,data:this.list,selectedColor:"#4184E1",selectedBackColor:"#EFF6FF"
}
))
}

}
,{
key:"handleTreeview",value:function(){
if("treeview"===this.type){
var e=(0,c.default)(".list-group-item.node-treeview"),o=this;
this.$tree.delegate(e,"click",function(e){
var t=parseInt(e.target.dataset.nodeid),n=o.$tree.treeview("getSelected")[0];
o.$tree.treeview("toggleNodeExpanded",[t,{
silent:!0
}
]),void 0===n||n.nodes||(n.name=o.getPath(n),o.chooseThisItem(n))
}
)
}

}

}
,{
key:"getPath",value:function(e){
var t="",n=e.text;
return null!=e.parentId&&(t=this.$tree.treeview("getNode",e.parentId),n=this.getPath(t)+"/"+n),n
}

}
,{
key:"showItems",value:function(){
this.$emit("close"),this.selectVisible=!this.selectVisible
}

}
,{
key:"chooseThisItem",value:function(e){
e.name?(this.selectVisible=!1,this.tipStringLocal=e.name,this.chooseItemChecked=!0):this.initItems(),this.$emit("watchChild",e)
}

}
,{
key:"setValue",value:function(t){
var e=this.list.find(function(e){
return e.value===t
}
);
this.chooseThisItem(e||{

}
)
}

}
,{
key:"closeItems",value:function(){
this.selectVisible=!1
}

}
,{
key:"initItems",value:function(){
this.chooseItemChecked=!1,this.tipStringLocal=this.tipStringDefault
}

}
]),h);
function h(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,h);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(h.__proto__||Object.getPrototypeOf(h)).apply(this,arguments));
return e.selectVisible=!1,e.tipStringLocal="",e.tipStringDefault="",e.chooseItemChecked=!1,e
}
u([(0,r.Watch)("list")],p.prototype,"onListChanged",null),u([(0,r.Prop)({
default:[]
}
)],p.prototype,"list",void 0),u([(0,r.Prop)({
default:""
}
)],p.prototype,"tipString",void 0),u([(0,r.Prop)({
default:function(){

}

}
)],p.prototype,"chosedTest",void 0),u([(0,r.Prop)({
default:""
}
)],p.prototype,"type",void 0),p=u([(0,r.Component)({
template:n(521),components:Object.assign({

}
,s.default,{
IconComponent:a.default
}
)
}
)],p),t.default=p
}
,495:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
var o=function(e,t,n){
return t&&i(e.prototype,t),n&&i(e,n),e
}
;
function i(e,t){
for(var n=0;
n<t.length;
n++){
var o=t[n];
o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,r=n(57),s=p(n(603)),a=p(n(605)),c=p(n(607)),d=p(n(463)),u=p(n(609));
function p(e){
return e&&e.__esModule?e:{
default:e
}

}
var h=function(e,t,n,o){
var i,r=arguments.length,s=r<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var a=e.length-1;
0<=a;
a--)(i=e[a])&&(s=(r<3?i(s):3<r?i(t,n,s):i(t,n))||s);
return 3<r&&s&&Object.defineProperty(t,n,s),s
}
,f=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(y,r.Vue),o(y,[{
key:"getOutput",value:function(){
return this.$store.getters.articleMd
}

}
,{
key:"setData",value:function(e){
this.$refs.inputComponent.setData(e)
}

}
,{
key:"created",value:function(){
this.$store=u.default
}

}
,{
key:"editorChange",value:function(){
this.$emit("change-callback")
}

}
,{
key:"showInsertImgDialog",value:function(){
this.insertImgDialogVisible=!0
}

}
,{
key:"showInsertVideoDialog",value:function(){
this.insertVideoDialogVisible=!0
}

}
,{
key:"handleClose",value:function(){
this.insertImgDialogVisible=!1,this.insertVideoDialogVisible=!1,this.fileList=[],this.uploadedMediaUrl="",this.uploadErrorMsg=""
}

}
,{
key:"ensureInsertImg",value:function(e){
if(this.uploadedMediaUrl){
var t="!["+e+"]("+this.uploadedMediaUrl+") ";
this.$refs.navBarComponent.insert(t),this.editorChange(),this.uploadedMediaUrl=""
}
this.uploadErrorMsg="",this.insertImgDialogVisible=!1,this.insertVideoDialogVisible=!1,this.fileList=[]
}

}
,{
key:"handleRemove",value:function(e,t){
this.uploadedMediaUrl=""
}

}
,{
key:"handlePreview",value:function(e){

}

}
,{
key:"beforeRemove",value:function(e,t){

}

}
,{
key:"uploadSuccess",value:function(e,t,n){
e.msg?(this.uploadErrorMsg=e.msg,this.fileList=[]):(this.uploadErrorMsg="",this.uploadedMediaUrl=e.data&&e.data.fileUrl||e.url)
}

}
,{
key:"uploadFail",value:function(e,t,n){

}

}
]),y);
function y(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,y);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(y.__proto__||Object.getPrototypeOf(y)).apply(this,arguments));
return e.insertImgDialogVisible=!1,e.insertVideoDialogVisible=!1,e.fileList=[],e.uploadedMediaUrl="",e.uploadErrorMsg="",e
}
h([(0,r.Prop)({
default:!0
}
)],f.prototype,"showOutput",void 0),h([(0,r.Prop)({
default:""
}
)],f.prototype,"placeholder",void 0),f=h([(0,r.Component)({
template:n(610),components:{
NavBarComponent:c.default,InputComponent:a.default,OutputComponent:s.default,ButtonComponent:d.default
}

}
)],f),t.default=f
}
,517:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
var o=function(e,t,n){
return t&&i(e.prototype,t),n&&i(e,n),e
}
;
function i(e,t){
for(var n=0;
n<t.length;
n++){
var o=t[n];
o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)
}

}
var r,l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,s=n(57),a=n(58),c=(r=a)&&r.__esModule?r:{
default:r
}
;
var d=function(e,t,n,o){
var i,r=arguments.length,s=r<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var a=e.length-1;
0<=a;
a--)(i=e[a])&&(s=(r<3?i(s):3<r?i(t,n,s):i(t,n))||s);
return 3<r&&s&&Object.defineProperty(t,n,s),s
}
,u=n(601),p=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(h,s.Vue),o(h,[{
key:"onMembersChanged",value:function(){
this.handleInput(!0)
}

}
,{
key:"onValueChanged",value:function(e,t){
this.bindsValue&&this.handleValueUpdate(e)
}

}
,{
key:"mounted",value:function(){
this.bindsValue&&this.handleValueUpdate(this.value)
}

}
,{
key:"getAtAndIndex",value:function(t,e){
return e.map(function(e){
return{
at:e,index:t.lastIndexOf(e)
}

}
).reduce(function(e,t){
return e.index>t.index?e:t
}
)
}

}
,{
key:"isCur",value:function(e){
return e===this.atwho.cur
}

}
,{
key:"handleValueUpdate",value:function(e){
var t=this.$el.querySelector("textarea");
e!==t.value&&(t.value=e)
}

}
,{
key:"handleItemHover",value:function(e){
this.hoverSelect&&this.selectByMouse(e)
}

}
,{
key:"handleItemClick",value:function(e){
this.selectByMouse(e),this.insertItem()
}

}
,{
key:"handleKeyDown",value:function(e){
var t=this;
if(this.atwho){
if(38===e.keyCode||40===e.keyCode)return void(e.metaKey||e.ctrlKey||(e.preventDefault(),e.stopPropagation(),this.selectByKeyboard(e)));
if(13===e.keyCode)return this.insertItem(),e.preventDefault(),void e.stopPropagation();
if(27===e.keyCode)return void this.closePanel()
}
(48<=e.keyCode&&e.keyCode<=90||8===e.keyCode)&&setTimeout(function(){
t.handleInput("")
}
,50),e.keyCode,13===e.keyCode&&this.$emit("enterSend",e)
}

}
,{
key:"handleInput",value:function(e){
var t=this.$el.querySelector("textarea");
this.$emit("input",t.value);
var n=t.value.slice(0,t.selectionEnd);
if(n){
var o=this.atItems,i=(this.avoidEmail,!0),r=this.getAtAndIndex(n,o),s=r.at,a=r.index;
a<0&&(i=!1),n[a-1];
var l=n.slice(a+s.length,n.length);
if(""==l)return void this.closePanel();
if(/^\s/.test(l)&&(i=!1),i){
e||this.$emit("at",l),e&&-1<a&&this.$emit("getAliaList",l);
var c=this.members.filter(function(e){
return-1<e.toString().indexOf(l)
}
);
c.length?this.openPanel(c,l,a,s):this.closePanel()
}
else this.closePanel()
}
else this.closePanel()
}

}
,{
key:"closePanel",value:function(){
this.atwho&&(this.atwho=null)
}

}
,{
key:"openPanel",value:function(o,i,r,s){
function e(){
var e=a.$el.querySelector("textarea"),t=r+s.length,n=u(e,t);
a.atwho={
chunk:i,offset:r,list:o,atEnd:t,x:n.left,y:n.top-4,cur:0
}

}
var a=this;
this.atwho?e():setTimeout(e,10)
}

}
,{
key:"selectByMouse",value:function(e){
var t=+function(e,t){
do{
if(t(e))return e
}
while(e=e&&e.parentNode)
}
(e.target,function(e){
return e.getAttribute("data-index")
}
).getAttribute("data-index");
this.atwho=Object.assign({

}
,this.atwho,{
cur:t
}
)
}

}
,{
key:"selectByKeyboard",value:function(e){
var t=38===e.keyCode?-1:1,n=this.atwho,o=n.cur,i=n.list,r=this.loop?(o+t+i.length)%i.length:Math.max(0,Math.min(o+t,i.length-1));
this.atwho=Object.assign({

}
,this.atwho,{
cur:r
}
)
}

}
,{
key:"insertText",value:function(e,t){
var n=t.selectionStart,o=t.selectionEnd;
t.value=t.value.slice(0,n)+e+t.value.slice(o);
var i=n+e.length;
t.selectionStart=i,t.selectionEnd=i
}

}
,{
key:"insertItem",value:function(){
var e=this.atwho,t=(e.chunk,e.offset,e.list),n=e.cur,o=e.atEnd,i=this.suffix,r=this.atItems,s=this.$el.querySelector("textarea"),a=s.value.slice(0,o),l=this.getAtAndIndex(a,r),c=l.at,d=l.index+c.length;
s.selectionStart=d,s.focus();
var u=t[n],p=""+u+i;
this.insertText(p,s),this.$emit("insert",u),this.handleInput("")
}

}
,{
key:"style",get:function(){
if(this.atwho){
var e=this.atwho,t=(e.list,e.cur,e.x),n=e.y,o=this.$refs.wrap,i=this.$el.querySelector("textarea");
if(o)return{
left:t+i.offsetLeft-i.scrollLeft+"px",top:n+i.offsetTop-i.scrollTop+25+"px"
}

}
return null
}

}
]),h);
function h(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,h);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(h.__proto__||Object.getPrototypeOf(h)).apply(this,arguments));
return e.atItems=["@"],e.bindsValue=null!=e.value,e.atwho="",e.getCursorPosition=function(e){
var t=0,n=e.ownerDocument||e.document,o=n.defaultView||n.parentWindow;
if(0<o.getSelection().rangeCount){
var i=o.getSelection().getRangeAt(0),r=i.cloneRange();
r.selectNodeContents(e),r.setEnd(i.endContainer,i.endOffset),t=r.toString().length
}
return t
}
,e.setCursorPosition=function(e,t){
var n=document.createRange();
n.setStart(e.firstChild,t),n.setEnd(e.firstChild,t);
var o=window.getSelection();
o.removeAllRanges(),o.addRange(n)
}
,e
}
d([(0,s.Prop)({
default:""
}
)],p.prototype,"value",void 0),d([(0,s.Prop)({
default:" "
}
)],p.prototype,"suffix",void 0),d([(0,s.Prop)({
default:!0
}
)],p.prototype,"loop",void 0),d([(0,s.Prop)({
default:!0
}
)],p.prototype,"avoidEmail",void 0),d([(0,s.Prop)({
default:!0
}
)],p.prototype,"hoverSelect",void 0),d([(0,s.Prop)({
default:[]
}
)],p.prototype,"members",void 0),d([(0,s.Prop)({
default:""
}
)],p.prototype,"nameKey",void 0),d([(0,s.Watch)("members")],p.prototype,"onMembersChanged",null),d([(0,s.Watch)("value")],p.prototype,"onValueChanged",null),p=d([(0,s.Component)({
template:n(602),components:Object.assign({

}
,c.default)
}
)],p),t.default=p
}
,520:function(e,t,n){
"use strict";
!function(a,t,e,r){
var i="treeview",s={

}
;
s.settings={
injectStyle:!0,levels:2,expandIcon:"glyphicon glyphicon-plus",collapseIcon:"glyphicon glyphicon-minus",emptyIcon:"glyphicon",nodeIcon:"",selectedIcon:"",checkedIcon:"glyphicon glyphicon-check",uncheckedIcon:"glyphicon glyphicon-unchecked",color:r,backColor:r,borderColor:r,onhoverColor:"#F5F5F5",selectedColor:"#FFFFFF",selectedBackColor:"#428bca",searchResultColor:"#D9534F",searchResultBackColor:r,enableLinks:!1,highlightSelected:!0,highlightSearchResults:!0,showBorder:!0,showIcon:!0,showCheckbox:!1,showTags:!1,multiSelect:!1,onNodeChecked:r,onNodeCollapsed:r,onNodeDisabled:r,onNodeEnabled:r,onNodeExpanded:r,onNodeSelected:r,onNodeUnchecked:r,onNodeUnselected:r,onSearchComplete:r,onSearchCleared:r
}
,s.options={
silent:!1,ignoreChildren:!1
}
,s.searchOptions={
ignoreCase:!0,exactMatch:!1,revealResults:!0
}
;
function l(e,t){
return this.$element=a(e),this.elementId=e.id,this.styleId=this.elementId+"-style",this.init(t),{
options:this.options,init:a.proxy(this.init,this),remove:a.proxy(this.remove,this),getNode:a.proxy(this.getNode,this),getParent:a.proxy(this.getParent,this),getSiblings:a.proxy(this.getSiblings,this),getSelected:a.proxy(this.getSelected,this),getUnselected:a.proxy(this.getUnselected,this),getExpanded:a.proxy(this.getExpanded,this),getCollapsed:a.proxy(this.getCollapsed,this),getChecked:a.proxy(this.getChecked,this),getUnchecked:a.proxy(this.getUnchecked,this),getDisabled:a.proxy(this.getDisabled,this),getEnabled:a.proxy(this.getEnabled,this),selectNode:a.proxy(this.selectNode,this),unselectNode:a.proxy(this.unselectNode,this),toggleNodeSelected:a.proxy(this.toggleNodeSelected,this),collapseAll:a.proxy(this.collapseAll,this),collapseNode:a.proxy(this.collapseNode,this),expandAll:a.proxy(this.expandAll,this),expandNode:a.proxy(this.expandNode,this),toggleNodeExpanded:a.proxy(this.toggleNodeExpanded,this),revealNode:a.proxy(this.revealNode,this),checkAll:a.proxy(this.checkAll,this),checkNode:a.proxy(this.checkNode,this),uncheckAll:a.proxy(this.uncheckAll,this),uncheckNode:a.proxy(this.uncheckNode,this),toggleNodeChecked:a.proxy(this.toggleNodeChecked,this),disableAll:a.proxy(this.disableAll,this),disableNode:a.proxy(this.disableNode,this),enableAll:a.proxy(this.enableAll,this),enableNode:a.proxy(this.enableNode,this),toggleNodeDisabled:a.proxy(this.toggleNodeDisabled,this),search:a.proxy(this.search,this),clearSearch:a.proxy(this.clearSearch,this)
}

}
l.prototype.init=function(e){
this.tree=[],this.nodes=[],e.data&&("string"==typeof e.data&&(e.data=a.parseJSON(e.data)),this.tree=a.extend(!0,[],e.data),delete e.data),this.options=a.extend({

}
,s.settings,e),this.destroy(),this.subscribeEvents(),this.setInitialStates({
nodes:this.tree
}
,0),this.render()
}
,l.prototype.remove=function(){
this.destroy(),a.removeData(this,i),a("#"+this.styleId).remove()
}
,l.prototype.destroy=function(){
this.initialized&&(this.$wrapper.remove(),this.$wrapper=null,this.unsubscribeEvents(),this.initialized=!1)
}
,l.prototype.unsubscribeEvents=function(){
this.$element.off("click"),this.$element.off("nodeChecked"),this.$element.off("nodeCollapsed"),this.$element.off("nodeDisabled"),this.$element.off("nodeEnabled"),this.$element.off("nodeExpanded"),this.$element.off("nodeSelected"),this.$element.off("nodeUnchecked"),this.$element.off("nodeUnselected"),this.$element.off("searchComplete"),this.$element.off("searchCleared")
}
,l.prototype.subscribeEvents=function(){
this.unsubscribeEvents(),this.$element.on("click",a.proxy(this.clickHandler,this)),"function"==typeof this.options.onNodeChecked&&this.$element.on("nodeChecked",this.options.onNodeChecked),"function"==typeof this.options.onNodeCollapsed&&this.$element.on("nodeCollapsed",this.options.onNodeCollapsed),"function"==typeof this.options.onNodeDisabled&&this.$element.on("nodeDisabled",this.options.onNodeDisabled),"function"==typeof this.options.onNodeEnabled&&this.$element.on("nodeEnabled",this.options.onNodeEnabled),"function"==typeof this.options.onNodeExpanded&&this.$element.on("nodeExpanded",this.options.onNodeExpanded),"function"==typeof this.options.onNodeSelected&&this.$element.on("nodeSelected",this.options.onNodeSelected),"function"==typeof this.options.onNodeUnchecked&&this.$element.on("nodeUnchecked",this.options.onNodeUnchecked),"function"==typeof this.options.onNodeUnselected&&this.$element.on("nodeUnselected",this.options.onNodeUnselected),"function"==typeof this.options.onSearchComplete&&this.$element.on("searchComplete",this.options.onSearchComplete),"function"==typeof this.options.onSearchCleared&&this.$element.on("searchCleared",this.options.onSearchCleared)
}
,l.prototype.setInitialStates=function(e,n){
if(e.nodes){
n+=1;
var o=e,i=this;
a.each(e.nodes,function(e,t){
t.nodeId=i.nodes.length,t.parentId=o.nodeId,t.hasOwnProperty("selectable")||(t.selectable=!0),t.state=t.state||{

}
,t.state.hasOwnProperty("checked")||(t.state.checked=!1),t.state.hasOwnProperty("disabled")||(t.state.disabled=!1),t.state.hasOwnProperty("expanded")||(!t.state.disabled&&n<i.options.levels&&t.nodes&&0<t.nodes.length?t.state.expanded=!0:t.state.expanded=!1),t.state.hasOwnProperty("selected")||(t.state.selected=!1),i.nodes.push(t),t.nodes&&i.setInitialStates(t,n)
}
)
}

}
,l.prototype.clickHandler=function(e){
this.options.enableLinks||e.preventDefault();
var t=a(e.target),n=this.findNode(t);
if(n&&!n.state.disabled){
var o=t.attr("class")?t.attr("class").split(" "):[];
-1!==o.indexOf("expand-icon")?this.toggleExpandedState(n,s.options):-1!==o.indexOf("check-icon")?this.toggleCheckedState(n,s.options):n.selectable?this.toggleSelectedState(n,s.options):this.toggleExpandedState(n,s.options),this.render()
}

}
,l.prototype.findNode=function(e){
var t=e.closest("li.list-group-item").attr("data-nodeid");
return this.nodes[t]
}
,l.prototype.toggleExpandedState=function(e,t){
e&&this.setExpandedState(e,!e.state.expanded,t)
}
,l.prototype.setExpandedState=function(e,t,n){
t!==e.state.expanded&&(t&&e.nodes?(e.state.expanded=!0,n.silent||this.$element.trigger("nodeExpanded",a.extend(!0,{

}
,e))):t||(e.state.expanded=!1,n.silent||this.$element.trigger("nodeCollapsed",a.extend(!0,{

}
,e)),e.nodes&&!n.ignoreChildren&&a.each(e.nodes,a.proxy(function(e,t){
this.setExpandedState(t,!1,n)
}
,this))))
}
,l.prototype.toggleSelectedState=function(e,t){
e&&this.setSelectedState(e,!e.state.selected,t)
}
,l.prototype.setSelectedState=function(e,t,n){
t!==e.state.selected&&(t?(this.options.multiSelect||a.each(this.findNodes("true","g","state.selected"),a.proxy(function(e,t){
this.setSelectedState(t,!1,n)
}
,this)),e.state.selected=!0,n.silent||this.$element.trigger("nodeSelected",a.extend(!0,{

}
,e))):(e.state.selected=!1,n.silent||this.$element.trigger("nodeUnselected",a.extend(!0,{

}
,e))))
}
,l.prototype.toggleCheckedState=function(e,t){
e&&this.setCheckedState(e,!e.state.checked,t)
}
,l.prototype.setCheckedState=function(e,t,n){
t!==e.state.checked&&(t?(e.state.checked=!0,n.silent||this.$element.trigger("nodeChecked",a.extend(!0,{

}
,e))):(e.state.checked=!1,n.silent||this.$element.trigger("nodeUnchecked",a.extend(!0,{

}
,e))))
}
,l.prototype.setDisabledState=function(e,t,n){
t!==e.state.disabled&&(t?(e.state.disabled=!0,this.setExpandedState(e,!1,n),this.setSelectedState(e,!1,n),this.setCheckedState(e,!1,n),n.silent||this.$element.trigger("nodeDisabled",a.extend(!0,{

}
,e))):(e.state.disabled=!1,n.silent||this.$element.trigger("nodeEnabled",a.extend(!0,{

}
,e))))
}
,l.prototype.render=function(){
this.initialized||(this.$element.addClass(i),this.$wrapper=a(this.template.list),this.injectStyle(),this.initialized=!0),this.$element.empty().append(this.$wrapper.empty()),this.buildTree(this.tree,0)
}
,l.prototype.buildTree=function(e,r){
if(e){
r+=1;
var s=this;
a.each(e,function(e,t){
for(var n=a(s.template.item).addClass("node-"+s.elementId).addClass(t.state.checked?"node-checked":"").addClass(t.state.disabled?"node-disabled":"").addClass(t.state.selected?"node-selected":"").addClass(t.searchResult?"search-result":"").attr("data-nodeid",t.nodeId).attr("style",s.buildStyleOverride(t)),o=0;
o<r-1;
o++)n.append(s.template.indent);
var i=[];
t.nodes?(i.push("expand-icon"),i.push(t.state.expanded?s.options.collapseIcon:s.options.expandIcon)):i.push(s.options.emptyIcon),n.append(a(s.template.icon).addClass(i.join(" "))),s.options.showIcon&&((i=["node-icon"]).push(t.icon||s.options.nodeIcon),t.state.selected&&(i.pop(),i.push(t.selectedIcon||s.options.selectedIcon||t.icon||s.options.nodeIcon)),n.append(a(s.template.icon).addClass(i.join(" "))));
s.options.showCheckbox&&((i=["check-icon"]).push(t.state.checked?s.options.checkedIcon:s.options.uncheckedIcon),n.append(a(s.template.icon).addClass(i.join(" "))));
return n.append(s.options.enableLinks?a(s.template.link).attr("href",t.href).append(t.text):t.text),s.options.showTags&&t.tags&&a.each(t.tags,function(e,t){
n.append(a(s.template.badge).append(t))
}
),s.$wrapper.append(n),t.nodes&&t.state.expanded&&!t.state.disabled?s.buildTree(t.nodes,r):void 0
}
)
}

}
,l.prototype.buildStyleOverride=function(e){
if(e.state.disabled)return"";
var t=e.color,n=e.backColor;
return this.options.highlightSelected&&e.state.selected&&(this.options.selectedColor&&(t=this.options.selectedColor),this.options.selectedBackColor&&(n=this.options.selectedBackColor)),this.options.highlightSearchResults&&e.searchResult&&!e.state.disabled&&(this.options.searchResultColor&&(t=this.options.searchResultColor),this.options.searchResultBackColor&&(n=this.options.searchResultBackColor)),"color:"+t+";
background-color:"+n+";
"
}
,l.prototype.injectStyle=function(){
this.options.injectStyle&&!e.getElementById(this.styleId)&&a('<style type="text/css" id="'+this.styleId+'"> '+this.buildStyle()+" </style>").appendTo("head")
}
,l.prototype.buildStyle=function(){
var e=".node-"+this.elementId+"{
";
return this.options.color&&(e+="color:"+this.options.color+";
"),this.options.backColor&&(e+="background-color:"+this.options.backColor+";
"),this.options.showBorder?this.options.borderColor&&(e+="border:1px solid "+this.options.borderColor+";
"):e+="border:none;
",e+="
}
",this.options.onhoverColor&&(e+=".node-"+this.elementId+":not(.node-disabled):hover{
background-color:"+this.options.onhoverColor+";

}
"),this.css+e
}
,l.prototype.template={
list:'<ul class="list-group"></ul>',item:'<li class="list-group-item"></li>',indent:'<span class="indent"></span>',icon:'<span class="icon"></span>',link:'<a href="#" style="color:inherit;
"></a>',badge:'<span class="badge"></span>'
}
,l.prototype.css=".treeview .list-group-item{
cursor:pointer
}
.treeview span.indent{
margin-left:10px;
margin-right:10px
}
.treeview span.icon{
width:12px;
margin-right:5px
}
.treeview .node-disabled{
color:silver;
cursor:not-allowed
}
",l.prototype.getNode=function(e){
return this.nodes[e]
}
,l.prototype.getParent=function(e){
var t=this.identifyNode(e);
return this.nodes[t.parentId]
}
,l.prototype.getSiblings=function(e){
var t=this.identifyNode(e),n=this.getParent(t);
return(n?n.nodes:this.tree).filter(function(e){
return e.nodeId!==t.nodeId
}
)
}
,l.prototype.getSelected=function(){
return this.findNodes("true","g","state.selected")
}
,l.prototype.getUnselected=function(){
return this.findNodes("false","g","state.selected")
}
,l.prototype.getExpanded=function(){
return this.findNodes("true","g","state.expanded")
}
,l.prototype.getCollapsed=function(){
return this.findNodes("false","g","state.expanded")
}
,l.prototype.getChecked=function(){
return this.findNodes("true","g","state.checked")
}
,l.prototype.getUnchecked=function(){
return this.findNodes("false","g","state.checked")
}
,l.prototype.getDisabled=function(){
return this.findNodes("true","g","state.disabled")
}
,l.prototype.getEnabled=function(){
return this.findNodes("false","g","state.disabled")
}
,l.prototype.selectNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setSelectedState(e,!0,t)
}
,this)),this.render()
}
,l.prototype.unselectNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setSelectedState(e,!1,t)
}
,this)),this.render()
}
,l.prototype.toggleNodeSelected=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.toggleSelectedState(e,t)
}
,this)),this.render()
}
,l.prototype.collapseAll=function(e){
var t=this.findNodes("true","g","state.expanded");
this.forEachIdentifier(t,e,a.proxy(function(e,t){
this.setExpandedState(e,!1,t)
}
,this)),this.render()
}
,l.prototype.collapseNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setExpandedState(e,!1,t)
}
,this)),this.render()
}
,l.prototype.expandAll=function(e){
if((e=a.extend({

}
,s.options,e))&&e.levels)this.expandLevels(this.tree,e.levels,e);
else{
var t=this.findNodes("false","g","state.expanded");
this.forEachIdentifier(t,e,a.proxy(function(e,t){
this.setExpandedState(e,!0,t)
}
,this))
}
this.render()
}
,l.prototype.expandNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setExpandedState(e,!0,t),e.nodes&&t&&t.levels&&this.expandLevels(e.nodes,t.levels-1,t)
}
,this)),this.render()
}
,l.prototype.expandLevels=function(e,n,o){
o=a.extend({

}
,s.options,o),a.each(e,a.proxy(function(e,t){
this.setExpandedState(t,0<n,o),t.nodes&&this.expandLevels(t.nodes,n-1,o)
}
,this))
}
,l.prototype.revealNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
for(var n=this.getParent(e);
n;
)this.setExpandedState(n,!0,t),n=this.getParent(n)
}
,this)),this.render()
}
,l.prototype.toggleNodeExpanded=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.toggleExpandedState(e,t)
}
,this)),this.render()
}
,l.prototype.checkAll=function(e){
var t=this.findNodes("false","g","state.checked");
this.forEachIdentifier(t,e,a.proxy(function(e,t){
this.setCheckedState(e,!0,t)
}
,this)),this.render()
}
,l.prototype.checkNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setCheckedState(e,!0,t)
}
,this)),this.render()
}
,l.prototype.uncheckAll=function(e){
var t=this.findNodes("true","g","state.checked");
this.forEachIdentifier(t,e,a.proxy(function(e,t){
this.setCheckedState(e,!1,t)
}
,this)),this.render()
}
,l.prototype.uncheckNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setCheckedState(e,!1,t)
}
,this)),this.render()
}
,l.prototype.toggleNodeChecked=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.toggleCheckedState(e,t)
}
,this)),this.render()
}
,l.prototype.disableAll=function(e){
var t=this.findNodes("false","g","state.disabled");
this.forEachIdentifier(t,e,a.proxy(function(e,t){
this.setDisabledState(e,!0,t)
}
,this)),this.render()
}
,l.prototype.disableNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setDisabledState(e,!0,t)
}
,this)),this.render()
}
,l.prototype.enableAll=function(e){
var t=this.findNodes("true","g","state.disabled");
this.forEachIdentifier(t,e,a.proxy(function(e,t){
this.setDisabledState(e,!1,t)
}
,this)),this.render()
}
,l.prototype.enableNode=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setDisabledState(e,!1,t)
}
,this)),this.render()
}
,l.prototype.toggleNodeDisabled=function(e,t){
this.forEachIdentifier(e,t,a.proxy(function(e,t){
this.setDisabledState(e,!e.state.disabled,t)
}
,this)),this.render()
}
,l.prototype.forEachIdentifier=function(e,n,o){
n=a.extend({

}
,s.options,n),e instanceof Array||(e=[e]),a.each(e,a.proxy(function(e,t){
o(this.identifyNode(t),n)
}
,this))
}
,l.prototype.identifyNode=function(e){
return"number"==typeof e?this.nodes[e]:e
}
,l.prototype.search=function(e,t){
t=a.extend({

}
,s.searchOptions,t),this.clearSearch({
render:!1
}
);
var n=[];
if(e&&0<e.length){
t.exactMatch&&(e="^"+e+"$");
var o="g";
t.ignoreCase&&(o+="i"),n=this.findNodes(e,o),a.each(n,function(e,t){
t.searchResult=!0
}
)
}
return t.revealResults?this.revealNode(n):this.render(),this.$element.trigger("searchComplete",a.extend(!0,{

}
,n)),n
}
,l.prototype.clearSearch=function(e){
e=a.extend({

}
,{
render:!0
}
,e);
var t=a.each(this.findNodes("true","g","searchResult"),function(e,t){
t.searchResult=!1
}
);
e.render&&this.render(),this.$element.trigger("searchCleared",a.extend(!0,{

}
,t))
}
,l.prototype.findNodes=function(n,o,i){
o=o||"g",i=i||"text";
var r=this;
return a.grep(this.nodes,function(e){
var t=r.getNodeValue(e,i);
return"string"==typeof t?t.match(new RegExp(n,o)):void 0
}
)
}
,l.prototype.getNodeValue=function(e,t){
var n=t.indexOf(".");
if(0<n){
var o=e[t.substring(0,n)],i=t.substring(n+1,t.length);
return this.getNodeValue(o,i)
}
return e.hasOwnProperty(t)?e[t].toString():r
}
;
function c(e){
t.console&&t.console.error(e)
}
a.fn[i]=function(t,n){
var o;
return this.each(function(){
var e=a.data(this,i);
"string"==typeof t?e?a.isFunction(e[t])&&"_"!==t.charAt(0)?(n instanceof Array||(n=[n]),o=e[t].apply(e,n)):c("No such method : "+t):c("Not initialized, can not call method : "+t):"boolean"==typeof t?o=e:a.data(this,i,new l(this,a.extend(!0,{

}
,t)))
}
),o||this
}

}
(jQuery,window,document)
}
,521:function(e,t){
e.exports='\n<div class="jq-comunity-e-choose-item-box">\n  <div class="jq-comunity-e-choose-item">\n    <span class="jq-comunity-e-choose-item-tip" :class="{
\'item-checked\': chooseItemChecked
}
" @click="showItems" >{
{
tipStringLocal
}

}
</span>\n    <icon-component size="28" icon="editor-drop-down" style="z-index: 99;
margin-top:4px;
color: #8997AB" @click.native="showItems"></icon-component>\n  </div>\n\n  <ul id="treeview" class="jq-comunity-e-choose-ul"  v-show="selectVisible" v-if="type===\'treeview\'"> </ul>\n\n  <ul class="jq-comunity-e-choose-ul" v-show="selectVisible" v-else>\n    <li v-for="item of list" @click="chooseThisItem(item)" v-if="item.name"> {
{
item.name
}

}
 </li>\n  </ul>\n\n</div>\n'
}
,545:function(e,t,n){
"use strict";
n.r(t);
var o=n(34),i=n(74),r=d("computed",i.mapState),s=d("computed",i.mapGetters),l=d("methods",i.mapActions),c=d("methods",i.mapMutations);
function a(a,e){
function t(s){
return function(e,t){
if("string"==typeof t){
var n=t,o=e;
return s(n,{
namespace:a
}
)(o,n)
}
var i=e,r=function(e,t){
var n={

}
;
return[e,t].forEach(function(t){
Object.keys(t).forEach(function(e){
n[e]=t[e]
}
)
}
),n
}
(t||{

}
,{
namespace:a
}
);
return s(i,r)
}

}
return e?t(e):{
State:t(r),Getter:t(s),Mutation:t(c),Action:t(l)
}

}
function d(s,a){
function i(i,r){
return Object(o.createDecorator)(function(e,t){
e[s]||(e[s]={

}
);
var n,o=((n={

}
)[t]=i,n);
e[s][t]=void 0!==r?a(r,o)[t]:a(o)[t]
}
)
}
return function(e,t){
if("string"!=typeof t)return i(e,function(e){
var t=e&&e.namespace;
return"string"==typeof t?"/"===t[t.length-1]?t:t+"/":void 0
}
(t));
var n=t,o=e;
return i(n,void 0)(o,n)
}

}
n.d(t,"State",function(){
return r
}
),n.d(t,"Getter",function(){
return s
}
),n.d(t,"Action",function(){
return l
}
),n.d(t,"Mutation",function(){
return c
}
),n.d(t,"namespace",function(){
return a
}
)
}
,601:function(e,t,n){
function o(e,t,n){
if(!p)throw new Error("textarea-caret-position#getCaretCoordinates should only be called in a browser");
var o=n&&n.debug||!1;
if(o){
var i=document.querySelector("#input-textarea-caret-position-mirror-div");
i&&i.parentNode.removeChild(i)
}
var r=document.createElement("div");
r.id="input-textarea-caret-position-mirror-div",document.body.appendChild(r);
var s=r.style,a=window.getComputedStyle?window.getComputedStyle(e):e.currentStyle,l="INPUT"===e.nodeName;
s.whiteSpace="pre-wrap",l||(s.wordWrap="break-word"),s.position="absolute",o||(s.visibility="hidden"),u.forEach(function(e){
l&&"lineHeight"===e?s.lineHeight=a.height:s[e]=a[e]
}
),h?e.scrollHeight>parseInt(a.height)&&(s.overflowY="scroll"):s.overflow="hidden",r.textContent=e.value.substring(0,t),l&&(r.textContent=r.textContent.replace(/\s/g," "));
var c=document.createElement("span");
c.textContent=e.value.substring(t)||".",r.appendChild(c);
var d={
top:c.offsetTop+parseInt(a.borderTopWidth),left:c.offsetLeft+parseInt(a.borderLeftWidth),height:parseInt(a.lineHeight)
}
;
return o?c.style.backgroundColor="#aaa":document.body.removeChild(r),d
}
var u,p,h;
u=["direction","boxSizing","width","height","overflowX","overflowY","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderStyle","paddingTop","paddingRight","paddingBottom","paddingLeft","fontStyle","fontVariant","fontWeight","fontStretch","fontSize","fontSizeAdjust","lineHeight","fontFamily","textAlign","textTransform","textIndent","textDecoration","letterSpacing","wordSpacing","tabSize","MozTabSize"],p="undefined"!=typeof window,h=p&&null!=window.mozInnerScreenX,void 0!==e.exports?e.exports=o:p&&(window.getCaretCoordinates=o)
}
,602:function(e,t){
e.exports='<div ref="wrap" class="atwho-wrap" @input="handleInput" @keydown="handleKeyDown">\n\t\t<div v-if="atwho" class="atwho-panel" :style="style">\n\t\t\t<ul class="atwho-view atwho-ul">\n\t\t\t\t<li v-for="(item, index) in atwho.list" class="atwho-li" :key="index" :class="isCur(index) && \'atwho-cur\'" :ref="isCur(index) && \'cur\'" :data-index="index" @mouseenter="handleItemHover" @click="handleItemClick">\n\t\t\t\t\t<span v-text="item"></span>\n\t\t\t\t</li>\n\t\t\t\t\x3c!-- <li>\n\t\t\t\t\t<span>展开更多群成员</span>\n\t\t\t\t\t<img src="data:image/svg+xml;
base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNTQ1NDgyNjY3NzY4IiBjbGFzcz0iaWNvbiIgc3R5bGU9IiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjEwODYiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPjxkZWZzPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+PC9zdHlsZT48L2RlZnM+PHBhdGggZD0iTTMzNi43MzMgMTE5LjY2N2wtNTYuMjc4IDU1LjcyIDMzNC44NTcgMzM3LjE1NC0zMzcuNjczIDMzNC4zMTUgNTUuODAyIDU2LjE4NCAzOTMuOTQ0LTM5MC4wNDB6IiBwLWlkPSIxMDg3Ij48L3BhdGg+PC9zdmc+" />\n\t\t\t\t</li> --\x3e\n\t\t\t</ul>\n\t\t</div>\n\t\t<slot></slot>\n</div>\n'
}
,603:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
var o=function(e,t,n){
return t&&i(e.prototype,t),n&&i(e,n),e
}
;
function i(e,t){
for(var n=0;
n<t.length;
n++){
var o=t[n];
o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,r=n(57),s=d(n(51)),a=d(n(493)),c=n(545);
function d(e){
return e&&e.__esModule?e:{
default:e
}

}
var u=function(e,t,n,o){
var i,r=arguments.length,s=r<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var a=e.length-1;
0<=a;
a--)(i=e[a])&&(s=(r<3?i(s):3<r?i(t,n,s):i(t,n))||s);
return 3<r&&s&&Object.defineProperty(t,n,s),s
}
,p=n(427),h=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(f,r.Vue),o(f,[{
key:"onRipeTxtChanged",value:function(e,t){
var n=this;
this.text=e,this.$emit("change-callback"),setTimeout(function(){
n.renderHtml()
}
,0)
}

}
,{
key:"Unescape",value:function(e){
return e.replace(/&lt;
/g,"< ").replace(/&gt;
/g,">")
}

}
,{
key:"MathJaxDone",value:function(){
var i=this;
(0,s.default)(".outputer-text").each(function(e,t){
var n=(0,s.default)(t).html(),o=(0,a.default)(i.Unescape(n));
i.html=o
}
)
}

}
,{
key:"renderHtml",value:function(){
var o=document.querySelector(".outputer-text"),i=window.MathJax.Hub.queue;
(0,s.default)(".outputer-text").each(function(e,t){
if(!(0<e)){
var n=(0,s.default)(t).text();
i.Push(["Typeset",window.MathJax.Hub,n,o])
}

}
),i.Push(["MathJaxDone",this])
}

}
,{
key:"onBindListener",value:function(){
(0,s.default)("body").on("click",".jq-markdown-toc",function(e){
var t=(0,s.default)(e.target),n=document.getElementById(t.attr("data-id"));
n&&n.scrollIntoView()
}
)
}

}
,{
key:"created",value:function(){
a.default.setOptions({
breaks:!0,highlight:function(e){
return p.highlightAuto(e).value
}

}
),this.onBindListener()
}

}
]),f);
function f(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,f);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(f.__proto__||Object.getPrototypeOf(f)).apply(this,arguments));
return e.text="",e.html="",e
}
u([(0,r.Watch)("ripeTxt")],h.prototype,"onRipeTxtChanged",null),u([(0,c.Getter)("articleMd")],h.prototype,"ripeTxt",void 0),h=u([(0,r.Component)({
template:n(604)
}
)],h),t.default=h
}
,604:function(e,t){
e.exports='<div class="outputer" >\n  <div class="outputer-text"  style="display: none;
" >{
{
text
}

}
</div>\n  <div class="outputer-html" v-html="html" ></div>\n</div>\n'
}
,605:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
var o=function(e,t,n){
return t&&i(e.prototype,t),n&&i(e,n),e
}
;
function i(e,t){
for(var n=0;
n<t.length;
n++){
var o=t[n];
o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,r=n(57),s=c(n(517)),a=c(n(58));
function c(e){
return e&&e.__esModule?e:{
default:e
}

}
var d=function(e,t,n,o){
var i,r=arguments.length,s=r<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var a=e.length-1;
0<=a;
a--)(i=e[a])&&(s=(r<3?i(s):3<r?i(t,n,s):i(t,n))||s);
return 3<r&&s&&Object.defineProperty(t,n,s),s
}
,u=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(p,r.Vue),o(p,[{
key:"inputting",value:function(e){
this.$store.dispatch("textInput",e.target.value),this.$store.dispatch("saveToCache"),this.$emit("change-callback")
}

}
,{
key:"atInsert",value:function(){
var e=$(".jq-c-markcook #inputer").val();
this.$store.dispatch("textInput",e),this.$store.dispatch("saveToCache"),this.$emit("change-callback")
}

}
,{
key:"getAliaList",value:function(e){
var t=this;
this.currentQuery!=e&&(this.currentQuery=e,this.$axios.get("/user/account/AliasQuery",{
params:{
q:e
}

}
).then(function(e){
200===e.status&&0<e.data.length&&(12<e.data.length?t.members=e.data.slice(0,12):0<e.data.length&&(t.members=e.data))
}
).catch(function(e){

}
))
}

}
,{
key:"setData",value:function(e){
this.$store.dispatch("textInput",e+"  "),this.$store.dispatch("saveToCache"),this.$emit("change-callback")
}

}
,{
key:"syncStroll",value:function(e){
var t=document.querySelector(".outputer");
t&&(t.scrollTop=e.target.scrollTop)
}

}
,{
key:"dragging",value:function(e){
var n=this,t=e.dataTransfer.files,o=new FileReader;
o.readAsText(t[0],"UTF-8"),o.onloadend=function(e){
var t=e.target.result;
n.$store.dispatch("textInput",t),n.$store.dispatch("saveToCache")
}

}

}
,{
key:"handleFocus",value:function(e){
"请输入正文"==e.target.value&&(e.target.value="")
}

}
,{
key:"handleBlur",value:function(e){
""==e.target.value&&(e.target.value="请输入正文")
}

}
,{
key:"mounted",value:function(){
this.getAliaList("")
}

}
]),p);
function p(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,p);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(p.__proto__||Object.getPrototypeOf(p)).apply(this,arguments));
return e.rawTxt=e.$store.getters.articleRaw,e.showTextMention=!1,e.members=[],e.currentQuery="",e
}
d([(0,r.Prop)({
default:""
}
)],u.prototype,"placeholder",void 0),u=d([(0,r.Component)({
template:n(606),components:Object.assign({

}
,a.default,{
mentionUserComponent:s.default
}
)
}
)],u),t.default=u
}
,606:function(e,t){
e.exports='<div class="textarea-wrapper">\n\t<div class="atuser">\n\t\t<mention-user-component\n\t   :members="members" v-model="rawTxt" @getAliaList="getAliaList" @insert="atInsert"\n\t\t>\n\t\t\t<textarea\n\t\t\t\tid="inputer"\n\t\t\t\t:value=\'rawTxt\'\n\t\t\t\t:placeholder="placeholder"\n\t\t\t\t@input=\'inputting\'\n\t\t\t\t@scroll=\'syncStroll\'\n\t\t\t\t@drop.stop.prevent=\'dragging\'\n\t\t\t></textarea>\n\t\t</mention-user-component>\n\t</div>\n</div>\n\n\n\x3c!-- <div class="textarea-wrapper">\n\t<textarea\n\t\tid="inputer"\n\t\t:value=\'rawTxt\'\n\t\tautofocus\n\t\t@input=\'inputting\'\n\t\t@scroll=\'syncStroll\'\n\t\t@drop.stop.prevent=\'dragging\'\n\t\t@focus="handleFocus"\n\t\t@blur="handleBlur"\n\t></textarea>\n</div> --\x3e\n'
}
,607:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
var o=function(e,t,n){
return t&&i(e.prototype,t),n&&i(e,n),e
}
;
function i(e,t){
for(var n=0;
n<t.length;
n++){
var o=t[n];
o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,r=n(57),s=n(545);
function a(e,t,n,o,i,r,s){
return n=t.substring(0,i)+o+t.substring(i,t.length),e.value=n,e.setSelectionRange(i+r,i+o.length-s),n
}
function c(e,t,n,o,i,r,s){
n=t.substring(0,o)+r+t.substring(o,i)+s+t.substring(i,t.length);
var a=(e.value=n).length;
return e.setSelectionRange(a,a),n
}
var d=function(e,t,n,o){
var i,r=arguments.length,s=r<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var a=e.length-1;
0<=a;
a--)(i=e[a])&&(s=(r<3?i(s):3<r?i(t,n,s):i(t,n))||s);
return 3<r&&s&&Object.defineProperty(t,n,s),s
}
,u=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(p,r.Vue),o(p,[{
key:"showMenu",value:function(){
this.$store.dispatch("showMenu")
}

}
,{
key:"insert",value:function(e){
var t=document.querySelector("#inputer"),n=t.selectionStart,o=t.selectionEnd,i=t.value;
t.focus();
var r="";
if(n===o)switch(e){
case"**Bold**":r=a(t,i,r,e,o,2,2);
break;
case"*Italic*":r=a(t,i,r,e,o,1,1);
break;
case"[Link](http://example.com/)":r=a(t,i,r,e,o,7,1);
break;
case"`code`":r=a(t,i,r,e,o,1,1);
break;
case"![Img](http://example.com/)":r=a(t,i,r,e,o,7,1);
break;
default:r=i.substring(0,o)+e+i.substring(o,i.length),t.value=r
}
else switch(e){
case"**Bold**":r=c(t,i,r,n,o,"**","**");
break;
case"*Italic*":r=c(t,i,r,n,o,"*","*");
break;
case"`code`":r=c(t,i,r,n,o,"`","`");
break;
case"[Link](http://example.com/)":r=c(t,i,r,n,o,"[","](http://example.com/)");
break;
case"![Img](http://example.com/)":r=c(t,i,r,n,o,"![","](http://example.com/)");
break;
default:return!1
}
r.length&&this.$store.dispatch("textInput",r)
}

}
,{
key:"redirect",value:function(e){
window.open(e,"_blank")
}

}
,{
key:"showImgDialog",value:function(){
this.$emit("showInsertImgDialog")
}

}
,{
key:"showVideoDialog",value:function(){
this.$emit("showInsertVideoDialog")
}

}
]),p);
function p(){
return function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,p),function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(p.__proto__||Object.getPrototypeOf(p)).apply(this,arguments))
}
d([(0,r.Prop)({
default:!0
}
)],u.prototype,"showOutput",void 0),d([(0,s.Getter)("userInfo")],u.prototype,"userInfo",void 0),u=d([(0,r.Component)({
template:n(608)
}
)],u),t.default=u
}
,608:function(e,t){
e.exports='<nav :class="showOutput? \'\':\'noOutputNav\'">\n\t<ul>\n\t\t<li><button @click=\'insert("**Bold**")\'><i class="fa iconfont icon-bold"></i></button></li>\n\t\t<li><button @click=\'insert("*Italic*")\'><i class="fa iconfont icon-Italics"></i></button></li>\n\t\t\x3c!-- <li><button @click=\'insert("\\n\\n---\\n\\n")\'><i class="fa iconfont icon-Underline"></i></button></li> --\x3e\n\t\t<li><button @click=\'insert("\\n> ")\'><i class="fa  iconfont icon-quote"></i></button></li>\n\t\t<li><button @click=\'insert("```\\n\\ncode \\n```")\'><i class="fa iconfont icon-code"></i></button></li>\n\t\t<li><button @click=\'insert("\\n- ")\'><i class="fa iconfont icon-symbol"></i></button></li>\n\t\t<li><button @click=\'insert("\\n# ")\'><i class="fa iconfont icon-leveltitle"></i></button></li>\n\t\t<li><button @click=\'insert("\\n## ")\'><i class="fa iconfont icon-leveltitle1"></i></button></li>\n\t\t<li><button @click=\'insert("\\n###")\'><i class="fa iconfont icon-leveltitle2"></i></button></li>\n\t\t<li><button @click=\'insert("\\n$$\\n\\n$$")\'><i class="fa iconfont icon-formula"></i></button></li>\n\t\t<li><button @click=\'insert("[Link](http://example.com/)")\'><i class="fa iconfont icon-link"></i></button></li>\n\t\t\x3c!-- <li><button @click=\'insert("![Img](http://example.com/)")\'><i class="fa iconfont icon-picture"></i></button></li> --\x3e\n\t\t<li><button @click=\'showImgDialog\'><i class="fa iconfont icon-picture"></i></button></li>\n\t\t<li><button @click=\'insert("\\n\\n| title | title | title |\\n| --- | --- | --- |\\n| item | item | item |")\'><i class="fa iconfont icon-form"></i></button></li>\n\t\t<li v-if="userInfo.canUploadVideo === 1"><button @click=\'showVideoDialog\'><i class="fa"><svg viewBox="0 0 1024 1024" style="width: 0.8em;
height: 0.8em;
vertical-align: -2px;
fill: currentColor;
"><path d="M910.2336 284.4672H113.7664V170.7008c0-31.4368 25.4976-56.9344 56.9344-56.9344h682.7008c31.4368 0 56.9344 25.4976 56.9344 56.9344l-0.1024 113.7664z m0 56.832v512c0 31.4368-25.4976 56.9344-56.9344 56.9344H170.7008c-31.4368 0-56.9344-25.4976-56.9344-56.9344v-512h796.4672zM284.4672 170.7008l57.2416 113.7664h56.9344l-57.2416-113.7664h-56.9344z m170.5984 0l57.2416 113.7664h56.9344L512 170.7008h-56.9344z m170.7008 0L683.008 284.4672h56.9344l-57.2416-113.7664h-56.9344z m6.0416 452.096c5.5296-2.7648 9.9328-7.168 12.6976-12.6976 7.0656-14.0288 1.3312-31.1296-12.6976-38.1952l-192.4096-96.1536c-3.9936-1.9456-8.2944-2.9696-12.6976-2.9696-15.6672 0-28.4672 12.6976-28.4672 28.4672v192.4096c0 4.4032 1.024 8.8064 2.9696 12.6976 7.0656 14.0288 24.064 19.7632 38.1952 12.6976l192.4096-96.256z"></path></svg></i></button></li>\n\t</ul>\n</nav>\n'
}
,609:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
var o=r(n(14)),i=r(n(74));
function r(e){
return e&&e.__esModule?e:{
default:e
}

}
o.default.use(i.default);
function s(){
for(var e="",t=0;
t<15;
t++)e+=Math.floor(10*Math.random());
return e
}
function a(e){
for(var t=[],n=0,o=e.articleList.length;
n<o;
n++)t.push(e.articleList[n].id),localStorage.setItem("idArr",t.join(","))
}
t.default=new i.default.Store({
state:{
userInfo:{

}
,showMenu:!0,articleList:[{
id:s(),content:"",current:!0
}
]
}
,mutations:{
SET_USERINFO:function(e,t){
e.userInfo=t
}
,SHOW_MENU:function(e){
e.showMenu=!e.showMenu
}
,TEXT_INPUT:function(e,t){
e.userInfo&&0===e.userInfo.canUploadVideo&&(t=t.replace(/!\[video\]\(/gi,"![Img]("));
for(var n=0,o=e.articleList.length;
n<o;
n++)e.articleList[n].current&&(e.articleList[n].content=t)
}
,SAVE_TO_CACHE:function(e){
for(var t=0,n=e.articleList.length;
t<n;
t++)e.articleList[t].current&&(localStorage.setItem(e.articleList[t].id,e.articleList[t].content),a(e))
}
,READ_FROM_CACHE:function(e){
for(var t=0,n=e.articleList.length;
t<n;
t++)e.articleList[t].current&&(e.articleList[t].content=localStorage.getItem(e.articleList[t].id))
}
,SELECT_THIS:function(e,t){
for(var n=0,o=e.articleList.length;
n<o;
n++)e.articleList[n].current=!1;
e.articleList[t].current=!0
}
,NEW_ARTICLE:function(e){
for(var t=0,n=e.articleList.length;
t<n;
t++)e.articleList[t].current=!1;
var o={
id:s(),content:"Untitled\n---",current:!0
}
;
e.articleList.push(o)
}
,SET_CURRENT_ARTICLE:function(e,t){
for(var n=0,o=e.articleList.length;
n<o;
n++)e.articleList[n].current&&(e.articleList[n].content=t)
}
,DELETE_THIS:function(e,t){
if(1<e.articleList.length){
var n=(localStorage.getItem("idArr")||"").split(","),o=n.indexOf(e.articleList[t].id);
n.splice(o,1),localStorage.setItem("idArr",n),localStorage.removeItem(e.articleList[t].id),e.articleList.splice(t,1);
for(var i=0,r=e.articleList.length;
i<r;
i++)e.articleList[i].current=!1;
e.articleList[0].current=!0
}

}
,READ_LIST_FROM_LOCAL:function(e){
if(localStorage.getItem("idArr")){
e.articleList=null;
for(var t=(localStorage.getItem("idArr")||"").split(","),n=[],o=0,i=t.length;
o<i;
o++){
var r={
id:"",content:"Untitled\n---",current:!1
}
;
r.id=t[o],r.content=localStorage.getItem(t[o]),n.push(r)
}
e.articleList=n,e.articleList[0].current=!0
}

}

}
,actions:{
showMenu:function(e){
(0,e.commit)("SHOW_MENU")
}
,textInput:function(e,t){
(0,e.commit)("TEXT_INPUT",t)
}
,selectThis:function(e,t){
(0,e.commit)("SELECT_THIS",t)
}
,newArticle:function(e){
var t=e.commit;
t("NEW_ARTICLE"),t("SAVE_TO_CACHE")
}
,deleteThis:function(e,t){
(0,e.commit)("DELETE_THIS",t)
}
,saveToCache:function(e){
(0,e.commit)("SAVE_TO_CACHE")
}
,readFromCache:function(e){
(0,e.commit)("READ_FROM_CACHE")
}
,loadCache:function(e){
(0,e.commit)("READ_LIST_FROM_LOCAL")
}
,setCurrentArticle:function(e,t){
(0,e.commit)("SET_CURRENT_ARTICLE",t)
}
,setUserInfo:function(e,t){
(0,e.commit)("SET_USERINFO",t)
}

}
,getters:{
userInfo:function(e){
return e.userInfo
}
,articleRaw:function(e){
for(var t="",n=0,o=e.articleList.length;
n<o;
n++)e.articleList[n].current&&(t=e.articleList[n].content);
return t
}
,articleMd:function(e,t){
return t.articleRaw
}
,articleList:function(e){
return e.articleList
}

}

}
)
}
,610:function(e,t){
e.exports='<div class="app jq-c-markcook">\n  <main>\n    <nav-bar-component :showOutput="showOutput" @showInsertImgDialog="showInsertImgDialog" @showInsertVideoDialog="showInsertVideoDialog" ref="navBarComponent"></nav-bar-component>\n    <section>\n      <input-component v-on:change-callback="editorChange" :placeholder="placeholder" ref="inputComponent"></input-component>\n      <output-component v-on:change-callback="editorChange" v-if="showOutput"></output-component>\n    </section>\n  </main>\n  \x3c!-- 选择图片 --\x3e\n  <el-dialog\n    title="插入图片"\n    :visible.sync="insertImgDialogVisible"\n    :before-close="handleClose"\n    center>\n    <div class="jq-comunity-e-choose-img-wrapper">\n      <el-upload\n        class="upload-demo"\n        action="/common/img/upload"\n        name="File"\n        accept="image/*"\n        :on-preview="handlePreview"\n        :on-remove="handleRemove"\n        :before-remove="beforeRemove"\n        :limit="1"\n        :on-success="uploadSuccess"\n        :on-error="uploadFail"\n        :file-list="fileList">\n        <el-button class="upload-button-class" size="small" type="primary">点击上传</el-button>\n        <p v-if="uploadErrorMsg" style="margin-top: 15px;
 color: #fb4044;
">{
{
uploadErrorMsg
}

}
</p>\n        \x3c!-- <div slot="tip" class="el-upload__tip">只能上传jpg/png文件，且不超过500kb</div> --\x3e\n      </el-upload>\n    </div>\n    <span slot="footer" class="dialog-footer">\n      <button-component\n        style="width: 120px;
color:#4184E1;
border-color:#4184E1;
"\n        class="jq-c-button_primary-plain-1 jq-c-button_super-large"\n        @click.native="handleClose"\n      >取 消\n      </button-component>\n\n      <button-component\n        style="width: 120px"\n        class="jq-c-button_primary jq-c-button_super-large"\n        @click.native="ensureInsertImg(\'Img\')"\n      >确 定\n      </button-component>\n    </span>\n  </el-dialog>\n  \x3c!-- 选择视频 --\x3e\n  <el-dialog\n    title="插入视频"\n    :visible.sync="insertVideoDialogVisible"\n    :before-close="handleClose"\n    center>\n    <div class="jq-comunity-e-choose-img-wrapper">\n      <el-upload\n        class="upload-demo"\n        action="/community/post/uploadVideo"\n        name="File"\n        accept="video/*"\n        :on-preview="handlePreview"\n        :on-remove="handleRemove"\n        :before-remove="beforeRemove"\n        :limit="1"\n        :on-success="uploadSuccess"\n        :on-error="uploadFail"\n        :file-list="fileList">\n        <el-button class="upload-button-class" size="small" type="primary">点击上传</el-button>\n        <p v-if="uploadErrorMsg" style="margin-top: 15px;
 color: #fb4044;
">{
{
uploadErrorMsg
}

}
</p>\n        \x3c!-- <div slot="tip" class="el-upload__tip">只能上传jpg/png文件，且不超过500kb</div> --\x3e\n      </el-upload>\n    </div>\n    <span slot="footer" class="dialog-footer">\n      <button-component\n        style="width: 120px;
color:#4184E1;
border-color:#4184E1;
"\n        class="jq-c-button_primary-plain-1 jq-c-button_super-large"\n        @click.native="handleClose"\n      >取 消\n      </button-component>\n\n      <button-component\n        style="width: 120px"\n        class="jq-c-button_primary jq-c-button_super-large"\n        @click.native="ensureInsertImg(\'Video\')"\n      >确 定\n      </button-component>\n    </span>\n  </el-dialog>\n</div>\n'
}

}
]);
