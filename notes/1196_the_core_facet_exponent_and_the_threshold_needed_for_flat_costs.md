# 1196　若只减少抽样后中心的面数，究竟要降到多少

2026-12-24 UTC · [正侧递归](1191_a_dimension_dependent_tradeoff_for_simultaneous_expected_flat_visits_and_size.md#main) · [期望条件](1188_pointwise_expected_section_visits_suffice_in_the_weighted_cutting_induction.md#main) · [English proof](#english)

<a id="condition"></a>

## 1　内体条件

令 $P$ 为简单有界满维多胞体。给顶点上的任意概率 $\nu$ 和 $t\ge2$，设可选有内部的 $K\subseteq P$，同时满足

* 每个与 $K$ 不交的开半空间具有至多 $C/t$ 的 $\nu$ 质量。
* $K$ 至多有 $C t^b\log^C(2+t)$ 张面，$b\ge1$。

这里要求有一个与 $\nu$ 无关、只依赖 $d,t,v(P)$ 的有限候选数上界。普通的半空间网取凸包给 $b=a=\lfloor d/2\rfloor$。下述条件只是核算这条方法要什么，不能把 $b$ 当作自由参数。

**引理 1。** 若内体条件沿 1190 的所有模型适用，则 1191 式 (1) 中的 $a$ 可换成 $b$。

确实，将当前模型的顶点均匀概率与测试代表点概率按各半混合，若无测试则只取前者。相对各自的概率，漏掉中心的开正侧至多有 $2C/t$。因此正侧模型的顶点数每步至多乘 $2C(d+1)/t$，截面质量同样得到 1191 式 (2)，只变常数。固定深度的证明中，每结点分支数改为 $O(t^b\log^C(2+t))$，中心直接用其面数的固定多项式作旗标填充。有限候选选择与取极限同 1191。$\square$

<a id="power"></a>

## 2　进到哪一步足够

设 $v\le s^{1+\lambda}$，$\lambda>0$，按 1192 用 $x=s^\zeta\max(1,v/s)$。对 $s\le v\le s^{1+\lambda}$，暂忽略可任意调小的正幂损失，三项的最坏指数分别为
$$
        1+b\lambda,\qquad 1-\zeta,\qquad 1+(b-1)\lambda
$$
（第一、三项也暂略 $\zeta$）。第一项逐个对比 $v^2$，在 $v=s^{1+w}$ 处的指数差是 $-1+(b-2)w$。因此
$$
                       (b-1)\lambda<1                           \tag{1}
$$
足以同时支付规模、直线和高维截面。取 $\zeta$ 足够小，再按 1192 依次取 $\eta,\beta$ 即可。对 $v<s$ 同 1192。

由 1183 式 (1)，面数 $h\le C_d s\log(s)s^{(d+3)\beta}$ 时 $v\le O_d(h^a)$。故若能对所有这些室及其递归模型使用同一
$$
                          b<1+\frac1{a-1},                      \tag{2}
$$
便有整个固定维数下的 1188 条件。对六维或七维，单纯依靠这种代换要把 $b=3$ 降到严格小于 $3/2$。

<a id="gates"></a>

## 3　已知每个顶点在旧面上时

若 $d=2a$ 且每个顶点都在某张旧面上，把 1183 式 (1) 用到每张旧面内部的简单 $(d-1)$ 维多胞体，得到
$$
                  v\le C_d g h^{a-1},
       \qquad     v\le 2g\,c_{a-1}(P).                           \tag{3}
$$
第二式因为一张指定面内的每个余维 $a-1$ 的面由另外 $a-1$ 张紧面决定，这些紧面在原体内也确定一张余维 $a-1$ 面。旧面固定时这个对应是单射。若 $a\ge3$，这类室只需 $b<1+1/(a-2)$。例如六维可放宽到 $b<2$。有全新顶点的室可以单独付总数，仍须检查它们的截面项。不能把 (3) 无条件用到那一类。

上面的假设若对**任意**简单体和测度提出，会遭遇独立的反例。因而 (1) 主要用于评估带有附加结构的中心构造。

<a id="english"></a>

## English proof

Suppose a core inside each model misses only open halfspaces of mass $O(1/t)$ for any prescribed vertex probability and has $O(t^b\log^C(2+t))$ facets, with a finite menu. Mix the uniform and test probabilities equally. The positive-side and mass contractions of Note 1191 remain valid, while the branch exponent becomes $b$. At $v\le s^{1+\lambda}$ the condition $(b-1)\lambda<1$ suffices for all the costs. For unrestricted chambers it would suffice to have (2). In even dimension a chamber supported on old facets in the sense of Section 3 satisfies (3) and allows the weaker threshold stated there. This calculation is conditional.
