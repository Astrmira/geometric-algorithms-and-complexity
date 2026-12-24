# 1341　小差集的有理像不能覆盖早期长行或大线束

2026-12-24 UTC · 手册第 2 问 · [整张局部表](1340_large_local_linear_systems_and_field_coefficients_in_independent_charts.md#main) · [Petridis 的增长引理](https://arxiv.org/abs/1101.3507) · [English proof](#english)

<a id="main"></a>

## 1　从小差集到有理函数

用 1338 的反设、早期表与误差 $\eta$，选任一方向。对行解释邻点的横坐标，对点解释邻行的斜率。

**定理。** 固定整数 $p\ge1$ 和常数 $C>0$，存在 $\sigma>0$。每个中心可以单独选取以下数据：

* 至多 $m^\sigma$ 个非空有限集合 $A_j\subset\mathbb R$，各自满足
$$
                    |A_j|\le m^C,\qquad |A_j-A_j|\le m^\sigma |A_j|.
$$
* 至多 $m^\sigma$ 个总次数至多 $p$、每个使用至多 $p$ 个自变量的有理函数。实系数可任意选取，两多项式总次数分别计。

对每个指定关联可独立选择其中一函数，在任意集合的元素上代入，变量逐个选取，实际分母非零。若可在误差 $\eta$ 内得到目标数就计入。所有中心总共至多计入 $m^{4-\sigma}$ 个指定关联。

特别地，允许使用 $A/A'$ 的任意一维射影像，$A,A'$ 都满足上述条件。两集合的比值集本身可以很大，且未必有小差集。可在每个中心重新选择两集合和射影像。

<a id="span"></a>

## 2　只用少量生成元的整数和

对于 $\varnothing\ne A\subset\mathbb R$ 有限，写 $K=|A-A|/|A|$。存在 $D\subseteq A$，使 $A$ 的每个元素都是 $D$ 的一个系数为 $-1,0,1$ 的和，且对每个正整数 $h$，
$$
                        |D|\le h K |A|^{1/h}+h .                  \tag{1}
$$

给出证明。按 [Petridis](https://arxiv.org/abs/1101.3507) 的最小增长法，在非空 $X\subseteq -A$ 中最小化 $k=|X+A|/|X|$，则 $k\le K$。对任意有限 $Y$ 有
$$
                            |X+A+Y|\le k |X+Y|.
$$
把 $Y$ 中元素依次加入。加入 $y$ 时，设 $X'$ 为满足 $X'+y$ 已落入此前 $X+Y_{\rm old}$ 的全部原像。则 $X'+A+y$ 也已在此前的三重和中。新增至多 $|X+A|-|X'+A|\le k(|X|-|X'|)$，后面括号正是二重和的增量，空子集也成立。求和得证。于是 $|hA|\le |X+hA|\le K^h |A|$，$hA$ 表示 $h$ 项和集。

取 $D$ 为按包含关系极大的、子集和全部不同的集合。加进任一新元素时出现两份相等子集和，这个新元素只能出现在其中一侧，移项即得表示。若 $|D|\ge h$，则 $(|D|/h)^h\le\binom{|D|}{h}\le |hA|$。否则直接用 $h$。得 (1)。

<a id="proof"></a>

## 3　同时允许不同中心的任意实系数

若定理失败，沿 $\sigma\downarrow0$ 取反例序列，至少有 $m^{4-o(1)}$ 个关联被计入，各中心的集合数、函数数和各集合的差集倍数均为 $m^{o(1)}$。式 (1) 对每个固定 $h$ 一致给出 $|D|\le m^{C/h+o(1)}$，故所有 $|D|$ 都至多为 $m^{o(1)}$。可直接取 $h=\lceil\log(2m)\rceil$。

在每中心把这些生成元与所有函数系数一起列成局部表。其长度 $m^{o(1)}$，因为 $p$ 固定。代入各个变量的有符号和，以系数本身为实参数，展开后每个函数是两份总次数至多 $p+1$ 的整系数多项式之商。各式系数绝对值之和至多
$$
                  C_p (1+\max_j |D_j|)^p=m^{o(1)} .
$$
因此 1340 定理 1 适用，只需有理数域和 $\gamma=1/2$。这排除了所需的关联数。$\square$

对平面网问题，这排除的输入形态还包含从两套高秩广义等差数列中各取一个参数后求商，只要这两套数列的实际差集倍数为 $m^{o(1)}$、大小至多固定次幂。若给出更短的整数生成表，可直接用 1340，而无需差集假设。

<a id="english"></a>

## English proof

Use either orientation and the target tolerance $\eta$ of 1338. Fix $p$ and $C>0$. At each center separately allow up to $m^\sigma$ finite nonempty real sets of size at most $m^C$ and difference ratio at most $m^\sigma$, and up to $m^\sigma$ rational functions of degree and arity at most $p$ with arbitrary real coefficients. Each flag may use arbitrary elements of these sets as inputs, with a nonzero denominator. For some $\sigma>0$ at most $m^{4-\sigma}$ flags are explained to tolerance $\eta$. Projective images of quotients of two small-difference sets are allowed.

For a set $A$ of difference ratio $K$, minimize $k=|X+A|/|X|$ over nonempty $X\subseteq -A$. Then $k\le K$. By the minimal-growth argument of Petridis, $|X+A+Y|\le k|X+Y|$. Indeed add each $y$ in turn. If $X'\subseteq X$ consists of those elements whose translate by $y$ was already covered, the new triple sum adds at most $|X+A|-|X'+A|\le k(|X|-|X'|)$, as required. Thus $|hA|\le K^h |A|$. Choose a maximal subset $D$ with distinct subset sums. Maximality expresses every element as a signed sum of $D$ with coefficients in $\{-1,0,1\}$. Since $\binom{|D|}{h}\le |hA|$ we obtain (1).

Failures as $\sigma\to0$ would give $m^{4-o(1)}$ flags. By (1) all required lists $D$ have size $m^{o(1)}$. Store all generators and all real coefficients in each center's own list. Substitution of the signed sums gives integer polynomials of degree at most $p+1$ and coefficient one-norm at most $m^{o(1)}$. Apply 1340 with the rational field and $\gamma=1/2$, obtaining a contradiction. $\square$
