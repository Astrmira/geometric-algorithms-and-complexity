# 38jg　固定每个终点的使用次数，把共同正权换成圈覆盖

[38jf (7)](38jf_terminal_sets_and_telescoping_angle_bound.md) 只留下每个名字两组终端叶子 \(\varnothing\ne \mathcal H_v\subseteq\mathcal F_v\)。以下先给出等价到加性 \(r\) 的有限计数，再把真实横标、形状条件放回这个计数。\(r\le s\) 是有至少三次用途的名字数，所有对数取自然底。\(r=0\) 时两笔代价均定为零，下面设 \(r\ge1\)。

## 1　同一批终点，重复次数完全不变

对任意非负整数向量 \(\alpha=(\alpha_\ell)\)，\(\sum_\ell\alpha_\ell=r\)，记 \(N_{\mathcal F}(\alpha)\) 为给每个名字 \(v\) 选一片 \(\mathcal F_v\) 内的叶子，且每片叶 \(\ell\) 恰被选 \(\alpha_\ell\) 次的选法数。\(N_{\mathcal H}\) 同理。定义
\[
 \mathcal D=\min_{\alpha:N_{\mathcal H}(\alpha)>0}
             \log\frac{N_{\mathcal F}(\alpha)}{N_{\mathcal H}(\alpha)},
 \qquad
 \mathcal C=\inf_{\mu>0}\sum_v\log\frac{\mu(\mathcal F_v)}{\mu(\mathcal H_v)}.
\]
则
\[
 \boxed{\qquad
       \mathcal D\le\mathcal C\le
       \mathcal D+\log(r^r/r!)\le\mathcal D+r .
       \qquad}                                                     \tag{1}
\]
因此只需找**一份**在小集合上可实现的终点次数，使保持这些次数时的选法比至多 \(\exp(O(m+s))\)。反设所需的增长则对**每一份**次数都成立。

**证明。** 设
\[
             P_{\mathcal F}(x)=\prod_v\sum_{\ell\in\mathcal F_v} x_\ell .
\]
它的 \(x^\alpha\) 系数为 \(N_{\mathcal F}(\alpha)\)，小集合也如此。逐系数 \(P_{\mathcal F}\ge e^{\mathcal D}P_{\mathcal H}\)，给出左侧。另一方向用 [Gurvits 的稳定齐次多项式容量定理](https://arxiv.org/abs/0711.3496)，其 \(r\) 变量 \(r\) 次情形给出
\[
    [y_1\cdots y_r]Q\ \ge\
        (r!/r^r)\inf_{y>0}\frac{Q(y)}{y_1\cdots y_r}
\]
对非负系数、在所有变量实部严格正时不为零的齐次多项式成立。

固定 \(\alpha\) 满足 \(N_{\mathcal H}(\alpha)>0\)。把每个 \(x_\ell\) 换成 \(\alpha_\ell\) 个新变量的**平均值**，若 \(\alpha_\ell=0\) 则换成零。由此从 \(P_{\mathcal F}\) 得 \(Q\)，它是 \(r\) 个非零非负线性式的乘积，故满足所引定理的假设。由定义及连续性，非负 \(x\) 上
\[
         P_{\mathcal F}(x)\ge e^{\mathcal C}P_{\mathcal H}(x)
                   \ge e^{\mathcal C} N_{\mathcal H}(\alpha)x^\alpha .
\]
对每组新变量用算术几何平均，得 \(Q(y)\ge e^{\mathcal C} N_{\mathcal H}(\alpha)\prod_i y_i\)。新多项式的全体变量一次项系数恰为
\[
       N_{\mathcal F}(\alpha)
          \prod_{\ell:\alpha_\ell>0}\frac{\alpha_\ell!}{\alpha_\ell^{\alpha_\ell}}
                 \le N_{\mathcal F}(\alpha).
\]
应用容量定理后取最小值，最后用 \(\log r!\ge r\log r-r\)，证毕。证明不需要正权下确界能取到。

## 2　每个小集合选一片叶，读两个有向图

固定任意 \(h(v)\in\mathcal H_v\)，允许多名选同一片叶。定义两个有环有向图的邻接矩阵
\[
     M^F_{vu}=\mathbf1_{\{h(u)\in\mathcal F_v\}},\qquad
     M^H_{vu}=\mathbf1_{\{h(u)\in\mathcal H_v\}} .
\]
二者均含全部自环。取 \(\alpha_\ell=|h^{-1}(\ell)|\)，则
\[
       \frac{\operatorname{per}M^F}{\operatorname{per}M^H}
             =\frac{N_{\mathcal F}(\alpha)}{N_{\mathcal H}(\alpha)}. \tag{2}
\]
因为一次分配提升为顶点置换恰有 \(\prod_\ell\alpha_\ell!\) 种方式，两个永久式中完全相消。永久式计数允许自环的有向圈覆盖。每个参与圈覆盖的箭头都在 \(M^F\) 的同一个强连通分量内，故分量间的箭头可以全部删去。

令 \(b_v(h)\) 为 \(v\) 在其强连通分量内的 \(M^F\) 出邻居所带的**不同叶子数**。由 (2)，
\[
       \mathcal D\le\sum_v\log b_v(h).                            \tag{3}
\]
因为任意合法大集合分配都能提升为圈覆盖，分配给 \(v\) 的叶子必在这 \(b_v\) 种内，而小集合至少有原来的一份分配。大量重复使用同一叶不增大这个界。

结合 38jf (7)，令 \(D\) 为内部位置总数，\(D,m>0\)。对**任意**选择 \(h\)，都有
\[
  \boxed{\quad
        2D\log(2D/(\pi m))-r
             \le\log\frac{\operatorname{per}M^F}{\operatorname{per}M^H}
             \le\sum_v\log b_v(h).
     \quad}                                                       \tag{4}
\]
这里用的是 (1) 及其对每个 \(\alpha\) 的证明。特别地，若 \(r>0\)，某个强连通分量必须使用至少
\(\exp\!\big((2D/r)\log(2D/(\pi m))-1\big)\)
种终端叶子。无需将 \(r\) 个不同名字匹配给不同的叶子。

## 3　每条箭头必须同时通过两个横段与形状检验

写同名弦为 \((p_1,q_1),\ldots,(p_n,q_n)\)。定义闭段
\[
 \begin{array}{c|cc}
       & I_v^F&I_v^H\\ \hline
   \text{晚名}&[L_v,p_2]&[L_v,p_n]\\
   \text{早名}&[q_{n-1},R_v]&[q_1,R_v].
 \end{array}                                                       \tag{5}
\]
则任意 \(\ell\in\mathcal F_v\) 的开私弦包含 \(I_v^F\)，任意 \(\ell\in\mathcal H_v\) 的开私弦包含 \(I_v^H\)。晚名的第一枚弦向以后每次所在位置的整批接收弦连边。第 \(j\) 次贡献的每枚接收弦均包含 \([L_v,p_j]\)，见 [38je §1](38je_terminal_private_chords_and_weighted_return_forests.md)。所以从第一枚出发共有 \([L_v,p_2]\)，从倒数第二枚出发共有 \([L_v,p_n]\)。早名反向同理。此处用到了接收弦包含**整个闭段**，只用出发弦本身会损失外锚。

对 \(M^F_{vu}=1\)，令 \(\ell=h(u)\)，\(l\) 是这片叶的参考名，则
\[
       \operatorname{conv}(I_v^F\cup I_u^H)\subset G_\ell,
       \qquad
       \gamma_a>\gamma_l+\tau_l(c_a-c_l)\quad(a=v,u).             \tag{6}
\]
第一式由 (5) 和开区间的凸性得到。两个段分别含该名的真实独占标记，\(l\) 不可能是其中任何一名。同名的开私弦不含自己的其他独占标记。用 38jf (5) 即得形状不等式。实际上在左边凸包内有保留真行或独占标记的所有异名都要严格在线上方。若 \(v\) 是早名，还有
\(\theta d_l\ge |G_\ell|>(1-\theta)d_v\)，因为 \(q_{n-1}\le L_v+\theta d_v\)。若 \(u\) 是早名，对 \(u\) 也有此结论。

一种只需上界的用法是，先固定小集合的选择 \(h\)，再按 (6) 的必要条件生成较大的有向图，删掉不同强连通分量之间的箭头。每行仍按**不同终点标签**计数，其对数和上界仍可代入 (3)、(4)。分量内多名使用同一终端时，只按一种标签计。由 38jf §1，从一个固定起点到一片叶至多有一条路。

**边界。** (1) 给出了共同正权问题与固定使用次数计数的双向联系，(3) 和 (6) 只用于充分条件。还没有证明能选择 \(h\) 使分量内的总对数代价为 \(O(m+s)\)，也没有证明这些几何箭头本身一定形成高复杂度圈覆盖。完整 2b 仍开放。
