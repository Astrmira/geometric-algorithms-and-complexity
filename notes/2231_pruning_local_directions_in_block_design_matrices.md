# 2231　每行涉及几个点，每点放一整块列，自动删去没有展开的局部方向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2147](2147_a_quadratic_logarithmic_list_for_parallel_redrawings.md) · [有限核验](../experiments/handbook_20261223/block_design_pruning_and_projective_rescalings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个方便取子表的秩界

分块设计矩阵的背景见 [Dvir、Garg、Oliveira 和 Solymosi](https://arxiv.org/abs/1610.08923)。这里各块的有效维数可以不同。证明只须对若干普通 Gram 行列式的乘积调行权。

给有限实矩阵 $A$，按点 $p$ 分成列块，每块至多 $k$ 列。第 $e$ 行在块 $p$ 的行向量为 $a_{ep}$，非零时记为 $p\in e$。每行至多涉及 $s$ 个点，每对不同点至多一起出现 $L$ 次。令 $n$ 为点数。给定正整数 $b$。

**引理。** 可以去掉至多 $nkb$ 行，使剩余矩阵 $M$ 满足
$$
      d_p=\operatorname{rank} M_p,\qquad d=\sum_p d_p,\qquad
         0\le d-\operatorname{rank} M\le Lsd/b .                    \tag{1}
$$
$M_p$ 指整个列块。删行以后，每个非空块中都有 $b$ 组两两不交的行基。不要求同一行在不同的块中有相同权重或长度。

**删行。** 某个非空块若没有 $b$ 组不交行基，就依次取出行基，直到剩余秩下降。这次取出的行数少于 $b d_p$，其中 $d_p$ 是此时删前的秩。若每次都丢掉这些基，直接迭代会多出一个 $k$。改用下面的删法。

对一个块的当前非零行集 $E$，若有 $F\subseteq E$ 满足
$$
       |E\setminus F|<b(\operatorname{rank} E-\operatorname{rank} F),
                                                                         \tag{2}
$$
便在全矩阵删掉 $E\setminus F$，反复进行。这里的秩只在此块中算。总删量不超过 $nkb$。在停止时，每个非空块有 $b$ 组不交行基，这是向量拟阵并公式的直接情形。下面给出证明。

<a id="s2"></a>

## 2　不交基的判据

在一个块内取 $b$ 个不交线性无关集 $I_j$，使总数最大。令 $R$ 起初含所有未选行，按下述规则补齐。在 $u\in R\setminus I_j$ 可替换 $v\in I_j$ 且仍无关时，加入 $v$，记有向边 $u\to v$。若能把 $u$ 直接加入某个尚未含它的 $I_j$ 而仍无关，称 $u$ 可终止。

若 $R$ 中有可终止行，取从未选行到可终止行的最短路 $u_0,\ldots,u_l$，最后插入 $u_l$。同时按路边把 $u_i$ 换入 $u_{i+1}$ 所属的原集合。所有结果仍无关。确实，固定一组，除末端插入外，各换入项都在该组原张成内，否则可提早停止。以原组为基，换入项对自身换出的项有非零系数，对路上更靠后才换出的各项系数为零，否则可以走捷径。因此有关子阵是可逆三角阵。末端插入项在其组的原张成之外。不同组的结果仍不交，总数增加一，矛盾。

故每个 $I_j\cap R$ 都张成 $R$，因为 $R$ 中不在该组的项在该组展开时所有非零系数的位置都已可达。于是总选数等于
$|E\setminus R|+b\operatorname{rank} R$。停止时 (2) 不成立，故此数至少是 $b\operatorname{rank} E$，即每组都是基。$\square$

<a id="s3"></a>

## 3　同时平衡所有列块

去掉空块，每块只保留一份列基，记其矩阵为 $C_p$，列数 $d_p$。它不改变各行子集在该块的秩。令 $D=\operatorname{diag}(\exp z_e)$，考虑
$$
             F(z)=\sum_p\ln\det(C_p^\top D C_p).
$$
用 Cauchy–Binet 展开每个行列式。第 $p$ 块给每份行基一个正系数乘 $\exp(\sum_{e\in I}z_e)$。把选出的 $b$ 份不交基的示性向量取平均，再对所有块相加得 $w$，逐项 $0\le w_e\le s/b$。只留这些项，用算术几何平均知 $F(z)-w\cdot z$ 有下界。

给上式加 $\epsilon\|z\|^2$ 取最小。与零处比较知 $\epsilon\|z\|=O(\sqrt\epsilon)$，故可令 $\nabla F(z)\to w$。令
$$
             B_p=D^{1/2} C_p(C_p^\top D C_p)^{-1/2},
$$
横向拼成 $B$。它与 $M$ 的秩相等，且 $B_p^\top B_p=I$。第 $e$ 行的平方模是 $(\nabla F)_e$，由对数行列式求导得出。对两块 $p\ne q$ 的共同非零行用 Cauchy，
$$
 \|B^\top B-I\|_F^2
     =\sum_{p\ne q}\|B_p^\top B_q\|_F^2
     \le L\sum_e\left(\sum_p\|(B_p)_{e,*}\|^2\right)^2 .
$$
左端至少是 $d-\operatorname{rank}M$。令 $\epsilon\downarrow0$，右端至多 $L(s/b)\sum w_e=Lsd/b$。$\square$

<a id="s4"></a>

## 4　只补还不能由方程读出的单块行

若 $n=m^{a+o(1)}$、非零行数 $m^{2a+o(1)}$，$a>0$ 固定，$s$ 固定且 $k,L\le m^{o(1)}$，取 $b$ 为非零行总数除以 $2nk$ 后下整，便可保留至少一半行且
$$
                           d-\operatorname{rank} M=m^{o(1)}
$$
作为上界。只在余行中把每个非零块单独列成一行，别的块都填零。所有这种单块行的张成维数恰为 $d$，含 $M$ 的行空间。因此可选至多 $m^{o(1)}$ 条单块行，将 $M$ 的行基补成这些单块行的空间的一组基。

若原矩阵是整矩阵，行绝对值和至多 $\exp(H)$，$H\ge1$，最后的展开可以始终用有理数，分子分母模至多 $\exp(O(dH))$。取补完的基的可逆列子式，用 Cramer 法则和行范数乘积界即可。不需要把第 3 节用的实缩放写进任何展开式。
