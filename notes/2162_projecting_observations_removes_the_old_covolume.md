# 2162　在投影以后计观察费用，旧格的高度项可以完全消掉

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md) · [有限核验](../experiments/handbook_20261223/sheared_lattices_and_common_deductions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一次交换只付所选列的长度

沿用 [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md#s1) 的空间、映射、整数列与 $h,h',g$。令 $\eta=e^{-g}$，用实列阵 $W_j$ 作为观察输入，允许空阵。加列一律指并列拼接，保留重数。置
$$
 \mathcal R_h(W)=\frac1g\min_K\left(
 \sum_{k=1}^d C_{k,h}(K_k,K_{k-1})
 +\sum_{k=1}^d[H(K_k)+L_\eta(\Pi_{K_k^\perp}W_k)]\right).
$$
在任一位置增加约束精度只会提高最小值。观察列的集合函数仍然单调次模。对全部 $1\le j\le d$ 有
$$
       \mathcal R_h(W+X_{j-1})\ \le\
          \mathcal R_{h'}(W+D_j)+O(jnM/g),                          \tag{1}
$$
其中 $X_{j-1}$ 取两端原列，$D_j$ 取两端的差列。$j=1$ 的左边约定为
$$
                   \mathcal R_h(W)+(2g)^{-1}\ln(1+2ne^{2g}).
$$
常数与观察列的数目、长度和线性映射的范数都无关。特别是背景中已有任意多列也不多交一遍费用。

证明次模性时，把观察列逐根编号，添一个以这些编号为正交基的辅助空间。对第 $k$ 个观察阵，用列下标子集的坐标空间和 $K_k$ 作 [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md#s1) 的剪切，线性映射由整个候选观察阵给出，精度取 $\eta$。坐标空间的高度为零，所得两输入函数恰是方括号。联合次模性再取极小即得结论。

<a id="s2"></a>

## 2　差列投影太小的补偿

取右边的极小点 $K$，仍用 $K+P$ 试算左边，$P$ 只到第 $j$ 级。写
$$
 D=D_j,\quad Q=\Pi_{K_j^\perp}D,\quad q=\operatorname{rank}Q,\quad
 V=K_{j-1}+P_{j-1},\quad B=\Pi_{V^\perp}[u_{e,j-1}]_e,\quad
 T=\Pi_{K_{j-1}^\perp}A_j|_{K_j}.
$$
在顶层仅加差列时，旧的背景观察也许很强。仍有
$$
 L_\eta(\Pi_{K_j^\perp}[W_j,D])-
 L_\eta(\Pi_{(K_j+P_j)^\perp} W_j)\ \ge\ L_\eta(Q).
$$
把 $K_j^\perp$ 按 $\operatorname{im}Q$ 与其正交补分块，先取正交补的行列式。Schur 补里保留 $I+\eta^{-2}QQ^*$，剩下的背景贡献半正定。另一方面，
$$
 H(K_j+P_j)-H(K_j)\le \sum_{b=1}^q\ln\sigma_b(Q).
$$
选任意 $q$ 根投影独立的差列接到 $K_j$ 的格基后面，饱和时余体积只减。故把这一项高度与观察费用配在一起，顶层至少省下 $qg$，即使 $Q$ 的非零奇异值有些极小也成立。

其余新增高度与全部剪切格在精度 $h$ 的增加共至多 $O(jnM)$，由 [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md#s2) 可知。下一级两端投影相同，故所增观察费用至多为 $L_\eta(\sqrt2 B)$。这里只用了给列阵添加背景后再加一组列，边际贡献至多是这组列单独的费用。只须说明
$$
 L_\eta(\sqrt2 B)
 \ \le\ qg+ L_{h'}(T)-L_h(T)+O(nM).                              \tag{2}
$$

<a id="s3"></a>

## 3　同一个截断

取 $B$ 中大于 $\eta$ 的奇异值个数 $r$。它们给出
$$
 L_\eta(\sqrt2 B)\le rg+\sum_{b\le r}\ln\sigma_b(B)+O(n).
$$
$B,D$ 的任意前若干个奇异值之积至多 $\exp(O(nM))$。故 $r\le q$ 时已证。否则令 $l=r-q$，$c$ 为 $T$ 前 $l$ 个奇异值中超过 $h$ 的个数，不足的奇异值补零。限制系数向量到 $D$ 的像落在 $K_j$ 内、且垂直于上述 $c$ 个右奇异方向的空间，余维至多 $q+c$。在其上
$$
       \Pi_{V^\perp} A_j D=B\operatorname{diag}(s_e-t_e).
$$
交错不等式和第 $l-c$ 外幂给出
$$
  (h'e^g)^{l-c}\prod_{b=q+c+1}^r\sigma_b(B)
     \le\left(\prod_{b=c+1}^l\sigma_b(T)\right)\exp(O(nM)).
$$
$T$ 的前 $c$ 个奇异值在行列式差中各付至少 $g-\frac12\ln2$，其后到 $l$ 各付至少 $\ln(\sigma_b(T)/h')-\frac12\ln2$。合起来得到 (2)，故 (1) 成立。整个论证没有在 $V$ 上选整数基，也就没有 $H(V)$ 的损失。

<a id="s4"></a>

## 4　多轮时还缺什么

固定一组观察列，只要精度区间内部两两不交，(1) 右边的背景增加量就可相加，且至多是全部观察费用在 $K=0$ 时的值。若每一级每个站点一次给一组正交基，上界就是基向量数乘 $(2g)^{-1}\ln(1+e^{2g})$。但同一次极小化中各级共用中间空间。若抽样比例按级改变，下一级在高抽样比例的背景下可能已没有多少边际费用。这里得到的是任意共同背景上的交换，单凭 (1) 还不能对分散的小匹配套用 [2143](2143_first_differences_with_separate_parameters_for_each_pair.md) 的望远镜求和。
