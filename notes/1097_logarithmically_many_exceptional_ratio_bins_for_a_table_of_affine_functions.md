# 1097　每条直线只需排除对数个横距档

2026-12-23 UTC · 手册第 2 问 · [二流量引理](1096_a_product_penalty_on_two_flows_and_a_shifted_dyadic_tree.md#flow) · [旧档号表](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main) · [English proof](#english)

<a id="main"></a>

## 1　横距、垂直高度及其比

给定 $M\ge2$ 条带编号的直线 $g_i(x)=a_i x+b_i$。记 $[s]=\lfloor\log_2 s\rfloor$，只在 $s>0$ 时使用。对任意标号 $u=(x,y)$，其中 $x>0$，写
$$
 h_i=y-g_i(x),\qquad z_i=a_i,\qquad w_i=(y-b_i)/x .
$$
只使用 $h_i\ge0$ 的关联。区间 $I_i=[z_i,w_i]$ 的长为 $d_i=h_i/x$。

**定理。** 给定 $0<\xi<1$，每条直线可预先指定三份整数表 $X_i,H_i,D_i$，各有 $O_\xi(\ln M)$ 项。对任意 $u$ 有下述两个结论。

1. 取 $[x]\notin X_i$ 的关联。若所取者两两满足
$$
              |a_i-a_j|>128\max(d_i,d_j),                           \tag{1}
$$
则至多有 $O_\xi(M^\xi)$ 个。允许 $d_i=0$。
2. 再要求 $h_i>0$、$[h_i]\notin H_i$ 及 $[d_i]\notin D_i$。这时只要求区间两两不交，个数仍至多 $O_\xi(M^\xi)$。特别地，可选这么多个 $(a,b)$ 满足 $ax+b=y$，使每个符合本项条件的关联至少有一对满足 $a\ge a_i,b\ge b_i$。

三表不依赖于标号集合。固定任意小的幂损失换取对数长的表，适用于横距只跨越略多于 $\ln M$ 个数量级的情形。

<a id="energy"></a>

## 2　所有横距档上的总费用

令 $\mu,\nu$ 分别为所有斜率、截距的计数测度，$\nu_u$ 是 $\nu$ 在 $b\mapsto(y-b)/x$ 下的像。用 [1096 式 (3)](1096_a_product_penalty_on_two_flows_and_a_shifted_dyadic_tree.md#random) 的符号，置
$$
 E_i(k)=4\sum_{t\ge1}2^{-t}\sum_{j\in\mathbb Z}
        A_{\mu,a_i}^{(t+1)}(j)A_{\nu,b_i}^{(t+2)}(j+k+1).
$$
若 $[x]=k$，右端第二因子支配 $A_{\nu_u,w_i}^{(t+1)}(j)$。确实，变回截距时外半径小于 $2^{j+k+3}$，内半径至少 $2^{j+k-t-2}$。由两份伸缩求和界，
$$
 \sum_{k\in\mathbb Z}E_i(k)
 \le4\sum_{t\ge1}2^{-t}(t+4)(t+5)(\ln M)^2=O(\ln^2 M).            \tag{2}
$$
取 $\alpha=\xi/8$，从 1096 取 $D_\alpha$，令 $\delta=\xi/(32D_\alpha)$。取 $X_i=\{k:E_i(k)>\delta\ln M\}$。由 (2) 得所需表长。

## 3　随机平移后取反链

固定满足第一项假设的有限族。对每个正长区间取格长 $2^j\in[16d_i,32d_i)$。对单点区间取充分小的共同格长，使其比不同左端点的最小正距离还小。再选一个覆盖全部这些层的有限二进格树，最大格长大于全体端点跨度的十六倍。用同一均匀随机平移。全部端点落在同一个最大格内的概率至少 $15/16$，每个指定区间包含于自身选定层的一个格内的概率至少 $15/16$。

由 1096 式 (4)，对每个 $i$ 除去概率至多 $1/8$，从最大格到指定格的各层两原子对数损失之积的和不超过 $8\delta\ln M$。这里先沿两个原子的各自路径计算。两端点同格时，在所需的每一层这两条路径都经过同一格。故有一次平移使全部端点共根，并保留至少原数的 $3/4$，每个保留者同时满足包含条件和损失界。

保留的指定格两两不交，否则较大格同时含两个左端点，与 (1) 或单点格长的选择矛盾。每格内两种质量均至少一。由 1096 式 (2)，保留数至多
$$
             M^{2\alpha+8D_\alpha\delta}=M^{\xi/2}.                \tag{3}
$$
这里还留出了吸收对数因子的余量。

<a id="packing"></a>

## 4　从分离族到不交族

对原子 $z$ 所在的测度 $\sigma$，记 $B(z,r)=[z-r,z+r]$。将满足
$$
       \sigma B(z,2^{j+22})\ge 2\,\sigma B(z,2^{j-15})
$$
的 $j$ 列入表。对 $(\mu,a_i)$ 给出 $D_i$，对 $(\nu,b_i)$ 给出 $H_i$。每表不超过 $37\log_2 M$ 项。因而在第二项的条件下，对左右端点及其各自测度 $(\mu,z_i),(\nu_u,w_i)$，半径 $2^{20}d_i$ 内的质量小于半径 $2^{-14}d_i$ 内质量的两倍。这里直接用 $h_i=x d_i$ 还原第二个半径比较。

将两两不交的正长区间换成 $B(z_i,256 d_i)$。证明任意点 $v$ 落在其中至多 $O(\ln M)$ 个。固定一个长度档，这些原区间全部在 $v$ 周围该尺度的常数倍范围内且两两不交，故只有常数个。将档号按模 $26$ 分组，每一非空档选一个代表，按长递减。相邻代表 $i,j$ 有 $d_j\le2^{-25}d_i$。球
$$
                    T_i=B(v,2^{18}d_i)
$$
包含两个端点的上述小球，包含 $T_j$，且被两个大球分别包含。因原区间不交，$j$ 在 $i$ 的一侧，$i$ 的另一端点距 $z_j$ 至少 $d_i$。而 $T_j$ 在 $z_j$ 的 $(2^{18}+256)d_j$ 范围内，避开这一远端点的小球。小球拥有相应大球内过半的质量，因而也拥有 $T_i$ 中该种质量的一半以上。故 $T_j$ 至多保留 $T_i$ 中该种质量的一半，另一种不增。沿链两种质量之积从至多 $M^2$ 降到至少一，故链长 $O(\ln M)$。

按放大区间的左端点递增贪心着色，同色两两不交，所用色数至多上述最大深度。每色满足 (1)，用 (3) 即得第二项。全部合格区间按最小右端点贪心刺穿，历次见证区间两两不交。对每个刺点 $a$ 取 $b=y-ax$ 即得数对结论。$\square$

<a id="english"></a>

## English proof

For $M$ indexed lines, we obtain $O_\xi(\ln M)$ exceptional bins per line in each of $x,h,h/x$. Off the first list alone, intervals with left endpoints separated by more than 128 times the larger length have cardinality $O_\xi(M^\xi)$ for every $x>0,y$. Off all three lists, positive disjoint intervals suffice.

Use counting measures of the slopes and intercepts. At each abscissa transform the second measure by $b\mapsto(y-b)/x$. The shifted dyadic bound of 1096 is dominated by $E_i([x])$ above, since rounding the scale costs at most one level. Summing over the horizontal bins separates the two sums of logarithmic increments and gives (2). Exclude bins exceeding $\delta\ln M$. For each separated interval take a cell length between 16 and 32 times its length, with sufficiently fine cells for singletons. A common random shift retains a constant fraction inside their chosen cells, with a common root and path penalties at most $8\delta\ln M$. Their cells are disjoint. The two-flow bound gives (3).

For each endpoint measure exclude bins in which the mass at radius $2^{j+22}$ is at least twice that at $2^{j-15}$, in the original coordinates. Enlarge intervals to radius 256 times their length about the left endpoint. At a point of overlap there are constantly many disjoint intervals per length bin. In any residue class modulo 26 choose one per occupied bin, in decreasing order. For successive lengths $d,d'$ the smaller ball of radius $2^{18}d'$ about the overlap point avoids the inner ball at the farther endpoint of the larger interval. Its outer ball contains the whole preceding ball of radius $2^{18}d$. Thus one measure drops at least by half and the other does not increase. The chain and hence the coloring number are logarithmic. Each color satisfies the separation condition. Greedy interval piercing now gives the coordinatewise upper bounds.
