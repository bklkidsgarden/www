/* 公告欄「找標題」：在看的人手機上篩這一頁的清單，不送出任何東西。沒有這支程式時搜尋框不出現，分類照樣能用。 */
(function () {
  var box = document.querySelector('.s-search'), none = document.querySelector('.s-none'), said = document.querySelector('.s-found');
  if (!box) return;
  var q = box.querySelector('input'), rows = Array.prototype.slice.call(document.querySelectorAll('.s-news li'));
  function flat(s) { return s.normalize('NFKC').toLowerCase().replace(/\s+/g, ''); }
  function has(t, w) {                                                          // 數字開頭的：打「1 月」不要找到「11 月」
    for (var i = t.indexOf(w); i >= 0; i = t.indexOf(w, i + 1)) if (!/^\d/.test(w) || !/\d/.test(t.charAt(i - 1))) return true;
    return false;
  }
  var texts = rows.map(function (r) { return flat(r.textContent); });
  function run() {
    var words = q.value.normalize('NFKC').replace(/(\d)\s+(?=[年月日])/g, '$1').replace(/([年月])\s+(?=\d)/g, '$1').trim().split(/\s+/).map(flat).filter(Boolean), n = 0;      // 打兩個詞：兩個都要有
    rows.forEach(function (r, i) {
      var ok = words.every(function (w) { return has(texts[i], w); });
      r.hidden = !ok;
      if (ok) n++;
    });
    none.hidden = n > 0;
    said.textContent = words.length && n ? '找到 ' + n + ' 則' : '';
  }
  q.addEventListener('input', run);
  box.hidden = false;
  run();                                                                        // 按上一頁回來時，框裡可能還留著字
})();
