# 1800　可同时对角化的高斯观测下，任意强度的非高斯扰动都不提高目标

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [目标](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) · [标准化与精确差额](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md#main) · [有理核验](../experiments/handbook_20261223/hermite_gap_and_commuting_gaussian_channels.py) · [English proof](#english)

<a id="main"></a>

沿用 [1799](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md#main) 第 1 节的槽坐标、投影和权，仍在整个参数区间 $1.94007\le\beta\le1.94008$ 内。令 $T:\mathbb R^d\to\mathbb R^{4m}$ 是等距嵌入，取
$$
             Y=TZ+(I-TT^\top)N,                                    \tag{1}
$$
$N$ 为独立标准高斯，$Z$ 的联合律相对标准高斯有有限相对熵。

**定理。** 若下列九个实对称矩阵两两可交换，
$$
           T^\top P T,\qquad P=P_1,\ldots,P_7,P_X,P_F,                \tag{2}
$$
则 $\mathcal J_\beta(Y)\le\mathcal J_\beta(\gamma)$。特别地，$\beta=\beta_G$ 时目标不超过零。无密度比、微小扰动、独立潜变量或矩匹配假设。

一个例子是在每个块内坐标 $j$ 上任取一个槽方向 $a_j\in\mathbb R^4$，$\|a_j\|=1$，把 $T$ 的列取为 $a_j\otimes e_j$。各方向可以不同，替换进去的 $m$ 个随机变量可以任意相关。单独一个任意方向也总满足条件。允许一般收缩 $T$ 和噪声 $(I-TT^\top)^{1/2}N$ 时，在 (2) 中加上 $T^\top T$ 即可。事实上在共同特征基中去掉零列，其余列单位化后，把各列长度的衰减及对应的独立高斯噪声吸收到 $Z$ 中，相对熵由数据处理不增。

## 1　标量截断不等式

对任意单位向量 $b\in\mathbb R^{4m}$ 写 $m_i=\|P_i b\|^2,\ s=\|P_X b\|^2,\ t=\|P_F b\|^2$。由 1799 式 (1)，
$$
       \sum_i w_i m_i+(\beta-c)s=\beta+kt,\qquad
                         \sum_i w_i\min(m_i,t)\ \ge\ t .            \tag{3}
$$
下面证明第二式。对 $t=0$ 显然。除以 $t$，将 $b$ 换成 $b/\sqrt t$，其首槽范数为一。截断和是对集合 $S$ 取下式的最小值，记 $W_S=\sum_{i\in S}w_i$，
$$
           W_S+\left\langle b,\left(H-\sum_{i\in S}w_iP_i\right)b\right\rangle.
$$
$W_S\ge1$ 时余项半正定。$S$ 为空时用 $H$ 的对角形式。剩下只有单项或两项原位读数，因为 $r+l=1,\ 3r>1,\ 2l>1$，末项权为 $2r$。

令 $p_i=\langle e,v_i\rangle$，$q_i=v_i-p_i e$，$D_0=\operatorname{diag}(c,c,\beta)$ 作用于其余三槽。单项权 $w_i$ 时，对其余三槽配方后上式的最小值为
$$
         w_i+1-\frac{w_i p_i^2}{1-w_i q_i^\top D_0^{-1}q_i}.
$$
[区间核验](../experiments/handbook_20261223/hermite_gap_and_commuting_gaussian_channels.py)给出 $p_i^2+w_i q_i^\top D_0^{-1}q_i<0.98$，故这个值大于一。两项原位读数时把两个向量取归一化和与差。差方向与首槽及和方向正交，平方范数为 $3(1-a)/2$，有 $3r(1-a)/2<c$。和方向的首槽平方为 $2a$，其余平方为 $(1-a)/2$。配方得到
$$
                  2r+1-\frac{2ra}{1-r(1-a)/(2c)}>1,
$$
因为 $a+r(1-a)/(2c)<0.84$。所有运算在块内指标上张量恒等，故 (3) 对任意维成立。

## 2　独立高斯噪声的两项性质

给 $x\in[0,1]^d$，定义 $G(x)$ 为下列读数的联合律相对标准高斯的相对熵，
$$
              \sqrt{x_j}\,Z_j+\sqrt{1-x_j}\,N_j,\qquad 1\le j\le d,
$$
此处噪声相互独立且独立于 $Z$。有 $G(0)=0$，$G$ 逐坐标凸，且超模，
$$
            G(x)+G(y)\le G(x\wedge y)+G(x\vee y).                   \tag{4}
$$

先取分母为 $n$ 的网格。把每个 $Z_j$ 与 $n-1$ 个新标准高斯一起正交变换成 $n$ 份，使每份含 $Z_j/\sqrt n$。每组噪声独立。任取其中 $h$ 份，对它们作正交变换，归一化总和正是强度 $h/n$ 的读数，其余全是独立标准高斯。因此 $G$ 在网格上的值恰为选出的各份相对乘积高斯的相对熵。这个集合函数超模，差额就是交集给定后两边差集的条件互信息。每组内各份可交换，所以逐次加一份的边际增量不减。这证明了网格结论。对任意实数坐标，由下方的二进网格逼近。弱收敛下相对熵的下半连续性与再加噪声的数据处理给出数值收敛。因此 (4) 成立。逐坐标凸性可先在网格上作分段线性插值，再取极限。内部连续性也可由有界的有理凸函数得到，端点用上述收敛。

## 3　加权排序

取 (2) 的共同特征基，$b_j$ 为相应的 $T$ 的列。记 $m_i,s,t$ 为在各 $b_j$ 上应用第 1 节所得的向量。对每个投影，$P b_j$ 两两正交，噪声在这些方向上的方差为一减去信号平方长度，在其余方向全是独立标准高斯。故所需的相对熵正是 $G(m_i),G(s),G(t)$，而 $D=G(\mathbf1)$。

取总质量 $W=\sum_i w_i+\beta-c=1+c+2\beta$，最后一个等式由权求和得到。考虑两份有权向量列表
$$
 \begin{array}{c|c}
 \text{左侧}& (m_i,w_i)_{1\le i\le7},\quad(s,\beta-c)\\
 \text{右侧}& (\mathbf1,\beta),\quad(t,k),\quad(0,W-\beta-k).
 \end{array}                                                       \tag{5}
$$
每一坐标的加权和相等。右侧坐标按降序排列在同一质量区间 $[0,W]$ 上。左侧也把每个坐标分别降序排列，$G$ 的加权和不会下降。依次对等重的相邻两行取逐坐标最大、最小，式 (4) 保证该结论，固定一套冒泡排序即可同时排好每列。任意实权用有理权逼近，排序后积分的分点为有限个部分和，故可取极限。

固定一列，记其右侧中间值为 $t_j$。在排序前，可先把左侧各行沿此列随机分裂，保持均值，落到相邻的端点 $0,t_j,1$ 上。逐坐标凸性保证加权和不减。对所有列做完再排序。若 $0<t_j<1$，该列落到一的质量为
$$
       A_j=\frac{\sum_i w_i(m_{ij}-t_j)_++(\beta-c)(s_j-t_j)_+}{1-t_j}
                         \le\beta ,
$$
其中用了 $s_j\ge t_j$ 和 (3)。保持均值意味着值为 $t_j$ 的质量为 $k+(\beta-A_j)/t_j$。因此右侧该列由左侧排好序的该列在中间常值段上，将靠前的部分升到一、靠后的部分降到零得到，升降总量相等。其他列保持降序时，此操作不会降低 $G$ 的积分。确实由超模性，靠前各行在 $[t_j,1]$ 的割线斜率至少为靠后各行在同一区间的斜率，再由凸性后者至少为其在 $[0,t_j]$ 的斜率。若 $t_j=0,1$，按均值两列已相同。

逐列操作给出
$$
      \sum_i w_iG(m_i)+(\beta-c)G(s)
                  \le \beta G(\mathbf1)+kG(t).
$$
由 1799 式 (2) 完成证明。$\square$

条件 (2) 对 $T=I_{4m}$ 一般不成立，因此这里未得出所有连续律或离散律的最优性。

---

<a id="english"></a>

# Global optimality for commuting Gaussian observation channels

Use the slot coordinates, projections and weights of [1799](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md#main) throughout its parameter interval. Take an isometry $T:\mathbb R^d\to\mathbb R^{4m}$, a random vector $Z$ with finite relative entropy against a standard Gaussian, and independent standard Gaussian noise $N$.

**Theorem.** If all nine matrices $T^\top PT$ for $P=P_1,\ldots,P_7,P_X,P_F$ commute, then
$$
 Y=TZ+(I-TT^\top)N\qquad\Longrightarrow\qquad
             \mathcal J_\beta(Y)\le\mathcal J_\beta(\gamma).
$$
This includes one arbitrary slot direction per internal coordinate, with arbitrary dependence between the variables inserted along those directions. A single direction in the entire space also qualifies. For contractions $T$ use noise $(I-TT^\top)^{1/2}N$ and include $T^\top T$ in the commuting family. In a common eigenbasis discard zero columns, normalize the others and absorb their attenuation and corresponding independent Gaussian noise into $Z$. Data processing preserves finiteness.

**Truncated projection inequality.** For a unit vector $b$ put $m_i=\|P_i b\|^2,\ s=\|P_X b\|^2,\ t=\|P_F b\|^2$. We claim
$$
 \sum_i w_i m_i+(\beta-c)s=\beta+kt,\qquad \sum_i w_i\min(m_i,t)\ge t.
$$
The equality is stationarity. For $t>0$ divide by $t$ and rescale $b$ to have first slot of norm one. The left side of the truncated bound after rescaling is the minimum over subsets $S$ of
$$
       W_S+\left\langle b,\left(H-\sum_{i\in S}w_iP_i\right)b\right\rangle,
                     \qquad W_S=\sum_{i\in S}w_i.
$$
The empty set and $W_S\ge1$ are immediate. Since $r+l=1,\ 3r>1,\ 2l>1$, the remaining possibilities are singletons and pairs of original readouts. Set $p_i=\langle e,v_i\rangle,\ q_i=v_i-p_i e$ and let $D_0=\operatorname{diag}(c,c,\beta)$ act on the other slots. Completing squares for a singleton gives minimum
$$
          w_i+1-w_i p_i^2/(1-w_iq_i^\top D_0^{-1}q_i)>1
$$
since the [interval check](../experiments/handbook_20261223/hermite_gap_and_commuting_gaussian_channels.py) gives $p_i^2+w_iq_i^\top D_0^{-1}q_i<0.98$. For a pair take the sum and difference divided by $\sqrt2$. The difference is orthogonal to the sum and first slot, with squared norm $3(1-a)/2<c/r$. The sum has squared components $2a,(1-a)/2$ along and perpendicular to the first slot. The resulting minimum is $2r+1-2ra/(1-r(1-a)/(2c))>1$ since $a+r(1-a)/(2c)<0.84$. These computations tensor with the identity.

**Noise observations.** Put $G(x)$ equal to the joint relative entropy against a standard Gaussian of
$$
       (\sqrt{x_j}Z_j+\sqrt{1-x_j}N_j)_{j=1}^d,\qquad x\in[0,1]^d
$$
with fresh independent noises. This function vanishes at zero, is separately convex and satisfies
$$
 G(x)+G(y)\le G(x\wedge y)+G(x\vee y).
$$
Indeed, on a mesh with denominator $n$ mix each $Z_j$ with $n-1$ fresh independent standard Gaussians by an orthogonal transformation making its coefficient $1/\sqrt n$ in every share. Observing any $h$ shares is equivalent by another rotation to signal strength $h/n$ and pure independent noise. Relative entropy of subsets against product Gaussian measure is supermodular by conditional mutual information. Exchangeability within each group makes successive increments nondecreasing. This proves both statements on the grid. Approximation from below gives convergence by lower semicontinuity of relative entropy and data processing by further Gaussian noise. Bounded rational convex functions extend continuously in the interior of each coordinate interval, giving separate convexity including the stated endpoints.

**Weighted sorting.** Use a common eigenbasis and write $m_i,s,t$ for the vectors obtained by applying the first step to each column of $T$. Projected columns for any readout are orthogonal, with corresponding noise variances equal to one minus the squared lengths. Thus the entropies are $G(m_i),G(s),G(t)$ and $D=G(\mathbf1)$. Compare the list of $m_i$ with weights $w_i$ and $s$ with weight $\beta-c$ to the list of $\mathbf1,t,0$ with weights $\beta,k,W-\beta-k$ where $W=\sum w_i+\beta-c$. Column totals agree.

First split each row in each column $j$ between the adjacent values in $0,t_j,1$, preserving its mean. Separate convexity only increases the weighted sum. Then sort all columns in decreasing order on $[0,W]$. Supermodularity ensures the sum cannot drop. For equal weights apply a fixed bubble sort using coordinatewise maximum and minimum, then approximate real weights by rationals. There are only finitely many possible breakpoints, given by partial sums of weights.

For $0<t_j<1$ the resulting mass at one is
$$
 A_j=\frac{\sum_i w_i(m_{ij}-t_j)_++(\beta-c)(s_j-t_j)_+}{1-t_j}\le\beta
$$
by the truncated projection inequality and $s_j\ge t_j$. The mass at $t_j$ is $k+(\beta-A_j)/t_j$. To produce the target column raise the leading part of this middle interval to one and lower its trailing part to zero, moving equal total amounts up and down. With the other columns decreasing, the secant slopes on $[t_j,1]$ in the earlier rows dominate those in the later rows by supermodularity, and these in turn dominate the slopes on $[0,t_j]$ there by convexity. This change only increases the integral. At $t_j=0,1$ the sorted columns already agree. Repeating over columns proves
$$
 \sum_i w_iG(m_i)+(\beta-c)G(s)\le\beta G(\mathbf1)+kG(t).
$$
The exact deficit identity of 1799 proves the theorem. $\square$

The commuting hypothesis generally fails for the full identity embedding. The unrestricted continuous and discrete questions remain open here.
