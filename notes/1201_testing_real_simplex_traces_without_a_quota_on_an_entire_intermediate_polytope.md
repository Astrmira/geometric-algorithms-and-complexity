# 1201　多轮后只检验单形配额，不要求整个中间多胞体的名单短

2026-12-24 UTC · [双抽样](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#quota) · [局部排列](1200_the_second_moment_of_local_arrangements_after_successive_random_samples_in_any_trace_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两种配额有区别

在一只紧凸窗 $B$ 中，给 $N$ 张闭 $(d-1)$ 维原单形 $T_i$，各有支撑 $H_i$。大窗可以是实际值的严格内框。名单只须包含全部进入开窗的标号，可以多列。设
$$
    s\ge 2,\quad p=sq,\quad N\le s^{C_0}/q,\qquad
    \rho=c p\log(2s)\le1.
$$
先按 1200 第 1 节作任意固定轮数 $J$ 的局部插入，入样率不降，末轮为 $\rho$，各轮共用的只是本轮各标号的独立指示量。

**定理 1。** 对只依赖 $d,C_0$ 的充分大 $c$，以至少 $1/2$ 的概率同时成立以下两项。

* 每轮入样标号的总次数合计至多 $8J\rho N$，空名单时为零。
* 最终每只格内任意满维单形的开内部至多遇 $1/(2p)$ 个真实标号。

故可按这两项对每窗分别条件化。任何非负费用的期望至多乘二，给定 $a$ 个不同标号在某轮或若干轮中均至少入样一次的概率至多 $2(J\rho)^a$。不声称每只凸格作为整体的相交标号数也有此界。

<a id="real"></a>

## 2　开单形与真实原片的符号表

用顶点 $x_0,\ldots,x_d$ 表示测试单形。给定 $T_i$ 的顶点 $y_1,\ldots,y_d$，开命中等价于下列线性等式和不等式有解且可使 $z>0$，
$$
 \sum_{j=0}^d\lambda_j x_j=\sum_{h=1}^d\mu_h y_h,\quad
 \sum\lambda_j=\sum\mu_h=1,\qquad
 \lambda_j\ge z,\quad\mu_h\ge0,\quad z\ge0.
$$
非空可行域有界。若最大 $z>0$，有一个顶点见证。从紧的线性约束中取方阵，检查非零行列式及其解的等式、弱不等式和 $z>0$。按 Cramer 法则，全部判定只须固定项数、固定次数的多项式符号，参数是 $x_j$ 的坐标。退化基可跳过，其他基不受影响。

对任意 $m$ 个标号，将这些多项式的全部单项式视为独立新坐标，维数仅依赖 $d$。线性排列的各维符号面数给出至多 $C_d(1+m)^{C_d}$ 张不同的命中表。该论证允许接触真实原片的相对边界。

<a id="sample"></a>

## 3　末轮的职责

对全部 $N$ 位作两份概率 $\rho$ 的独立样本。若第一份漏掉一个超过 $1/(2p)$ 的命中表，就先固定这样一张表。第二份命中其中至少 $c\log(2s)/4$ 位的条件概率至少一半，由二项方差即可。反过来，给定两份样本的并 $U$，并中各位独立地以 $1/(2-\rho)$ 的概率属于第一份。因此漏掉如此多位的失败概率至多
$$
    2 C_d\,2^{-c\log(2s)/4}\,\mathbb E(1+|U|)^{C_d}
       \le C'_d\,2^{-c\log(2s)/4}
                    (1+c s^{1+C_0}\log(2s))^{C_d}.
$$
选 $c$ 足够大使它低于 $1/4$。总入样次数超标的概率至多 $1/8$。用第一份作实际末轮。

若最后有一只开单形违反配额，第一份必抽到一个**真正在其中出现**的标号。它进入末轮之前的对应开格，按局部规则其支撑必须在该格使用，故最后的开单形不可能再遇该标号。这证明了配额。只检验完整支撑的命中表不能作此推断，因为其见证标号的真实部分可能没有进入旧格。条件化的两项代价由成功概率及并集界得到。$\square$

<a id="english"></a>

## English proof

Use the last Bernoulli sample to hit heavy traces on actual closed input simplices. Intersection with the open interior of a test simplex is the positive optimum test in Section 2. A bounded feasible program has an optimal vertex. Cramer's rule gives a constant list of bounded-degree signs per label. Linearizing the monomials gives polynomial trace growth, including boundary contacts.

Double sampling proves that all traces of size greater than $1/(2p)$ are hit with probability at least $3/4$. The total sample count fails its bound with probability at most $1/8$. An actual sampled hit inside a final open simplex activates its supporting plane in the preceding cell, which is impossible in that simplex. This proof needs no bound on the number of labels meeting an intermediate polytope as a whole.
