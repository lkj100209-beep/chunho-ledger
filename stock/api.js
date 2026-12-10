'use strict';
// 하루장부 하루장부 재고 · 서버 연결
window.HARU_APP='stock';
window.HARU_API_URL='https://script.google.com/macros/s/AKfycbxJCNZDjuJ2KtTVlVb4CYOBFcHkV-Ly5hGpB6OXnKSxL587F-9vMBsdIRp2j3_Gg8dJiQ/exec';
window.HARU_PAGES=["inventory","branch"];
window.HARU_OTHER_URL='../sales/';
window.HARU_TOKEN_KEY='haru2-token-stock';
window.HARU_DRAFT_KEY='haru-shared-draft-stock';
window.haruCall=async function(action,payload){
  let response;
  try{response=await fetch(HARU_API_URL,{method:'POST',cache:'no-store',body:JSON.stringify({...(payload||{}),action,app:HARU_APP,token:(function(){try{return localStorage.getItem(HARU_TOKEN_KEY)||window.__haruTok||''}catch(e){return window.__haruTok||''}})()})})}
  catch(e){throw Error('인터넷 연결을 확인해 주세요.')}
  let result;try{result=await response.json()}catch(e){throw Error('서버 응답을 읽지 못했습니다. 잠시 뒤 다시 시도해 주세요.')}
  if(result.code===401&&action!=='login'){try{localStorage.removeItem(HARU_TOKEN_KEY)}catch(e){}location.replace('login.html');throw Error('비밀번호를 다시 입력해 주세요.')}
  if(!result.ok)throw Error(result.error||'공동 저장에 실패했습니다.');
  return result;
};
