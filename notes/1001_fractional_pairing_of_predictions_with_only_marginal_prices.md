# 1001　两端的预测表只给边缘权，可以在观察后重新配对

2026-12-23 UTC · [逐点价格](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main) · [带差异的价格](998_one_price_per_prediction_instead_of_one_price_per_pair.md#main) · [真实交段间的路](721_pricing_three_segment_connections_between_fixed_intersection_intervals.md#path) · [负载比](725_exact_marginals_for_both_trees_and_a_relative_load_bound.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许任意相关的两个读数

条件于 998 的小表。固定有限名字集 $V$ 和一张 VC 维至多 $v$ 的二值函数表 $\mathcal F$。给每个名字 $a$ 单独指定一个概率分布 $\pi_a$，支撑在 $\mathcal F$ 中。也可以用 721 的条件实验，标签集限于 $J$，每个标签独立以概率 $1/3$ 被看到，权为一。后一个实验的 998 估计照证，取 $q_i=1/3$。

在大表中使用一条边 $e=ab$，其二值向量 $c_e$ 可依赖一切观察。记 $\|c\|_\mu=\sum_{i:c(i)=1}\mu_i$，$\|c\|_R$ 为其中被观察数，$\oplus$ 表示坐标异或。允许任意联合分布 $\gamma_e$ 给出两端的函数 $(f,g)$，边缘分布分别为 $\alpha,\beta$。定义
$$
 \begin{aligned}
    K_e=\inf_{\gamma_e}\big\{&
       {\rm KL}(\alpha\Vert\pi_a)+{\rm KL}(\beta\Vert\pi_b)\\
       &+\mathbb E_{\gamma_e}
              \|c_e\oplus f\oplus g\|_\mu\big\},\\
    {\rm KL}(x\Vert y)&=\sum_{j:x_j>0} x_j\log(x_j/y_j).
 \end{aligned}
$$
分母为零时正质量的代价为无穷。这里只收**两份边缘**的相对熵。联合分布无须事先指定，不收它与乘积分布间的相对熵。

**定理 1。** 每个名字有一个非负价格 $U_a$，条件于小表有 $\mathbb E e^{U_a}\le e^{C(1+v)}$。逐份资料同时有
$$
    \boxed{\displaystyle
        \|c_e\|_\mu\le C'\big(\|c_e\|_R+U_a+U_b+K_e\big).}        \tag{1}
$$
不要求选出一张所有边同时相容的联合表。即使两条边使用同一个名字，也可各自决定如何配对。

**证明。** 取 $U_a=\log\sum_f\pi_a(f)e^{D(f)}$。998 的条件矩给出所需期望。由 Jensen，
$$
    \sum_f\alpha(f)D(f)\le U_a+{\rm KL}(\alpha\Vert\pi_a).
$$
对另一端同样。令 $s=c_e\oplus f\oplus g$，则
$$
      \|c_e\|_\mu\le d_\mu(f,g)+\|s\|_\mu,\qquad
      d_R(f,g)\le\|c_e\|_R+\|s\|_\mu .
$$
第二式用每个观察位的权至少为一。逐对应用 998，再对联合分布平均，取下确界即得。$\square$

<a id="overlap"></a>

## 2　精确异或的代价可以直接算

只允许 $c_e=f\oplus g$ 时，令 $K_e^0$ 为限制后的下确界。将所有 $\pi$ 在表外延拓成零，有
$$
 A_e=\sum_f\sqrt{\pi_a(f)\pi_b(f\oplus c_e)},\qquad
 \boxed{K_e\le K_e^0=-2\log A_e.}                                 \tag{2}
$$
若 $A_e=0$，没有有限价的精确配对。否则给 $f$ 以正比于根号项的权，$g=f\oplus c_e$。任意精确配对的两项相对熵之和等于 $-2\log A_e$ 加上其第一边缘与刚写出的分布之间相对熵的两倍，证毕。

例如两端各有 $M$ 种等权读数，所用边决定其中 $k$ 对一一配合，(2) 只付 $2\log(M/k)$。$k=M$ 时为零，哪怕每条边都用不同的置换。若把两端**独立抽取**再要求恰好相配，成功率仅为 $k/M^2$。

<a id="pooled"></a>

## 3　反复使用同一名字可以先合并质量

在大表中各边给非负权 $t_e$。对每一条边任选上述联合分布，写
$$
    x_{af}=\sum_{e\ni a} t_e\Pr_e\{\text{在 }a\text{ 端取 }f\}.
$$
自环两端分别计。给每个 $(a,f)$ 预分配非负容量 $w_{af}$，只看小表。固定 $s\ge1$ 和有界的 $v$，有
$$
 \begin{split}
 \mathbb E\sum_e t_e\|c_e\|_\mu^s\ \le C_{s,v}\,\mathbb E\Big[
     &\sum_{a,f}\big(w_{af}
                +x_{af}\log^s(2+x_{af}/w_{af})\big)\\
     &+\sum_e t_e\big(\|c_e\|_R^s+
                    \mathbb E_{\gamma_e}\|c_e\oplus f\oplus g\|_\mu^s\big)\Big].
                                                                    \tag{3}
 \end{split}
$$
零负载项为零。式 (3) 的证明在 (1) 取熵之前先将逐对估计取 $s$ 次方，求和后每个函数的价格只剩 $x_{af}D(f)^s$。对 $D(f)\le2\log(2+x_{af}/w_{af})$ 直接估计，否则 $x_{af}/w_{af}<e^{D(f)/2}$，用 $D^s e^{D/2}\le C_s e^D$ 即可。于是容许不同边上各自极罕见的选择，若合并后的负载摊得开，无须逐边支付 (2) 的代价。

对 721 的三段路，可把 $c_e$ 取为真实横穿奇偶，$t_e=1/h_i$，只列成功恢复的使用。观察位项为零。若两边的读数来自固定段数的折线，残差就是沿闭路的奇数穿过，见 [1000 第 3 节](1000_odd_boundary_crossings_on_a_tree_of_routed_edges.md#surface)。式 (3) 的容量和、负载项及残差三次矩若均为 $O(N)$，则 721 式 (1) 及恢复的常数概率把这批 720 的局部深度三次矩付清。这里不要求整张图的闭路全为偶数。尚须找出满足这三项的读数和分配。

<a id="english"></a>

## English proof

Condition on the small data. Assign each name a distribution on a common binary class. After observing the large data, couple the two endpoint readings separately for each edge. With $s=c_e\oplus f\oplus g$ the actual weight of $c_e$ is at most the disagreement weight plus the residual weight. Observed disagreement is at most the observed weight of $c_e$ plus the residual weight. Apply Note 998 and average. The expectation of $D$ under a marginal is at most its relative entropy with respect to the given prior plus the log moment of $D$ under that prior. This proves (1), paying no mutual information between the endpoint readings.

For exact exclusive or, the second reading is determined by the first. The sum of the two relative entropies is minus twice the logarithm of the affinity in (2), plus twice the relative entropy of the first marginal with respect to the normalized geometric mean. This proves (2), including the absence of a finite exact coupling when the affinity vanishes.

Alternatively take powers before averaging and sum all uses of a name and reading. Its cost is $xD^s$. Below twice the logarithmic threshold in Section 3 charge the load term directly. Above it use $xD^s\le C_s w e^D$ and take the conditional moment. This proves (3) with capacities chosen from the small data. In Note 721 use only recovered paths, with weights reciprocal to column heights. An estimate of the three terms in (3) at order three would pay the local depths in Note 720. The residual counts odd crossings when paths close up as in Note 1000.
