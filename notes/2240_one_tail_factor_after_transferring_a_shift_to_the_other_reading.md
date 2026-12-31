# 2240　把一段尾部放到移后读数里，外推只补一次这段平移

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md) · [2215](2215_overlap_through_one_intermediate_reading.md) · [有限核验](../experiments/handbook_20261223/opposite_chain_orders_and_single_tail_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　原位可以多看一个变量

交换群上给任意有限联合律。当前标签记 $I$，至多有 $m$ 种。另有变量 $P,T,C$。定义
$$
 W=B+x_I+z_C,\qquad G=W+x_I+y_T+z_C .
$$
$W,B$ 是两端读数，$y_T$ 有至多 $K$ 种，$z_C$ 有至多 $k$ 种。$P$ 可以和所有变量相关。记
$$
 \begin{aligned}
  Q&=rI(I;W,P)+(1-r)I(I;B),\qquad 0<r<1,\\
  \mathcal E&=-r\ln r-(1-r)\ln(1-r),\\
  d&=H(W,I\mid P,G),\qquad \kappa=I(P,I,z_C;B),\qquad
  \Delta=\ln m-H(I).
 \end{aligned}
$$
若 $L\ge1$ 且 $m\ge Kk^2 e^{8L}$，则
$$
        Q\ge\mathcal E-O_r\left(
          \frac{1+\ln L}{L}(1+d+\kappa+\Delta)\right).               \tag{1}
$$
以上各量均可给定同一份旁信息后计算再平均，包括 $\Delta$。表项可以依赖这份共同旁信息。

当原来的起点为 $W$、终点为 $B_0=W-x_I-y_T-z_C$ 时，这里用了 $B=B_0+y_T$。$K$ 只用一次。代价是移后端可以看到 $T$，另须控制 $\kappa$。当 $k=1$，不再要求 $m$ 大过尾部差集。

<a id="s2"></a>

## 2　两种名单

先不加共同旁信息，记联合概率为 $\nu$，$\mu_i=\Pr(I=i)$。零质量项略去。对实际边检查
$$
 \mu_I\le e^L/m,\qquad
 \nu(W,I\mid P,G)\ge e^{-L},\qquad
 \nu(I\mid W)\le e^L\mu_I .
$$
若 $Q\ge\mathcal E$ 则不用证。否则 $I(I;W)\le\mathcal E/r$。由 [2215 第二节](2215_overlap_through_one_intermediate_reading.md#s2) 的对数似然比尾界和 Markov 不等式，不能通过的质量为 $O_r((1+d+\Delta)/L)$。

在 $(p,w)$ 端，只要 $i$ 有通过上述检查的见证就收入 $A_{p,w}$。在 $b$ 端，要求通过的边在 $(b,i)$ 上的质量至少为 $e^{-L}\nu_B(b)\mu_i$，才把 $i$ 收入 $D_b$。两端漏掉自身标签的概率分别至多 $\epsilon=O_r((1+d+\Delta)/L)$，因为后一端另漏的质量至多 $e^{-L}$。

<a id="s3"></a>

## 3　把中心边的尾部和见证的尾部分开

在中心边 $(p,c,z_0,b)$ 上，令 $c$ 为实际标签，$z_0=z_C$，$w=b+x_c+z_0$。只保留
$$
           \nu(p,c,z_0,b)\le e^L\nu(p,c,z_0)\nu_B(b)
$$
的中心边，其余质量至多 $(1+\kappa)/L$。若 $i\in A_{p,w}\cap D_b$，用后一名单的条件，将中心边质量乘 $\mu_i$ 后上界为
$$
 e^{2L}\nu(p,c,z_0)
       \sum_{z}\Pr(B=b,I=i,z_C=z,\ \text{通过检查}) .
$$
对每个 $z$ 写 $v=b+x_i+z$。和中相应一项上界为
$$
                \nu_{W,I}(v,i)\le e^{2L}\nu_W(v)/m
$$
（非零时）。固定 $p,c,z_0,v,z$ 后，给出 $i$ 便知道 $b,w$。在第一份名单里作证的边，其码为
$$
 G=w+x_i+y_T+z_C=v+x_c+z_0-z+y_T+z_C.
$$
末两项取第一份名单自己的见证，至多有 $Kk$ 个和。对每个 $G$，因给定 $p,G$ 后每份通过的 $(w,i)$ 质量至少为 $e^{-L}$，至多有 $e^L$ 个这样的对。故固定上述五项后，至多 $Kk e^L$ 个候选 $i$。

另付 $k$ 个 $z$，对 $p,c,z_0,v$ 按其概率求和，得到
$$
 \mathbb E[\mu(A_{P,W})+\mu(D_B)]
          \le 1+Kk^2 e^{5L}/m+(1+\kappa)/L .                       \tag{2}
$$
在 (2) 中 $T$ 从来没有当作中心边的一段信息来固定。

对第一份名单，用 $\mu_i(\mathbf1_{\{i\in A\}}+\delta)/(\mu(A)+\delta)$ 为参考律。相对熵非负和 Jensen 不等式给
$$
 I(I;W,P)\ge-\ln(\mathbb E\mu(A_{P,W})+\delta)
                             -\epsilon\ln(1/\delta).
$$
另一端同样处理。取 $\delta=1/L$，以两项的加权几何平均不超过 $e^{-\mathcal E}$ 乘两项之和，结合 (2) 得 (1)。有共同旁信息时逐值使用结论，再平均即可。
