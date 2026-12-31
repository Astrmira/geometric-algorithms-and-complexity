# 2308　平移的一次项把许多边上的低次方向送回高一次的边差

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2307](2307_triangular_translation_of_endpoint_differences.md) · [有限核验](../experiments/handbook_20261223/triangular_translations_first_order_rank_and_sampled_loss.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只看一个指定边组

用 [2307](2307_triangular_translation_of_endpoint_differences.md#s1) 的 $D_j$，取边集 $E=I\sqcup F$，把 $F$ 看成随后仍须保留的边。假定某个 $x\in V_L$ 在 $F$ 上为零，在 $I$ 上各项非零。以下表示都在给定的 $E$ 上。记
$$
   U_j(e)=u_j(a_e),\quad W_j(e)=u_j(b_e),\quad D_j=U_j-W_j,
   \qquad H_j=\ker D_j,\quad Z_j=\ker D_j^\top .
$$
$U_j,W_j$ 以边为行。给 $1\le j\le d$，置
$$
      g_j=\operatorname{rank}
          \left(\Pi_{Z_j}\operatorname{diag}(x) W_{j-1}|_{H_{j-1}}\right).
$$
取 $U_{j-1}$ 替 $W_{j-1}$ 也完全相同。若 [2307 式 (3)](2307_triangular_translation_of_endpoint_differences.md#s3) 的右端为 $\Delta$，有
$$
                       \sum_{j=1}^d g_j\le\Delta .                 \tag{1}
$$
这里所有秩在实数域计算即可。

**证明。** 任意多项式矩阵 $C(t)$，$C(0)$ 秩为 $r$。在定义域分出其核，在值域分出像的正交补。若导数 $C'(0)$ 从核到像的正交补的块有秩 $g$，则 $C(t)$ 的最大秩至少为 $r+g$。取左上可逆的 $r$ 阶块及右下导数的 $g$ 阶非零小式，所得行列式的 $t^g$ 项就是二者行列式的积，因为非对角块在零处为零。

取 $C(t)=\mathcal D(tx)$，$C(0)$ 分块对角。导数只在次对角线上有块 $-j\operatorname{diag}(x)W_{j-1}$。所取各级的定义域和输出空间互不重叠，故导数块的秩恰为 $\sum_j g_j$。这证明 (1)。

<a id="s2"></a>

## 2　不必构造高次空间的基

写 $r_j(E)=\operatorname{rank}D_j(E)$。用 $\bar u_{j-1}(e)$ 表示任一端点的第 $j-1$ 级行模掉 $D_{j-1}(E)$ 行空间后的像，两端的像相等。则
$$
 \boxed{\quad
      \dim\langle\bar u_{j-1}(e):e\in I\rangle
               \le r_j(E)-r_j(F)+g_j.
       \quad}                                                      \tag{2}
$$
在 $H_{j-1}$ 上用矩阵 $\operatorname{diag}(x)W_{j-1}$，像的维数恰为左边，且像只支撑在 $I$。投到 $Z_j$ 以后维数为 $g_j$。损失至多是 $\operatorname{col} D_j(E)$ 中只支撑在 $I$ 的部分的维数。限制到 $F$ 求核，所得就是 $r_j(E)-r_j(F)$。$\square$

同一个证明还给出带背景的版本。对给定列空间 $B_j$，可将 $D_j(E)$ 的列空间扩大为 $\operatorname{col}D_j(E)+B_j$，$F$ 上同步取限制。若投影仍在原来的 $Z_j$ 上估计，那么 $g_j$ 只会多付，故 (2) 对这些扩大的秩仍成立。这里的背景在边的坐标空间。若给定的是端点行向量作为额外行，需另核对它们能否随平移一起变换。

<a id="s3"></a>

## 3　沿边组求和

设有两两不交的边组 $I_i$，$E_i=\bigcup_{l\ge i} I_l$。在每一份 $E_i$ 上都有相应的 $x$，只在 $I_i$ 上非零且在那里处处非零。于是
$$
  \sum_i\sum_{j=1}^d
      \dim\langle u_{j-1}(a_e)\bmod\operatorname{row} D_{j-1}(E_i):
                                                    e\in I_i\rangle
          \le \sum_{j=1}^d r_j(E_1)+\sum_i\Delta_i.                 \tag{3}
$$
第一项望远镜相消。只要在全表上给每个边组一个这样的平移方向，限制到后缀也有效，因为短关系可补零。若 $N$ 个站点、每级的站点版本张成维数至多 $b_j$，则 $\sum_{j=1}^d r_j(E_1)\le N\sum_{j=1}^d b_j$。若实际平移还要估计最高秩 $s$，也可用 (3) 右边所用的 [2307](2307_triangular_translation_of_endpoint_differences.md#s3) 小相对误差反解 $s\le(1+o(1))\sum_{j=0}^d r_j(E_i)$。

第零级的商给出每个连通分量一个方向。若 $I_i$ 在同一分量内有很多互不相交的边，仅取 $j=1$ 不能把左边的维数换成匹配边数。高一级的商中也需要检验所剩端点方向的秩。
