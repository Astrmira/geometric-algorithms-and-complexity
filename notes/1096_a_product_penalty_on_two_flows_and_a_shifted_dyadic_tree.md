# 1096　用两端质量的对数损失之积控制二叉树的叶数

2026-12-23 UTC · 手册第 2 问 · [逐层禁止两端同时活跃的旧判据](364_disjoint_intervals_with_two_endpoint_measures.md#main) · [English proof](#english)

<a id="flow"></a>

## 1　两个概率分支的费用

以下 $\ln$ 为自然对数。两种质量在同一条边上各损失少许，与两者都只保住极小比例有很大差别。只数同时出现的位置会漏掉后一种情形。我们先在二叉树上量化这一区别。

**引理 1。** 对任意 $0<\alpha<1$ 有有限 $D_\alpha>0$ 使下式成立。若 $p_0+p_1=q_0+q_1=1$，所有分量均非负，则
$$
    \sum_{b=0,1}(p_b q_b)^\alpha
             \exp[-D_\alpha\ln(1/p_b)\ln(1/q_b)]\le1 .              \tag{1}
$$
某分量为零时相应项取零。

**证明。** 取 $\epsilon=\min(1/8,\alpha/2)$，再取 $0<\eta<\epsilon$ 使 $\eta^\alpha\le\alpha\epsilon/2$。若某一支两个分量均至少 $1-\epsilon$，令 $\delta$ 是另一支两分量的较大者。前一项至多 $(1-\delta)^\alpha\le1-\alpha\delta$。后一项在 $\delta>0$ 时至多 $\exp(-D_\alpha\ln^2(1/\delta))$，取 $D_\alpha\ln(1/\epsilon)\ge2$ 后至多 $\delta^2\le\alpha\delta$。

否则每支至少一个分量小于 $1-\epsilon$。若有分量大于 $1-\eta$，这一支至多 $1-\alpha\epsilon$，另一支至多 $\eta^\alpha$。若没有，两个分量均至多 $1-\eta$，令 $D_\alpha\ln^2(1/(1-\eta))\ge\ln2$ 即可。$\square$

**推论 2。** 二叉树根有两种总质量各至多 $M\ge2$，在每个节点按各自比例下分。取一批没有祖孙关系、每种质量均至少一的节点。对每个这样的节点，把从根到它的每步两种质量的对数下降量相乘再求和，记为 $S$。则
$$
                         \sum \exp(-D_\alpha S)\le M^{2\alpha}.      \tag{2}
$$
从根赋值一，每一步乘以 (1) 中对应项。两个质量比例的累积乘积至少 $M^{-2}$，且孩子所得的值之和不超过父节点。对所选的有限反链求和得 (2)。某种质量为零的整支可以忽略。

<a id="random"></a>

## 2　从中心球到一个共同的二进划分

设 $\mu$ 是直线上的有限正测度，总量至多 $M$，$z$ 是质量至少一的原子。对整数 $b\ge2$ 定义
$$
     A_{\mu,z}^{(b)}(j)=
        \ln{\mu([z-2^{j+2},z+2^{j+2}])\over
                 \mu([z-2^{j-b-1},z+2^{j-b-1}])}.
$$
总和至多 $(b+3)\ln M$，由每个相邻尺度的增量恰被覆盖 $b+3$ 次可知。

在有限范围的二进尺度上用同一平移，平移量在最大格长的一个周期内均匀。各层用半开区间。令 $X_{\mu,z}(j)$ 表示包含 $z$ 的长 $2^j$ 的格到其长 $2^{j+1}$ 父格的质量比的负对数。

**引理 3。** 对任意两种这样的测度和原子 $(\mu,z),(\nu,w)$，定义
$$
 \mathcal E(\mu,z;\nu,w)=4\sum_{t\ge1}2^{-t}\sum_{j\in\mathbb Z}
               A_{\mu,z}^{(t+1)}(j) A_{\nu,w}^{(t+1)}(j).           \tag{3}
$$
则
$$
 \mathbf E\sum_j X_{\mu,z}(j) X_{\nu,w}(j)\le\mathcal E.           \tag{4}
$$
左端只取指定格长范围内有父格的那些层。两点不必在同一格内。特别地，除去概率至多 $1/8$ 的平移，实际和不超过 $8\mathcal E$。

**证明。** 忽略概率零的边界事件，用 $t\ge1$ 表示两点到各自子格边界的距离最小值落在 $[2^{j-t-1},2^{j-t})$。固定 $j,t$，这一事件的概率至多 $4\cdot2^{-t}$，无须两点独立。各父格都包含在对应原子的半径 $2^{j+2}$ 中心区间内，各子格都包含半径 $2^{j-t-2}$ 的中心区间。因此两个 $X$ 各自至多相应 $A^{(t+1)}$。先按 $t$ 求期望再对 $j$ 求和得到 (4)。最后用 Markov 不等式，期望为零时直接成立。$\square$

<a id="english"></a>

## English proof

At each binary split let $p_b,q_b$ be the two conditional masses of child $b$. Inequality (1) holds for any positive exponent below one, with a sufficiently large constant in the penalty. If one child has both masses close to one, the other contribution is quadratically small in its larger mass, dominated by the loss in the first term. Otherwise a component sufficiently close to one leaves a small complementary term, or both products of logarithms are bounded below. Multiplication on paths gives (2).

In a uniformly shifted dyadic tree the probability of a boundary within relative distance $2^{-t}$ at either point is at most $4\cdot2^{-t}$. On the shell with smaller distance in $[2^{j-t-1},2^{j-t})$, each parent lies inside the outer centered interval and each child contains the inner interval for $A^{(t+1)}$. Taking expectations proves (4), and Markov gives the stated tail bound.
