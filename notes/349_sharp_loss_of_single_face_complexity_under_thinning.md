# 349　删除线段造成的归一化单面损失，对任意保留概率的紧阶

2026-12-17 · [English proof](#english) · [旧边计数](345_counting_old_sides_after_new_segments_are_added.md#main) · [分数覆盖](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) · [抽样窗口](327_long_runs_of_expensive_slices_in_a_quadratic_cutting.md#main)

<a id="main"></a>

## 1　对任意相关性的一侧稳定性

平面线段族 $S$ 的规模为 $n\ge2$，按 [345](345_counting_old_sides_after_new_segments_are_added.md#main) 数参考面的有向边侧。记 $c(S)$ 为其费用。随机子族 $R\subseteq S$ 的每段保留概率**至少**为 $p$，$0<p\le1$。设 $a_p=\mathcal A(\min(n,1/p))$，$\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$。

**定理 1。** 存在绝对常数 $C$，使
$$
      \boxed{\displaystyle
       c(S)-\frac{\mathbb E c(R)}p\le C(1-p)n a_p.}               \tag{1}
$$
条件允许相关删段和不相等的边缘概率。换成最复杂的开面，或者只数无界面，仍有 (1)。对这三种口径，即使限制为每段独立以同一概率 $p$ 保留，(1) 左边在全部输入上的上确界也都为
$$
                         \Theta\big((1-p)n a_p\big).              \tag{2}
$$
这里控制原面在删段后能损失多少。反向差不满足同一结论，例如删去围住参考点的一小圈挡段，可能使原本不可达的复杂部分露出来。

<a id="tree"></a>

## 2　很少删除时按相交图的一棵森林收费

在 $S$ 的相交图每个分支选一棵生成树，记各段在所得森林中的度为 $d_s$，有 $\sum_s d_s\le2n$。对每份结果 $R$，取 $H=R$，$L=S\setminus R$，应用 345。其连接森林边数 $b$ 满足
$$
                          b\le\sum_{s\in L}d_s.                  \tag{3}
$$
事实上，从一个非空原分支的生成树中删去 $L$ 的段。余下分支数至多一加被删树边数。真实的 $H$ 在该原分支内只会分得更少。连接森林不能连接不同原分支，故在此至多使用被删树边数，若没有留下任何段更是如此。求和得 (3)。

全排列的参考面记为 $F$。据 345 式 (1)，
$$
             c_F(R)\le c(R)+4\sum_{s\in L}d_s+2|L|.
$$
左端是按原面各有向边的来源段是否入样计数，期望至少 $p c(S)$。于是
$$
                     p c(S)\le\mathbb E c(R)+10(1-p)n.           \tag{4}
$$
$p\ge1/2$ 时足够。这里不要求删去的单条段只改变常数个边侧。

<a id="thin"></a>

## 3　大量删除时用分数覆盖

以所有结果 $H$ 为子族，取权 $\lambda_H=\Pr(R=H)/p$。每条段的覆盖权至少为一，总权 $1/p$。用 [348 式 (2)](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) 得
$$
                   c(S)\le\mathbb E c(R)/p+O(n\mathcal A(1/p)).
$$
若 $1/p>n$，直接用三阶单面上界 $O(n\mathcal A(n))$。结合 (4) 即得 (1)。对无界面把 $q$ 取在大框外，对最复杂面先按 $S$ 固定一个达到最大值的 $q$，再用 $R$ 上的最大值支配同一参考点的费用。

<a id="sharp"></a>

## 4　独立抽样的下界

先用 $\lfloor n/2\rfloor$ 对相交段。各对分开，奇数时补一条独立段。完整的一对有八条有向边侧，单段有两条。整个排列及任意子样本均只有一个面。故每对的归一化损失为
$$
                     8-\frac{8p^2+4p(1-p)}p=4(1-p).
$$
这覆盖 $a_p$ 有界的范围。

再取 $m=\lfloor\min(n,1/p)\rfloor$。把线段分成大小为 $m$ 的整块和一个余块。各块在分离的竖条内套用 [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main)。无界面可由下方接近每个块的下包络真换线。加上暴露端点，原面至少有 $c_0 n\mathcal A(m)$ 条有向边侧，因整块至少占一半标签。抽样后所有面的有向边侧总和等于线段数的两倍加交点数的四倍。其期望至多
$$
                           2pn+2p^2mn\le4pn.
$$
这里使用独立性。故当 $\mathcal A(m)$ 足够大时，无界面、固定参考点取在外部、最复杂面三种归一化损失都至少是 $c_1 n\mathcal A(m)$。若参考点预先给定，可平移全部构造。与第一例合用得 (2)。$\square$

<a id="scales"></a>

## 5　尺度之间的方向

每标签给至多 $c_0$ 条线段，按标签嵌套抽样。给 $0<t\le s\le1$，在 $s$ 样本中再按 $t/s$ 保留标签。各层之间用此耦合即可。记 $f(t)=\mathbb E c(R_t)/(nt)$，这里 $n$ 为原标签数。条件于 $s$ 样本使用 (1)，再取期望得
$$
                 f(s)\le f(t)+C_{c_0}(1-t/s)\mathcal A(s/t).     \tag{5}
$$
若条件样本只有零条或一条段，直接比较即可。因而从密样本走向稀样本时，原来高出常数很多的归一化费用不能在常数倍率内消失。这里没有断言从稀到密也同样稳定，亦不约束可以自由重画的三维四面体最优值。

<a id="english"></a>

## English proof

Let $c$ count directed sides on the face at a fixed point. Select any random subfamily $R$ of $n\ge2$ planar segments $S$, each retained with marginal probability at least $p>0$. With $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$,
$$
       c(S)-\mathbb E c(R)/p
          \le C\big((1-p)n\mathcal A(\min(n,1/p))\big).
$$
The same one-sided bound holds for the unbounded face or the maximum face complexity. For each convention the supremum of the difference has this order even under independent sampling at common rate $p$.

Fix a spanning forest of the full segment intersection graph and write $d_s$ for its degrees. In [345](345_counting_old_sides_after_new_segments_are_added.md#main) take $H=R$, $L=S\setminus R$. The number of connecting edges is at most $\sum_{s\in L}d_s$. Within each original connected component, the number of retained components is at most one plus the number of deleted tree edges. The connecting forest stays within the original components. The expected contribution of retained labels to the full face is at least $p c(S)$, so
$$
                p c(S)\le \mathbb E c(R)+10(1-p)n .
$$
This suffices for $p\ge1/2$. For smaller $p$, give each outcome weight $\Pr(R=H)/p$ in [348, equation (2)](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main). Total weight is $1/p$, and the usual order-three bound suffices when $1/p>n$. For the maximum choose a reference point achieving the full maximum before sampling. For the unbounded face take an exterior reference point.

Disjoint packets of crossing pairs give one face throughout and normalized loss $8-(8p^2+4p(1-p))/p=4(1-p)$ per pair. For large $\mathcal A(m)$, $m=\lfloor\min(n,1/p)\rfloor$, use full packets of size $m$ plus a remainder, in disjoint vertical strips with [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) inside each. At least half the segments are in full packets. The unbounded face costs $\Omega(n\mathcal A(m))$, while the expected total directed side count of the independent sample is at most $2pn+2p^2mn\le4pn$. Translation accommodates any fixed reference point.

With at most a constant number of segments per label, write $f(t)=\mathbb E c(R_t)/(nt)$ for sampling labels at rate $t$, where $n$ counts labels. Condition on a sample at rate $s\ge t$, thin labels by $t/s$, and average. This gives $f(s)\le f(t)+O((1-t/s)\mathcal A(s/t))$. The direction matters, since deleting a short barrier around a fixed point can expose a complex hidden face.
