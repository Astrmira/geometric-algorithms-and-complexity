# 1158　固定维数的充分条件，只要求在一只凸多胞体上省下一个正幂

2026-12-24 UTC · [混合截面](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#test) · [真实线段](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#main) · [补抽与配额](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#main) · [三维填充](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#main) · [English proof](#english)

<a id="main"></a>

## 1　局部几何条件

固定 $d\ge3$。考虑下列条件。存在 $\delta\in(0,1)$，对每个充分小的固定 $\eta>0$ 有常数 $C=C(d,\eta,\delta)$。每只紧的简单满维凸 $d$ 维多胞体，设有 $f$ 张面和 $v$ 个顶点，均有一份覆盖、开部两两不交的闭单形划分，允许增加点，满足
$$
 \begin{aligned}
   \text{单形总数}&\le C v f^\eta,\\
   \#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
            &\le C f^{k-\delta}
           \quad\text{对每张 } k\text{ 维仿射平面 }L,\quad 1\le k\le d-2 .
 \end{aligned}                                                     \tag{1}
$$
简单指每个顶点恰有 $d$ 个紧的面。全文面数 $f$ 只数余维一。

**定理 1。** (1) 在某一维数成立，就足以在该维数证明手册第 7 问的
$$
                     O_d\big(r^{d-1}+m(r/n)^d\big).
$$
这是充分条件。三维中 1150 满足它。尚未假设高维有与三维相同的删角层次。

<a id="step"></a>

## 2　实现一次尺度放大

给固定旧单形划分 $\mathcal D$，当前输入 $T$ 对旧划分一般，所有输入坐标代数独立，旧开格各遇至多 $1/q$ 个标号。使用 1155–1157，尤其 $X_j$ 对当前输入计算。取
$$
 \ell=\log s,\qquad b=s^\beta,\quad
 0<\beta<\min\left\{\frac1{16d^2},\frac{\delta}{8d(d+3)}\right\},
                  \qquad 0<\eta<\beta/4.
$$
先固定 $\beta,\eta$，再取充分大的固定 $s$，并将 $p=sq$ 限制在充分小的常数 $p_0$ 以下。用 (1) 填充 1157 的内框排列室，总数按该文 (1) 的右边再乘 $C h^\eta$，其中 $h=C_d s\ell b^{d+3}$。取极限，$F'$ 为新单形数。得到
$$
    \mathbb E F'\le a_0(s) F+
                   B_s\Big(r^{d-1}+mp^d+\sum_{j=1}^{d-2}X_j\Big),
             \qquad a_0(s)=o(s^{d-1}).                           \tag{2}
$$
因为 $h^\eta=O_d(s^{2\eta})$，而 $4d^2\beta<1/4$。极限在给定样本下取，可对有限多个样本分别选定结果。这里及以后 $B_s$ 允许依赖各个固定参数。

<a id="joint"></a>

## 3　用两份抽样的并来计变化

在每只旧格 $P$ 内，记录第一轮使用的支撑，再加入与 $P^\circ$ 有开重叠的每只 $Q$ 内第二批使用的支撑。得 $S_P$。对 $a\le d$ 个不同指定标号，有
$$
               \Pr\{A\subseteq S_P\}\le B_s q^a,\qquad |A|=a.   \tag{3}
$$
证明时为每个标号指定来自第一批还是第二批。第一批各需 $bq$。给定第一批后，与 $P^\circ$ 有开重叠的 $Q$ 只数至多 $C_d(1+H)^d$，$H=\lceil b^2\rceil$。对第二批各位再指定一只这样的 $Q$，用 1157 第 1 节的逐格联合上界和格间条件独立性。所有指定方法只依赖 $d,s$，故得 (3)。

在旧 $P$ 内把 $S_P$ 的平面全画出来。每只开排列室均在某只合并并补抽后的开室内，因第一轮小格已经把所属合并体确定，第二轮只用了记录中的支撑。取一份充分靠近当前输入的测试输入 $T^+$，相对所有新旧划分一般。它的非空截面到访一只开补抽室时，能在该开室中取一点避开旧墙以及所有这类辅助平面。故每次开补抽室到访可用一次旧 $P$ 内的开排列室到访支付。此处用取极限后的原框，不再有内框之间的空隙。

对 $k=d-1-j>0$，测试截面在该开补抽室内至多遇 $C h^{k-\delta}$ 只开单形。由 1155 式 (4) 和 (3) 得到
$$
 \begin{aligned}
       \mathbb E X_j^+(p,\mathcal D')
       &\le a_j(s)X_j+
             B_s\left(r^{d-1}+\sum_{t=j+1}^{d-2}X_t\right),\\
             a_j(s)&=C\,2^j s^j h^{k-\delta}=o(s^{d-1}).
 \end{aligned}                                                     \tag{4}
$$
最高一层由 1155 式 (2) 支付。自身的系数来自空集 $A=\varnothing$，此项不乘 (3) 中的 $B_s$。定义支撑被挪动只需 $2^j$，其余有横切的项均升到更高编号。由于 $\beta(d+3)k<\delta/8$，所需正幂节省得以保留。测试输入可在看到结果后任意选得充分近，右边各个指示量仍只看当前输入。

<a id="weights"></a>

## 4　权重依次选择

记 $X_0=F$，$\lambda_0=1$。取 $s$ 足够大，使所有 $a_j(s)\le s^{d-1}/8$。按 $t=1,\ldots,d-2$ 顺序取 $\lambda_t\ge1$，使
$$
                B_s\sum_{j<t}\lambda_j
                              \le \lambda_t s^{d-1}/8.
$$
由 (2)、(4) 的逐结果上界选一份结果，记 $Z=\sum_{j=0}^{d-2}\lambda_jX_j$。对全部充分接近、相对一般的测试输入同时有
$$
                Z^+\le \tfrac12 s^{d-1} Z+
                            A_s (r^{d-1}+mp^d).                  \tag{5}
$$
更具体地，取 (4) 求期望之前右边的指示量上界和当前的 $F'$ 作加权和，选不超过其均值的样本。没有对以后才指定的测试输入取期望或用独立性。

当前输入在新单形上有 $1/(2p)$ 的开配额。由 1145 的证明在 $d$ 维的版本，每只新单形上，实际原片碰闭格却不进开格的标号至多 $d(d+1)$ 个。因为差体的过原点支撑面可选 $d$ 个仿射独立顶点差，行列式在整体平移下非平凡，每个不同标号损失一个超越次数。选择 $p_0$ 使 $c_dp_0\ell\le1$ 且 $d(d+1)\le1/(2p_0)$。于是充分近的下一份测试输入在新划分上有 $1/p$ 的开配额。这里用超越次数只控制单个真片，不用它去数带任意多远处支撑的截面。

<a id="iteration"></a>

## 5　实现整个归纳，最后一次取极限

对给定的 $p=r/n\le p_0$，从 $r_0=r/s^a\in[1,s)$ 出发，$a=\lfloor\log_s r\rfloor$。取任意目标输入的充分小邻域，使所有输入在大框内、原本空的 $d$ 元交仍为空。先在邻域内取代数独立的输入。用 1157 的局部抽样检验直接在大框做初始切割，入样数期望为 $O_d(s\ell)$，给出固定数量单形和半配额。按上一节取相对一般测试输入恢复全配额。初始 $X_j$ 至多 $d F r_0^j$，均有常数上界。

然后按 (5) 做 $a$ 次。每次在仍处于给定邻域内的充分小开球里选下一份输入，坐标可取为在此前全部输入和划分的坐标域上代数独立。各轮的 $m$ 均不超过目标输入的 $m$。由
$$
         s^{d-1}\big((r/s)^{d-1}+m(p/s)^d\big)
                                     \le r^{d-1}+mp^d
$$
几何级数给出最终 $Z=O_d(r^{d-1}+mp^d)$。对趋于零的初始邻域各做一遍有限过程，最后取单形极限即可。没有沿同一列输入交换无限次极限。

若 $p>p_0$，在 $p_0n$ 已有切割时每格用至多 $1/p_0$ 张支撑作精确细分，否则直接在大框切开全部输入支撑。框外加固定数目无界单形，见 151。$\square$

<a id="english"></a>

## English proof

Assume (1). Take $b=s^\beta$ with the stated small fixed exponent, and choose $\eta<\beta/4$. Multiplying the total vertex bound of Note 1157 by the allowed filling overhead gives (2). In each old simplex record every plane used by either sample in any overlapping new cell. There are boundedly many such cells for fixed $s$. A given set of $a$ labels is recorded with probability at most $B_s q^a$.

Use these recorded planes in the old simplex solely to bound the visits of the next test flags. Note 1155 separates the empty subset from all new intersections. Only the empty subset contributes to the diagonal term of (4), with no factor $B_s$. The assumed flat crossing bound makes it strictly smaller than $s^{d-1}$ for large fixed $s$. Choose weights successively to absorb the upper triangular terms. Select a realization by the current indicators before moving the test input. The half quota allows the bounded number of new touching labels. Work throughout any prescribed neighborhood of the target input, then take one limit after the finite induction. This proves the stated conditional reduction.
