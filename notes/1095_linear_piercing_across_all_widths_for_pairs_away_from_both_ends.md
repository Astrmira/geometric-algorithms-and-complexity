# 1095　离两端都有横距的一段，跨所有宽度只用一份刺穿预算

2026-12-23 UTC · 手册第 2 问 · [角序分位](1094_overlapping_rank_lists_synchronize_the_slope_gaps_in_an_interior_interval.md#compare) · [一般平面界](1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="main"></a>

## 1　加权刺穿定理

沿用 1094。给同一细条内所有按横序排列的点对各一个权 $\rho_{uv}\ge0$，总和 $U$。在两方向允许使用的档号总数至多 $B$。样本、分条、权和档表预先固定。每个凸包 $K$ 自选基边、同一共同类型的两端 $A,Z$ 和相应的一批合格对。记 $a=x_A,z=x_Z$。

**定理 1。** 若每个 $K$ 都有一个实数 $w>0$ 和一个长至多 $w$ 的闭区间 $I$，使得
$$
  I\subseteq[a+w,z-w],\qquad
       \sum_{i=(u,v):\,x_u\in I\text{ 且为所选合格对}}\rho_{uv}\ge Q
                         \quad(Q>0),                                \tag{1}
$$
则任意这样的有限族都能用 $O(BU/Q)$ 个点刺穿。**不限制**各 $K$ 之间的宽度比、截线数、斜率数或坐标位长。

<a id="greedy"></a>

## 2　同一凭据如何给另一个凸包提供竖直余量

按 1094 预先给每份 $(u,v,e,J)$ 权重 $\rho_{uv}$，其中方向 $e$ 和档 $J$ 各只记录一份。总重至多 $BU$。每个凸包只使用达到较大中位数的那份凭据。取 $\lambda=10^{-4}$。把 (1) 的区间分成至多 $10^4$ 个长至多 $\lambda w$ 的小段，按方向再分两份，选总重至少 $\lambda Q/2$ 的一份。给每个凸包固定这些选择。

若这份中起点只在同一细条，按细条分组处理。在该条**右界**上投影每份正向凭据的全部正向线，用该份表长均分其权。对反向凭据在左界同做。由 1094 引理 1，每份选中凭据至少 $16/17$ 的权投在相应的 $K$ 内。分别用区间刺穿。每份凭据只在一条边界支付，总成本 $O(BU/Q)$。

现在所有选中份都至少跨两条。取剩余凸包中 $w$ 最小的 $K$。记 $M=\max_i M_i$ 为其选中份的最大中位数，选其中任一起点 $(t,y_*)$。则每个选中 $i$ 都满足
$$
           M_i\le M\le40 H_i,\qquad
           |L_i(t)-y_*|\le 16\lambda M w .                           \tag{2}
$$
第一项由 1094 定理 2。第二项用该篇 (3)。每个斜率 $\gamma_i$ 距 $AZ$ 的斜率至多 $2M$。若起点在不同细条，则连接它们的斜率介于两起点的 $\gamma$ 之间，因为前者的后向测试和后者的前向测试分别给出两侧界。两条 $L_i$ 在 $t$ 的值差至多 $8\lambda M w$，从各自起点向 $t$ 与同一条割线比较即可。同条时借另一条内的起点比较两次。

加一个刺点
$$
                        (t,y_*-20\lambda M w).                      \tag{3}
$$
它命中所有和 $K$ 选中相同至少一份凭据的剩余凸包 $K'$，包括 $K$ 自己。事实上取一份共同凭据 $i$，其 $L_i,M_i,H_i$ 只由它决定。在 $K'$ 使用 $w'\ge w$、基线 $b'$ 和起点对基线的高度 $g'_i$。因 $|t-x_i|\le\lambda w$，$t$ 仍在 $K'$ 所用两端之间。由 1094 式 (1)，
$$
 \begin{aligned}
       L_i(t)-b'(t)
         &\ge (1-\lambda) g'_i
          \ge (1-\lambda)H_i w'/2
          \ge (1-\lambda)M w/80 ,\\
        L_i(t)-M_i|t-x_i|&\ge y_*-17\lambda M w .
 \end{aligned}
$$
由 $36\lambda<(1-\lambda)/80$，(3) 的纵坐标不低于 $b'(t)$ 且不高于第二行，故在 $K'$ 中。此处 $K'$ 的另一侧档号可与 $K$ 不同。

删去所有命中的凸包并重复。历次选为最小宽度者所用凭据两两不交，每次至少收 $\lambda Q/2$ 的权，故总成本满足所称界。$\square$

<a id="weak"></a>

## 3　对一般弱网证明的作用

用 1090 的分带与递推，先改用 $r=\lceil\sqrt{RT}\rceil$、$h=\eta k/r$，用 1088 的同组概率作为 $\rho_{uv}$。此时 $U\le n^2/r^2$。在 1089 的分档中采用 $17/16$ 倍率。右边和左边的总档数 $B=O_\delta(T)$。取固定 $c>0$。所有能在某一共同类型上满足 (1) 且
$$
                         Q=c k^2/(Tr)
$$
的剩余凸包，合计只需
$$
                 O_c(T^2 R^2/r)=O_c(R^{3/2} T^{3/2})                 \tag{4}
$$
个刺点。三角形网和分割守卫也在此预算内。若将此作为有条件的递归上界，需要在出现的子问题中也能使用该条件。

例如，整个类型有 $m\ge c_0 k/T$ 个标签，占组数期望至多 $C_0 r m/k$。若其中至少 $\kappa m$ 个位于 (1) 的区间且在严格居中的细条内，就能只在这部分用 1089 第 4 节的同组点对下界。扣掉至多 $6hm$ 个单侧失配对，$\eta$ 充分小时仍有期望 $\Omega_{\kappa,c_0,C_0}(k^2/(Tr))$ 个双侧合格对。

尚未证明总能找到这种区间。若起点到一端的距离取了许多不同比例，按每个横距单独用 (4) 会重新引入次数损失。无条件的上界仍用 1090。

<a id="english"></a>

## English proof

Give each same-strip pair a weight, of total $U$. Suppose each hull has weight at least $Q$ in good pairs from a joint type, with starts in an interval of length at most $w$ and at distance at least $w$ from both ends of the type. The interval and $w$ can vary arbitrarily. With $B$ allowed side and class choices the piercing cost is $O(BU/Q)$.

Charge each pair to the side of its larger median in 1094, recording only that side and its class. Retain one side and a subinterval of length at most $\lambda w$ carrying at least $\lambda Q/2$, where $\lambda=10^{-4}$. Single-strip choices can all be pierced at the corresponding strip boundary. Distribute each record's weight uniformly along its list. Its common window puts at least $16/17$ of this weight in the intercept.

Otherwise take a hull of minimum $w$. By 1094 its maximum selected median $M$ is at most forty times every selected upper quartile. The two tests bound the secant between starts in different strips by their pair slopes. Those slopes are within $2M$ of the type chord slope. Comparing through a different strip when needed proves (2). Place (3). For any remaining hull sharing one selected record, the median, upper quartile and line of that record agree. Apply (1) of 1094 in this other hull at the chosen abscissa. Its clearance below the line is at least $(1-\lambda)Mw/80$ and the guaranteed upper endpoint is at least $y_*-17\lambda Mw$. This proves simultaneous piercing. Repeated choices consume disjoint sets of records.

Taking the pair weights from 1088 gives (4) for all hulls with this interior concentration. The argument does not give the concentration for arbitrary input.
