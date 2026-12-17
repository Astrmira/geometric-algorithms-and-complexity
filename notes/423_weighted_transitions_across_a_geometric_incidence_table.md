# 423　从行到点再回到行，带权转移能分散多少

2026-12-18 · [English proof](#english) · [密度选择](354_density_selection_and_spread_over_recovery_blocks.md#main) · [不平衡关联界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [二叉证明](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#main)

<a id="main"></a>

## 1　一次只跨过一条关联

设 $r\to\infty$，有 $N=rm$ 个点标号、$J=rD$ 行，每行至多 $m$ 项。记 $I=Jm=ND$。各数为 $r^{O(1)}$，$m,D\ge r^a$，固定 $0<a<1/2$，$p=1+a$。使用下列两个假设，均关于原表。

* 对点集 $W$，$w=|W|/N>0$，若 $w^{a/p}\le\lambda\le1$，则至少有 $\lambda m$ 项落入 $W$ 的行数至多 $Jw^p\lambda^{-p-1}$。
* 对任一行集与点集，规模为 $j,n$，关联数至多 $r^{o(1)}(j+n+(jn)^{2/3})$，其中低阶项一致。

第一条由 [354 引理 1](354_density_selection_and_spread_over_recovery_blocks.md#main) 给出，第二条将用 397。取子表时仍用原分母。设 $U,V$ 为两部，次序任意，$d_U=I/|U|$、$d_V=I/|V|$。置
$$
 \lambda_*(x)=\min\left(a,\max\left\{\frac{a}{p}x,
                   \frac{x+2a-1}{2}\right\}\right),\qquad
 T(x)=x-\lambda_*(x)\qquad(x\ge0).                              \tag{1}
$$
这两个函数均非减且为 $1$-Lipschitz。

**引理 1。** 给非空 $S\subseteq V$，$|S|/|V|=r^{-x}$。对固定 $\eta>0$，满足
$$
                 \deg_S(u)> d_U r^{-\lambda_*(x)+\eta}              \tag{2}
$$
的 $u\in U$ 与 $S$ 之间的关联总数为 $O(I r^{-x-c\eta})$，其中 $c=c(a)>0$。这里若 $d_U=D$，需要表中每个点的度数至多 $D r^{o(1)}$。估计对所有集合一致，允许用角标 $x=x(r)$。

**证明。** 记 $z=\lambda_*(x)-\eta$。$z<-\eta/2$ 时由度数上界即可。以下用阈值 $r^{-z}$，即使略大于一也保留。

先设 $z\le ax/p-\eta$，记 $\delta=r^{-z}$。若 $S$ 是点集，按行的交大小从 $\delta m$ 起倍增分组。$\delta>1$ 时为空。第一条假设给出
$$
             O(I r^{-p x}\delta^{-p})=O(I r^{-x-p\eta})
$$
次关联。若 $S$ 是行集，令 $W$ 为 (2) 中的点。由总数有 $w\le r^{-x+z}\le r^{-x/p-\eta}$。取 $b>0$ 使 $b<a/p$ 且 $b(p+1)<p/2$。交大小低于 $m r^{-b\eta}$ 的行合计至多 $I r^{-x-b\eta}$ 次。其余行可用第一条假设，因为 $r^{-b\eta}\ge w^{a/p}$。行数至多
$$
                    J w^p r^{b\eta(p+1)}\le J r^{-x-p\eta/2}.
$$

剩余情形有 $2z\le x+2a-1-2\eta$ 且 $z\le a-\eta$。若被计关联数为 $M>0$，则被计的 $U$ 侧有至多 $M r^z/d_U$ 个元素。第二条假设给出
$$
        M\le r^{o(1)}
        \left(|V|r^{-x}+\frac{M r^z}{d_U}+
                \left(\frac{|V|r^{-x} M r^z}{d_U}\right)^{2/3}\right).
$$
第一项除以 $I r^{-x}$ 至多 $r^{-a+o(1)}$，第二项可吸收。第三项主导时，除去 $M^{2/3}$ 再立方，所得上界除以 $I r^{-x}$ 至多
$$
               r^{o(1)}\frac{r}{mD}r^{-x+2z}\le r^{-2\eta+o(1)} .
$$
这里可限 $0<\eta\le a$，更大的固定 $\eta$ 直接用度数上界或阈值 $\eta=a$。$\square$

<a id="kernel"></a>

## 2　不同结果可以在同一行上重叠

给非负矩阵 $K(u,v)$，只用表内关联。各行和至多一，每项至多 $r^{o(1)}/d_U$。假设两个部的度数上界都是各自 $d$ 的 $r^{o(1)}$ 倍。用 $\langle f\rangle_V$ 表全体 $V$ 上的平均值。设一族非负函数满足
$$
       \sum_\gamma f_\gamma(v)\le1,\qquad
       \|f_\gamma\|_\infty\le b,\qquad
       \langle f_\gamma\rangle_V\le b r^{-x},
              \quad 0<b\le1,\quad x\ge0 .                          \tag{3}
$$
$\gamma$ 可取任意有限多种值。应用时它是指定叶位上的整份块号表。

**定理 2。** 可以针对每个 $\gamma$，删去若干 $(u,v,\gamma)$ 的转移，得到 $0\le g_\gamma\le Kf_\gamma$，使
$$
 \begin{aligned}
      \|g_\gamma\|_\infty&\le b r^{-\lambda_*(x)+o(1)},&
      \langle g_\gamma\rangle_U&\le b r^{-x+o(1)},\\
      \sum_\gamma\langle Kf_\gamma-g_\gamma\rangle_U
                           &\le r^{-\Omega(\eta_r)}.               \tag{4}
 \end{aligned}
$$
这里 $\eta_r\downarrow0$ 可充分慢选取，使 $r^{\eta_r}$ 压过任意事先给定的有限批 $r^{o(1)}$ 损失且趋于无穷。若有几步，删量可以从底向上逐次留裕量。只要所用步数固定，第一行仍只有 $o(1)$ 的指数损失。

**证明。** 先把 (4) 第一行上确界里的损失取为 $2\eta$，$\eta>0$ 固定。在每个 $\gamma$ 内按 $f_\gamma/b$ 的正值分二进档，记一档为 $(r^{-t}/2,r^{-t}]$。若 $t\ge a$，这些小值合起来的转移贡献已至多 $b r^{-a}$。其余只用 $O(\log r)$ 档。非空档 $S$ 的相对规模至多 $2r^{t-x}$，故相应的 $x_S$ 满足
$$
                t+\lambda_*(x_S)\ge\lambda_*(x)-O(1/\log r).
$$
按引理 1 在此档删去 (2) 中的转移。留下的本档贡献至多 $b r^{-t-\lambda_*(x_S)+\eta+o(1)}$。删去的贡献在 $U$ 上的均值至多
$$
        b r^{-t}\frac{|S|}{|V|}r^{-c\eta+o(1)}
             \le 2\langle f_\gamma{\bf1}_S\rangle_V r^{-c\eta+o(1)}.
$$
对档和 $\gamma$ 相加用 (3)。未删前的平均上界由列和及 $|V|d_V=|U|d_U$ 即得。让 $\eta$ 充分慢地趋零即可。例如先固定递减的正数序列，逐个选足够大的起始 $r$，并要求这一步的全部旧损失小于 $r^{c\eta/10}$。$\square$

**两步。** 连用两次，先行到点，再点到行。这里按函数传递的方向说，抽取路径的方向相反。第二步用 $T(x)$ 作剩余指数，两步上确界共省
$$
                          F(x)=x-T(T(x)).                           \tag{5}
$$
若已有上界 $b r^{o(1)}$、$b r^{-x+o(1)}$，先把 $b$ 调大同一亚幂倍数即可，超过一时用 (3) 的逐点和界或直接允许 $b>1$，证明不变。函数可以依赖整个后续推导，只需在当前状态给定后有固定的条件分布。

<a id="english"></a>

## English proof

### 1. Exceptional incidences

Write $N=rm$ for the number of labels and $J=rD$ for the number of rows, with $I=Jm=ND$. Each row has at most $m$ labels. Assume polynomial size in $r$, $m,D\ge r^a$, $0<a<1/2$ and $p=1+a$. For a label set of relative size $w>0$ assume that at most $Jw^p\lambda^{-p-1}$ rows have at least $\lambda m$ of its labels whenever $w^{a/p}\le\lambda\le1$. Also assume the uniform incidence bound $r^{o(1)}(j+n+(jn)^{2/3})$ on any $j$ rows and $n$ labels. These hypotheses come from Notes 354 and 397. For either part $U$ put $d_U=I/|U|$. Assume degrees at most $r^{o(1)}d_U$.

Let $S$ occupy the fraction $r^{-x}$ of the opposite part $V$. Define
$$
 \lambda_*(x)=\min(a,\max(ax/p,(x+2a-1)/2)),\qquad T(x)=x-\lambda_*(x).
$$
Both maps are nondecreasing contractions in the weak sense. For fixed $0<\eta\le a$ set $z=\lambda_*(x)-\eta$. The incidences from $S$ to vertices having more than $d_U r^{-z}$ neighbors in $S$ number at most $O(Ir^{-x-c\eta})$ for some $c=c(a)>0$.

Indeed, if $z\le ax/p-\eta$ and $S$ consists of labels, sum the first hypothesis over doubling bins starting at $m r^{-z}$ to obtain $O(Ir^{-px+pz})$. If $S$ consists of rows, the exceptional labels have proportion $w\le r^{-x+z}\le r^{-x/p-\eta}$. Choose $0<b<a/p$ with $b(p+1)<p/2$. Discarding intersections of size below $m r^{-b\eta}$ costs at most $Ir^{-x-b\eta}$. At most $Jw^p r^{b\eta(p+1)}\le Jr^{-x-p\eta/2}$ rows remain by the first hypothesis.

Otherwise $2z\le x+2a-1-2\eta$ and $z\le a-\eta$. If $M$ incidences are counted, the exceptional part has size at most $M r^z/d_U$. Apply the second hypothesis with part sizes $|V|r^{-x}$ and $M r^z/d_U$. The two linear terms cost at most $Ir^{-x-a+o(1)}$ and $Mr^{-\eta+o(1)}$. If the mixed term dominates, cubing after division by $M^{2/3}$ gives $M/(Ir^{-x})\le r^{o(1)}r^{1-x+2z}/(mD)\le r^{-2\eta+o(1)}$. This proves the estimate.

### 2. Weighted transition

Let $K$ be a substochastic kernel from $U$ to $V$, supported on incidences, with entries at most $r^{o(1)}/d_U$. A finite family of nonnegative functions on $V$ satisfies $\sum_\gamma f_\gamma\le1$ pointwise, $\|f_\gamma\|_\infty\le b$ and $\langle f_\gamma\rangle_V\le b r^{-x}$, with brackets denoting the uniform mean. By deleting triples $(u,v,\gamma)$ in the transition we can retain functions $0\le g_\gamma\le Kf_\gamma$ with
$$
 \|g_\gamma\|_\infty\le b r^{-\lambda_*(x)+o(1)},\qquad
 \langle g_\gamma\rangle_U\le b r^{-x+o(1)},\qquad
 \sum_\gamma\langle Kf_\gamma-g_\gamma\rangle_U\le r^{-\Omega(\eta_r)}
$$
where $\eta_r\to0$ can be chosen sufficiently slowly to dominate any prescribed finite list of previous subpower factors.

For fixed $\eta>0$ group the values of $f_\gamma/b$ into dyadic bins $(r^{-t}/2,r^{-t}]$. All bins with $t\ge a$ together contribute at most $b r^{-a}$ at each starting vertex. A remaining nonempty bin $S$ has relative size $r^{-x_S}\le2r^{t-x}$, so $t+\lambda_*(x_S)\ge\lambda_*(x)-O(1/\log r)$. Delete its exceptional incidences as above. Its surviving contribution is at most $b r^{-t-\lambda_*(x_S)+\eta+o(1)}$. The mean loss is at most $2\langle f_\gamma{\bf1}_S\rangle_V r^{-c\eta+o(1)}$. The latter sums over all bins and outcomes. The supremum uses only $O(\log r)$ bins per outcome. The mean bound before any deletion follows by summing columns and using the degree cap on $V$. Let $\eta$ tend slowly to zero, taking the starting size for each new tolerance large enough that previous losses are absorbed by $r^{c\eta/10}$. The same argument permits subpower slack in both input bounds by enlarging $b$.

For two successive transitions the residual exponent after the first is $T(x)$, so the total saving in the supremum is $F(x)=x-T(T(x))$. The function moves against the direction of the random walk. This weighted form allows different prescribed outcomes to be possible from the same row.
