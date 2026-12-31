// 左上角日期插件：把 header-title 里的站名位置换成当前日期。
// 通过 [params.page.library.js] 加载，脚本位于所有页面 body 末尾，DOM 已就绪。
// 站点标题仍保留在 <a title="阳光森林雨"> 属性里，语义与 SEO 不受影响。
(function () {
  "use strict";

  var WEEK = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

  function today() {
    var d = new Date();
    return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日 " + WEEK[d.getDay()];
  }

  function render() {
    var nodes = document.querySelectorAll(".site-clock");
    var t = today();
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t;
    }
  }

  render();

  // 每分钟比对一次，页面开着跨过零点也能自动翻页；日期没变就不动 DOM。
  setInterval(function () {
    var first = document.querySelector(".site-clock");
    if (first && first.textContent !== today()) {
      render();
    }
  }, 60000);
})();
