# 2165　未抽样站点可以完全去掉，固定整数比例仍会被重复计费

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md) · [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md) · [有限核验](../experiments/handbook_20261223/sheared_lattices_and_common_deductions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只在抽到的站点上求极小

取 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#s1) 的设定。各正次数的空间是各站点坐标块的正交直和，整数格也作相同的直和。$A_k$ 在 $k\ge2$ 时按站点分块，$A_1$ 仍可跨站点求和。若第 $j$ 级观察 $Y$ 只用站点集 $S$，则 $r_{j,h}(Y)$ 与 $r^-_{j,h}(Y)$ 都可以只在 $S$ 上求极小。

记 $E_k(S)$ 为相应的坐标子空间，$K'_k=K_k\cap E_k(S)$。由 [2161](2161_changing_absolute_precision_by_shearing_integer_lattices.md#s1) 的剪切公式，
$$
         C_{k,h}(K'_k,K'_{k-1})\le C_{k,h}(K_k,K_{k-1}).
$$
事实上对剪切后的格取交，再投影到补集的坐标块，投影格的余体积至少为一。在 $k\ge2$ 时投影格是补集上两整数格直积的剪切，先去掉第二格的方向即可。第一级把整个标量目标留在 $S$ 侧，补集上只剩整数格。

同样地，
$$
 H(K'_j)+L_\eta(\Pi_{(K'_j)^\perp}Y)
      \le H(K_j)+L_\eta(\Pi_{K_j^\perp}Y).
$$
把所有观察列的辅助坐标都留在 $S$ 侧作相同的投影即可。其余 $H(K_k)$ 也不增。这样就把任意候选解限制到了抽样块内，费用没有增加。

<a id="s2"></a>

## 2　反例的两部分

即使全表里每个站点只有一个版本，连续 $n$ 轮都有配对，仍可能每轮 $B_{i,2}\gtrsim N$。取 $d=2$，$N=3n+1$，$E_1=E_2=\mathbb R^N$，各站点在两级都给自己的标准基向量。取 $M=1$，$A_2=\operatorname{diag}(y)$，$A_1=y^\top$。

取大整数 $c$，令 $g=16\ln c$。固定 $n$ 个非零的有理线性无关实数 $\alpha_k$。前 $2n$ 个站点按对读
$$
                       (\alpha_k,c\alpha_k),\quad 1\le k\le n .
$$
余下的站点读 $0$ 和 $z_i=\delta^i$，$1\le i\le n$。取 $h_i=z_i$，$h'_i=e^{-g}z_i$，每轮可以配零站和 $z_i$ 站。取 $\delta>0$ 充分小。

<a id="s3"></a>

## 3　为什么每轮都付同一笔费用

$t_2=1$，故观察阵可取为 $Y=e I_N$。记前 $n$ 对上分别由各对的 $(c,-1)$ 和 $(c^2,-1)$ 张成的直和空间为 $U_1,U_2$。每轮在原费用的任一极小点都有
$$
                             U_1\subset K_1,\qquad U_2\subset K_2 .
$$

先用 $\delta=0$ 时的映射 $A_k^0$。全零子空间给出统一上界，所以所有候选极小点的高度有界，只有有限种。令 $\delta$ 趋零，若 $A_1^0K_1\ne0$ 或 $A_2^0 K_2\not\subset K_1$，至少一项行列式会趋于无穷。故对充分小的正 $\delta$，所有极小点都满足这两条极限包含关系。由有理无关性，$K_1$ 投影到前 $2n$ 站后落在 $U_1$ 中，$K_2$ 的相应投影落在 $U_2$ 中。

令 $l_k=n-\dim(K_k\cap U_k)$。$A_2^0$ 在 $U_2$ 上单射且把 $K_2\cap U_2$ 送到 $K_1\cap U_1$，故 $l_1\le l_2$。现在把 $U=(U_1,U_2)$ 加进来。在不计观察、也不除以 $g$ 的费用中，增量至多为
$$
  F_{2,h_i}(U)-F_{2,h_i}(U\cap K)
      \le 3l_1\ln\sqrt{1+c^2}+2l_2\ln\sqrt{1+c^4}.
$$
第一步是次模性。第二步中两处对数行列式都为零，$U_k$ 的整数格是正交等长的坐标格放大所得，任一有理子空间的格体积至少为放大倍数的相应次幂。另一方面，观察费用下降
$$
                     \tfrac12 l_2\ln(1+e^{2g+2}) .
$$
只要 $l_2>0$，下降严格超过增加，矛盾。因此两个 $l_k$ 都等于零。

由前述投影结论，$K_1$ 在这 $n$ 对上直接分出 $U_1$，所以 $H(K_1)\ge n\ln\sqrt{1+c^2}$。把原极小点拿去试算减半费用，有
$$
        B_{i,2}\ \ge\ \frac{F_{1,h_i}(K_1)}{2g}
                  \ \ge\ \frac{n\ln\sqrt{1+c^2}}g\ >\ \frac n{16}.
$$
这里 $g$ 可任意大。全部匹配的端点总数只有 $2n$，但 [2164](2164_a_matching_count_across_disjoint_absolute_precision_intervals.md#s1) 中这一笔和已超过 $n^2/16$。因此只靠各轮均有非空匹配，不能把全表的费用差当作新增信息。
