document.addEventListener('DOMContentLoaded',async()=>{
 const H=window.HanStudy;
 try{
  const [words,grammar]=await Promise.all([H.all('vocabulary'),H.all('grammar')]);
  document.querySelector('#wordCount').textContent=words.length.toLocaleString('vi-VN');
  document.querySelector('#grammarCount').textContent=grammar.length.toLocaleString('vi-VN');
  document.querySelector('#knownCount').textContent=(H.state.known||[]).length.toLocaleString('vi-VN');
  document.querySelector('#reviewCount').textContent=`${(H.state.again||[]).length} từ trong danh sách ôn`;
  document.querySelector('#dataLinks').innerHTML=H.LEVELS.map(l=>`<section class="card" style="padding:15px"><b>HSK ${l}</b><div class="muted" style="margin:5px 0 8px">${words.filter(w=>w.level===l).length} từ · ${grammar.filter(g=>g.level===l).length} mục ngữ pháp</div><a href="data/vocabulary/hsk${l}.json" download>Tải JSON từ vựng</a> · <a href="data/grammar/hsk${l}.json" download>Tải JSON ngữ pháp</a></section>`).join('');
 }catch(e){document.querySelector('#dataLinks').innerHTML=`<p class="empty">${H.esc(e.message)} · Hãy mở ứng dụng qua máy chủ cục bộ (HTTP), không mở trực tiếp bằng file.</p>`}
});
