# 476　每块只保留接近线性多的约束，仍逐项稳定

2026-12-18 · [English proof](#english) · [局部投影](475_robust_linear_rigidity_of_the_local_quadruples.md#average) · [Tropp，矩阵 Bernstein 不等式，定理 6.1.1](https://arxiv.org/pdf/1501.01571#page=82)

<a id="main"></a>

## 1　一次抽样同时服务全部向量

用 475 的条件。可以预先把行再分成 $m^{o(1)}$ 种颜色，每块按宽度和颜色分别建表。仍对全部颜色**合计**损失 $o(I)$ 个四元组。下文说的每份表都只有一种颜色、一个宽度 $d$ 和一个原块。

**定理 1。** 475 的结论成立，且每份表只需检查选定的 $n m^{o(1)}$ 个四元组上的 (1)，$n$ 为本表余下标号数的两倍。各表可用各自的 $\epsilon$。每块总共检查至多 $m^{1+o(1)}$ 个组。固定标号和线性估计可以重选。对同一套选定组，结论同时用于所有向量赋值，输出仍覆盖全部余组的投影。

**证明。** 按颜色再复制标号。总副本数依然至多 $m^{3+o(1)}$，同一长行只有一种颜色。475 第 2 节按全表删组，其他步骤分表执行。以下固定一份非空表，采用 475 的 $h,T,C_0$，$n\le m^{1+o(1)}$。

<a id="sample"></a>

## 2　独立抽取每一行平均式中的配对

写
$$
            T_{r,*}=h^{-1}\sum_{\ell=1}^h a_{r\ell}.
$$
每个 $a_{r\ell}$ 都是 475 第 3 节一对参考行给出的行向量，一范数至多 $C_0$。对固定 $r$，这 $h$ 个向量的支撑两两不交。对每个 $r$ 独立有放回均匀抽 $p$ 个向量，以样本均值作矩阵 $S$ 的第 $r$ 行。取
$$
       L_0=\log(2m),\qquad p=\left\lceil C_0^2(1+n/h)L_0^5\right\rceil .
$$
写 $\Delta=S-T$。有一次选择满足
$$
          \|\Delta\|_{2\to2}\le 1/L_0,\qquad
          \|\Delta\|_{\infty\to\infty}\le2C_0 .                    \tag{1}
$$

第二式无条件成立。为证第一式，把每个抽样行向量减去期望，除以 $p$，放在单独的第 $r$ 行。各项独立、中心化、算子范数至多 $2C_0/p$。左方差和为对角阵，范数至多 $C_0^2/p$。右方差和的范数至多 $n C_0^2/(hp)$，因为每一行未经中心化的单次二阶矩为
$$
            h^{-1}\sum_\ell a_{r\ell}^{\top}a_{r\ell}
                          \preceq (C_0^2/h)\,\mathrm{Id},
$$
这里用到支撑不交。代入 [矩阵 Bernstein 不等式](https://arxiv.org/pdf/1501.01571#page=82)，失败概率至多 $2n\exp(-\Omega(L_0^3))=o(1)$。固定一次成功的选择。所抽配对只涉及至多 $2np=n m^{o(1)}$ 个四元组。假设只在这些组上检查 475 式 (1)，就有
$$
                      \|z-Sz\|_\infty\le8192\epsilon d .             \tag{2}
$$

<a id="series"></a>

## 3　两种范数各用一次

仍将原矩阵写成 $T=U+V$，截断点为 $1/2$。令 $e=z-Sz$，$y=(\mathrm{Id}-V-\Delta)^{-1}e$。当 $m$ 充分大时，$\|y\|_2\le3\sqrt n\|e\|_\infty$，故由 $V$ 的行范数界
$$
            \|Vy\|_\infty\le3C_0\sqrt{n/h}\|e\|_\infty .
$$
现在写 $y=(\mathrm{Id}-\Delta)^{-1}(e+Vy)$。取 $k=\lceil 2\log(2m)/\log L_0\rceil$。逆的幂级数前 $k$ 项的无穷范数和至多 $\sum_{j<k}(2C_0)^j=m^{o(1)}$，余项由二范数控制，无穷范数和至多 $2\sqrt n\,L_0^{-k}=o(1)$。从而
$$
                 \|y\|_\infty\le m^{o(1)}\|e\|_\infty .
$$

在 $z=(\mathrm{Id}-V-\Delta)^{-1}Uz+y$ 中，第一项所在固定空间维数仍至多 $4C_0^2 n/h$。用 475 的最大子式选取坐标及 (2) 得证。$\square$

逐个非零输入去选恰好适用的样本，不能得到定理要求的共同约束集。这里抽样只近似固定矩阵，之后对向量没有概率限定。

<a id="english"></a>

## English proof

**Theorem.** The rows of [475](475_robust_linear_rigidity_of_the_local_quadruples.md#main) may carry $m^{o(1)}$ colors, using separate tables per block, width and color. After $o(I)$ quadruple deletions in total, the estimates in 475 hold on all surviving incidences when the hypotheses on interpolation errors are required on just $n m^{o(1)}$ selected quadruples per table, with $n$ twice its number of remaining labels. Tolerances may vary by table. Anchors and estimates may be chosen anew. The same selection works for all vector assignments.

**Proof.** The additional copies preserve the bound $m^{3+o(1)}$ on total copies, and every long row keeps one color. Use the global deletion rule in 475, then work in one nonempty table. Write each row of $T$ as the average of $h$ coefficient vectors $a_{r\ell}$ from the paired references. Their one-norms are at most $C_0$, and within a row their supports are disjoint. Independently for each row take $p$ uniform samples with replacement, with $p$ as in §2, and write $S$ for the matrix of averages.

For $\Delta=S-T$, the infinity operator bound in (1) is immediate. Express $\Delta$ as a sum of independent centered single-row matrices, one per draw, each of norm at most $2C_0/p$. The left variance sum is diagonal with norm at most $C_0^2/p$. Pairwise disjoint supports give $h^{-1}\sum_\ell a_{r\ell}^{\top}a_{r\ell}\preceq(C_0^2/h)\mathrm{Id}$ per row. Centering decreases this second moment, giving right variance norm at most $nC_0^2/(hp)$. [Tropp, Theorem 6.1.1](https://arxiv.org/pdf/1501.01571#page=82) bounds the failure probability in (1) by $2n\exp(-\Omega(L_0^3))$. Fix a successful choice. The at most $2np$ quadruples used imply (2).

Keep the splitting $T=U+V$ of 475. With $e=z-Sz$ and $y=(\mathrm{Id}-V-\Delta)^{-1}e$, we have $\|y\|_2\le3\sqrt n\|e\|_\infty$ for large $m$. The row bound for $V$ gives $\|Vy\|_\infty\le3C_0\sqrt{n/h}\|e\|_\infty$. Write $y=(\mathrm{Id}-\Delta)^{-1}(e+Vy)$. Up to $k=\lceil2\log(2m)/\log L_0\rceil$, the infinity operator norms in the geometric series sum to at most $\sum_{j<k}(2C_0)^j=m^{o(1)}$. The tail is at most $2\sqrt n L_0^{-k}=o(1)$ by the Euclidean norm estimate. Thus $\|y\|_\infty\le m^{o(1)}\|e\|_\infty$. The remaining term $(\mathrm{Id}-V-\Delta)^{-1}Uz$ lies in a fixed space of dimension at most $4C_0^2n/h$. Apply the same largest-minor argument as in 475. $\square$
