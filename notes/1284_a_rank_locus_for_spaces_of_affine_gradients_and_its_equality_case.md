# 1284　多组仿射梯度同时降秩的维数和取等分类

2026-12-24 UTC · 手册第 2 问 · [二次矩与误差](1280_rounded_hyperplanes_and_the_dimension_of_weak_net_lower_bounds.md#english) · [删去一个平方](1283_one_linear_cost_per_occupied_dyadic_band_is_sharp_for_the_missing_square_lift.md#main) · [English proof](#english)

<a id="main"></a>

## 1　任意线性投影给出一族仿射梯度

写
$$
 \mathcal H_k=\{(H,h): H\in\mathbb R^{k\times k},\
                      H=H^\top,\ H_{00}=0,\ h\in\mathbb R^k\},
 \quad d_k=\dim\mathcal H_k=\frac{k(k+3)}2-1 .
$$
指标从零开始，$e_0$ 为第一个标准基向量。用 Frobenius 内积和通常向量内积。对 $u=(1,x)\in\mathbb R^k,y\in\mathbb R$，直至去掉一个常数和同一可逆仿射变换，完整提升就是
$$
                       (S,v)=(uu^\top,uy) .                         \tag{1}
$$
取值在 $S_{00}=1$ 的仿射空间，其差空间为 $\mathcal H_k$。以前的 $D_s=d_{s+1}$。

把 (1) 作任意仿射投影，取线性部分的核 $K\subseteq\mathcal H_k$。每个参数 $p\in\mathbb R^k$ 给出
$$
                 W_p:K\longrightarrow\mathbb R^k,\qquad
                 (H,h)\longmapsto h-Hp .                           \tag{2}
$$
它读出 $v-Sp$ 的改变。每个向量场 $h-Hp$ 是 $h\cdot p-p^\top H p/2$ 的梯度。

<a id="bound"></a>

## 2　精确的维数断点

设 $1\le r\le k-1$，$t=k-r$。令
$$
                      Z=\{p:\operatorname{rank} W_p<r\}.
$$

**定理 1。** 若 $\dim K\ge d_k-d_{t+1}+1$，则 $\dim Z\le t$。若严格大于这个下限，则 $\dim Z\le t-1$。结论中的维数是实半代数维数，允许空集。特别地，投影到 $d_t\le d<d_{t+1}$ 维时总有第一条，若 $d\le d_{t+1}-2$ 则有第二条。

**证明。** 若 $\dim Z\ge m$，可在一片固定秩 $j\le r-1$ 的光滑子流形上取点 $p_*$ 和 $m$ 维切子空间 $T$。这是对有限个秩集取光滑分解，参见 [Starchenko，第 3 节与定理 5.10](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf#page=30)。记 $J=\operatorname{im}W_{p_*}$。对每个 $(H,h)\in\ker W_{p_*}$ 有
$$
                      h=Hp_*,\qquad H(T)\subseteq J .                \tag{3}
$$
事实上沿切向 $a$ 的一条曲线，$W_p(H,h)$ 总在像空间，除以曲线参数后收敛至 $-Ha$。像空间沿固定秩曲线连续，因为可以固定 $j$ 个像向量作局部基。

先记录 $H|_T:T\to J$，至多 $mj$ 个自由度。给定它以后，两个可能的 $H$ 之差在 $T$ 上为零。由对称性只剩 $T^\perp$ 上的对称方块。加上 $W_{p_*}$ 的秩，得到
$$
                 \dim K\le (m+1)j+\binom{k-m+1}2 .                  \tag{4}
$$
取 $m=t+1$，右端至多
$$
           (t+2)(r-1)+r(r-1)/2=d_k-d_{t+1}.
$$
取 $m=t$，右端至多
$$
           (t+1)(r-1)+r(r+1)/2=d_k-d_{t+1}+1 .
$$
两次分别给出所需结论。$\square$

<a id="rigid"></a>

## 3　临界时一定只缺一个平方

**定理 2。** 若 $\dim K\ge d_k-d_{t+1}+1$ 且 $\dim Z=t$，则必有
$$
 \begin{gathered}
     \dim K=d_k-d_{t+1}+1,\qquad
     \dim T=t,\qquad \dim J=r-1,\qquad e_0\in T,\qquad T\perp J,\\
     K=\{(H,h): H=H^\top,\ H(T)\subseteq J,\ h-Hp_*\in J\},          \tag{5}\\
     Z=p_*+T .
 \end{gathered}
$$
反过来，每份这样的数据都达到等号。

**证明。** 取 $m=t$ 重看 (4)，等号迫使 $j=r-1$。而且 $H|_T$ 可任取从 $T$ 到 $J$ 的线性映射，$T^\perp$ 上的对称方块也完全自由，这些都在 $\ker W_{p_*}$ 内实现。取在 $T$ 上为零而在 $T^\perp$ 上为恒等的矩阵，$H_{00}=0$ 给出 $e_0\in T$。再由 $He_0$ 可取遍 $J$ 得 $e_0\perp J$。

若 $t\ge2$，任取 $a\in T$ 非零及与之正交的非零 $b\in T$。可令 $Ha=0,Hb=w$，其中 $w\in J$ 任意。于是 $a\cdot w=b\cdot Ha=0$。得 $T\perp J$。$t=1$ 时已有此结论。

对任意 $q\in Z$，由 (3) 中全部 $T^\perp$ 对称方块可知 $q-p_*\in T$，否则这些方块作用在其非零法向分量上就张成 $r$ 维。故 $Z\subseteq p_*+T$。原来的固定秩子流形在该仿射空间内含 $p_*$ 的相对邻域。在此邻域内每个不同于 $p_*$ 的点 $q$，(3) 中自由的 $H|_T$ 已给出 $W_q$ 的像至少为 $J$，故恰为 $J$。于是对**全部** $(H,h)\in K$，仿射函数 $h-Hq$ 在该开片上落入 $J$，从而在整个 $p_*+T$ 上都落入 $J$。这给出 (5) 的包含和 $Z$ 的反向包含。按 (4) 的自由度计数，(5) 右边恰为所需维数，故两边相等。反向直接按同样两种取值得到像秩。$\square$

<a id="read"></a>

## 4　把核还原成坐标

令 $E=J^\perp$，取单位向量 $w$ 张成 $E\cap T^\perp$，记 $P_E$ 为正交投影。$E$ 的维数为 $t+1$。在情形 (5)，原投影在像上的可逆仿射变换下恰为下列读数。
$$
           P_E S P_E\pmod{\mathbb R ww^\top},\qquad
                             P_E(v-S p_*).                          \tag{6}
$$
确实差量消失当且仅当 $P_E H P_E$ 只剩 $ww^\top$ 分量，且 $h-Hp_*\in J$，即 (5)。在 $E$ 内取 $e_0$ 起、$w$ 止的标准正交基。样本上 (6) 是只看 $P_E u$、高度改用 $y-p_*\cdot u$、再删去末横坐标平方的提升。这个结论对核和降秩集合是充要的。它本身尚未估计近降秩集合，也未将所有弱网构造归入 (1)。

<a id="english"></a>

## English proof

Use the space $\mathcal H_k$ of symmetric matrices $H$ with $H_{00}=0$ paired with vectors $h\in\mathbb R^k$. Its dimension is $d_k=k(k+3)/2-1$. For a subspace $K$ let $W_p(H,h)=h-Hp$ on $K$, and set $Z=\{p:\operatorname{rank}W_p<r\}$ where $1\le r<k$, $t=k-r$. If $\dim K\ge d_k-d_{t+1}+1$, then $\dim Z\le t$, with strict inequality if the dimension hypothesis is strict.

Indeed, if $\dim Z\ge m$, choose an $m$-dimensional tangent space $T$ on a smooth piece with constant rank $j<r$ at $p_*$. Write $J=\operatorname{im}W_{p_*}$. For every $(H,h)$ in the kernel at this point we have $h=Hp_*$ and $H(T)\subseteq J$. To see the second assertion divide $h-Hp$ by the curve parameter along a curve with a prescribed tangent. The image spaces are continuous at constant rank, using a fixed set of $j$ independent images. The restriction $H|_T$ has at most $mj$ free coordinates and only a symmetric block on $T^\perp$ can differ between two extensions. Thus (4) holds. At $m=t+1$ and $m=t$ the bounds are respectively $d_k-d_{t+1}$ and $d_k-d_{t+1}+1$.

If $\dim Z=t$, every count with $m=t$ is tight. Thus $j=r-1$, all maps $T\to J$ occur as restrictions and the symmetric block on $T^\perp$ is free, already in the kernel at $p_*$. Taking the projector onto $T^\perp$ gives $e_0\in T$ by $H_{00}=0$. Varying $He_0$ gives $e_0\perp J$. When $t\ge2$, for any nonzero $a\in T$ choose a nonzero orthogonal $b\in T$ and prescribe $Ha=0$, $Hb$ arbitrary in $J$. Symmetry gives $a\perp J$. Hence $T\perp J$ in all cases.

At a point outside $p_*+T$ the free symmetric block already produces an image of dimension at least $r$, so $Z\subseteq p_*+T$. The smooth piece therefore contains a relatively open neighborhood in this affine space. At every other point of this neighborhood the arbitrary restrictions produce all of $J$ and the rank forces equality. For every $(H,h)\in K$ the affine vector $h-Hp$ then belongs to $J$ on the entire affine space. This proves $Z=p_*+T$ and inclusion in (5). Counting free coordinates gives equality of the spaces. Conversely (5) has the stated dimension and rank locus by the same argument.

If $E=J^\perp$ and $w$ spans $E\cap T^\perp$, the map (6) has exactly kernel (5), so it is equivalent up to affine coordinates on the image. It retains the quadratic moments of $P_E u$ except for the square in direction $w$, and the products of $P_E u$ with $y-p_*\cdot u$.
