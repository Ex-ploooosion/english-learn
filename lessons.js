/* 英语图文课 · 课程数据
 * 结构：window.LESSONS = [ { id, tier, chapter, title, hook, minutes, tags, body }, ... ]
 * 第一季 12 节：骨架 4 + 语法 4 + 写作翻译 4。
 */
window.LESSONS = (window.LESSONS || []).concat([
{
  id: 1, tier: 1, chapter: '第 1 章 · 句型', title: '长句先找主干',
  hook: '先找谁 + 干了什么 + 什么，剩下的都是修饰。',
  minutes: 5,
  tags: ['找主干', '定语从句', '长句拆解'],
  body: String.raw`
<p class="lead">四级阅读和翻译里，句子一长就慌。但英语长句不管多长，主干永远只有三块：<strong>谁 + 干了什么 + 什么</strong>。先把这三块拎出来，剩下的都是挂在上面的修饰。</p>

<div class="callout"><span class="co-label">一句话</span><p>先找动词，再找动词前面那个「谁」，最后找动词后面那个「什么」。中间夹着的一大堆，都是描述这三个东西的。</p></div>

<h3>先看一句长的</h3>
<div class="ex">
<span class="en"><span class="hl-s">The students</span> <span class="hl-mod">who failed the exam last week</span> <span class="hl-v">are allowed</span> <span class="hl-o">to retake it in January</span>.</span>
<span class="zh">上周考试不及格的学生，一月可以补考。</span>
</div>
<div class="legend"><span><i class="sw-s"></i>谁（主语）</span><span><i class="sw-v"></i>干了什么（谓语）</span><span><i class="sw-o"></i>什么（宾语）</span><span><i class="sw-m"></i>修饰语</span></div>

<p>拆开看只有三块：</p>
<ol class="steps">
<li><strong>谁</strong>：The students（学生）</li>
<li><strong>干了什么</strong>：are allowed（被允许）</li>
<li><strong>什么</strong>：to retake it in January（一月重考）</li>
</ol>

<p>中间那串 <code>who failed the exam last week</code> 不是主干，它只是插在 students 后面，告诉你<strong>是哪些学生</strong>。先把这段拿掉，句子立刻变简单：</p>
<div class="ex"><span class="en">The students are allowed to retake it in January.</span><span class="zh">学生们被允许一月重考。</span></div>

<h3>三个信号，认出修饰语</h3>
<div class="signals">
  <div class="signal">
    <p class="signal-key"><code>who / which / that</code> + 句子</p>
    <p class="signal-what"><b>是什么</b>定语从句，修饰前面那个名词。</p>
    <p class="signal-how"><b>怎么办</b>先括起来，看懂它说的是「哪个 / 哪些」。</p>
  </div>
  <div class="signal">
    <p class="signal-key">逗号 + <code>which / who</code></p>
    <p class="signal-what"><b>是什么</b>补充说明，不是限定。</p>
    <p class="signal-how"><b>怎么办</b>可以先跳过，不影响主干。</p>
  </div>
  <div class="signal">
    <p class="signal-key"><code>in / on / at / by / with</code> 开头的短语</p>
    <p class="signal-what"><b>是什么</b>状语或后置定语。</p>
    <p class="signal-how"><b>怎么办</b>先划掉，主干读完再回头看。</p>
  </div>
</div>

<h3>再拆一句真题味的</h3>
<div class="ex"><span class="en"><span class="hl-s">The report</span> <span class="hl-mod">published by the university</span> <span class="hl-v">shows</span> <span class="hl-o">that students who sleep less than six hours do worse in exams</span>.</span><span class="zh">大学发布的报告显示，睡眠少于六小时的学生考试发挥更差。</span></div>
<ol class="steps">
<li><strong>谁</strong>：The report（报告）</li>
<li><strong>干了什么</strong>：shows（显示）</li>
<li><strong>什么</strong>：that 后面那一整件事（宾语从句）</li>
</ol>
<p><code>published by the university</code> 是过去分词短语，修饰 report——「由大学发布的」。</p>
<p>宾语从句里面还有一层：<code>students who sleep less than six hours do worse in exams</code>。同样的办法再来一次：谁（students）→ 干了什么（do worse）→ 什么（in exams）。<code>who sleep less than six hours</code> 又是插进去的定语从句。</p>

<h4>顺带认一个搭配</h4>
<p><code>do worse</code> 是「表现更差」，不是「做得更坏」。<code>do well / do badly in exams</code> 是固定搭配：考得好 / 考得差。</p>

<div class="callout warn"><span class="co-label">易错</span><p>一个句子里好几个动词，先找<strong>没有被 who / which / that 领着的那个</strong>，它才是主干谓语。上面两句里，failed 和 sleep 都在从句里，are allowed 和 shows 才是主干。</p></div>

<div class="callout tip"><span class="co-label">翻译时反过来用</span><p>中译英先写主干：「报告显示……」「学生可以补考……」，再把修饰语一个个塞回去。别按中文语序一个词一个词翻。</p></div>

<details class="qa"><summary>自测：拆出主干——<span class="en">The book that you lent me last week is very useful.</span></summary>
<div class="qa-body"><p>谁：The book；干了什么：is；什么：very useful。</p><p><code>that you lent me last week</code> 是定语从句，修饰 book——「你上周借我的」。整句：你上周借我那本书很有用。</p></div></details>
`
},
{
  id: 2, tier: 1, chapter: '第 2 章 · 句型', title: '被动语态：be + 过去分词',
  hook: '中文的「被、由、受到、没有主语」，英文都用被动接住。',
  minutes: 5,
  tags: ['被动语态', '汉译英', '无主句'],
  body: String.raw`
<p class="lead">四级翻译里，中文常用「被、由、受到、得到」，还有大量没有主语的句子。英语对应的就是<strong>被动语态</strong>：<strong>be + 过去分词</strong>。认出这个结构，阅读里一大片句子立刻就顺了。</p>

<div class="callout"><span class="co-label">一句话</span><p>把「谁对谁做了什么」换成「谁被怎么样」：宾语提前当主语，动词变成 be + 过去分词，原来的执行者用 by 引出，不重要就省掉。</p></div>

<h3>三步换过来</h3>
<div class="ex"><span class="en">The university <span class="hl-v">published</span> the report.</span><span class="zh">大学发布了这份报告。（主动）</span></div>
<div class="ex"><span class="en">The report <span class="hl-v">was published</span> <span class="hl-mod">by the university</span>.</span><span class="zh">这份报告由大学发布。（被动）</span></div>
<ol class="steps">
<li>把原来的宾语 the report 提到句首当主语；</li>
<li>动词 publish 变成 <strong>be + 过去分词</strong>：was published（过去时，所以用 was）；</li>
<li>原来的主语用 by 引出；不重要就省略。</li>
</ol>

<h3>时态跟着 be 变</h3>
<div class="table-wrap"><table>
<tr><th>时态</th><th>被动形式</th><th>例句</th></tr>
<tr><td>一般现在</td><td>am / is / are + done</td><td>The room is cleaned every day.</td></tr>
<tr><td>一般过去</td><td>was / were + done</td><td>The report was published last week.</td></tr>
<tr><td>现在完成</td><td>have / has been + done</td><td>The problem has been solved.</td></tr>
<tr><td>含情态动词</td><td>can / must / should + be + done</td><td>This must be done today.</td></tr>
</table></div>
<p>规律只有一条：<strong>过去分词永远不变，变的只有前面的 be</strong>。时态、单复数、情态都体现在 be 上。</p>

<h3>四级翻译里最常见的四种</h3>
<div class="tmpl"><span class="t-label">1 · 「被 / 由」</span><span class="en">The bridge was built in 1998.</span><span class="zh">这座桥建于 1998 年。（中文没写「被」，英文也用被动）</span></div>
<div class="tmpl"><span class="t-label">2 · 无主句</span><span class="en">English is spoken in many countries.</span><span class="zh">很多国家说英语。（中文没有主语，英文用被动补上）</span></div>
<div class="tmpl"><span class="t-label">3 · 「受到 / 得到」</span><span class="en">The plan was widely supported.</span><span class="zh">这个计划得到了广泛支持。</span></div>
<div class="tmpl"><span class="t-label">4 · 「据说 / 据报道」</span><span class="en">It is said that the city has a long history.</span><span class="zh">据说这座城市历史悠久。</span></div>

<div class="callout warn"><span class="co-label">易错</span><p>只有<strong>及物动词</strong>能变被动。happen、appear、arrive、belong 这些不及物动词没有被动：不能说 <s>was happened</s>，要说 <code>What happened?</code>。另外 <code>be made of / from</code>（由……制成）也是固定被动，别漏 be。</p></div>

<h3>阅读里怎么用</h3>
<p>看到 <code>be + 过去分词</code>，先在心里翻成「被……」，主语通常是<strong>承受动作的人或物</strong>。比如 <code>Students are required to wear uniforms.</code>——学生（被要求）穿校服。</p>

<details class="qa"><summary>自测：翻译「这个问题已经被解决了。」</summary>
<div class="qa-body"><p>「问题」是承受动作的，用被动；「已经」提示现在完成。</p><p>The problem <strong>has been solved</strong>.——has been + 过去分词，就是现在完成的被动。</p></div></details>
`
},
{
  id: 3, tier: 1, chapter: '第 3 章 · 句型', title: '从句三兄弟：定语、状语、宾语',
  hook: '看从句前面是什么词，就知道它该翻成「……的」「因为」还是「……这件事」。',
  minutes: 6,
  tags: ['定语从句', '状语从句', '宾语从句'],
  body: String.raw`
<p class="lead">长句里最吓人的是「一个句子里套着好几个小句子」。其实只有三种套法：<strong>定语从句</strong>修饰名词，<strong>状语从句</strong>交代时间、原因、条件，<strong>宾语从句</strong>整个当动词的宾语。认出是哪一种，就知道它该翻成什么。</p>

<div class="callout"><span class="co-label">一句话</span><p>看从句前面是什么词：<strong>名词</strong>后面 → 定语；<strong>动词</strong>后面 → 宾语；句子开头或句尾、由 because / if / when 领 → 状语。</p></div>

<h3>三兄弟对照</h3>
<div class="signals">
  <div class="signal">
    <p class="signal-key"><code>who / which / that</code> + 句子，跟在名词后</p>
    <p class="signal-what"><b>定语从句</b>修饰前面那个名词，翻译成「……的」。</p>
    <p class="signal-how"><b>例句</b>The man <b>who lives next door</b> is a teacher.（住在隔壁的那个人是老师。）</p>
  </div>
  <div class="signal">
    <p class="signal-key"><code>because / although / if / when / while</code> + 句子</p>
    <p class="signal-what"><b>状语从句</b>交代原因、让步、条件、时间。</p>
    <p class="signal-how"><b>例句</b><b>Because it rained</b>, we stayed at home.（因为下雨，我们待在家里。）</p>
  </div>
  <div class="signal">
    <p class="signal-key"><code>that / if / whether</code> + 句子，跟在动词后</p>
    <p class="signal-what"><b>宾语从句</b>整个从句当动词的宾语，翻译成「……这件事」。</p>
    <p class="signal-how"><b>例句</b>He said <b>that he would come</b>.（他说他会来。）</p>
  </div>
</div>

<h3>一眼分清：看位置</h3>
<div class="table-wrap"><table>
<tr><th>从句前面</th><th>是什么</th><th>怎么翻</th></tr>
<tr><td>名词</td><td>定语从句</td><td>……的（人 / 物）</td></tr>
<tr><td>动词</td><td>宾语从句</td><td>……（这件事）</td></tr>
<tr><td>句首 / 句尾，或由 because / if 领</td><td>状语从句</td><td>因为 / 如果 / 当……</td></tr>
</table></div>

<h3>拆一句混合的</h3>
<div class="ex"><span class="en">Students <span class="hl-mod">who want to improve their English</span> should read more, <span class="hl-mod">because reading helps build vocabulary</span>.</span><span class="zh">想提高英语的学生应该多阅读，因为阅读有助于积累词汇。</span></div>
<ol class="steps">
<li>主干：Students should read more（学生应该多读）。</li>
<li><code>who want to improve their English</code> 跟在名词 Students 后面 → 定语从句，「想提高英语的」。</li>
<li><code>because reading helps build vocabulary</code> 由 because 领 → 状语从句，「因为……」。</li>
</ol>

<div class="callout warn"><span class="co-label">易错</span><p><code>that</code> 有两副面孔：跟在名词后是定语从句（The book <b>that</b> I bought），跟在 say / think / believe 后是宾语从句（He said <b>that</b> he was tired）。</p><p><code>if</code> 也有两副面孔：跟在 ask / wonder / know 后是「是否」；在句首或表示条件时是「如果」。<code>I don't know if he will come.</code>（是否）／<code>If it rains, we will stay home.</code>（如果）</p></div>

<div class="callout tip"><span class="co-label">写作时怎么用</span><p>想让句子长一点、像样一点，最省力的办法就是加一个定语从句或 because 从句：<code>Students who ... should ...</code>、<code>... because ...</code>。别硬写长难句。</p></div>

<details class="qa"><summary>自测：指出下面句子里两个从句各是什么——<span class="en">The book that you lent me is useful because it explains grammar clearly.</span></summary>
<div class="qa-body"><p><code>that you lent me</code> 跟在名词 book 后 → 定语从句，「你借我的那本书」。</p><p><code>because it explains grammar clearly</code> 由 because 领 → 状语从句，「因为它把语法讲得很清楚」。</p></div></details>
`
},
{
  id: 4, tier: 1, chapter: '第 4 章 · 句型', title: '非谓语：to do / doing / done',
  hook: '一个句子只能有一个谓语，第二个动词要降级。',
  minutes: 6,
  tags: ['非谓语', '不定式', '分词'],
  body: String.raw`
<p class="lead">英语一个句子里<strong>只能有一个谓语动词</strong>。出现第二个动词，就得把它「降级」成非谓语：to do、doing 或 done。这三种怎么选，只看两件事：<strong>主动还是被动</strong>，以及<strong>发生在谓语之前还是之后</strong>。</p>

<div class="callout"><span class="co-label">一句话</span><p>主动、正在进行 → doing；被动、已经完成 → done；目的、将要发生 → to do。</p></div>

<h3>三种各管什么</h3>
<div class="signals">
  <div class="signal">
    <p class="signal-key"><code>to do</code></p>
    <p class="signal-what"><b>管</b>目的、打算、将要发生的事。</p>
    <p class="signal-how"><b>例句</b>I want <b>to learn</b> English well.（我想学好英语。）</p>
  </div>
  <div class="signal">
    <p class="signal-key"><code>doing</code></p>
    <p class="signal-what"><b>管</b>主动、正在进行、伴随。</p>
    <p class="signal-how"><b>例句</b>The man <b>standing</b> at the door is my teacher.（站在门口的人是我老师。）</p>
  </div>
  <div class="signal">
    <p class="signal-key"><code>done</code></p>
    <p class="signal-what"><b>管</b>被动、已经完成。</p>
    <p class="signal-how"><b>例句</b>The report <b>published</b> by the university shows an interesting trend.（大学发布的报告显示了一个有趣的趋势。）</p>
  </div>
</div>

<h3>三步选对</h3>
<ol class="steps">
<li>先找句子的<strong>谓语</strong>（已经有时态的那个动词），把它排除。</li>
<li>看剩下的动词和它的逻辑主语是<strong>主动</strong>还是<strong>被动</strong>。</li>
<li>主动且进行 → doing；被动或完成 → done；表目的、将要 → to do。</li>
</ol>

<h3>固定搭配，直接背</h3>
<div class="table-wrap"><table>
<tr><th>后面跟 doing</th><th>后面跟 to do</th></tr>
<tr><td>enjoy / mind / finish / avoid / practice</td><td>want / hope / decide / plan / refuse</td></tr>
<tr><td>介词后：look forward to doing, be used to doing</td><td>in order to do（为了做）</td></tr>
</table></div>

<div class="callout warn"><span class="co-label">易错</span><p><code>look forward to</code> 里的 to 是介词，后面跟 doing，不是 to do：<s>look forward to see you</s> → <code>look forward to seeing you</code>。</p><p><code>be used to doing</code> 是「习惯于」，<code>used to do</code> 是「过去常常」，两个意思完全不同。</p></div>

<div class="callout tip"><span class="co-label">写作里怎么用</span><p>用非谓语能省掉一个从句，句子更紧凑：<code>People living in cities ...</code> 比 <code>People who live in cities ...</code> 更利落。但拿不准时，写从句更安全。</p></div>

<details class="qa"><summary>自测：填对形式——<span class="en">The problems ___ (mention) in the report need to be solved.</span></summary>
<div class="qa-body"><p>谓语是 need，mention 要和 problems 构成<strong>被动</strong>（问题被提到）→ 用过去分词 <strong>mentioned</strong>。</p><p>整句：The problems mentioned in the report need to be solved.（报告里提到的问题需要解决。）</p></div></details>
`
},
{
  id: 5, tier: 2, chapter: '第 5 章 · 语法', title: '时态三兄弟：过去、现在完成、过去完成',
  hook: '判断只看一件事：这个动作和「现在」有没有关系。',
  minutes: 6,
  tags: ['一般过去', '现在完成', '过去完成'],
  body: String.raw`
<p class="lead">四级写作和翻译最常考的三个时态，不用背 16 种。先把这三个分清：<strong>一般过去</strong>讲过去的一件事，<strong>现在完成</strong>讲过去发生但影响现在，<strong>过去完成</strong>讲「过去的过去」。</p>

<div class="callout"><span class="co-label">一句话</span><p>动作和现在有关系吗？没有 → 一般过去；有 → 现在完成。两个过去动作比先后 → 过去完成。</p></div>

<h3>三种时态对照</h3>
<div class="table-wrap"><table>
<tr><th>时态</th><th>形式</th><th>管什么</th><th>信号词</th></tr>
<tr><td>一般过去</td><td>did</td><td>过去发生，和现在无关</td><td>yesterday, last week, in 2020, ago</td></tr>
<tr><td>现在完成</td><td>have / has done</td><td>过去发生，结果影响现在</td><td>already, yet, just, ever, never, since, for</td></tr>
<tr><td>过去完成</td><td>had done</td><td>过去的过去，比另一个过去动作更早</td><td>by the time, before, after</td></tr>
</table></div>

<h3>同一件事，三种说法</h3>
<div class="ex"><span class="en">I lost my key yesterday.</span><span class="zh">我昨天把钥匙丢了。（只说这件事，现在找没找到不管）</span></div>
<div class="ex"><span class="en">I have lost my key, so I can't open the door.</span><span class="zh">我把钥匙丢了，所以开不了门。（丢的结果影响现在）</span></div>
<div class="ex"><span class="en">I had lost my key before I left home.</span><span class="zh">我出门之前就把钥匙丢了。（丢钥匙比出门更早）</span></div>

<h3>两个最容易错的点</h3>
<div class="callout warn"><span class="co-label">易错</span><p><strong>1. 现在完成不能和明确的过去时间连用。</strong>说 <code>yesterday</code>、<code>last week</code>、<code>in 2020</code>，就用一般过去：<s>I have seen him yesterday</s> → <code>I saw him yesterday</code>。</p><p><strong>2. since 后面跟时间点，for 后面跟时间段。</strong><code>I have lived here since 2020.</code>（自从 2020 年）／<code>I have lived here for three years.</code>（三年了）。两句主句都用现在完成。</p></div>

<div class="callout tip"><span class="co-label">写作模板</span><p><code>It has been three years since I came to this city.</code>（我来这座城市三年了。）<code>I have learned that ...</code>（我已经认识到……）这两句在作文里很好用。</p></div>

<details class="qa"><summary>自测：When I arrived at the station, the train ___.（用 leave 的适当形式）</summary>
<div class="qa-body"><p>「到达」是过去，「火车开走」比到达更早 → 过去的过去 → <strong>had left</strong>。</p><p>When I arrived at the station, the train had left.（我到车站时，火车已经开走了。）</p></div></details>
`
},
{
  id: 6, tier: 2, chapter: '第 6 章 · 语法', title: '主谓一致：写作里最便宜的扣分点',
  hook: '主语单数，谓语就单数；别被中间的介词短语带跑。',
  minutes: 5,
  tags: ['主谓一致', '写作检查', '单复数'],
  body: String.raw`
<p class="lead">写作里最冤的扣分不是词汇不高级，而是<strong>主语和谓语单复数对不上</strong>。这条规则不难，但一紧张就漏。写完专门花三十秒检查这一项，至少救回一两分。</p>

<div class="callout"><span class="co-label">一句话</span><p>找<strong>真正的主语</strong>，别看它后面跟着的那串介词短语；主语单数谓语单数，主语复数谓语复数。</p></div>

<h3>四条高频规则</h3>
<div class="table-wrap"><table>
<tr><th>主语长这样</th><th>谓语用</th><th>例子</th></tr>
<tr><td>The number of + 复数名词</td><td>单数</td><td>The number of students <b>is</b> increasing.</td></tr>
<tr><td>A number of + 复数名词</td><td>复数</td><td>A number of students <b>are</b> interested.</td></tr>
<tr><td>each / every / everyone / nobody</td><td>单数</td><td>Each student <b>has</b> a book.</td></tr>
<tr><td>either ... or / neither ... nor</td><td>就近</td><td>Neither the teacher nor the students <b>are</b> here.</td></tr>
</table></div>

<h3>别被中间的字骗了</h3>
<div class="ex"><span class="en">The quality of the products <span class="hl-v">is</span> very important.</span><span class="zh">产品的质量非常重要。（主语是 quality，不是 products）</span></div>
<div class="ex"><span class="en">Students in this school <span class="hl-v">have</span> access to the library.</span><span class="zh">这所学校的学生可以使用图书馆。（主语是 students，不是 school）</span></div>

<h3>几个容易看错的词</h3>
<ul>
<li><strong>news, information, advice, furniture</strong> 不可数，谓语用单数：The news <b>is</b> surprising.</li>
<li><strong>family, team, class</strong> 强调整体用单数，强调成员用复数：My family <b>is</b> large. / My family <b>are</b> all teachers.</li>
<li><strong>everyone, somebody</strong> 看着像复数，其实是单数：Everyone <b>knows</b> the answer.</li>
</ul>

<div class="callout warn"><span class="co-label">易错</span><p>作文开头最常见的一句：<s>More and more students likes part-time jobs.</s> → <code>More and more students like part-time jobs.</code></p></div>

<details class="qa"><summary>自测：改错——<span class="en">The number of people who use mobile phones are increasing.</span></summary>
<div class="qa-body"><p>主语是 <strong>The number</strong>（数量），不是 people，谓语要用单数 <strong>is</strong>。</p><p>The number of people who use mobile phones <strong>is</strong> increasing.</p></div></details>
`
},
{
  id: 7, tier: 2, chapter: '第 7 章 · 语法', title: '比较级与最高级：写作里的万能句型',
  hook: '两者比较用 -er / more，三者以上用 -est / most。',
  minutes: 5,
  tags: ['比较级', '最高级', '作文句型'],
  body: String.raw`
<p class="lead">比较级和最高级不只是语法题，它们是作文里最好用的句型：<strong>more and more</strong>、<strong>the more ..., the more ...</strong>、<strong>one of the most ...</strong>。先把形式记对，再拿去套。</p>

<div class="callout"><span class="co-label">一句话</span><p>两者比用比较级（-er / more），三者以上用最高级（-est / most）；<code>than</code> 前面一定是比较级。</p></div>

<h3>形式怎么变</h3>
<div class="table-wrap"><table>
<tr><th>词</th><th>比较级</th><th>最高级</th></tr>
<tr><td>短词（1–2 音节）</td><td>tall → taller</td><td>tallest</td></tr>
<tr><td>以 y 结尾</td><td>happy → happier</td><td>happiest</td></tr>
<tr><td>长词（多音节）</td><td>important → more important</td><td>most important</td></tr>
<tr><td>不规则</td><td>good → better, bad → worse, many → more</td><td>best, worst, most</td></tr>
</table></div>

<h3>三个万能句型</h3>
<div class="tmpl"><span class="t-label">1 · 越来越……</span><span class="en">More and more people choose to live in cities.</span><span class="zh">越来越多的人选择住在城市。</span></div>
<div class="tmpl"><span class="t-label">2 · 越……越……</span><span class="en">The more you practice, the better you will be.</span><span class="zh">你练得越多，就会越好。</span></div>
<div class="tmpl"><span class="t-label">3 · 最……之一</span><span class="en">Reading is one of the most important ways to learn a language.</span><span class="zh">阅读是学一门语言最重要的方式之一。</span></div>

<div class="callout warn"><span class="co-label">易错</span><p><strong>别双层比较：</strong><s>more better</s>、<s>more easier</s> 都是错的，选一种就行。</p><p><strong>as ... as 中间用原级：</strong><code>as important as</code>，不是 <s>as more important as</s>。</p><p><strong>最高级前通常加 the：</strong><code>the best way</code>、<code>the most important</code>。</p></div>

<details class="qa"><summary>自测：翻译「英语是世界上最广泛使用的语言之一。」</summary>
<div class="qa-body"><p>English is <strong>one of the most widely used</strong> languages in the world.</p><p>「最广泛使用的」→ the most widely used；「之一」→ one of the + 复数名词。</p></div></details>
`
},
{
  id: 8, tier: 2, chapter: '第 8 章 · 阅读', title: '选词填空：先判词性，再选词',
  hook: '不是读懂再选，是看空前后要什么词性。',
  minutes: 6,
  tags: ['选词填空', '词性判断', '四级阅读'],
  body: String.raw`
<p class="lead">四级选词填空 15 个词选 10 个，很多人靠语感硬读，最后时间不够。正确做法是：<strong>先给每个词标词性，再看每个空前后需要什么词性</strong>，把 15 选 1 变成 3 选 1。</p>

<div class="callout"><span class="co-label">一句话</span><p>空前面是冠词或形容词 → 填名词；空前面是主语 → 填谓语动词；空后面是名词 → 可能填形容词；修饰动词或形容词 → 填副词。</p></div>

<h3>四步做一题</h3>
<ol class="steps">
<li><strong>标词性。</strong>拿到 15 个词，先在旁边写 n.（名）、v.（动）、adj.（形）、adv.（副）。带 -tion / -ment / -ness 的多是名词，带 -ly 的多是副词（但不绝对）。</li>
<li><strong>看空前后。</strong>按下面的信号表判断这里缺什么词性。</li>
<li><strong>看形式。</strong>确定是动词后，再看时态、单三、被动；确定是名词后，再看单复数。</li>
<li><strong>通读。</strong>填完把整段读一遍，意思和语法都顺才算对。</li>
</ol>

<h3>空前后信号表</h3>
<div class="table-wrap"><table>
<tr><th>空的前后</th><th>缺什么</th></tr>
<tr><td>a / an / the / 形容词 / 介词 后面</td><td>名词</td></tr>
<tr><td>主语后面、还没谓语</td><td>动词（注意时态和单三）</td></tr>
<tr><td>名词前面</td><td>形容词</td></tr>
<tr><td>动词 / 形容词 / 整个句子前面</td><td>副词</td></tr>
</table></div>

<h3>看一个空</h3>
<div class="ex"><span class="en">The government has taken effective ___ to protect the environment.</span><span class="zh">政府已经采取了有效措施来保护环境。</span></div>
<p>空前面是形容词 effective，后面没有名词 → 这里缺名词。在名词候选里找「措施」：<strong>measures</strong>。同时注意它要用复数。</p>

<div class="callout warn"><span class="co-label">易错</span><p><strong>-ly 不一定是副词：</strong>friendly、lovely、daily 是形容词。</p><p><strong>一个词可能有多种词性：</strong>record（名词「记录」/ 动词「记录」）、increase（名词「增长」/ 动词「增长」）。先按空位判断，再选意思。</p><p><strong>动词别忘了形式：</strong>第三人称单数加 -s，过去式加 -ed，被动用 -ed。</p></div>

<div class="callout tip"><span class="co-label">时间分配</span><p>选词填空只占 5%，别超过 8 分钟。先把最有把握的 5–6 个填上，剩下的靠词性排除，别在一两个空上死磕。</p></div>

<details class="qa"><summary>自测：判断空里缺什么词性——<span class="en">With the rapid ___ of technology, our life has changed greatly.</span></summary>
<div class="qa-body"><p>空前面是形容词 rapid，后面是介词 of → 缺<strong>名词</strong>。答案是 <strong>development</strong>（发展）。</p><p>整句：With the rapid development of technology, our life has changed greatly.</p></div></details>
`
},
{
  id: 9, tier: 3, chapter: '第 9 章 · 写作', title: '四级作文：三段，每段一句骨架',
  hook: '120–180 词不用现场发挥：开头点题、中间两点、结尾一句建议。',
  minutes: 6,
  tags: ['三段式', '万能句', '写作模板'],
  body: String.raw`
<p class="lead">四级作文 30 分钟、120–180 词，评分最看<strong>结构清楚、句子别错</strong>，不是看词汇多高级。三段式是最稳的：开头点题，中间两点，结尾建议。</p>

<div class="callout"><span class="co-label">一句话</span><p>每段第一句写骨架句，后面用简单句补细节。宁可句子短，也别写自己拿不准的长句。</p></div>

<h3>整篇长这样</h3>
<div class="flow">
  <div class="flow-step"><b>第一段 · 点题</b>现象是什么 + 我的看法</div>
  <div class="flow-arrow">→</div>
  <div class="flow-step"><b>第二段 · 理由</b>第一个原因 + 第二个原因</div>
  <div class="flow-arrow">→</div>
  <div class="flow-step"><b>第三段 · 结论</b>一句总结 + 一句建议</div>
</div>

<h3>第一段：两句话点题</h3>
<div class="tmpl"><span class="t-label">现象 + 观点</span><span class="en">Nowadays, more and more college students choose to take part-time jobs. In my opinion, this trend has both advantages and disadvantages.</span><span class="zh">如今，越来越多的大学生选择做兼职。在我看来，这一趋势有利也有弊。</span></div>
<p>骨架：<code>Nowadays, more and more + 人 + 动词 ...</code>，再接 <code>In my opinion, ...</code>。两句就够，别在第一段展开。</p>

<h3>第二段：两个理由，各一句</h3>
<div class="tmpl"><span class="t-label">First / Second</span><span class="en">First, part-time jobs can help students gain work experience. Second, they may distract students from their studies.</span><span class="zh">第一，兼职能帮学生积累工作经验。第二，它们可能让学生分心、影响学习。</span></div>
<p>连接词就用 <code>First / Second / Besides / What's more</code>，不需要花哨。每点后面补一句原因或例子，这一段就够 80 词了。</p>

<h3>第三段：总结 + 建议</h3>
<div class="tmpl"><span class="t-label">In conclusion</span><span class="en">In conclusion, part-time jobs are a double-edged sword. Students should keep a balance between work and study.</span><span class="zh">总之，兼职是一把双刃剑。学生应该在工作和学习之间保持平衡。</span></div>
<p><code>In conclusion, ...</code> 开头，最后一句用 <code>should / it is advisable to ...</code> 提建议。收尾别开新话题。</p>

<h3>十个能直接用的句子</h3>
<div class="table-wrap"><table>
<tr><th>中文</th><th>英文</th></tr>
<tr><td>随着……的发展</td><td>With the development of ...</td></tr>
<tr><td>越来越多的人……</td><td>More and more people ...</td></tr>
<tr><td>起着重要作用</td><td>play an important role in ...</td></tr>
<tr><td>一方面……另一方面……</td><td>On the one hand, ... On the other hand, ...</td></tr>
<tr><td>不仅……而且……</td><td>not only ... but also ...</td></tr>
<tr><td>在我看来</td><td>In my opinion / From my point of view</td></tr>
<tr><td>例如</td><td>For example / For instance</td></tr>
<tr><td>因此</td><td>Therefore / As a result</td></tr>
<tr><td>总之</td><td>In conclusion / To sum up</td></tr>
<tr><td>应该做某事</td><td>should do / it is advisable to do</td></tr>
</table></div>

<div class="callout warn"><span class="co-label">易错</span><p>三个最扣分的点：① 主谓不一致（<s>More and more students likes</s>）；② 两个句子硬拼，中间没有连词（<s>Students like part-time jobs they can earn money</s>）；③ 全篇一般现在时，突然冒出一个过去时。写完留两分钟专门查这三样。</p></div>

<details class="qa"><summary>自测：给「学生该不该带手机进课堂」写第一段两句。</summary>
<div class="qa-body"><p>参考：<span class="en">Nowadays, more and more students bring mobile phones into the classroom. In my opinion, this habit does more harm than good.</span></p><p>第一句点现象，第二句亮观点。<code>do more harm than good</code>（弊大于利）是很好用的观点句。</p></div></details>
`
},
{
  id: 10, tier: 3, chapter: '第 10 章 · 翻译', title: '汉译英：先拆中文，再拼英文',
  hook: '中文一句话好几个动词，英文只能留一个当谓语。',
  minutes: 6,
  tags: ['汉译英', '拆句', '四级翻译'],
  body: String.raw`
<p class="lead">四级翻译不是逐字替换，而是<strong>先把中文拆成「谁 + 做什么 + 其他」，再用英文拼起来</strong>。中文爱用动词串，英文一个句子只留一个谓语，其余的都要降级。</p>

<div class="callout"><span class="co-label">一句话</span><p>先找中文的主干，把它翻成英文主句；剩下的动词用 to do / doing / done / 从句处理，别一个句子里堆三个谓语。</p></div>

<h3>四步拆一句</h3>
<p>题目：「随着经济的发展，越来越多的中国人选择出国旅游。」</p>
<ol class="steps">
<li><strong>找主干：</strong>中国人选择旅游（Chinese people choose to travel）。</li>
<li><strong>处理修饰：</strong>「越来越多的」→ more and more；「出国」→ abroad。</li>
<li><strong>处理状语：</strong>「随着经济的发展」→ With the development of the economy。</li>
<li><strong>拼起来：</strong><span class="en">With the development of the economy, more and more Chinese people choose to travel abroad.</span></li>
</ol>

<h3>中文结构 → 英文套路</h3>
<div class="table-wrap"><table>
<tr><th>中文</th><th>英文</th></tr>
<tr><td>随着……</td><td>With the development / growth of ...</td></tr>
<tr><td>……的（人 / 物）</td><td>定语从句，或 doing / done 短语</td></tr>
<tr><td>不仅……而且……</td><td>not only ... but also ...</td></tr>
<tr><td>据说 / 据报道</td><td>It is said / reported that ...</td></tr>
<tr><td>越来越……</td><td>more and more ... / increasingly ...</td></tr>
<tr><td>起着重要作用</td><td>play an important role in ...</td></tr>
</table></div>

<h3>没有主语怎么办</h3>
<div class="ex"><span class="en">English is spoken in many countries.</span><span class="zh">很多国家说英语。（中文无主语 → 英文用被动）</span></div>
<div class="ex"><span class="en">It is important to protect the environment.</span><span class="zh">保护环境很重要。（用 it 占位）</span></div>
<div class="ex"><span class="en">We should pay more attention to education.</span><span class="zh">应该更加重视教育。（补一个 we）</span></div>

<div class="callout warn"><span class="co-label">易错</span><p>① 逐字翻：「随着经济发展」不是 <s>with the economy develops</s>，with 后面跟名词短语。<br>② 动词堆叠：一句话里出现两个谓语，中间没有连词。<br>③ 漏掉主语：中文无主句直接照搬，英文句子缺主语。</p></div>

<div class="callout tip"><span class="co-label">考场策略</span><p>先保证<strong>主干翻对、时态统一、主谓一致</strong>，再想修饰。不确定的高级词换成会的简单词，分数反而稳。</p></div>

<details class="qa"><summary>自测：翻译「中国是一个历史悠久的国家。」</summary>
<div class="qa-body"><p>主干：中国是一个国家（China is a country）。</p><p>「历史悠久的」修饰国家 → <code>with a long history</code> 或定语从句 <code>which has a long history</code>。</p><p>参考答案：China is a country with a long history.</p></div></details>
`
},
{
  id: 11, tier: 3, chapter: '第 11 章 · 翻译', title: '文化与社会词块：翻译里的中国概念',
  hook: '四级翻译考的往往不是难词，是「中国概念怎么用英文说」。',
  minutes: 6,
  tags: ['文化词', '词块', '四级翻译'],
  body: String.raw`
<p class="lead">四级翻译的题目年年换，但翻来覆去就是那几类：传统文化、节日、经济、社会、教育、科技。每类背几个<strong>固定词块</strong>，比临场造词稳得多。</p>

<div class="callout"><span class="co-label">一句话</span><p>遇到中国特有概念，优先用「形容词 + 名词」的固定说法；拿不准就换个说法解释，别硬造。</p></div>

<h3>传统文化</h3>
<div class="table-wrap"><table>
<tr><th>中文</th><th>英文</th></tr>
<tr><td>传统文化</td><td>traditional culture</td></tr>
<tr><td>文化遗产</td><td>cultural heritage</td></tr>
<tr><td>非物质文化遗产</td><td>intangible cultural heritage</td></tr>
<tr><td>春节 / 中秋节</td><td>the Spring Festival / the Mid-Autumn Festival</td></tr>
<tr><td>赛龙舟</td><td>dragon boat racing</td></tr>
<tr><td>剪纸</td><td>paper cutting</td></tr>
</table></div>

<h3>经济与社会</h3>
<div class="table-wrap"><table>
<tr><th>中文</th><th>英文</th></tr>
<tr><td>经济发展</td><td>economic development</td></tr>
<tr><td>生活水平</td><td>living standards</td></tr>
<tr><td>城镇化</td><td>urbanization</td></tr>
<tr><td>人口老龄化</td><td>population aging</td></tr>
<tr><td>环境保护</td><td>environmental protection</td></tr>
<tr><td>可持续发展</td><td>sustainable development</td></tr>
</table></div>

<h3>教育与科技</h3>
<div class="table-wrap"><table>
<tr><th>中文</th><th>英文</th></tr>
<tr><td>义务教育</td><td>compulsory education</td></tr>
<tr><td>高等教育</td><td>higher education</td></tr>
<tr><td>移动支付</td><td>mobile payment</td></tr>
<tr><td>高铁</td><td>high-speed railway</td></tr>
<tr><td>共享单车</td><td>shared bicycles</td></tr>
<tr><td>电子商务</td><td>e-commerce</td></tr>
</table></div>

<h3>三个万能动词</h3>
<div class="tmpl"><span class="t-label">play an important role in</span><span class="en">Traditional culture plays an important role in our daily life.</span><span class="zh">传统文化在我们的日常生活中起着重要作用。</span></div>
<div class="tmpl"><span class="t-label">be regarded as</span><span class="en">The Spring Festival is regarded as the most important festival in China.</span><span class="zh">春节被认为是中国最重要的节日。</span></div>
<div class="tmpl"><span class="t-label">contribute to</span><span class="en">Mobile payment contributes to the development of the economy.</span><span class="zh">移动支付为经济发展做出了贡献。</span></div>

<div class="callout warn"><span class="co-label">易错</span><p>专有名词首字母大写：<code>the Spring Festival</code>、<code>the Great Wall</code>。<br>不可数的别加 s：<code>heritage</code>、<code>education</code>、<code>development</code>。<br>「高铁」用 high-speed railway，不用 <s>high iron</s>。</p></div>

<details class="qa"><summary>自测：翻译「越来越多的外国人对中国传统文化感兴趣。」</summary>
<div class="qa-body"><p>More and more foreigners are interested in traditional Chinese culture.</p><p><code>be interested in</code>（对……感兴趣）是固定搭配；「中国传统文化」→ traditional Chinese culture。</p></div></details>
`
},
{
  id: 12, tier: 3, chapter: '第 12 章 · 写作', title: '作文模板：现象类与观点类',
  hook: '两套骨架，考场上直接往里填。',
  minutes: 6,
  tags: ['现象类', '观点类', '作文模板'],
  body: String.raw`
<p class="lead">四级作文题目基本分两类：<strong>现象类</strong>（描述一个社会现象并分析）和<strong>观点类</strong>（讨论该不该、利弊如何）。各准备一套骨架，考场上只换主题词。</p>

<div class="callout"><span class="co-label">一句话</span><p>现象类：现象 → 两个原因 → 建议；观点类：有人支持 → 有人反对 → 我的看法。两套都是三段。</p></div>

<h3>模板一 · 现象类</h3>
<div class="tmpl"><span class="t-label">第一段</span><span class="en">Nowadays, ___ has become a common phenomenon in our society. This trend has attracted widespread attention.</span><span class="zh">如今，___ 已成为社会上的普遍现象。这一趋势引起了广泛关注。</span></div>
<div class="tmpl"><span class="t-label">第二段</span><span class="en">There are several reasons for this. First, ___. Second, ___. For example, ___.</span><span class="zh">原因有几点。第一，___。第二，___。例如，___。</span></div>
<div class="tmpl"><span class="t-label">第三段</span><span class="en">In conclusion, ___ is a double-edged sword. We should ___ so that we can benefit from it.</span><span class="zh">总之，___ 是一把双刃剑。我们应该 ___，才能从中受益。</span></div>

<h3>模板二 · 观点类</h3>
<div class="tmpl"><span class="t-label">第一段</span><span class="en">Should students ___? Different people have different views on this question.</span><span class="zh">学生应该 ___ 吗？人们对这个问题看法不一。</span></div>
<div class="tmpl"><span class="t-label">第二段</span><span class="en">Some people believe that ___. However, others argue that ___.</span><span class="zh">有些人认为 ___。然而，另一些人认为 ___。</span></div>
<div class="tmpl"><span class="t-label">第三段</span><span class="en">In my opinion, ___. It is advisable for us to ___ in a proper way.</span><span class="zh">在我看来，___。我们应该以适当的方式 ___。</span></div>

<h3>填空时的三个注意</h3>
<ol class="steps">
<li><strong>主题词保持一致。</strong>第一段填的名词，后面用代词 it / they 接住，别一会单数一会复数。</li>
<li><strong>时态统一。</strong>讨论现象和观点，全篇一般现在时；举自己的例子可以留一个过去时，但别乱跳。</li>
<li><strong>不会的词换简单词。</strong>advantage / disadvantage、benefit、harm 这些词够用了，别硬拼高级词。</li>
</ol>

<h3>十个连接词，按顺序用</h3>
<div class="table-wrap"><table>
<tr><th>作用</th><th>词</th></tr>
<tr><td>开头</td><td>Nowadays / Recently</td></tr>
<tr><td>列举</td><td>First / Second / Besides / What's more</td></tr>
<tr><td>举例</td><td>For example / For instance</td></tr>
<tr><td>转折</td><td>However / On the contrary</td></tr>
<tr><td>因果</td><td>Therefore / As a result</td></tr>
<tr><td>总结</td><td>In conclusion / To sum up</td></tr>
</table></div>

<div class="callout warn"><span class="co-label">易错</span><p>模板是骨架，不是全文。只写模板句、不填细节，内容分会很低。每段至少补一句自己的话。</p></div>

<details class="qa"><summary>自测：用现象类第一段写「越来越多的人使用移动支付」。</summary>
<div class="qa-body"><p>Nowadays, mobile payment has become a common phenomenon in our society. This trend has attracted widespread attention.</p><p>把主题词填进模板，第二句原样保留即可。</p></div></details>
`
}
]);
