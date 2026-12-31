# 2246　三点分比可以按一个共同点分批，每一批有正幂长度且没有短整数关系

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2244](2244_private_coefficients_in_short_balanced_rows.md) · [2245](2245_sumset_growth_of_opposite_horizontal_lengths_under_arbitrary_rescalings.md) · [有限核验](../experiments/handbook_20261223/private_balance_tables_and_additive_energy_of_ratios.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一批共用一个端点

假设弱网上极限主幂达到 $3/2$，用 [2244](2244_private_coefficients_in_short_balanced_rows.md#s1) 的早图。固定 $0\le\rho,\theta<1$。在母行上选三点 $e=(p,q,w)$，$x_p<x_q<x_w$。每组仅用一次。定义分比
$$
              t_e=(x_q-x_p)/(x_w-x_p)\in(0,1).
$$
预先给每点 $v$ 一张私有实数表 $B_v$，可含任意外部信息。

**定理。** 存在 $\delta>0$，表长上界和横跨度上界分别为 $m^\delta$、$m^\delta/m$ 时，可以把所选三元组除至多 $m^{4-\delta}$ 个以外全部分成互不重用的批。每批恰有 $k=\lceil m^\delta\rceil$ 组，具有共同端点 $v$，同批的母行两两不同。写 $t_1,\ldots,t_k$ 为这一批的分比，则对所有整数系数有
$$
 \begin{gathered}
  \|b\|_1+|c_0|+\sum_{j=1}^k|c_j|\le \exp(m^\rho),
       \qquad \max_{1\le j\le k}|c_j|>0\\
  \Longrightarrow\quad
  \left|b\cdot B_v+c_0+\sum_{j=1}^k c_j t_j\right|
               > h\exp(m^\theta)\max_{1\le j\le k}|c_j|.            \tag{1}
 \end{gathered}
$$
可以强制共同端点在同一批里都在左边或都在右边。也可要求这些母行的斜率在同一个长度 $m^{a-1}$ 的预定格内，其中 $0<a<1-\rho$ 固定，$\delta$ 可依赖 $a$。这时 $B_v$ 也可按斜率格分别给出。

还有一个自由度。对每一组三点分别指定其中两点为候选中心。此时共同点只需是各组的候选中心，分比则改用另外一项系数归一后的有符号比，见第三节。

<a id="s2"></a>

## 2　把装不满一批的余项同时压缩

先选 $\max(\theta,\rho)<\theta_1<\theta_2<1$，$\rho<\rho_1<1-a$。令 $r_i=h\exp(m^{\theta_i})$。反复取走任意可行整批，直到不能再取。以下只看余项。

对每点 $v$、斜率格和左、右身份分别操作。从空表开始，在同类余项中贪心选取分比。凡母行未用过，且新分比不在
$$
 \frac{b\cdot B_v+c_0+\sum_j c_j t_j}{d},\qquad
 0<|d|\le\exp(m^\rho),\quad
 \|b\|_1+|c_0|+\sum_j|c_j|\le\exp(m^\rho)                             \tag{2}
$$
的 $r_1$ 以内，就加入。式中 $t_j$ 只用已选项，所有系数及 $d$ 是整数。所选分比一定满足 (1)，否则取最后一个非零系数，将它除过去，误差至多 $h\exp(m^\theta+m^\rho)<r_1$。因此选不到 $k$ 项。

对所选母行上的全部同类余项，把分比直接加入这份点表。每行至多 $O(m^{2\delta})$ 项，来自横距下界。余下各值都能以 (2) 读到 $r_1$。故合并给定表、常数一、已选值和所添值后，每点每斜率格表长 $O(m^{3\delta})$。

对任一余组三点，正确的三项权依次为
$$
                       (1-t_e,\ -1,\ t_e).
$$
在 $p$ 的私表取第一项的近似，在 $w$ 的私表取第三项的近似，中点取常数。两端可以完全独立地近似。清去这两个整数分母以后，三个读数各为相应私表的整数线性组合，整数行对数和至多 $m^{\rho_1}$。真实权使末坐标和横坐标精确抵消，纵坐标残差至多 $O(\tau)$。改用近似权后，残差除以最大权至多 $O(\tau+r_1)<r_2$。各项非零，因为 $t_e,1-t_e$ 均至少为 $m^{-\delta}$。

[2244](2244_private_coefficients_in_short_balanced_rows.md#s1) 的起始格含有斜率格编号，可以把该编号下的点表照搬过去。每面旗在至多 $O(m^{2\delta})$ 个余组中出现。取 $\delta$ 充分小，应用该篇的统一幂次版本，余组总数小于 $m^{4-\delta}$，得证。

<a id="s3"></a>

## 3　候选中心可以预先任指两个

取 $d=(1-t_e,-1,t_e)$，按指派取唯一未选位置 $j$。给另两个位置编号 $u,v$，保持母行顺序。在每个候选中心处分开记录其身份，用
$$
                            t'_e=d_u/d_j
$$
替代 $t_e$。真实权除以 $d_j$ 后依次在 $u,v,j$ 处为 $t'_e,-1-t'_e,1$。全部权模在 $[m^{-\delta},m^\delta]$ 内，且余误差按最大模计算。上段的操作逐字适用，只增加固定种身份。在式 (1) 中也改用 $t'_e$。这允许每组强制回避任意指定的一个点。

<a id="s4"></a>

## 4　一个和集后果

取 $M=\lfloor \exp(m^\rho)/(4k)\rfloor$，若 $\rho=0$ 可先用任意更大的固定 $\rho'<1-a$ 作定理再取 $M$。对任一批，所有
$$
                   \sum_{j=1}^k n_j t_j,\qquad 0\le n_j\le M
$$
共 $(M+1)^k$ 个值，两两相距超过 $h\exp(m^\theta)$。只须以两套整数之差用 (1)。此处只说批内的和，原来全部分比的两项和可能有大量重复。
