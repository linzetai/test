(window.webpackJsonp=window.webpackJsonp||[]).push([[20],{
435:function(e,t,n){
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
var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,a=n(57),s=R(n(51)),l=R(n(598)),c=R(n(58)),d=R(n(479)),u=R(n(482)),p=R(n(463)),h=R(n(151)),m=R(n(515)),y=R(n(148)),f=R(n(490)),v=R(n(480)),b=R(n(483)),g=R(n(473)),_=R(n(466)),k=n(102),w=R(n(495)),I=n(152);
function R(e){
return e&&e.__esModule?e:{
default:e
}

}
var j=function(e,t,n,o){
var i,a=arguments.length,s=a<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":r(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var l=e.length-1;
0<=l;
l--)(i=e[l])&&(s=(a<3?i(s):3<a?i(t,n,s):i(t,n))||s);
return 3<a&&s&&Object.defineProperty(t,n,s),s
}
,T=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(x,a.Vue),o(x,[{
key:"onRouteChanged",value:function(){
var e=this,t=this.$route.query.page;
this.currentPage=t?parseInt(t):1,this.getReplyList(function(){
1!==e.currentPage&&(0,s.default)(window).scrollTop(0)
}
),1===this.currentPage&&this.getPostInfo(function(){
(0,s.default)(window).scrollTop(0)
}
)
}

}
,{
key:"bindGlobalFunc",value:function(){
var o=this;
window.viewCodedialog=function(e){
var t=e.params;
t?o.iframeBacktestInfo=Object.assign({

}
,e,t):(o.iframeBacktestInfo=e,o.iframeBacktestInfo.reason=o.iframeBacktestInfo.cssClass),o.showPythone2Warning=2===e.pythonVersion,o.cloneAlgorithmVisible=!0;
var n=o.iframeBacktestInfo.usable;
o.cloneAlgorithmSubmitText="deny"===o.iframeBacktestInfo.reason?0<n?"您有"+n+"积分即将过期，去领取":"去充值":"确认支付"
}

}

}
,{
key:"getRecommendList",value:function(){

}

}
,{
key:"getReplyList",value:function(o){
var i=this;
5!=this.type&&this.$axios.get(l.default.replyList,{
params:{
page:this.currentPage,postId:this.id
}

}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(t){
i.replyTotalCount=parseInt(t.totalCount);
var n=t.currTime;
if(t.bountyReply){
var e=t.bountyReply;
e.isRich=!!parseInt(e.isRich),e.user.headImgKey=(0,k.getDefaultUserImgKey)(e.user.headImgKey),e.addTime=(0,k.getDraftGenerateTime)(e.addTime,n),!Array.isArray(e.subReply)&&e.subReply.list&&e.subReply.list.length&&e.subReply.list.map(function(e){
e.addTime=(0,k.getDraftGenerateTime)(e.addTime,n),e.user.headImgKey=(0,k.getDefaultUserImgKey)(e.user.headImgKey)
}
),i.bountyList=[e]
}
t.isFaq?i.replyList=t.replyArr.map(function(e){
return e.isShowSetBest=!e.isPostUser&&t.canChooseBest,e.isBest=!!parseInt(e.isBest)&&!e.isPostUser,e.isRich=!!parseInt(e.isRich),e.addTime=(0,k.getDraftGenerateTime)(e.addTime,n),e.user.headImgKey=(0,k.getDefaultUserImgKey)(e.user.headImgKey),e.subReply.list&&(e.subReply.list=e.subReply.list.map(function(e){
return e.user.headImgKey=(0,k.getDefaultUserImgKey)(e.user.headImgKey),e.addTime=(0,k.getDraftGenerateTime)(e.addTime,n),e
}
)),e
}
):i.replyList=t.replyArr.map(function(e){
return e.isBest=!!parseInt(e.isBest)&&!e.isPostUser,e.isRich=!!parseInt(e.isRich),e.addTime=(0,k.getDraftGenerateTime)(e.addTime,n),e.user.headImgKey=(0,k.getDefaultUserImgKey)(e.user.headImgKey),e.subReply.list&&(e.subReply.list=e.subReply.list.map(function(e){
return e.user.headImgKey=(0,k.getDefaultUserImgKey)(e.user.headImgKey),e.addTime=(0,k.getDraftGenerateTime)(e.addTime,n),e
}
)),e
}
),o&&o()
}
).catch(function(e){

}
)
}

}
,{
key:"byteConvert",value:function(e){
var t,n=void 0;
return isNaN(e)?"":(n=(n=Math.floor(Math.log(e)/Math.log(2)))<1?0:n,t=Math.floor(n/10),(e/=Math.pow(2,10*t)).toString().length>e.toFixed(2).toString().length&&(e=e.toFixed(2)),e+" "+["Bytes","KB","M"][t])
}

}
,{
key:"getPostInfo",value:function(o){
var i=this,e=this.$route.query.page;
this.currentPage=e?parseInt(e):1,this.$axios.get(l.default.postInfo,{
params:{
postId:this.id
}

}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(e){
if(e.url)return window.location.href=e.url,!1;
e.tagInfo.length&&(e.tagInfo=e.tagInfo.map(function(e){
return e.tagId=e.tagKey,delete e.tagKey,e
}
));
var t=e.currTime;
i.data=e;
var n=i.data.title.replace(/&lt;
/g,"<").replace(/&gt;
/g,">");
document.title=[n,i.data.author.alias,"JoinQuant"].join(" - "),i.fileType=i.data.fileType,i.fileName=i.data.fileName,i.fileKey=i.data.fileKey,i.type=i.data.type,i.fileDownloadCount=parseInt(i.data.fileDownloadCount),i.fileSize=i.data.fileSize?i.byteConvert(i.data.fileSize):"0 KB",i.author=e.author,i.author.headImgKey=(0,k.getDefaultUserImgKey)(i.author.headImgKey),i.data.isRich=!!parseInt(i.data.isRich),i.data.followText=i.followMap[i.data.isFollow],1===i.data.isFollow||3===i.data.isFollow?i.followIcon="follow1":i.followIcon="",i.data.addTime=(0,k.getDraftGenerateTime)(i.data.addTime,t),setTimeout(function(){
i.scrollToMore()
}
,500),o&&o()
}
).catch(function(e){

}
)
}

}
,{
key:"scrollToMore",value:function(){
if("#payment-content"===this.$route.hash){
var e=document.querySelector(this.$route.hash);
e&&(e.click(),e.scrollIntoView({
block:"center"
}
))
}

}

}
,{
key:"onAddReply",value:function(e){
if(1!=this.data.forbidReply){
this.$refs.MarkCookComponent.setData(e.content);
var t=(0,s.default)(".jq-c-reply_reply-edit-editor").offset().top;
if((0,s.default)("html,body").animate({
scrollTop:t
}
,"500"),(0,s.default)(".jq-c-reply_reply-edit-editor #inputer").focus(),(0,s.default)(".jq-c-reply_reply-edit-editor #inputer").val(e.content),e.backtestId){
var n={

}
,o=100*e.overallReturn;
o=o.toFixed(2)+"%",n.name=e.backtestName+"   -   "+o,n.backtestId=e.backtestId,this.chosedTest=n,this.chosedTestVisible=!0,this.chooseTestAddButtonVisible=!1,this.chooseTestDialogVisible=!1
}

}
else this.showCommonAlertDialog("您已被系统禁言")
}

}
,{
key:"onTodoDetailByPage",value:function(e){
(0,s.default)(window).scrollTop(0),this.currentPage=e,this.$router.push({
path:"/view/community/detail/"+this.id,query:{
type:this.type,page:this.currentPage
}

}
)
}

}
,{
key:"onToggleLike",value:function(e){
this.$axios.post(l.default.togglePostLike,{
postId:this.id
}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(){

}
)
}

}
,{
key:"onAdoptionStatus",value:function(e){
this.adoptionItem=e,this.adoptionDialogVisible=!0
}

}
,{
key:"handleTaskReward",value:function(){
var t=this,e=this.$route.query.task;
e&&"understand_guide_page"===e&&setTimeout(function(){
t.$axios.post("/user/index/visitPage",{
pageId:e
}
).then(function(e){
"00000"===e.data.code&&t.$notify({
title:"提示",message:"浏览完成，积分已发放",type:"success",duration:3e3,offset:120
}
)
}
)
}
,3e4)
}

}
,{
key:"handleBrowseTime",value:function(){
var t=this;
setTimeout(function(){
(0,I.fetchSecret)(function(e){
t.$axios.post("/community/post/postView",Object.assign(e,{
postId:t.id
}
)).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(e){
e&&e.credits&&t.$notify({
title:"提示",message:e.credits.message+" 积分 + "+e.credits.amount+"，请前往积分中心领取",type:"success",duration:3e3,offset:120
}
)
}
)
}
)
}
,1e3*this.browseTime)
}

}
,{
key:"handleTodoList",value:function(e){
var t=this.$router.resolve({
path:"/view/community/list?listType=1",query:{
type:"isNew",tags:e.tagId
}

}
).href;
window.open(t,"_blank")
}

}
,{
key:"handleSubmitSetAdoption",value:function(){
var e=this,t=this.adoptionItem.data;
this.adoptionItem.isBounty&&this.$axios.post("/reward/pay/sendBounty",{
replyId:t.replyId,bountyId:this.data.bounty.bountyId
}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
),this.$axios.get("/community/post/chooseBestReply",{
params:{
replyId:t.replyId
}

}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(){
e.handleClose(),e.$notify({
title:"提示",message:"设为最佳答案成功",type:"success",duration:1e3,offset:120
}
),e.replyList.findIndex(function(e){
return e===t
}
),e.getReplyList()
}
)
}

}
,{
key:"onCloneResearchCallback",value:function(e){
this.researchCheckInfo=e,5==this.type?(this.researchPayCode="",this.articlePayMoney=9.99,this.isResearchPaySuccess=!1,this.cloneResearchByPayTitle="克隆研究",this.cloneResearchByPayVisible=!0,this.fetchResearchPayCode("clone")):(this.cloneResearchVisible=!0,this.cloneResearchSubmitText="deny"===e.reason?0<e.usable?"您有"+e.usable+"积分即将过期，去领取":"去充值":"确认支付")
}

}
,{
key:"closeSelector",value:function(){
this.$refs.SelectorComponent2.closeItems()
}

}
,{
key:"onGetResearchCallback",value:function(e){
5==this.type?(this.researchPayCode="",this.articlePayMoney=9.99,this.isResearchPaySuccess=!1,this.cloneResearchByPayVisible=!0,this.cloneResearchByPayTitle="获取研究",this.fetchResearchPayCode("view")):this.getResearchVisible=!0,this.researchCheckInfo=e
}

}
,{
key:"onGetCode",value:function(){
this.wechatDialogVisible=!0
}

}
,{
key:"articlePayHandle",value:function(){
this.researchPayCode="",this.articlePayMoney=.99,this.isResearchPaySuccess=!1,this.cloneResearchByPayVisible=!0,this.cloneResearchByPayTitle="获取文章",this.fetchResearchPayCode()
}

}
,{
key:"fetchResearchPayCode",value:function(n){
var o=this;
this.$axios.post(l.default.getGoodArticlePayQRCode,{
postId:this.id
}
).then(function(e){
var t=e.data;
"00000"===t.code&&(o.researchPayCode=t.data.qr_code,o.fetchPayStatus(t.data.charge_id).then(function(){
o.isResearchPaySuccess=!0,setTimeout(function(){
n?o.$refs.research.$emit("nextByPay",n):o.getPostInfo(),o.cloneResearchByPayVisible=!1
}
,1e3)
}
))
}
)
}

}
,{
key:"fetchPayStatus",value:function(e){
var i=this;
return new Promise(function(n,o){
!function t(){
i.cloneResearchByPayVisible?setTimeout(function(){
i.$axios.get(l.default.checkPayStatus,{
params:{
charge_id:e
}

}
).then(function(e){
if("00000"!==e.data.code)return o();
e.data.data.pay_result?n():t()
}
)
}
,1e3):o()
}
()
}
)
}

}
,{
key:"onToggleCollectStatus",value:function(e){
this.$axios.get(e?l.default.collect:l.default.unCollect,{
params:{
postId:this.id
}

}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(e){

}
)
}

}
,{
key:"onShowWeChatDialog",value:function(e){
this.wechatImgUrl=e,this.wechatDialogVisible=!0
}

}
,{
key:"handleTodoUserInfo",value:function(e){
var t=this.$router.resolve({
path:"/user/"+e
}
).href;
window.open(t,"_blank")
}

}
,{
key:"handleTodoDetail",value:function(e){
var t=this.$router.resolve({
path:"/view/community/detail/"+e.postId,query:{
type:e.type
}

}
).href;
window.open(t,"_blank")
}

}
,{
key:"handleHover",value:function(e){
if(1===this.data.isFollow||3===this.data.isFollow)return!1;
e?(this.isHover=!0,this.data.followText="取消关注"):(this.isHover=!1,this.data.followText=this.followMap[this.data.isFollow])
}

}
,{
key:"handleToggleAttention",value:function(){
var t=this,e=void 0;
if(!(0,k.isTodoLoginIndex)())return!1;
e=1===this.data.isFollow||3===this.data.isFollow?"/community/follow/submitFollow":"/community/follow/cancelFollow",this.$axios.get(e,{
params:{
bId:this.data.userId
}

}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(e){
1===e||3===e?(t.isHover=!1,t.followIcon="follow1",t.data.followersCount=parseInt(t.data.followersCount)-1):(t.followIcon="",t.data.followersCount=parseInt(t.data.followersCount)+1),t.data.isFollow=e,t.data.followText=t.followMap[t.data.isFollow]
}
)
}

}
,{
key:"handleSubmitGetAlgorithm",value:function(){
var e=this.$refs.backtest;
this.handleClose(),"deny"!==this.iframeBacktestInfo.reason&&e.$emit("submit","backtest",3)
}

}
,{
key:"handleSubmitCloneAlgorithm",value:function(e){
var t=0<arguments.length&&void 0!==e?e:"";
this.handleClose(),"redirect"===t?0<this.iframeBacktestInfo.usable?window.open("/view/user/floor?type=creditsdesc"):window.open("/view/user/recharge"):this.iframeBacktestInfo.params&&this.iframeBacktestInfo.dealCreditsHanderFun(this.iframeBacktestInfo.params,"",this.$notify)
}

}
,{
key:"handleSubmitGetResearch",value:function(){
var e=this.$refs.research;
this.handleClose(),this.researchCheckInfo.isview&&e.$emit("submit","research",1)
}

}
,{
key:"handleSubmitCloneResearch",value:function(e){
if("redirect"===(0<arguments.length&&void 0!==e?e:""))0<this.researchCheckInfo.usable?window.open("/view/user/floor?type=creditsdesc"):window.open("/view/user/recharge");
else{
var t=this.$refs.research;
this.handleClose(),this.researchCheckInfo.isview&&t.$emit("submit","research",0)
}

}

}
,{
key:"handleDownload",value:function(){

}

}
,{
key:"handleClose",value:function(){
this.wechatDialogVisible=!1,this.cloneAlgorithmVisible=!1,this.getAlgorithmVisible=!1,this.adoptionDialogVisible=!1,this.getResearchVisible=!1,this.cloneResearchVisible=!1,this.iframeBacktestInfo.$dom&&this.iframeBacktestInfo.$dom.attr("data-flag",0),this.chooseTestDialogVisible=!1,this.commonDialogVisible=!1
}

}
,{
key:"onBindListener",value:function(){
var n=this;
document.addEventListener("scroll",function(){
var e=document.documentElement.scrollTop||document.body.scrollTop,t=document.querySelector(".jq-m-community__content");
t&&(n.isScroll=120<e,402<t.offsetHeight?n.shareStatus=!(e>t.offsetHeight-72-250-80):n.shareStatus=!0)
}
),window.onbeforeunload=function(){

}

}

}
,{
key:"handleChooseAlgorithm",value:function(e){
this.chosedAlgorithm=e,this.getAllTest()
}

}
,{
key:"handleChooseTest",value:function(e){
this.chosedTest=e,this.chosedResearchVisible=!0
}

}
,{
key:"showWarning",value:function(e,t){
this.$notify({
title:e,message:t,type:"warning",offset:120
}
)
}

}
,{
key:"ensureChoseTest",value:function(){
this.chosedTest.name?(this.chosedTestVisible=!0,this.chooseTestAddButtonVisible=!1,this.chooseTestDialogVisible=!1):this.showWarning("提示","请选择回测！")
}

}
,{
key:"getAllAlgorithm",value:function(){
var t=this;
this.$axios.post("/algorithm/index/runList").then(function(e){
t.allAlgorithm=e.data.data
}
).catch(function(e){

}
)
}

}
,{
key:"getAllTest",value:function(){
var t=this;
if(this.chosedAlgorithm.algorithmId){
var e="/algorithm/backtest/doneList?algorithmId="+this.chosedAlgorithm.algorithmId;
this.$axios.get(e).then(function(e){
t.allTest=e.data.data,t.allTest.map(function(e){
var t=100*e.overallReturn;
t=t.toFixed(2)+"%",e.name=e.name+"   -   "+t
}
)
}
).catch(function(e){

}
)
}

}

}
,{
key:"showTestDialog",value:function(){
this.chooseTestDialogVisible=!0,this.allAlgorithm=Array.from(this.allAlgorithm),this.allTest=Array.from(this.allTest)
}

}
,{
key:"deleteTestItem",value:function(){
this.chosedTest={

}
,this.chosedTestVisible=!1,this.chooseTestAddButtonVisible=!0
}

}
,{
key:"setReplyId",value:function(e){
this.repleyId=e
}

}
,{
key:"postReply",value:function(){
if(1!=this.data.forbidReply){
if(!this.isPostDisable){
this.isPostDisable=!0;
var e={

}
,t="";
if((t=this.$refs.MarkCookComponent.getOutput())&&"<p>请输入正文</p>"!=t){
t=t.replace(/</g,"< "),e["ReplyModel[postId]"]=this.id,e["ReplyModel[content]"]=t,e["ReplyModel[pReplyId]"]="",e["ReplyModel[oReplyId]"]="",e["ReplyModel[yContent]"]="";
var n=t.match(/@[^@\s]+(?=\s)/g);
if(n){
var o=n.join(", ").replace(/@/g,"");
e["ReplyModel[replyUsers]"]=o
}
else e["ReplyModel[replyUsers]"]="";
if(this.chosedTest.name?(e["ReplyModel[backtestId]"]=this.chosedTest.backtestId,e.backtestName=this.chosedTest.name):(e["ReplyModel[backtestId]"]="",e.backtestName=""),this.repleyId){
var i={

}
;
this.chosedTest.name?(i["ReplyModel[backtestId]"]=this.chosedTest.backtestId,i.backtestName=this.chosedTest.name):(i["ReplyModel[backtestId]"]="",i.backtestName=""),i["ReplyModel[content]"]=t,i["ReplyModel[replyId]"]=this.repleyId,this.updateOldReply(i)
}
else this.addNewReply(e)
}
else this.showCommonAlertDialog("请填入合适的评论内容！")
}

}
else this.showCommonAlertDialog("您已被系统禁言")
}

}
,{
key:"addNewReply",value:function(e){
var t=this,n=l.default.replySubmit;
this.repleyId="",this.$axios.post(n,e).then(function(e){
"00000"==e.data.code?(t.replyList=[],t.getReplyList(function(){
t.moveToDom(".jq-c-reply-list__add")
}
),t.$refs.MarkCookComponent.setData(""),(0,s.default)(".textarea-wrapper #inputer").val(""),t.chosedTest={

}
,t.chosedTestVisible=!1,t.chooseTestAddButtonVisible=!0):t.showCommonAlertDialog(e.data.msg||"评论失败！")
}
).catch(function(e){

}
)
}

}
,{
key:"cancelReply",value:function(){
if(this.$refs.MarkCookComponent.setData(""),(0,s.default)(".textarea-wrapper #inputer").val(""),this.chosedTest={

}
,this.chosedTestVisible=!1,this.chooseTestAddButtonVisible=!0,this.repleyId){
var e="#"+this.repleyId;
this.moveToDom(e)
}

}

}
,{
key:"updateOldReply",value:function(e){
var t=this,n=l.default.replyUpdate;
this.$axios.post(n,e).then(function(e){
"00000"==e.data.code?(t.getReplyList(function(){
var e="#"+t.repleyId;
t.moveToDom(e)
}
),t.$refs.MarkCookComponent.setData(""),(0,s.default)(".textarea-wrapper #inputer").val(""),t.chosedTest={

}
,t.chosedTestVisible=!1,t.chooseTestAddButtonVisible=!0):t.showCommonAlertDialog("编辑失败！")
}
).catch(function(e){

}
)
}

}
,{
key:"moveToDom",value:function(e){
var t=(0,s.default)(e).offset().top;
t-=110,this.$route.hash&&this.$router.push({
path:"/view/community/detail/"+this.id
}
),(0,s.default)("body,html").animate({
scrollTop:t
}
,500),this.repleyId=""
}

}
,{
key:"showCommonAlertDialog",value:function(e){
this.commonDialogString=e,this.commonDialogVisible=!0
}

}
,{
key:"isLogin",value:function(){
var t=this;
this.$axios.get(l.default.isLogIn).then(function(e){
e.data.data.isLogin?(t.loginStatus=!0,t.showLoginTip=!1):(t.loginStatus=!1,t.showLoginTip=!0)
}
)
}

}
,{
key:"gotToEdit",value:function(){
var e=["edit","edit","ask","notice","essence"][parseInt(this.data.type)]||"edit";
this.$router.push({
path:"/view/community/edit/",query:{
postType:e,postId:this.id
}

}
)
}

}
,{
key:"getIsPostAble",value:function(){
var e=this.$refs.MarkCookComponent.getOutput(),t=new RegExp("&nbsp;
","g"),n=new RegExp(" ","g");
e=(e=(e=e.replace(t,"")).replace(n,"")).trim(),this.isPostDisable=""===e||"<p>请输入正文</p>"===e||"<p></p>"===e
}

}
,{
key:"downloadFile",value:function(){
var e=this;
this.downloadFileFlag&&(window.location.href="/community/post/DownloadFile?postId="+this.id+"&fileKey="+this.fileKey+"&fileName="+this.fileName+"&fileType="+this.fileType,this.fileDownloadCount+=1,this.downloadFileFlag=!1),setTimeout(function(){
e.downloadFileFlag=!0
}
,500)
}

}
,{
key:"created",value:function(){
localStorage.removeItem("PostInfo"),localStorage.removeItem("tagInfo"),(0,k.initLoginStatus)(),this.onBindListener(),this.bindGlobalFunc(),this.getAllAlgorithm(),this.isLogin(),this.handleBrowseTime(),this.handleTaskReward()
}

}
,{
key:"mounted",value:function(){
var e=this;
this.id=this.$route.params.id,this.type=this.$route.query.type,this.getRecommendList(),this.$nextTick(function(){
e.getPostInfo(),e.getReplyList()
}
),window.addEventListener("load",function(){
var e=window.scrollY;
setTimeout(function(){
return window.scrollTo(0,e)
}
)
}
),this.$refs.communityDetail.addEventListener("click",function(e){
var t=e.target;
"A"===t.nodeName&&t.href&&(/^https?:\/\/(\w+\.?)+\.joinquant\.com\//.test(t.href)||(e.preventDefault(),window.open("/view/link/index?target="+encodeURIComponent(t.href))))
}
)
}

}
,{
key:"updated",value:function(){
0<(0,s.default)(".textarea-wrapper #inputer").length&&this.first&&((0,s.default)(".textarea-wrapper #inputer").val(""),this.first=!1)
}

}
]),x);
function x(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,x);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(x.__proto__||Object.getPrototypeOf(x)).apply(this,arguments));
return e.loginStatus=!1,e.browseTime=6,e.author={

}
,e.emblemList=[],e.id=0,e.type="algorithm",e.isScroll=!1,e.shareStatus=!0,e.likeStatus=!1,e.likeText="点赞",e.likeCount=0,e.collectStatus=!1,e.wechatDialogVisible=!1,e.adoptionDialogVisible=!1,e.wechatImgUrl="",e.researchPayCode="",e.isResearchPaySuccess=!1,e.followMap={
1:"关注",2:"已关注",3:"关注",4:"互相关注"
}
,e.isHover=!1,e.data={

}
,e.recommendList=[{
postId:1,type:"algorithm",title:"基于主成分风险平价模型的全球资产配置11",content:"各位老板好，之前我做了一些期货方面的内容，感觉很不错，大概几百人都获取了源码。 今天想做点简单的，甚至可以说简单到不可思议的。为了验证结果可靠，**我测试了很多期货品种**（4个金属、6个化工、9个农产品、7个工业品，几乎要把期货全品种都...",authorName:"聚宽小助手",authorId:1,readCount:"23.0k"
}
,{
postId:2,type:"algorithm",title:"基于主成分风险平价模型的全球资产配置22",content:"各位老板好，之前我做了一些期货方面的内容，感觉很不错，大概几百人都获取了源码。 今天想做点简单的，甚至可以说简单到不可思议的。为了验证结果可靠，**我测试了很多期货品种**（4个金属、6个化工、9个农产品、7个工业品，几乎要把期货全品种都...",authorName:"聚宽小助手",authorId:1,readCount:"23.0k"
}
,{
postId:3,type:"algorithm",title:"基于主成分风险平价模型的全球资产配置33",content:"各位老板好，之前我做了一些期货方面的内容，感觉很不错，大概几百人都获取了源码。 今天想做点简单的，甚至可以说简单到不可思议的。为了验证结果可靠，**我测试了很多期货品种**（4个金属、6个化工、9个农产品、7个工业品，几乎要把期货全品种都...",authorName:"聚宽小助手",authorId:1,readCount:"23.0k"
}
,{
postId:4,type:"algorithm",title:"基于主成分风险平价模型的全球资产配置44",content:"各位老板好，之前我做了一些期货方面的内容，感觉很不错，大概几百人都获取了源码。 今天想做点简单的，甚至可以说简单到不可思议的。为了验证结果可靠，**我测试了很多期货品种**（4个金属、6个化工、9个农产品、7个工业品，几乎要把期货全品种都...",authorName:"聚宽小助手",authorId:1,readCount:"23.0k"
}
],e.replyTotalCount=0,e.replyList=[],e.bountyList=[],e.followIcon="",e.followText="",e.getAlgorithmVisible=!1,e.cloneAlgorithmVisible=!1,e.getResearchVisible=!1,e.cloneResearchVisible=!1,e.cloneResearchByPayVisible=!1,e.cloneResearchByPayTitle="",e.cloneAlgorithmText="",e.getAlgorithmText="",e.cloneResearchText="",e.getResearchText="",e.getAlgorithmSubmitText="确定",e.getResearchSubmitText="确认支付",e.cloneAlgorithmSubmitText="确认支付",e.showPythone2Warning=!1,e.cloneResearchSubmitText="确认支付",e.integralCount=50,e.copyFail=!1,e.free=!1,e.showAlgorithm=!0,e.researchCheckInfo={

}
,e.iframeBacktestInfo={

}
,e.currentPage=1,e.adoptionItem={

}
,e.chooseTestDialogVisible=!1,e.allAlgorithm=[],e.allTest=[],e.tipStringCelue="请选择一个策略",e.tipStringHuice="请选择一个回测",e.chosedAlgorithm={

}
,e.chosedTest={

}
,e.chosedTestVisible=!1,e.chooseTestAddButtonVisible=!0,e.chosedResearchVisible=!1,e.commonDialogString="",e.commonDialogVisible=!1,e.showLoginTip=!1,e.isPostDisable=!0,e.first=!0,e.repleyId="",e.fileType="",e.fileName="",e.fileKey="",e.fileDownloadCount=0,e.fileSize="0KB",e.downloadFileFlag=!0,e
}
j([(0,a.Watch)("$route")],T.prototype,"onRouteChanged",null),T=j([(0,a.Component)({
template:n(611),components:Object.assign({

}
,c.default,{
Avatar:h.default,TagComponent:d.default,ShareComponent:u.default,ButtonComponent:p.default,ReplyListComponent:m.default,IconComponent:y.default,IframeCardComponent:f.default,MarkdownComponent:v.default,MarkCookComponent:w.default,SelectorComponent:b.default,BadgeGroupComponent:g.default,BacktotopComponent:_.default
}
)
}
)],T),t.default=T
}
,473:function(e,t,n){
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
var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,a=n(57),s=c(n(58)),l=c(n(148));
function c(e){
return e&&e.__esModule?e:{
default:e
}

}
var d=function(e,t,n,o){
var i,a=arguments.length,s=a<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":r(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var l=e.length-1;
0<=l;
l--)(i=e[l])&&(s=(a<3?i(s):3<a?i(t,n,s):i(t,n))||s);
return 3<a&&s&&Object.defineProperty(t,n,s),s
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
(p,a.Vue),o(p,[{
key:"created",value:function(){
var i=this;
this.data.length&&(Array.isArray(this.data)?this.data:this.data.split(".")).map(function(e){
var t=e.split("_")[1],n="superAuthor"===t?["share","user"].join("-"):[t,"user"].join("-"),o=e.split("_")[0]?[e.split("_")[0],i.typeMap[t]].join(" - "):i.typeMap[t];
i.badgeList.push({
icon:n,type:[t,"user"].join("-"),title:o
}
)
}
)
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
return e.badgeList=[],e.typeMap={
quant:"年度宽客",share:"分享达人",annual:"年度用户",superAuthor:"聚宽优秀作者"
}
,e
}
d([(0,a.Prop)({
default:function(){
return[]
}

}
)],u.prototype,"data",void 0),u=d([(0,a.Component)({
template:n(487),components:Object.assign({

}
,s.default,{
IconComponent:l.default
}
)
}
)],u),t.default=u
}
,482:function(e,t,n){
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
var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,a=n(57),s=d(n(58)),l=d(n(148)),c=n(102);
function d(e){
return e&&e.__esModule?e:{
default:e
}

}
var u=function(e,t,n,o){
var i,a=arguments.length,s=a<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":r(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var l=e.length-1;
0<=l;
l--)(i=e[l])&&(s=(a<3?i(s):3<a?i(t,n,s):i(t,n))||s);
return 3<a&&s&&Object.defineProperty(t,n,s),s
}
,p=document.querySelector("[name=AppPublic]").content,h=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(m,a.Vue),o(m,[{
key:"handleClose",value:function(){

}

}
,{
key:"handleToggleLikeStatus",value:function(){
if(!(0,c.isTodoLoginIndex)())return!1;
this.data.isLike="boolean"==typeof this.data.isLike?this.data.isLike:parseInt(this.data.isLike),this.data.likeCount=parseInt(this.data.likeCount),this.data.isLike=this.data.isLike?0:1,this.data.likeText=this.data.isLike?"已点赞":"点赞",this.data.likeCount=this.data.isLike?this.data.likeCount+1:this.data.likeCount-1,this.$emit("toggle-like-callback",this.data.isLike)
}

}
,{
key:"handleToggleCollectStatus",value:function(){
if(!(0,c.isTodoLoginIndex)())return!1;
this.data.isCollect=!this.data.isCollect,this.collectText=this.data.isCollect?"已收藏":"收藏",this.$emit("collect-callback",this.data.isCollect)
}

}
,{
key:"handleShowWeChatDialog",value:function(e){
this.$emit("wechat-callback",e)
}

}
,{
key:"handleRenderShareUrl",value:function(e,t){
var n=[];
for(var o in t)n.push([o,t[o]].join("="));
return[e,n=n.join("&")].join("?")
}

}
,{
key:"handleShareEvent",value:function(e){
var t=window.encodeURI(location.href),n=void 0,o=[p,"/common/img/logo-120-120.png"].join("");
switch(e){
case"collection":this.handleToggleCollectStatus();
break;
case"sina":var i={
title:this.data.title,url:t,content:"utf-8",sourceUrl:t,pic:o
}
;
window.open(this.handleRenderShareUrl("http://v.t.sina.com.cn/share/share.php",i),"_blank");
break;
case"wechat":n=["/common/QRCode/get?url=",t=window.encodeURI("https://"+location.hostname+"/community/post/detailMobile?postId="+this.data.postId+"&page=&limit=20&replyId=&tag=")].join(""),this.handleShowWeChatDialog(n);
break;
case"snowball":var a={
url:t,title:"聚宽",content:this.data.title
}
;
window.open(this.handleRenderShareUrl("https://xueqiu.com/service/share",a),"_blank")
}

}

}
,{
key:"created",value:function(){
this.data.isLike=parseInt(this.data.isLike),this.data.likeText=this.data.isLike?"已点赞":"点赞",this.collectText=this.data.isCollect?"已收藏":"收藏"
}

}
]),m);
function m(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,m);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(m.__proto__||Object.getPrototypeOf(m)).apply(this,arguments));
return e.collectText="",e.wechatDialogVisible=!1,e
}
u([(0,a.Prop)({
default:function(){

}

}
)],h.prototype,"data",void 0),u([(0,a.Prop)({
default:"column"
}
)],h.prototype,"type",void 0),u([(0,a.Prop)({
default:["like","collect","wechat","sina","snowball"]
}
)],h.prototype,"item",void 0),h=u([(0,a.Component)({
template:n(489),components:Object.assign({

}
,s.default,{
IconComponent:l.default
}
)
}
)],h),t.default=h
}
,487:function(e,t){
e.exports='<div class="jq-c-badge-group" v-if="badgeList.length>0">\n  <span\n    class="item"\n    v-for="item of badgeList"\n    :title="item.title"\n  >\n    <icon-component\n      class="jq-c-badge"\n      :class="\'jq-c-badge_\' + item.type"\n      :size="24"\n      :icon="item.icon"\n    ></icon-component>\n  </span>\n</div>\n'
}
,489:function(e,t){
e.exports='<div\n  class="jq-c-share"\n  :class="{
\n    \'jq-c-share_column\': type === \'column\',\n    \'jq-c-share_row\': type === \'row\'\n  
}
"\n>\n  <template v-if="type === \'column\'" >\n    <div class="jq-c-share__praise" v-if="item.includes(\'like\')" >\n      <div\n        class="jq-c-share__praise-icon"\n        :class="{
 \'jq-c-share__praise-icon_active\': data.isLike 
}
"\n        @click="handleToggleLikeStatus()"\n      >\n        <icon-component size="20" icon="zan" ></icon-component>\n      </div>\n      <div class="jq-c-share__praise-text" >{
{
 data.likeText 
}

}
 {
{
 data.likeCount 
}

}
</div>\n    </div>\n    <div class="jq-c-share__platform-group" >\n\n      <div v-if="item.includes(\'collect\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_collection"\n        :class="{
 \'jq-c-share__platform-item_collection-active\': data.isCollect 
}
"\n        @click="handleShareEvent(\'collection\')"\n      >\n        <el-tooltip class="item" effect="dark" :content="collectText" placement="right">\n          <icon-component icon="collection" class="collection" size="24" ></icon-component>\n        </el-tooltip>\n      </div>\n\n      <div v-if="item.includes(\'wechat\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_wechat"\n        @click="handleShareEvent(\'wechat\')"\n      >\n        <icon-component icon="wechat" size="24" ></icon-component>\n      </div>\n      <div v-if="item.includes(\'sina\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_sina"\n        @click="handleShareEvent(\'sina\')"\n      >\n        <icon-component icon="sina" size="24" ></icon-component>\n      </div>\n      <div v-if="item.includes(\'snowball\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_snowball"\n        @click="handleShareEvent(\'snowball\')"\n      >\n        <icon-component icon="snowball" size="24" ></icon-component>\n      </div>\n    </div>\n  </template>\n\n  <template v-if="type === \'row\'" >\n    <div class="jq-c-share__platform-group" >\n      <div v-if="item.includes(\'collect\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_collection"\n        :class="{
 \'jq-c-share__platform-item_collection-active\': data.isCollect 
}
"\n        @click="handleShareEvent(\'collection\')"\n      >\n        <icon-component icon="collection" class="collection" size="24" ></icon-component>\n      </div>\n      <div v-if="item.includes(\'wechat\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_wechat"\n        @click="handleShareEvent(\'wechat\')"\n      >\n        <icon-component icon="wechat" size="24" ></icon-component>\n      </div>\n      <div v-if="item.includes(\'sina\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_sina"\n        @click="handleShareEvent(\'sina\')"\n      >\n        <icon-component icon="sina" size="24" ></icon-component>\n      </div>\n      <div v-if="item.includes(\'snowball\')"\n        class="jq-c-share__platform-item jq-c-share__platform-item_snowball"\n        @click="handleShareEvent(\'snowball\')"\n      >\n        <icon-component icon="snowball" size="24" ></icon-component>\n      </div>\n    </div>\n  </template>\n</div>\n'
}
,515:function(e,t,n){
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
var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,a=n(57),s=u(n(58)),l=u(n(463)),c=u(n(516)),d=n(102);
function u(e){
return e&&e.__esModule?e:{
default:e
}

}
var p=function(e,t,n,o){
var i,a=arguments.length,s=a<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":r(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var l=e.length-1;
0<=l;
l--)(i=e[l])&&(s=(a<3?i(s):3<a?i(t,n,s):i(t,n))||s);
return 3<a&&s&&Object.defineProperty(t,n,s),s
}
,h=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(m,a.Vue),o(m,[{
key:"getAliaList",value:function(e){
var t=this;
this.$axios.get("/user/account/AliasQuery",{
params:{
q:e
}

}
).then(function(e){
200===e.status&&0<e.data.length&&(t.members=e.data)
}
).catch(function(e){

}
)
}

}
,{
key:"onAdoptionStatus",value:function(e){
this.$emit("adoption-callback",e)
}

}
,{
key:"handleAddReply",value:function(){
if(!(0,d.isTodoLoginIndex)())return!1;
this.$emit("add-reply-callback",{
content:""
}
)
}

}
,{
key:"handleSizeChange",value:function(e){

}

}
,{
key:"handleCurrentChange",value:function(e){
this.$emit("page-list-callback",e)
}

}
,{
key:"handleEditReply",value:function(e){
this.$emit("add-reply-callback",e)
}

}
,{
key:"setReplyId",value:function(e){
this.$emit("set-reply-id",e)
}

}
,{
key:"handleReplySubmit",value:function(e){
this.$emit("reply-submit",e)
}

}
,{
key:"handleFetchSubreplyList",value:function(e){
this.$emit("fetch-subreply-list",e)
}

}
,{
key:"moveToHash",value:function(e){
var t=$(e),n=0;
t.get(0)&&(n=t.offset().top-130,$("body,html").animate({
scrollTop:n
}
,500))
}

}
,{
key:"created",value:function(){
this.page=this.currentPage,this.getAliaList(""),this.$route.query.page&&(this.page=this.$route.query.page)
}

}
,{
key:"updated",value:function(){
this.moveToHash(this.$route.hash)
}

}
]),m);
function m(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,m);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(m.__proto__||Object.getPrototypeOf(m)).apply(this,arguments));
return e.members=[],e
}
p([(0,a.Prop)({
default:function(){
return[]
}

}
)],h.prototype,"list",void 0),p([(0,a.Prop)({
default:function(){
return[]
}

}
)],h.prototype,"bountyList",void 0),p([(0,a.Prop)({
default:0
}
)],h.prototype,"totalCount",void 0),p([(0,a.Prop)({
default:0
}
)],h.prototype,"postId",void 0),p([(0,a.Prop)({
default:!1
}
)],h.prototype,"isFaq",void 0),p([(0,a.Prop)({
default:!1
}
)],h.prototype,"isBounty",void 0),p([(0,a.Prop)({
default:!1
}
)],h.prototype,"isCanChooseBest",void 0),p([(0,a.Prop)({
default:1
}
)],h.prototype,"currentPage",void 0),p([(0,a.Prop)({
default:!1
}
)],h.prototype,"forbidReply",void 0),p([(0,a.Prop)({
default:!1
}
)],h.prototype,"replyByOutsite",void 0),h=p([(0,a.Component)({
template:n(519),components:Object.assign({

}
,s.default,{
ButtonComponent:l.default,ReplyItemComponent:c.default
}
)
}
)],h),t.default=h
}
,516:function(e,t,n){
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
var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){
return typeof e
}
:function(e){
return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e
}
,a=n(57),s=f(n(58)),l=f(n(463)),c=f(n(151)),d=f(n(148)),u=f(n(480)),p=f(n(490)),h=f(n(473)),m=n(102),y=f(n(517));
function f(e){
return e&&e.__esModule?e:{
default:e
}

}
var v=function(e,t,n,o){
var i,a=arguments.length,s=a<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,n):o;
if("object"===("undefined"==typeof Reflect?"undefined":r(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,n,o);
else for(var l=e.length-1;
0<=l;
l--)(i=e[l])&&(s=(a<3?i(s):3<a?i(t,n,s):i(t,n))||s);
return 3<a&&s&&Object.defineProperty(t,n,s),s
}
,b=(function(e,t){
if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);
e.prototype=Object.create(t&&t.prototype,{
constructor:{
value:e,enumerable:!1,writable:!0,configurable:!0
}

}
),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)
}
(g,a.Vue),o(g,[{
key:"onDataChanged",value:function(e,t){
this.data=e,this.data.isBest=!!this.data.isBest&&!this.data.isPostUser,this.data.isRich=parseInt(this.data.isRich),this.data.subReply.list&&this.data.subReply.list.length&&(this.isShowSubList=!0)
}

}
,{
key:"toggleAdoption",value:function(e){
this.adoption=e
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
key:"renderSubList",value:function(e){

}

}
,{
key:"fetchReplyMoreWithOutsite",value:function(){
var e=this;
return new Promise(function(t){
e.$emit("fetch-subreply-list",{
data:{
oReplyId:e.data.replyId
}
,callback:function(e){
t({
replyArr:e
}
)
}

}
)
}
)
}

}
,{
key:"handleShowReplyMore",value:function(){
var t=this;
(this.replyByOutsite?this.fetchReplyMoreWithOutsite():this.$axios.get("/community/post/replyList",{
params:{
postId:this.data.postId,oReplyId:this.data.replyId
}

}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
)).then(function(e){
t.data.subReply.list=e.replyArr,t.data.subReply.list&&t.data.subReply.list.length&&(t.isShowSubList=!0),t.data.subReply.list&&(t.data.subReply.list=t.data.subReply.list.map(function(e){
return e.user.headImgKey=(0,m.getDefaultUserImgKey)(e.user.headImgKey),e
}
),t.$forceUpdate())
}
),this.data.subReply.leaveCount=0
}

}
,{
key:"handleAdoptionResult",value:function(){
this.$emit("adoption-callback",{
data:this.data,isBounty:this.isBounty
}
)
}

}
,{
key:"handleSubmitSubText",value:function(e){
var t=this,n={

}
;
if(!this.subReplyText)return this.$notify({
title:"提示",message:"回复内容不能为空",type:"success",duration:1e3,offset:120
}
),!1;
if(this.subReplyText=this.subReplyText.replace(/</g,"< "),this.replyByOutsite){
var o=function(){
t.repleyId="",t.subReplyText="",t.isShowEditor=!1,t.handleShowReplyMore()
}
;
return this.repleyId?this.$emit("reply-submit",{
isEdit:!0,data:{
content:this.subReplyText,replyId:this.repleyId
}
,callback:function(){
o(),t.$notify({
title:"提示",message:"编辑回复成功",type:"success",duration:1e3,offset:120
}
)
}

}
):this.$emit("reply-submit",{
data:{
content:this.subReplyText,oReplyId:this.data.replyId,pReplyId:this.activeSubReplyItem?this.activeSubReplyItem.replyId:this.data.replyId
}
,callback:function(){
o(),t.$notify({
title:"提示",message:"回复成功",type:"success",duration:1e3,offset:120
}
)
}

}
)
}
this.activeSubReplyItem?(n["ReplyModel[postId]"]=this.data.postId,n["ReplyModel[replyUsers]"]=this.activeSubReplyItem.user.alias,n["ReplyModel[replyId]"]=this.activeSubReplyItem.replyId,n["ReplyModel[oReplyId]"]=this.activeSubReplyItem.oReplyId):(n["ReplyModel[postId]"]=this.data.postId,n["ReplyModel[replyUsers]"]=this.data.user.alias,n["ReplyModel[replyId]"]=this.data.replyId,n["ReplyModel[oReplyId]"]=this.data.replyId),n["ReplyModel[content]"]=this.subReplyText;
var i=this.subReplyText.match(/@[^@\s]+(?=\s)/g);
if(i){
var a=i.join(", ").replace(/@/g,"");
n["ReplyModel[replyUsers]"]=a
}
if(this.repleyId){
var s={

}
;
s["ReplyModel[content]"]=this.subReplyText,s["ReplyModel[replyId]"]=this.repleyId,this.updateOldSubreply(s)
}
else this.postNewSubReply(n)
}

}
,{
key:"postNewSubReply",value:function(e){
var n=this;
this.$axios.post("/community/reply/submit",e).then(function(e){
var t="00000"===e.data.code;
if(n.$notify({
title:"提示",message:t?"回复成功":e.data.msg||"回复失败",type:t?"success":"warning",duration:1e3,offset:120
}
),t)return e.data.data
}
).then(function(e){
n.isShowEditor=!1,n.subReplyText="",n.activeSubReplyItem=null,n.handleShowReplyMore()
}
)
}

}
,{
key:"updateOldSubreply",value:function(e){
var t=this;
this.$axios.post("/community/reply/update",e).then(function(e){
"00000"==e.data.code&&(t.isShowEditor=!1,t.$notify({
title:"提示",message:"编辑回复成功",type:"success",duration:1e3,offset:120
}
),t.subReplyText="",t.activeSubReplyItem=null,t.handleShowReplyMore(),t.repleyId="")
}
).catch(function(e){

}
)
}

}
,{
key:"handleSubItemReply",value:function(e){
if(1==this.forbidReply)return this.$notify({
title:"提示",message:"您已被系统禁言",type:"warning",duration:1e3,offset:120
}
),!1;
if(!(0,m.isTodoLoginIndex)())return!1;
var t=this.$refs.subReplyText;
this.isShowEditor=!0,this.isShowSubList=!0,e?(this.activeSubReplyItem=e,this.subReplyText=["@",e.user.alias," "].join("")):(this.activeSubReplyItem=null,this.subReplyText=["@",this.data.user.alias," "].join("")),setTimeout(function(){
return t.focus()
}
)
}

}
,{
key:"handleEditOwnerReply",value:function(e,t){
if("1"==t)this.$emit("set-reply-id",e.replyId),this.$emit("handle-edit-reply",e);
else{
var n=this.$refs.subReplyText;
this.isShowEditor=!0,this.isShowSubList=!0,this.subReplyText=e.content,this.repleyId=e.replyId,setTimeout(function(){
return n.focus()
}
)
}

}

}
,{
key:"handleSubItemDel",value:function(e,t){
var n=this;
this.data.subReply.list.splice(t,1),this.$axios.get("/community/reply/delete",{
params:{
replyId:e.replyId
}

}
).then(function(e){
if("00000"===e.data.code)return e.data.data
}
).then(function(e){
n.handleShowReplyMore(),n.$notify({
title:"提示",message:"删除回复成功",type:"success",duration:1e3,offset:120
}
)
}
)
}

}
,{
key:"created",value:function(){
this.data.subReply.list&&this.data.subReply.list.length&&(this.isShowSubList=!0)
}

}
]),g);
function g(){
!function(e,t){
if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")
}
(this,g);
var e=function(e,t){
if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return!t||"object"!=typeof t&&"function"!=typeof t?e:t
}
(this,(g.__proto__||Object.getPrototypeOf(g)).apply(this,arguments));
return e.count=1,e.adoption=!1,e.subReplyText="",e.isShowEditor=!1,e.isShowSubList=!1,e.repleyId="",e.currentQuery="",e
}
v([(0,a.Watch)("data")],b.prototype,"onDataChanged",null),v([(0,a.Prop)({
default:function(){

}

}
)],b.prototype,"data",void 0),v([(0,a.Prop)({
default:[]
}
)],b.prototype,"members",void 0),v([(0,a.Prop)({
default:0
}
)],b.prototype,"postId",void 0),v([(0,a.Prop)({
default:!1
}
)],b.prototype,"isBest",void 0),v([(0,a.Prop)({
default:!1
}
)],b.prototype,"isBounty",void 0),v([(0,a.Prop)({
default:!1
}
)],b.prototype,"forbidReply",void 0),v([(0,a.Prop)({
default:!1
}
)],b.prototype,"replyByOutsite",void 0),b=v([(0,a.Component)({
template:n(518),components:Object.assign({

}
,s.default,{
Avatar:c.default,ButtonComponent:l.default,IconComponent:d.default,MarkdownComponent:u.default,IframeCardComponent:p.default,BadgeGroupComponent:h.default,mentionUserComponent:y.default
}
)
}
)],b),t.default=b
}
,518:function(e,t){
e.exports='<div class="jq-c-reply-list__item"\n  v-if="data.user"\n  :id="data.replyId"\n  @mouseenter="toggleAdoption(true)"\n  @mouseleave="toggleAdoption(false)"\n>\n  <div class="jq-c-reply-list__user-info" >\n    <router-link target="_blank" :to="{
 path: \'/user/\' + data.user.userId 
}
" :id="data.replyKey">\n      <Avatar class="jq-c-reply-list__user-head" :src="data.user.headImgKey" :type="data.user.vipType" size="36" ></Avatar>\n    </router-link>\n    <div class="jq-c-reply-list__user-name" >\n      <router-link target="_blank" :to="{
 path: \'/user/\' + data.user.userId 
}
" >\n        <span style="cursor: pointer;
color: #333333;
" >{
{
 data.user.alias 
}

}
</span>\n      </router-link>\n      <badge-group-component v-if="data.user.emblem" :data="data.user.emblem" ></badge-group-component>\n    </div>\n\n    <div class="jq-c-reply-list__user-other" v-if="data.isBest" > 已采纳 </div>\n  </div>\n\n  <div class="jq-c-reply-list__content" >\n\n    \x3c!-- 如果是 0 则为markdown渲染 --\x3e\n    <markdown-component v-show="!data.isRich" :text="data.content" ></markdown-component>\n\n    \x3c!-- 否则富文本编辑器 --\x3e\n    <div v-if="data.isRich" v-html="data.content" ></div>\n\n    <iframe-card-component\n      :backtestId="data.backtestId"\n      :postId="postId"\n      :replyId="data.replyId"\n      v-if="data.backtestId"\n      ref="backtest"\n    ></iframe-card-component>\n  </div>\n\n  <div class="jq-c-reply-list__reply-info" >\n    <span class="jq-c-reply-list__reply-date" >发布于 {
{
 data.addTime 
}

}
 <span v-if="data.ipAddress"> · IP 属地{
{
data.ipAddress
}

}
</span></span>\n    <span\n      class="jq-c-reply-list__reply-edit"\n      @click="handleSubItemReply()"\n    >\n      <icon-component size="24" style="float: left;
" icon="comment" ></icon-component>\n      <span>回复</span>\n    </span>\n    <span\n      class="jq-c-reply-list__reply-edit"\n      @click="handleEditOwnerReply(data,\'1\')"\n      v-if="data.isOwner || data.isSelf"\n    >\n      <icon-component size="24" style="float: left;
" icon="edit1" ></icon-component>\n      <span>编辑</span>\n    </span>\n\n    <span class="jq-c-reply-list__reply-adoption"\n      v-show="adoption && data.isShowSetBest"\n      @click="handleAdoptionResult"\n    >采纳答案</span>\n  </div>\n\n  <div\n    class="jq-c-reply-list__reply-sub-list"\n    v-show="isShowSubList"\n  >\n    <div\n      v-if="data.subReply.list"\n      v-for="(item, index) of data.subReply.list"\n      class="jq-c-reply-list__item"\n    >\n      <router-link target="_blank" :to="{
 path: \'/user/\' + item.user.userId 
}
" :id="item.replyKey">\n        <Avatar class="jq-c-reply-list__user-head" :src="item.user.headImgKey" :type="item.user.vipType" size="24" ></Avatar>\n      </router-link>\n      <div class="jq-c-reply-list__content" >\n        <p>\n          <router-link target="_blank" :to="{
 path: \'/user/\' + item.user.userId 
}
" > <span style="cursor: pointer;
color: #333333;
" >{
{
 item.user.alias 
}

}
 </span> :</router-link>\n          \x3c!-- <badge-group-component v-if="item.user.emblem" :data="item.user.emblem" ></badge-group-component> --\x3e\n          <span>\n            <pre>\n              {
{
 item.content 
}

}
\n            </pre>\n          </span>\n        </p>\n      </div>\n\n      <div class="jq-c-reply-list__reply-info">\n        <span class="jq-c-reply-list__reply-date" >发布于 {
{
 item.addTime 
}

}
 <span v-if="item.ipAddress"> · IP 属地{
{
item.ipAddress
}

}
</span></span>\n        <span class="jq-c-reply-list__reply-edit" >\n          <span style="margin-right: 0px;
cursor: pointer;
" @click="handleSubItemReply(item)" >\n            <icon-component size="24" style="float: left;
" icon="comment" ></icon-component>\n            <span>回复</span>\n          </span>\n\n          \x3c!-- <span v-if="item.isOwner" style="margin-right: 0px;
cursor: pointer;
" @click="handleSubItemDel(item, index)" >\n            <icon-component size="24" style="float: left;
" icon="comment" ></icon-component>\n            <span>删除</span>\n          </span> --\x3e\n\n          <span v-if="item.isOwner || item.isSelf" style="margin-right: 0px;
cursor: pointer;
" @click="handleEditOwnerReply(item,\'2\')" >\n            <icon-component size="24" style="float: left;
" icon="edit1" ></icon-component>\n            <span>编辑</span>\n          </span>\n\n        </span>\n      </div>\n    </div>\n\n    <div class="jq-c-reply-list__reply-editor" >\n      <div class="jq-c-reply-list__reply-editor-header" >\n        <div class="jq-c-reply-list__reply-editor-prompt" @click="handleSubItemReply()" >\n          <icon-component size="24" style="float: left;
margin-top: -2px;
font-size: 24px;
" icon="edit" ></icon-component>\n          <div class="jq-c-reply-list__reply-editor-prompt-text" >添加新回复</div>\n        </div>\n\n        <div\n          v-if="data.subReply.leaveCount"\n          class="jq-c-reply-list__reply-editor-toggle"\n        >\n          <span>剩余 {
{
 data.subReply.leaveCount 
}

}
 条评论，<a class="jq-c-reply-list__reply-more" @click="handleShowReplyMore" >点击展开</a></span>\n        </div>\n      </div>\n      <div class="jq-c-reply-list__reply-editor-body" v-show="isShowEditor" >\n        <mention-user-component\n         :members="members" v-model="subReplyText" @getAliaList="getAliaList"\n        >\n          <textarea v-model="subReplyText" ref="subReplyText" placeholder="添加评论" ></textarea>\n        </mention-user-component>\n      </div>\n\n      <div class="jq-c-reply-list__reply-editor-footer" v-show="isShowEditor" >\n        <button-component\n          style="width: 120px"\n          class="jq-c-button_default jq-c-button_super-large"\n          @click.native="isShowEditor = false"\n        >取 消\n        </button-component>\n\n        <button-component\n          style="width: 120px"\n          class="jq-c-button_primary jq-c-button_super-large"\n          @click.native="handleSubmitSubText"\n        >确 定\n        </button-component>\n      </div>\n    </div>\n\n  </div>\n</div>\n\n\n\x3c!-- background-color: red;
\n＃E8ECF0\npadding: 3px 4px;
 --\x3e\n'
}
,519:function(e,t){
e.exports='<div class="jq-c-reply-list" >\n  <div class="jq-c-reply-list__header" >\n    <div class="jq-c-reply-list__title" >讨论区</div>\n    <div class="jq-c-reply-list__add" >\n      <button-component icon="add" size="12px" class="jq-c-button_link" @click.native="handleAddReply" >添加新回复\n      </button-component>\n    </div>\n  </div>\n\n  <div class="jq-c-reply-list__body" >\n    <reply-item-component\n      v-for="(item, index) of bountyList"\n      :data="item"\n      :isBest="true"\n      :forbidReply="forbidReply"\n      :key="\'reply-bounty-list\' + (item.replyId || index)"\n      >\n    </reply-item-component>\n  </div>\n\n\n  <div class="jq-c-reply-list__body" >\n    <reply-item-component\n      v-if="list"\n      v-for="(item, index) of list"\n      v-on:adoption-callback="onAdoptionStatus($event)"\n      :isBounty="isBounty"\n      :data="item"\n      :postId="postId"\n      :key="\'reply-list\' + (item.replyId || index)"\n      :members="members"\n      :forbidReply="forbidReply"\n      :replyByOutsite="replyByOutsite"\n      v-on:fetch-subreply-list="handleFetchSubreplyList"\n      v-on:reply-submit="handleReplySubmit"\n      v-on:handle-edit-reply="handleEditReply"\n      v-on:set-reply-id="setReplyId"\n      >\n    </reply-item-component>\n  </div>\n\n  <div class="block" v-if="totalCount > 20" >\n    <el-pagination\n      @size-change="handleSizeChange"\n      @current-change="handleCurrentChange"\n      :current-page.sync="page"\n      :page-size="20"\n      layout="total, prev, pager, next"\n      :total="totalCount">\n    </el-pagination>\n  </div>\n</div>\n'
}
,598:function(e,t,n){
"use strict";
Object.defineProperty(t,"__esModule",{
value:!0
}
);
t.default={
togglePostLike:"/community/post/postLike",postView:"/community/post/postView",checkBacktestView:"/community/post/checkBacktestView",checkResearchView:"/community/post/checkResearchView",dealCreditsHander:"/community/post/dealCreditsHander",postInfo:"/community/post/detailV2",heroList:"/credits/index/herolist",collect:"/community/post/collect",unCollect:"/community/post/unCollect",replyList:"/community/post/replyList",replySubmit:"/community/reply/submit",isLogIn:"/user/index/isLogin",replyUpdate:"/community/reply/update",getGoodArticlePayQRCode:"/reward/pay/getGoodArticlePayQRCode",checkPayStatus:"/reward/pay/checkPayStatus"
}

}
,611:function(e,t){
e.exports='<div class="jq-m-community-detail" ref="communityDetail">\n  <template v-if="currentPage === 1">\n    <div class="jq-c-container jq-c-container_large" v-if="type != 2">\n      <div class="jq-c-container__body" :class="{
 \'jq-c-container__body_scroll\': isScroll 
}
">\n\n        \x3c!-- 滚动到下面时出现 --\x3e\n        <div class="jq-m-community__title-top">\n          <div class="jq-m-community__title" v-html="data.title"> </div>\n        </div>\n\n        \x3c!-- 默认出现 --\x3e\n        <div class=\'jq-m-community__author-top\'>\n          <router-link target="_blank" :to="{
 path: \'/user/\' + author.userId 
}
">\n            <Avatar class="jq-m-community__author-head" :src="author.headImgKey" :type="author.vipType" size="40">\n            </Avatar>\n          </router-link>\n          <div class="jq-m-community__author-info">\n            <div class="jq-m-community__author">\n\n              <div class="jq-c-list_community__name" @click="handleTodoUserInfo(author.userId)">\n                {
{
 author.alias 
}

}
\n                <badge-group-component v-if="author.emblem" :data="author.emblem"></badge-group-component>\n              </div>\n              <div class="jq-c-list_community__date"> {
{
 data.addTime 
}

}
 <span v-if="data.ipAddress"> · IP 属地{
{
data.ipAddress
}

}
</span></div>\n            </div>\n          </div>\n\n          <div class="jq-m-community__author-edit" v-if="data.isFollow !== 5">\n            <button-component size="24" style="width: 90px;
" class="jq-c-button_large" :icon="followIcon" :class="{
\n                \'jq-c-button_gary\': (data.isFollow == 2 || data.isFollow == 4),\n                \'jq-c-button_primary-plain\': (data.isFollow == 1 || data.isFollow == 3),\n                \'jq-c-button_gary-1\': isHover\n              
}
" @mouseenter.native="handleHover(true)" @mouseleave.native="handleHover(false)"\n              @click.native="handleToggleAttention(data)"> {
{
 data.followText 
}

}
\n            </button-component>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class="jq-m-community__content" :class="{
 \'jq-m-community__content_not-top\': type == 2 
}
">\n      <share-component v-if="data.author && type != 2" v-show="shareStatus" :data="data" :key="1"\n        v-on:collect-callback="onToggleCollectStatus($event)" v-on:wechat-callback="onShowWeChatDialog($event)"\n        v-on:toggle-like-callback="onToggleLike($event)">\n      </share-component>\n\n      <div class="jq-m-community__title">\n        <span v-html="data.title"> </span>\n        <button-component v-if="data.isAuthor" size="24px" class="jq-c-button_link" @click.native="gotToEdit">编辑\n        </button-component>\n      </div>\n      <div class="jq-m-community__text" v-if="data.content">\n\n        \x3c!-- 如果是 0 则为markdown渲染 --\x3e\n        <markdown-component v-if="!data.isRich" :text="data.content"></markdown-component>\n\n        \x3c!-- 否则富文本编辑器 --\x3e\n        <div v-if="data.isRich" v-html="data.content"></div>\n\n        <p v-if="data.type == 5 && data.isPay === false" class="jq-m-community__show-more-text"><span\n            @click="articlePayHandle" id="payment-content">展开阅读全文<icon-component size="24" icon="down-one"\n              style="vertical-align: -6px;
 margin-left: -6px;
"></icon-component></span></p>\n\n        <iframe-card-component :postId="id" :backtestId="data.backtestId" v-if="data.backtestId" ref="backtest">\n        </iframe-card-component>\n\n        <iframe-card-component :isLogin="loginStatus" :type="\'research\'" :notebookType="type" :postId="id"\n          :hash="$route.hash" :count="data.notebookCloneCount" ref="research"\n          v-if="data.notebookPath && type !== undefined" v-on:clone-research-callback="onCloneResearchCallback"\n          v-on:get-research-callback="onGetResearchCallback">\n        </iframe-card-component>\n\n      </div>\n\n      \x3c!-- 下载附件 --\x3e\n      <div class="jq-m-community__file" v-if="fileName">\n        <p class="jq-m-community__file-title">\n          {
{
 fileName 
}

}
 <span>( {
{
 fileSize 
}

}
 )</span>\n        </p>\n        <div class="jq-m-community__file-right">\n          <button-component @click.native="downloadFile()" class="jq-m-community__file-btn">下载附件</button-component>\n          <span class="jq-m-community__file-count">\n            {
{
 fileDownloadCount 
}

}
\n          </span>\n        </div>\n      </div>\n\n      \x3c!-- 悬赏专属 --\x3e\n      <div class="jq-m-community__reward" v-if="data.bounty && data.bounty.amount">\n        <div class="jq-m-community__reward-info">\n          <div class="jq-m-community__reward-help">\n            <icon-component size="24" style="float: left;
" icon="rule"></icon-component>\n            <a href="https://www.joinquant.com/view/community/detail/1cb9270a249ad9bb547c3240b380602a?type=3"\n              class="jq-m-community__reward-help-icon">查看悬赏规则</a>\n          </div>\n          <div class="jq-m-community__reward-btn">¥ {
{
 data.bounty.amount 
}

}
 悬赏</div>\n          <div class="jq-m-community__reward-share">\n            <share-component v-if="data.author" :data="data" :type="\'row\'" :key="2"\n              v-on:collect-callback="onToggleCollectStatus($event)" v-on:wechat-callback="onShowWeChatDialog($event)">\n            </share-component>\n          </div>\n        </div>\n\n        <div class="jq-m-community__reward-date">\n          悬赏截止至 {
{
 data.bounty.deadline 
}

}
\n        </div>\n      </div>\n\n      <div class="jq-m-community__author-info" v-if="type == 2">\n        <div class=\'jq-m-community__author jq-m-community__author_reward\'>\n          <router-link target="_blank" :to="{
 path: \'/user/\' + author.userId 
}
"> \n            <Avatar class="jq-m-community__author-head" :src="author.headImgKey" :type="author.vipType" size="66"\n              @click.native="handleTodoUserInfo(author.userId)">\n            </Avatar>\n          </router-link>\n          <div class="jq-m-community__author-info">\n            <div class="jq-m-community__author-name" @click="handleTodoUserInfo(author.userId)"> {
{
 author.alias 
}

}
\n            </div>\n            <div class="jq-m-community__author-count-group">\n              <span>{
{
 data.addTime 
}

}
 提问</span>\n            </div>\n          </div>\n        </div>\n      </div>\n\n\n      <div class="jq-m-community__author-info" v-if="type != 2">\n        <div class="jq-m-community__option">\n          <div class=\'jq-m-community__tag-group\'>\n            <tag-component @click.native="handleTodoList(item)" v-for="(item, index) of data.tagInfo" size="large"\n              :data="item" :key="index">\n            </tag-component>\n          </div>\n        </div>\n\n        <div class=\'jq-m-community__author\'>\n          <router-link target="_blank" :to="{
 path: \'/user/\' + author.userId 
}
">\n            <Avatar class="jq-m-community__author-head" :src="author.headImgKey" :type="author.vipType" size="66"\n              @click.native="handleTodoUserInfo(author.userId)">\n            </Avatar>\n          </router-link>\n          <div class="jq-m-community__author-info">\n            <div class="jq-m-community__author-name" @click="handleTodoUserInfo(author.userId)"> {
{
 author.alias 
}

}
\n            </div>\n            <div class="jq-m-community__author-count-group">\n              <div class="jq-m-community__author-count-item"> {
{
 data.postCount 
}

}
 文章</div>\n              <div class="jq-m-community__author-count-item"> {
{
 data.followersCount 
}

}
 关注</div>\n            </div>\n          </div>\n\n          <div class="jq-m-community__author-edit" v-if="data.isFollow !== 5">\n            <button-component size="24" style="width: 90px;
" class="jq-c-button_large" :icon="followIcon" :class="{
\n                \'jq-c-button_gary\': (data.isFollow == 2 || data.isFollow == 4),\n                \'jq-c-button_primary-plain\': (data.isFollow == 1 || data.isFollow == 3),\n                \'jq-c-button_gary-1\': isHover\n              
}
" @mouseenter.native="handleHover(true)" @mouseleave.native="handleHover(false)"\n              @click.native="handleToggleAttention(data)"> {
{
 data.followText 
}

}
\n            </button-component>\n          </div>\n        </div>\n      </div>\n    </div>\n  </template>\n  \x3c!--\n  <div class="jq-m-community__recommend" >\n    <div class="jq-m-community__recommend-content" >\n      <div class="jq-m-community__recommend-title" >推荐文章</div>\n      <div class="jq-m-community__recommend-item-group" >\n        <div class="jq-m-community__recommend-item" @click="handleTodoDetail(item)" v-for="item of recommendList" >\n          <el-card class="box-card">\n            <div slot="header" class="clearfix">\n              <span> {
{
 item.title 
}

}
 </span>\n            </div>\n            <div class="text item"> {
{
 item.content 
}

}
 </div>\n            <div class="el-card__body-footer" >\n              <span class="el-card__body-author" > {
{
 item.author.alias 
}

}
 </span>\n              <span class="el-card__body-count" > {
{
 item.readCount 
}

}
 次阅读</span>\n            </div>\n          </el-card>\n        </div>\n      </div>\n    </div>\n  </div>\n --\x3e\n  <div class="jq-m-community__reply-list" v-if="type != 5">\n    <reply-list-component :list="replyList" :postId="id" :bountyList="bountyList" :currentPage="currentPage"\n      :forbidReply="data.forbidReply"\n      :totalCount="replyTotalCount" :isBounty="!!data.bounty" v-on:adoption-callback="onAdoptionStatus($event)"\n      v-on:page-list-callback="onTodoDetailByPage($event)" v-on:add-reply-callback="onAddReply"\n      v-on:set-reply-id="setReplyId"></reply-list-component>\n  </div>\n\n  <div class="jq-m-community__reply-edit" v-if="type != 5">\n    <div class="jq-c-reply-list__not-login" v-if="showLoginTip">\n      您尚未登录，请 <a href="/user/login/index?type=login">登录</a> 或 <a href="/user/login/index?type=register">注册</a> 聚宽发表回复\n    </div>\n    <div class="jq-c-reply_reply-edit-box" v-if="loginStatus">\n      <div class="jq-c-reply_reply-edit-editor">\n        \x3c!-- <ck-editor-component\n          class="jq-c-ck-editor_mini"\n          ref="CkEditorComponent"\n          v-on:change-callback="getIsPostAble($event)"\n        ></ck-editor-component> --\x3e\n\n        <mark-cook-component :showOutput="false" ref="MarkCookComponent" v-on:change-callback="getIsPostAble($event)">\n        </mark-cook-component>\n      </div>\n      <div class="jq-c-reply_reply-add-test" @click="showTestDialog" v-show="chooseTestAddButtonVisible">\n        <icon-component size="24" style="float: left;
margin-top:23px;
font-size: 24px;
width: 25px;
height: 27px;
"\n          icon="follow1"></icon-component>\n        <span class="jq-c-reply_reply-add-test-text">添加回测</span>\n      </div>\n      <div class="upload-item-show-chosed" v-show="chosedTestVisible">\n        <span class="upload-item-show-chosed_name">{
{
 chosedTest.name 
}

}
</span>\n        <span class="upload-item-show-chosed_delete" @click="deleteTestItem">\n          <icon-component size="28" icon="editor-fail"></icon-component>\n        </span>\n      </div>\n      <button class="jq-c-reply_reply-post" @click="postReply"\n        :class="{
\'jq-c-reply_reply-post-disable\':isPostDisable
}
">发送</button>\n      <button class="jq-c-reply_reply-cancel" @click="cancelReply">取消</button>\n    </div>\n  </div>\n\n  \x3c!-- 微信分享 --\x3e\n  <el-dialog title="微信分享" :visible.sync="wechatDialogVisible" :before-close="handleClose" class="wechat" center>\n    <div>打开微信“扫一扫”，打开网页后点击屏幕右上角分享按钮</div>\n    <img :src="wechatImgUrl" class="bitmap" />\n  </el-dialog>\n\n  <el-dialog title="采纳答案" :visible.sync="adoptionDialogVisible" :before-close="handleClose" center>\n    <div>\n      <span>确认采纳该答案吗?</span>\n    </div>\n\n    <span slot="footer" class="dialog-footer">\n      <button-component style="width: 120px" class="jq-c-button_primary-plain jq-c-button_super-large"\n        @click.native="adoptionDialogVisible = false">取 消\n      </button-component>\n\n      <button-component style="width: 120px" class="jq-c-button_primary jq-c-button_super-large"\n        @click.native="handleSubmitSetAdoption">确 定\n      </button-component>\n    </span>\n  </el-dialog>\n\n\n  <el-dialog title="克隆策略" :visible.sync="cloneAlgorithmVisible" :before-close="handleClose"\n    class="jq-m-community__cloneAlgorithmDialog" center>\n\n    <div>\n      <p class="integral-title"> {
{
 data.title 
}

}
 </p>\n      <div class="integral">\n        <span class="integral-count"> {
{
iframeBacktestInfo.reduce
}

}
 </span>\n        <span class="integral-text">积分</span>\n      </div>\n      <div class="integral-usable">\n        <span class="integral-usable-text">可用积分: </span>\n        <span class="integral-usable-count"> {
{
 iframeBacktestInfo.amount 
}

}
 </span>\n        <span class="integral-usable-text integral-usable-text-tips"\n          v-if="iframeBacktestInfo.reason === \'deny\'">（积分不足）</span>\n      </div>\n      <p v-if="showPythone2Warning" style="font-size: 12px;
color: #ff8440;
">此代码基于python2内核，python2内核已停用，代码可能无法正常运行，需要更改为python3代码，请谨慎克隆</p>\n    </div>\n\n    <span slot="footer" class="dialog-footer">\n\n      \x3c!-- 积分充足 --\x3e\n      <button-component style="width: 240px" class="jq-c-button_primary jq-c-button_super-large jq-c-button_not-icon"\n        @click.native="handleSubmitCloneAlgorithm" v-if="iframeBacktestInfo.reason === \'more\'">\n        {
{
 cloneAlgorithmSubmitText 
}

}
\n      </button-component>\n\n      \x3c!-- 积分不足 --\x3e\n      <button-component style="width: 240px" class="jq-c-button_primary jq-c-button_super-large jq-c-button_not-icon"\n        @click.native="handleSubmitCloneAlgorithm(\'redirect\')" v-if="iframeBacktestInfo.reason === \'deny\'">\n        {
{
 cloneAlgorithmSubmitText 
}

}
\n      </button-component>\n      <router-link to="/view/vip/charge">\n        <p class="dialog-open-vip-guide">成为聚宽VIP，社区克隆免积分>>></p>\n      </router-link>\n    </span>\n  </el-dialog>\n\n\n  <el-dialog title="获取研究" :visible.sync="getResearchVisible" :before-close="handleClose" center>\n\n    \x3c!-- 有充足积分 --\x3e\n    <div v-if="researchCheckInfo.reason === \'more\'">\n      <span> 获取研究 <a> {
{
 data.title 
}

}
 </a></span>\n      <div class="integral">\n        <span class="integral-count"> {
{
 researchCheckInfo.reduce 
}

}
 </span>\n        <span class="integral-text">积分</span>\n      </div>\n    </div>\n\n    \x3c!-- 积分不足 有免费次数 / 没有免费次数 --\x3e\n    <div class="integral-text-free" v-if="researchCheckInfo.reason === \'free\'">\n      <p> {
{
 getResearchText 
}

}
 <a>查看如何获取更多积分</a></p>\n    </div>\n\n    <div v-if="!researchCheckInfo.isview">\n      <p> {
{
 getResearchText 
}

}
</p>\n      <a>查看如何获取更多积分</a>\n    </div>\n\n    <span slot="footer" class="dialog-footer">\n      <button-component style="width: 120px" class="jq-c-button_primary-plain jq-c-button_super-large"\n        @click.native="getResearchVisible = false">取 消\n      </button-component>\n\n      <button-component style="width: 120px" class="jq-c-button_primary jq-c-button_super-large jq-c-button_not-icon"\n        @click.native="handleSubmitGetResearch"> {
{
 getResearchSubmitText 
}

}
\n      </button-component>\n      <router-link to="/view/vip/charge">\n        <p class="dialog-open-vip-guide">成为聚宽VIP，社区克隆免积分>>></p>\n      </router-link>\n    </span>\n  </el-dialog>\n\n\n  <el-dialog :title="cloneResearchByPayTitle" :visible.sync="cloneResearchByPayVisible"\n    class="jq-m-community__cloneResearchDialog" center>\n    <div v-if="researchPayCode" style="position: relative;
">\n      <span class="jq-m-community__researchPaySuccess" :style="{
\'opacity\': isResearchPaySuccess? 1:0
}
">支付成功</span>\n      <img :src="researchPayCode" style="width: 200px;
 height: auto;
">\n      <p class="jq-m-community__researchPayCodeMoney"><i></i>微信支付<span>¥{
{
articlePayMoney
}

}
</span></p>\n    </div>\n    <span v-else class="jq-m-community__researchPayCodeLoading">\n      <icon-component animation="true" size="34" icon="loading"></icon-component>\n    </span>\n  </el-dialog>\n\n\n  <el-dialog title="克隆研究" :visible.sync="cloneResearchVisible" :before-close="handleClose"\n    class="jq-m-community__cloneResearchDialog" center>\n\n    \x3c!-- 有充足积分 --\x3e\n    <div>\n      <p class="integral-title"> {
{
 data.title 
}

}
 </p>\n      <div class="integral">\n        <span class="integral-count"> {
{
researchCheckInfo.reduce
}

}
 </span>\n        <span class="integral-text">积分</span>\n      </div>\n      <div class="integral-usable">\n        <span class="integral-usable-text">可用积分: </span>\n        <span class="integral-usable-count"> {
{
 researchCheckInfo.amount 
}

}
 </span>\n        <span class="integral-usable-text integral-usable-text-tips"\n          v-if="researchCheckInfo.reason === \'deny\'">（积分不足）</span>\n      </div>\n    </div>\n\n    <span slot="footer" class="dialog-footer">\n\n      \x3c!-- 积分充足 --\x3e\n      <button-component style="width: 240px" class="jq-c-button_primary jq-c-button_super-large jq-c-button_not-icon"\n        @click.native="handleSubmitCloneResearch" v-if="researchCheckInfo.reason === \'more\'">\n        {
{
cloneResearchSubmitText
}

}
\n      </button-component>\n\n      \x3c!-- 积分不足 --\x3e\n      <button-component style="width: 240px" class="jq-c-button_primary jq-c-button_super-large jq-c-button_not-icon"\n        @click.native="handleSubmitCloneResearch(\'redirect\')" v-if="researchCheckInfo.reason === \'deny\'">\n        {
{
cloneResearchSubmitText
}

}
\n      </button-component>\n      <router-link to="/view/vip/charge">\n        <p class="dialog-open-vip-guide">成为聚宽VIP，社区克隆免积分>>></p>\n      </router-link>\n    </span>\n  </el-dialog>\n\n  \x3c!-- 选择回测 dialog  --\x3e\n  <el-dialog title="选择回测" :visible.sync="chooseTestDialogVisible" :before-close="handleClose" class="normal-test"\n    center>\n    <div class="jq-comunity-e-choose-test-wrapper">\n      <selector-component ref="SelectorComponent1" :list="allAlgorithm" :tipString="tipStringCelue"\n        @watchChild="handleChooseAlgorithm" @close="closeSelector"></selector-component>\n      <selector-component ref="SelectorComponent2" :list="allTest" :tipString="tipStringHuice"\n        @watchChild="handleChooseTest"></selector-component>\n    </div>\n    <span slot="footer" class="dialog-footer">\n      <button-component style="width: 120px;
color:#4184E1;
border-color:#4184E1;
"\n        class="jq-c-button_primary-plain-1 jq-c-button_super-large" @click.native="chooseTestDialogVisible = false">取 消\n      </button-component>\n\n      <button-component style="width: 120px" class="jq-c-button_primary jq-c-button_super-large"\n        @click.native="ensureChoseTest">确 定\n      </button-component>\n    </span>\n  </el-dialog>\n\n  \x3c!-- 公用Dialog --\x3e\n  <el-dialog title="提醒" :visible.sync="commonDialogVisible" :before-close="handleClose" center>\n    <div>{
{
 commonDialogString 
}

}
</div>\n    <span slot="footer" class="dialog-footer">\n      <button-component style="width: 120px;
color:#4184E1;
border-color:#4184E1;
"\n        class="jq-c-button_default jq-c-button_super-large" @click.native="commonDialogVisible = false">取 消\n      </button-component>\n\n      <button-component style="width: 120px" class="jq-c-button_primary jq-c-button_super-large"\n        @click.native="commonDialogVisible = false">确 定\n      </button-component>\n    </span>\n  </el-dialog>\n  <backtotop-component></backtotop-component>\n</div>'
}

}
]);
