# 974　临界矩形界下，非原子的实点线关联具有三维密度

2026-12-23 · [同线二次读取](972_entropy_of_two_separated_draws_from_the_same_real_line.md#main) · [实数加法](973_pairwise_absolute_continuity_for_additive_triples_on_the_real_line.md#main) · [English proof](#english)

<a id="main"></a>

## 1　实关联测度的逆向结论

设概率测度 $\lambda$ 支承在实点 $P=(x,y)$ 与实直线 $L=(s,b)$ 的关联 $y=sx+b$ 上。设两侧边缘律 $\mu,\nu$ 对所有 Borel 集满足
$$
          \lambda(A\times B)\le C\big(\mu(A)\nu(B)\big)^{2/3}
                         \quad(C<\infty).                          \tag{1}
$$
**定理 1。** 若 $x,s$ 各自的边缘律均无原子，则 $\lambda$ 在 $(x,y,s)$ 上绝对连续于三维 Lebesgue 测度。无需假设任何一维边缘有密度。

**推论 2。** 若 (1) 的右侧用两份有限参考测度代替边缘律，结论仍成立。还可把条件改为点位置和直线位置在各自二维空间中都没有原子。

最后一个表述用坐标变换说明。对两独立的不同点，随机旋转后横坐标相同的概率为零。要使斜率分布无原子，可先作一般射影变换，令两条独立的不同直线的交点几乎必不落在新无穷远线上。随机可逆实矩阵同时满足这些条件，给定一点或一线落在被排除位置的概率也为零。Fubini 即可。关联流形两套坐标间是光滑可逆换元，用可数个紧块传递绝对连续性。

<a id="reduction"></a>

## 2　假设有奇异部分

若有非零奇异部分，先限制到一只三维零测集上的正质量，再限制到两端坐标有界的范围。这样的限制仍允许以旧边缘律或给定的有限测度为参考。边缘对参考测度的绝对连续性由矩形界保证。

在这份未归一的正质量表上，交替删除当前边缘密度小于 $\epsilon$ 的端点，密度始终相对于固定的两份参考测度计算。每端总损失至多 $\epsilon$ 乘对应参考总质量，因为各次删除的顶点集不交。取可数次后的交，按从上连续性，保留处两份密度均至少为 $\epsilon$，忽略零测例外。取 $\epsilon$ 足够小，仍有正质量。归一化后得到 (1)，无原子性继承。再用 972 引理 2 删去部分端点，使两种条件律对长 $h$ 区间都有小于 $1/6$ 的质量上界。由以下三节，这份仍集中在零测集上的表反而绝对连续，便得矛盾。

<a id="triple"></a>

## 3　三条参考线的条件分布

现用经过删除的 $\lambda,\mu,\nu$。写 $\mu_L,\nu_P$ 为两种条件分布。作如下随机试验。

1. 先取 $L\sim\nu$。给定 $L$，照 972 第 4 节用六个等概率横区间，随机轮换后在第一、第三、第五块独立取三个点 $P_1,P_2,P_3$。
2. 对每个 $i$，在给定 $P_i$ 的条件线律 $\nu_{P_i}$ 中沿斜率分六块。找 $L$ 所属的块，独立在与之相对的块内按条件律抽一条参考线 $M_i$。三次抽取在给定 $L,P_1,P_2,P_3$ 时条件独立。

于是每个 $(P_i,L)$ 及 $(P_i,M_i)$ 都有律 $\lambda$。第一步的两点横距至少 $h$，第二步中 $L,M_i$ 的斜率差至少 $h$。任意 $i\ne j$，由 972 定理 1
$$
        \mathcal L(P_i,P_j)\ll\mu\otimes\mu,\qquad
        \mathcal L(L,M_i)\ll\nu\otimes\nu.                          \tag{2}
$$
第二次应用时给定 $P_i$，$L$ 在六个区间中等概率，$M_i$ 的边缘正是 $\nu_{P_i}$，密度比至多六。

固定不同 $i,j,k$。关键是
$$
            \mathcal L(P_i,M_i,P_j,M_j,M_k)
                    \ll\lambda\otimes\lambda\otimes\nu .            \tag{3}
$$
首先，删去最后一项，由 (2) 第一式和第二步中至多六倍的条件密度，前四项满足所需的绝对连续性。再给定 $L,P_i,P_j$，第三个点的条件律被 $6\mu_L$ 支配。确实只要还知道起始编号就是一块内的条件律，混合也保持此界。给定这些资料后，$M_i,M_j$ 的抽取不改变第三个点的条件律。因此 $M_k$ 的条件律被六倍的 $\mathcal L(M_k\mid L)$ 支配。由 (2) 第二式，后者对几乎每个 $L$ 都绝对连续于 $\nu$。对产品零测集取截面即可得 (3)。这里没有假定给定三条参考线以后三个点仍然独立。

把 (3) 沿 $(M_1,M_2,M_3)$ 分解。对几乎每一份固定的三条参考线，$P_i,P_j$ 的条件联合律绝对连续于 $\mu_{M_i}\otimes\mu_{M_j}$。这是乘积测度的密度作条件归一化的直接结果。三对可同时成立。因各 $\mu_{M_i}$ 无原子，这些条件点边缘也无原子。每对联合律仍绝对连续于其**实际条件边缘**的乘积，理由同 973 第 1 节。参考线的三元律绝对连续于 $\nu^{\otimes3}$，几乎必两两不同。

<a id="menelaus"></a>

## 4　用共线性得到实数加法

固定上述三条不同的参考线。各 $P_i\in M_i$ 且三点共线。当三条参考线不共点时，作实射影换元，把它们送到三个坐标边。几乎必可把三点分别写为
$$
                     (0,1,t_1),\quad(t_2,0,1),\quad(1,t_3,0),
$$
各 $t_i$ 有限且非零。排除的有限个点在各自参考线上条件概率为零。共线行列式给 $1+t_1t_2t_3=0$。故
$$
                   \log|t_1|+\log|t_2|=-\log|t_3|.
$$
三份边缘仍无原子，每对绝对连续性在各坐标分别映射时保持。用 973 定理 1，再在正负两支上作光滑换元，三个条件点律在各自直线上都有一维密度。

若三条参考线共点，将共同点送到无穷远，取平行线 $x=d_i$ 和点 $(d_i,t_i)$。共线式为 $\sum_i (d_{i+1}-d_{i+2})t_i=0$，下标循环，系数均非零。仍可用 973。无须为这些射影变换选择统一的条件数。

因此 $\lambda$ 下 $x\mid L$ 几乎处处有一维密度。严格地说，任意在几乎每条参考线上截出一维零测集的可测关联集，在给定三条参考线后由上段可知每个 $(P_i,M_i)$ 落入其中的概率为零。积分即得 $\lambda\ll dx\,d\nu(L)$。对偶换元
$$
                      (x,y,s,b)\longmapsto(s,b,-x,y)
$$
满足相同假设及同一短区间条件，故也有 $\lambda\ll ds\,d\mu(P)$。

<a id="mix"></a>

## 5　沿关联交替取三次条件分布

从 $P_0=(x_0,y_0)\sim\mu$ 出发，依序取过它的条件线、该线上的条件点 $P_1$、过 $P_1$ 的条件线。三次使用原条件律，故最后的关联仍有律 $\lambda$。给定几乎每个起点，三次所取斜率、横坐标和新斜率 $(s,x_1,s_1)$ 有三维密度。输出为
$$
                     (x_1,y_0+s(x_1-x_0),s_1).
$$
雅可比绝对值为 $|x_1-x_0|$，几乎必非零。故输出有三维密度。与第 2 节矛盾，定理及推论得证。$\square$

<a id="english"></a>

## English proof

A probability law of real point-line flags satisfying (1) and with nonatomic abscissa and slope marginals has a Lebesgue density in $(x,y,s)$. Finite reference measures may replace the marginals. If just the two planar positions are diffuse, first choose a generic projective chart. For two independent distinct lines their intersection almost surely avoids the new line at infinity, and distinct points almost surely have distinct new abscissas. This follows by Fubini over the chart.

Suppose a singular part exists. Restrict to a positive mass on a null set and to bounded coordinates. Alternately remove endpoints whose current marginal densities relative to the fixed reference laws are below a small $\epsilon$. The total loss is bounded by $\epsilon$ times the sum of the two reference masses since removed sets are disjoint on each side. In the decreasing limit and after normalization (1) holds relative to the new marginals. Trim once more by Lemma 972 to ensure the uniform conditional interval condition.

Draw a line $L$ and three points on it using alternating sixths with a random cyclic offset. For each point draw $M_i$ from the sixth of its conditional pencil opposite $L$, independently given the initial draws. All pairs $(P_i,L)$ and $(P_i,M_i)$ have law $\lambda$. The entropy theorem 972 applies to the separated point pairs and to each separated line pair $(L,M_i)$, giving (2). For any permutation $i,j,k$, the first two point-line pairs in (3) have joint law dominated in measure class by $\lambda^{\otimes2}$ by (2) and bounded conditional densities. Given $L,P_i,P_j,M_i,M_j$, the remaining point has law bounded by six times $\mu_L$. Therefore $M_k$ has conditional law bounded by six times its law given $L$ alone, which by (2) is absolutely continuous with respect to $\nu$. This proves (3).

Condition on the three reference lines. They are almost surely distinct. All three point pairs have laws absolutely continuous with respect to the corresponding products of reference conditionals and hence also with respect to their actual conditional marginal products. The points have diffuse marginals and are collinear. Map nonconcurrent reference lines to the coordinate sides. The resulting Menelaus identity $1+t_1t_2t_3=0$ gives a real additive triple on taking logarithms of absolute values. For concurrent lines, move the common point to infinity to obtain a linear identity with nonzero coefficients. Theorem 973 gives conditional densities on each reference line. Integrating and using the law of $(P_i,M_i)$ proves absolute continuity of $x$ given $L$. Apply the same proof in the dual chart to obtain absolute continuity of $s$ given $P$.

Starting at a point of law $\mu$, draw a line, a point on that line and a line through the latter point with the original conditional laws. Given almost every starting point, the three scalar choices have a joint density. The final flag has unchanged law and is obtained by the map in Section 5 with nonzero Jacobian almost surely. This contradicts the initial restriction to a null set.
