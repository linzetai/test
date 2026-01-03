(window.webpackJsonp=window.webpackJsonp||[]).push([[0],{
463:function(t,e,o){
"use strict";
Object.defineProperty(e,"__esModule",{
value:!0
}
);
var n=function(t,e,o){
return e&&i(t.prototype,e),o&&i(t,o),t
}
;
function i(t,e){
for(var o=0;
o<e.length;
o++){
var n=e[o];
n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){
return typeof t
}
:function(t){
return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t
}
,r=o(57),a=c(o(58)),s=c(o(148));
function c(t){
return t&&t.__esModule?t:{
default:t
}

}
var d=function(t,e,o,n){
var i,r=arguments.length,a=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,o):n;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,o,n);
else for(var s=t.length-1;
0<=s;
s--)(i=t[s])&&(a=(r<3?i(a):3<r?i(e,o,a):i(e,o))||a);
return 3<r&&a&&Object.defineProperty(e,o,a),a
}
,u=(function(t,e){
if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);
t.prototype=Object.create(e&&e.prototype,{
constructor:{
value:t,enumerable:!1,writable:!0,configurable:!0
}

}
),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)
}
(p,r.Vue),n(p,[{
key:"created",value:function(){

}

}
]),p);
function p(){
return function(t,e){
if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")
}
(this,p),function(t,e){
if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!e||"object"!=typeof e&&"function"!=typeof e?t:e
}
(this,(p.__proto__||Object.getPrototypeOf(p)).apply(this,arguments))
}
d([(0,r.Prop)({
default:16
}
)],u.prototype,"size",void 0),d([(0,r.Prop)({
default:!1
}
)],u.prototype,"animation",void 0),d([(0,r.Prop)({
default:""
}
)],u.prototype,"icon",void 0),u=d([(0,r.Component)({
template:o(476),components:Object.assign({

}
,a.default,{
IconComponent:s.default
}
)
}
)],u),e.default=u
}
,466:function(t,e,o){
"use strict";
Object.defineProperty(e,"__esModule",{
value:!0
}
);
var n=function(t,e,o){
return e&&i(t.prototype,e),o&&i(t,o),t
}
;
function i(t,e){
for(var o=0;
o<e.length;
o++){
var n=e[o];
n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){
return typeof t
}
:function(t){
return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t
}
,r=o(57),a=p(o(58)),s=p(o(488)),c=p(o(463)),d=o(102),u=p(o(51));
function p(t){
return t&&t.__esModule?t:{
default:t
}

}
var f=function(t,e,o,n){
var i,r=arguments.length,a=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,o):n;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,o,n);
else for(var s=t.length-1;
0<=s;
s--)(i=t[s])&&(a=(r<3?i(a):3<r?i(e,o,a):i(e,o))||a);
return 3<r&&a&&Object.defineProperty(e,o,a),a
}
,b=(function(t,e){
if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);
t.prototype=Object.create(e&&e.prototype,{
constructor:{
value:t,enumerable:!1,writable:!0,configurable:!0
}

}
),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)
}
(y,r.Vue),n(y,[{
key:"isEnabled",value:function(t){
return-1===(this.disabled||[]).indexOf(t)
}

}
,{
key:"isLogin",value:function(n){
var i=this;
this.$axios.get("/user/index/isLogin").then(function(t){
var e=t.data,o=e.data;
"00000"===e.code&&(n&&"function"==typeof n&&n(o),o.isLogin?i.isLogIn=!0:i.isLogIn=!1),i.isLoginStatus=!1
}
)
}

}
,{
key:"ysfOpen",value:function(){
var e=this;
this.isLogin(function(t){
ysf?t.uniqueKey?ysf("config",{
uid:t.uniqueKey,name:t.alias||"",level:t.level||0,success:function(){
e.$axios.get("/vip/index/setLabel"),ysf("open")
}
,error:function(t){
ysf("open")
}

}
):ysf("open"):e.ysfDialogVisible=!0
}
)
}

}
,{
key:"recordDialog",value:function(){
this.containerFlag=!this.containerFlag,this.stopInitRecord=!this.stopInitRecord,clearTimeout(this.initRecordTime),this.initRecord()
}

}
,{
key:"handleClose",value:function(t){
this.DialogVisible=!1
}

}
,{
key:"qiyukfEntryHide",value:function(){
var e=this;
["/algorithm/index/edit","/factor/factor/edit","/view/algorithm/fundraising","/algorithm/backtest/summary","/default/research/detail","/help/data/tableList","/help/data/dataTree"].forEach(function(t){
-1===window.location.href.indexOf(t)&&(e.qiyukfShow=!0)
}
)
}

}
,{
key:"backtotopProgressShow",value:function(){
var o=this;
["/algorithm/backtest/summary","/default/research/detail","/algorithm/index/edit","/factor/factor/edit","algorithm/live/liveUrlShareIndex"].map(function(t,e){
0<=window.location.href.indexOf(t)&&(o.hideProgress=!0)
}
),this.isLogIn&&!this.hideProgress||(this.backtotopProgress=!0)
}

}
,{
key:"initRecordFun",value:function(){
var e=this;
this.isLoginStatus?(0,d.getLoginStatus)(function(t){
e.initRecord()
}
):this.initRecord()
}

}
,{
key:"initRecord",value:function(){
var n=this;
if(this.isLogIn){
if(!this.currentHtml||this.hideProgress)return!1;
this.$axios.get("/algorithm/index/statistics").then(function(t){
if("00000"===t.data.code)return t.data.data
}
).then(function(t){
var e=t;
for(var o in e.running.length?(n.countFlag=!0,n.backtotopProgressCount=e.running.length):(n.countFlag=!1,n.backtotopProgressCount=0),e)e[o].length&&e[o].map(function(t,e){
"0"===t.type?(t.typeId="backtestId",t.typeName="回测",t.typeClass="huice",t.href=n.API.url.backtest+t.id):"1"===t.type?(t.typeName="归因",t.typeClass="guiyin",t.typeId="analyBacktestId",t.href=n.API.url.guiyin+t.id):"2"===t.type&&(t.typeId="factorAnalyId",t.typeName="因子",t.typeClass="yinzi",t.href=n.API.url.yinzi+t.id),"2"===t.status?(t.statusClass="success",t.progressbarClass="progress-bar-success"):"3"===t.status||"4"===t.status?(t.statusClass="fail",t.progressbarClass="progress-bar-danger"):(t.progressbarClass="progress-bar-success",t.statusClass="cancel")
}
);
n.running=e.running,n.done=e.done,n.duration=e.duration,n.noRunList=!e.running.length,n.noDoneList=!e.done.length
}
)
}
this.currentHtml&&(this.stopInitRecord?this.initRecordTime=setTimeout(this.initRecord,1e4):this.initRecordTime=setTimeout(this.initRecord,3e4))
}

}
,{
key:"cancelFun",value:function(t,e,o){
var n=this,i="";
i="backtestId"===t?"/algorithm/index/cancel":"analyBacktestId"===t?"/algorithm/backtest/analyCancel":"/algorithm/factorAnaly/cancel";
var r={

}
;
r[t]=e,this.cancelFlag&&(this.$axios.post(i,r).then(function(t){
"00000"===t.data.code?(clearTimeout(n.initRecordTime),n.initRecord()):(n.dialogHtml=t.data.msg,n.DialogVisible=!0),n.cancelFlag=!0
}
),this.cancelFlag=!1)
}

}
,{
key:"recordDialogFun",value:function(t){
var e=(0,u.default)(t.target);
e.hasClass("backtotop__progress")||e.parents(".backtotop__progress").get(0)||!0===this.containerFlag&&(this.containerFlag=!1,this.stopInitRecord=!this.stopInitRecord,clearTimeout(this.initRecordTime),this.initRecord())
}

}
,{
key:"recordTab",value:function(t){
this.doneShow="done"===t,this.runningShow="running"===t
}

}
,{
key:"getVisibilityChange",value:function(){
var t="hidden"in document?"hidden":"webkitHidden"in document?"webkitHidden":"mozHidden"in document?"mozHidden":null,e=t.replace(/hidden/i,"visibilitychange");
this.hiddenProperty=t,this.visibilityChangeEvent=e
}

}
,{
key:"onVisibilityChange",value:function(){
document[this.hiddenProperty]?this.currentHtml=!1:(this.currentHtml=!0,this.initRecord())
}

}
,{
key:"getbacktotopScrollTop",value:function(){
this.scrollT=(0,u.default)(".backtotop__record-body").scrollTop()
}

}
,{
key:"setbacktotopScrollTop",value:function(){
(0,u.default)(".backtotop__record-body").scrollTop(this.scrollT)
}

}
,{
key:"getLeftsead",value:function(){
200<=(0,u.default)(document).scrollTop()?(this.toTopShow=!0,this.newUserShow=!0):(this.toTopShow=!1,this.newUserShow=!1)
}

}
,{
key:"toTopFun",value:function(){
(0,u.default)("html, body").animate({
scrollTop:0
}
,300)
}

}
,{
key:"created",value:function(){
this.isLogin(),this.getVisibilityChange(),this.qiyukfEntryHide(),this.backtotopProgressShow(),this.initRecordFun(),this.getLeftsead(),(0,u.default)(window).scroll(this.getLeftsead),(0,u.default)("body").click(this.recordDialogFun)
}

}
,{
key:"mounted",value:function(){
document.addEventListener(this.visibilityChangeEvent,this.onVisibilityChange),setTimeout(function(){
function i(t){
r.style.right="auto",r.style.bottom="auto",r.style.left=t.clientX-a+"px",r.style.top=t.clientY-s+"px"
}
var r=document.getElementById("leftsead"),a=0,s=0;
r&&(r.draggable=!0,r.ondragstart=function(t){
t.preventDefault()
}
,r.onmousedown=function(t){
var e=r.getBoundingClientRect(),o=e.left,n=e.top;
a=t.clientX-o,s=t.clientY-n,document.addEventListener("mousemove",i)
}
,r.onmouseup=function(){
document.removeEventListener("mousemove",i)
}
)
}
,3e3)
}

}
]),y);
function y(){
!function(t,e){
if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")
}
(this,y);
var t=function(t,e){
if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!e||"object"!=typeof e&&"function"!=typeof e?t:e
}
(this,(y.__proto__||Object.getPrototypeOf(y)).apply(this,arguments));
return t.isLogIn=!1,t.API={
statistics:"/algorithm/index/statistics",backtestId:"/algorithm/index/cancel",analyBacktestId:"/algorithm/backtest/analyCancel",factorAnalyId:"/algorithm/factorAnaly/cancel",url:{
backtest:"/algorithm/backtest/detail?backtestId=",guiyin:"/algorithm/backtest/attributionAnaly?backtestId=",yinzi:"/algorithm/factorAnaly/detail?factorAnalyId="
}

}
,t.backtotop=!0,t.newUserShow=!1,t.toTopShow=!1,t.dialogHtml="",t.isLoginStatus=!0,t.noDoneList=!1,t.noRunList=!1,t.DialogVisible=!1,t.backtotopProgress=!1,t.backtotopProgressCount=0,t.stopInitRecord=!1,t.currentHtml=!0,t.hideProgress=!1,t.runningShow=!0,t.doneShow=!1,t.countFlag=!1,t.containerFlag=!1,t.cancelFlag=!0,t.scrollT=0,t.running=[],t.duration={

}
,t.done=[],t.qiyukfShow=!1,t.ysfDialogVisible=!1,t.bottom=40,t.disabled=["qiyukf","progress","help-doc","to-top"],t
}
f([(0,r.Prop)()],b.prototype,"bottom",void 0),f([(0,r.Prop)()],b.prototype,"disabled",void 0),b=f([(0,r.Component)({
template:o(596),components:Object.assign({

}
,a.default,{
DialogComponent:s.default,ButtonComponent:c.default
}
)
}
)],b),e.default=b
}
,476:function(t,e){
t.exports='<div class="jq-c-button el-button el-button--default" :class="\'jq-c-button_\' + size" >\n  \x3c!-- <i v-if="icon" :class="icon" ></i> --\x3e\n  <icon-component v-if="icon" :animation="animation" :size="size" :icon="icon" ></icon-component>\n  <span>\n    <slot></slot>\n  </span>\n</div>\n'
}
,488:function(t,e,o){
"use strict";
Object.defineProperty(e,"__esModule",{
value:!0
}
);
var n=function(t,e,o){
return e&&i(t.prototype,e),o&&i(t,o),t
}
;
function i(t,e){
for(var o=0;
o<e.length;
o++){
var n=e[o];
n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)
}

}
var l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){
return typeof t
}
:function(t){
return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t
}
,r=o(57),a=c(o(58)),s=c(o(51));
function c(t){
return t&&t.__esModule?t:{
default:t
}

}
var d=function(t,e,o,n){
var i,r=arguments.length,a=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,o):n;
if("object"===("undefined"==typeof Reflect?"undefined":l(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,o,n);
else for(var s=t.length-1;
0<=s;
s--)(i=t[s])&&(a=(r<3?i(a):3<r?i(e,o,a):i(e,o))||a);
return 3<r&&a&&Object.defineProperty(e,o,a),a
}
,u=(function(t,e){
if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);
t.prototype=Object.create(e&&e.prototype,{
constructor:{
value:t,enumerable:!1,writable:!0,configurable:!0
}

}
),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)
}
(p,r.Vue),n(p,[{
key:"onVisibleChanged",value:function(t,e){
t!==e&&(this.visible=e),this.visible?(0,s.default)("body").append('<div class="v-modal" tabindex="0" style="z-index: 2032;
"></div>'):(0,s.default)(".v-modal").remove()
}

}
,{
key:"handleClose",value:function(){
this.dialogVisible=!1
}

}
,{
key:"created",value:function(){

}

}
]),p);
function p(){
!function(t,e){
if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")
}
(this,p);
var t=function(t,e){
if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!e||"object"!=typeof e&&"function"!=typeof e?t:e
}
(this,(p.__proto__||Object.getPrototypeOf(p)).apply(this,arguments));
return t.dialogVisible=!1,t
}
d([(0,r.Watch)("visible")],u.prototype,"onVisibleChanged",null),d([(0,r.Prop)({
default:function(){

}

}
)],u.prototype,"data",void 0),d([(0,r.Prop)({
default:!1
}
)],u.prototype,"visible",void 0),u=d([(0,r.Component)({
template:o(591),components:Object.assign({

}
,a.default)
}
)],u),e.default=u
}
,591:function(t,e){
t.exports='<div class="el-dialog__wrapper" style="z-index: 2033;
" v-show="visible" >\n  <div role="dialog" aria-modal="true" aria-label="提示" class="el-dialog el-dialog--center" style="margin-top: 15vh;
 width: 30%;
">\n    <div class="el-dialog__header">\n      <span class="el-dialog__title">提示</span>\n      <button type="button" aria-label="Close" class="el-dialog__headerbtn">\n        <i class="el-dialog__close el-icon el-icon-close"></i>\n      </button>\n    </div>\n    <div class="el-dialog__body">\n      <slot></slot>\n    </div>\n\n    <div class="el-dialog__footer">\n      <span class="dialog-footer">\n        <button type="button" class="el-button el-button--default">\n          <span>取 消</span>\n        </button>\n\n        <button type="button" class="el-button el-button--primary">\n          <span>确 定</span>\n        </button>\n      </span>\n    </div>\n  </div>\n</div>\n'
}
,596:function(t,e){
t.exports='<div v-if="backtotop">\r\n  <div id="leftsead" :style="{
bottom: bottom+\'px\'
}
">\r\n    <ul>\r\n      <li class="qiyukf__entry backtotop-popover" v-if="isEnabled(\'qiyukf\')" v-show="qiyukfShow" @click.self="ysfOpen">\r\n        <div class="popover-content" style="width: 85px;
margin-left: -95px;
margin-top: 5px;
">在线客服</div>\r\n      </li>\r\n      <li class="backtotop__progress" v-if="isEnabled(\'progress\')" v-show="backtotopProgress"\r\n        @click.self="recordDialog">\r\n        <span class="backtotop__progress-count" v-show="countFlag">{
{
backtotopProgressCount
}

}
</span>\r\n        <div class="backtotop__record-container" v-show="containerFlag">\r\n          <div class="backtotop__record">\r\n            <div class="backtotop__record-head clear">\r\n              <div class="backtotop__record-head__running backtotop__record-head__tab js-record-tab "\r\n                :class="{
\'active\':runningShow
}
" href="#running" @click="recordTab(\'running\')"> 进行中</div>\r\n              <div class="backtotop__record-head__done backtotop__record-head__tab js-record-tab"\r\n                :class="{
\'active\':doneShow
}
"><a href="/algorithm/backtest/all" target="_blank" style="color: inherit;
">已完成</a></div>\r\n              <div class="backtotop__record-head__close" @click.self="recordDialog"></div>\r\n            </div>\r\n            <div class="backtotop__record-body">\r\n              <div id="running" class="backtotop__record-body__running js-record" :class="{
active:runningShow
}
">\r\n                <ul>\r\n                  <li class="clear running__li" v-for="item of running" v-if="running.length">\r\n                    <div class="running__left backtotop__body-left">\r\n                      <div class="backtotop__body-name-container clear">\r\n                        <span class="backtotop__body-type huice" :class="item.typeClass">{
{
item.typeName
}

}
</span>\r\n                        <div class="backtotop__body-name-row">\r\n                          <p>\r\n                            <a :href="item.href" class="backtotop__body-name">{
{
item.name
}

}
</a>\r\n                            <span class="backtotop__body-run-used-time">{
{
item.usedSec
}

}
</span>\r\n                          </p>\r\n                        </div>\r\n                        <span class="backtotop__body-runningCircle"></span>\r\n                      </div>\r\n                    </div>\r\n                    <div class="running__right backtotop__body-right" :class="item.statusClass"\r\n                      @click="cancelFun(item.typeId, item.id, item.statusClass)">\r\n                      \x3c!-- data-type={
{
typeId
}

}
 data-id={
{
id
}

}
 --\x3e\r\n                    </div>\r\n                  </li>\r\n                  <li class="no-data" v-if="noRunList">没有发现项目～</li>\r\n                </ul>\r\n              </div>\r\n              <div id="done" class="backtotop__record-body__done js-record" :class="{
active:doneShow
}
">\r\n                <ul>\r\n                  <li class="clear" v-for="item of done" v-if="done.length">\r\n                    <div class="done__left backtotop__body-left">\r\n                      <div class="backtotop__body-name-container clear">\r\n                        <span class="backtotop__body-type" :class="item.typeClass">{
{
item.typeName
}

}
</span>\r\n                        <div class="backtotop__body-name-row">\r\n                          <p>\r\n                            <a :href="item.href" class="backtotop__body-name">{
{
item.name
}

}
</a>\r\n                            <span class="backtotop__body-run-used-time">{
{
item.usedSec
}

}
</span>\r\n                          </p>\r\n                        </div>\r\n                      </div>\r\n                    </div>\r\n                    <div class="done__right backtotop__body-right" :class="item.statusClass"></div>\r\n                  </li>\r\n                  <li class="no-data" v-if="noDoneList">没有发现项目～</li>\r\n                </ul>\r\n              </div>\r\n            </div>\r\n            <p :class="{
\'backtotop__record-footer\': true, \'is-over\': duration.used > duration.free
}
">\r\n              今日回测时长：{
{
duration.used
}

}
/{
{
duration.free
}

}
分钟\r\n              <a href="/view/vip/charge" target="_blank">延长免费回测时间</a>\r\n            </p>\r\n          </div>\r\n        </div>\r\n      </li>\r\n      <li class="newUser backtotop__newUser backtotop__scroll" v-if="isEnabled(\'help-doc\')" v-show="newUserShow">\r\n        <a href="https://www.joinquant.com/post/24debe6786302edc2febfc09b1312a6c" target="_blank"></a>\r\n      </li>\r\n      <li class="toTop backtotop__toTop backtotop__scroll" v-if="isEnabled(\'to-top\')" v-show="toTopShow"\r\n        @click="toTopFun()"></li>\r\n    </ul>\r\n    <el-dialog title="提示" :visible.sync="DialogVisible" width="400px" class="normal el-dialog__wrapper" center>\r\n      <span>{
{
dialogHtml
}

}
</span>\r\n      <span slot="footer" class="dialog-footer">\r\n\r\n        <button-component style="width: 120px" class="jq-c-button_primary jq-c-button_super-large"\r\n          @click.native="handleClose()">确 定\r\n        </button-component>\r\n      </span>\r\n    </el-dialog>\r\n  </div>\r\n  <el-dialog title="提示" :visible.sync="ysfDialogVisible" class="ysf-error-dialog">\r\n    <span>打开客服对话框失败，请刷新页面后重试</span>\r\n    <span slot="footer" class="dialog-footer" style="text-align: center;
">\r\n      <el-button type="primary" @click="ysfDialogVisible = false">确 定</el-button>\r\n    </span>\r\n  </el-dialog>\r\n</div>'
}

}
]);
