# 1359　正高度下的第三种延续暴露错位的尺度

2026-12-24 UTC · 手册第 2 问 · [精确版](1358_predicting_large_pencils_from_the_digits_of_each_line_even_at_arbitrary_real_abscissae.md#offset) · [下界](1357_a_smooth_digit_distribution_lowers_the_cost_of_simultaneous_binary_switches.md#main) · [English proof](#english)

<a id="main"></a>

## 1　可以只要求所有割线接近一个方向

取 1358 的字表，把每条直线的斜率和截距写作 $(a,b)$。给任意固定 $0<\delta<1$，对充分大的 $h$，可给每个字至多
$$
                         C_\delta(1+U/\sqrt h)                       \tag{1}
$$
个横档。若一组不同字在同一个 $x>0$ 避开各自的表，且对其中每对有
$$
          |x(a-a')+(b-b')|\le |x(a-a')|/128,                        \tag{2}
$$
那么这组的大小严格小于 $\delta 2^h$。特别地，在任意 $(x,y)$ 上 1350 的分离条件蕴含 (2)，因为两个非负高度之差的绝对值不超过较大的高度。故在完整字表上把这种分离族降到 $2^{h-1}$ 以下所需的横表长度也是 $\Theta(U/\sqrt h)$，这里 $U/\sqrt h$ 假设足够大。无需限制正高档。

<a id="digit"></a>

## 2　一次错位读取的可能数

按 1358 写 $x=B^pt$。若 $p<0$ 则交换两个参数、用 $1/x$，式 (2) 的分母 128 可换成 127。将倒数坐标下的每个禁档 $j$ 转回 $-j,-j-1$ 两档即可。以下 $p\ge0$。

在某一输出位置，固定此前的全部已读信息，每个候选的本位常数和变量贡献分别记作 $c,b_*$，取值为零或二次幂、零或 $t$ 乘二次幂。取两种不同候选，必有
$$
  \Delta c\,\Delta b_*<0,\qquad
  \tfrac9{10}|\Delta b_*|\le|\Delta c|
                        \le\tfrac{10}9|\Delta b_*| .               \tag{3}
$$
事实上各自以后位置的总贡献在本位单位下都小于 $\min(1,t)/400$，由 $B\ge2^{10(U+1)}$ 直接代入 1358 式 (3) 左式得到。两种候选的任一非零差至少为 $\min(1,t)$，故 (2) 排除单边相同，并给出 (3)。

当 $p=0$，常数和变量恰有一项非零，所以每种类型的指数仍唯一，分叉时两种正贡献的二进对数相差小于一。由 1358 第 3 节同一个预测式，取 $a$ 满足 $1/a^2<\delta$ 即足够。

当 $p>0$，按 1358 的顺序读 $i=h-1,\ldots,0$，先读输出位置 $i+p$。若没有旧常数参与，当前选择唯一。若有，按 $c$ 递增把候选编号，$b_*$ 严格递减。三种候选时，记第二个为 $(c_2,b_2)$。因 $c_3-c_2\ge c_2$ 及 $b_1-b_2\ge b_2$，(3) 给出
$$
                   \tfrac9{10}b_2\le c_2\le\tfrac{10}9 b_2.         \tag{4}
$$
不可能有四种，否则 $c_4-c_3\ge2c_2$，而 $b_3-b_4\le b_2/2$。三种候选的中间选择必有 $b_2>0$，给出一个由本字读出的估计
$$
          |\log_2 x-(p\log_2 B+v_{i+p}-v_i)|<1.                    \tag{5}
$$

<a id="chains"></a>

## 3　大错位本来就不能有很多字

把位置按模 $p$ 分为非空链。每链从高向低阅读，状态 1 表示上一个位置留下了当前要读的常数，状态 0 表示没有。所有链的初态为 0。当前选择零变量留下一个常数，进入状态 1，否则进入状态 0。对任一先前历史，状态 0 中至多一种选择，状态 1 中至多三种，且最多一种进入状态 1。

剩余 $n$ 步的链从状态 0、1 出发，分别用 $f_n,g_n$ 作上界，取
$$
       f_0=g_0=1,\qquad f_n=g_{n-1},\qquad
       g_n=g_{n-1}+2f_{n-1}.
$$
因 $g_n\ge f_n$，这也包括三种均进入状态 0 的情形。不同链交错读取时，各链当前界的乘积仍为完成数的上界，按下一步归纳即可。末尾无变量的位置由 (3) 强制。故
$$
  f_n=(2^{n+1}+(-1)^n)/3\le(3/4)2^n\quad(n\ge1),\qquad
  \#\text{字}\le(3/4)^{\min(p,h)}2^h.                               \tag{6}
$$
于是只需处理少于 $P$ 的正错位，$P$ 取到 $(3/4)^P<\delta$，并假设 $h\ge P$。

<a id="histogram"></a>

## 4　只登记反复出现的差

每个 $1\le p<P$，在字中列出所有 $\sigma_i=1,\sigma_{i+p}=0$ 的差 $v_{i+p}-v_i$。对每个出现至少 $h/100$ 次的整数差 $d$，排除和 $p\log_2 B+d$ 相距不超过一的实数所在的全部档。每个 $p$ 至多 100 个差需要登记。故与同位、反向两份表合并仍满足 (1)。

给树上每个发生 (4) 的中间选择乘权 $1/2$，其余选择乘权一。对含 $r$ 份待定常数、总计还需读 $n$ 个源位置的节点，全部续字权之和至多 $\beta^{n+r}$，$\beta=19/10$。无旧常数参与时只有一个孩子。消耗一项时，最多一个孩子恢复常数，三选中的中间项必去往状态 0。故所需的最强不等式是
$$
                         \beta+1+1/2\le\beta^2 .
$$
于是根的加权和至多 $\beta^h$。对全部未排除字，在真实树中有中间选择时 (5) 必成立。满足 (5) 的整数差至多两个，故每个字中这类选择少于 $2h/100$ 次。字数至多
$$
                 (\beta\,2^{2/100})^h<\delta 2^h
$$
对充分大的 $h$ 成立。这完成证明。$\square$

<a id="english"></a>

## English proof

On the digit family of 1358, for fixed $0<\delta<1$ and large $h$, lists of $O_\delta(1+U/\sqrt h)$ horizontal bins suffice to keep every family satisfying (2) below $\delta 2^h$. This includes separated intervals at positive heights. Write $x=B^pt$ as before, interchanging the coordinates and using $1/x$ if necessary, with 127 in place of 128. An inverse bin lifts to at most two original bins.

At the first differing output digit the constant and variable contributions $c,b_*$ have nonzero opposite differences with the ratio of their magnitudes between $9/10$ and $10/9$. This follows from (2) since each lower tail is below $\min(1,t)/400$ in the current units, and each nonzero difference is at least $\min(1,t)$. At zero offset the proof of 1358 therefore still works: a type determines its exponent conditional on the prefix, and a branching has the two logarithms within one.

For $p>0$ read the positions as in 1358. With no arriving constant the next choice is unique. Otherwise list choices by increasing $c$, hence decreasing $b_*$. In any triple the middle values satisfy (4), by doubling on the two sides. Four choices are impossible by (3) since $c_4-c_3\ge2c_2$ but $b_3-b_4\le b_2/2$. The middle choice in a triple yields (5).

Positions on each residue chain modulo $p$ have state zero or one according as a constant is absent or pending. Choosing zero variable is the only way to go to state one. The numbers of completions with $n$ steps left in each state are bounded by $f_n,g_n$ of Section 3. Products of the bounds remain valid under interleaving by induction on the next step. Thus (6) handles $p\ge P$ for $(3/4)^P<\delta$.

For each smaller positive offset exclude all bins within one of the predictions in (5) for differences occurring at least $h/100$ times in the word with the indicated types. There are at most 100 such differences per offset. Weight the middle continuation in every triple by $1/2$. With $n$ source positions and $r$ pending constants left the continuation weight is at most $\beta^{n+r}$ for $\beta=1.9$, since $\beta+1+1/2\le\beta^2$ and the middle continuation consumes a constant without replacing it. A surviving word has fewer than $2h/100$ middle continuations since at most two integer differences satisfy (5). Thus its family has size at most $(\beta\,2^{2/100})^h<\delta 2^h$ for large $h$. $\square$
