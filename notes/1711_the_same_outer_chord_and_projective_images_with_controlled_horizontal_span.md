# 1711　同一条外弦上的两次面积读数，横距比受控时的射影维数界

2026-12-26 UTC · 手册第 2 问 · [组内割线](1460_extending_a_same_class_secant_to_a_distant_group.md#main) · [反向熵界](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#main) · [整数读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) · [有限核验](../experiments/handbook_20261223/opposite_translation_and_outer_chords.py) · [English proof](#english)

<a id="main"></a>

**定理。** 平面上有限支撑概率 $\mu$ 的点可写为
$$
     (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
     z_p\in[-H,H]^q\cap\mathbb Z^q ,
$$
其中 $T$ 为公共实矩阵，$H\ge1,q\ge2$。取任一使各点横坐标互异的仿射坐标 $x$，$P$ 为最大与最小非零横距之比。单点情形取 $P=1$。写
$$
 L=\log_2(2R),\quad U=\log_2(2qH),\quad W=\lceil\log_2(32qHP)\rceil,
 \qquad \alpha=497/1000 .
$$
对全部凸集，最小弱 $1/R$ 网大小满足，对每个固定 $\xi>0$，
$$
        \boxed{ f(\mu,R)\ll_\xi R^{1+\xi}
                         +R L^5 q^{2+\alpha}W .}                    \tag{1}
$$
特别地，若 $H,P$ 均为 $R$ 的多项式量级，$q\le R^{500/2497-\delta}$，固定 $\delta>0$，则有低于 $3/2$ 的固定幂次上界。原来 [1460](1460_extending_a_same_class_secant_to_a_distant_group.md#main) 的门槛为 $1/5$，该篇没有 $P$ 的损失。在横距比分外大时仍可取两界较小者。式 (1) 不要求射影矩阵的系数或其倒间距有界，也不要求输入点凸独立。

## 1　每个点只准备一张整数表

先把横跨度归一为一，纵轴取任一独立仿射坐标，变换并入 $T$。均用二进对数。按
$$
                      j(p)=\lfloor \log |d_p|/W\rfloor
$$
分组，组号集 $\mathcal J$ 大小 $b=O(q)$。这是 1435 的对数覆盖结论，因为 $W\ge U$。对每点 $p$ 记
$$
  M_p(u,v)=|\det((p,1),Tz_u,Tz_v)|,\qquad
  \mathcal B_p=\{\lfloor\log M_p(u,v)/W\rfloor-2j(p): M_p(u,v)>0\}.
$$
有 $|\mathcal B_p|=O(q^2)$。固定 $p$ 后它是 $q^2$ 维整数行对同一实向量的读数，行高至多 $H^2$，且 $\log(2q^2H^2)\le 2W$。故同一对数覆盖结论只需常数倍 $q^2$ 个宽 $W$ 的区间。

令 $\mathcal D_p=\mathcal J-j(p)$，$\mathcal C_p=\mathcal B_p+\{-4,-3,\ldots,4\}$。对整数区间 $I$，称 $d\in\mathcal D_p$ 合格，若存在 $b_0\in\mathcal B_p$ 满足
$$
     b_0+d\in\mathcal C_p,\qquad
                  \operatorname{dist}(W(b_0-d),I)\le 8W .            \tag{2}
$$
可以在每个 $p$ 预选 $O(Wq^{2+\alpha})$ 个整数，命中有至少 $q^\alpha$ 个合格差值的每个区间。

事实上，先将所有这样的区间截到全部 $W(b_0-d)$ 的极值之间再各外扩 $8W$ 所给的固定整数盒中，即取与该盒的交。合格差值仍然合格。若任一所需清单为空则无需选择。对有限整数区间按最小右端点贪心，只须界定两两不交的区间数。按从左到右的序号模 $20W$ 分组，同组区间距离超过 $16W$，故 $b_0-d$ 能确定该组中的区间。用 [1710 式 (4)](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#main) 即得所需界。这里允许同一区间在不同 $d$ 上用完全不同的整数见证。

## 2　四点共用一条外弦

在横坐标递增的四点 $p,u,v,v'$ 上假定三个连续割线斜率严格递减。写 $D_1,D_2$ 为 $p,u,v'$ 及 $p,v,v'$ 的仿射行列式绝对值。则
$$
                             1/P\le D_2/D_1\le P.                    \tag{3}
$$
确实，减去外弦 $pv'$ 所在的仿射图，两个内点的正高度比正是上述行列式之比。折线凹性把这个比夹在 $(x_{v'}-x_v)/(x_{v'}-x_u)$ 和 $(x_v-x_p)/(x_u-x_p)$ 之间。

若 $j(u)=j(p)$，$j(v)=j(v')=j(p)+d$，记 $z$ 为 $v'$ 到直线 $pu$ 的竖距。取
$$
          b_0=\lfloor\log M_p(u,v')/W\rfloor-2j(p) .
$$
则
$$
           b_0+d\in\mathcal C_p,\qquad
                |W(b_0-d)-\log z|\le 3W.                          \tag{4}
$$
第一项因为
$$
        M_p(u,v')=|d_u d_{v'}|D_1,\quad
        M_p(v,v')=|d_v d_{v'}|D_2.
$$
两次对数相减，除以 $W$ 后与 $d$ 相差至多二，再取整的差至多再付一。第二项用 $D_1=|x_u-x_p|z$ 和 $1/P\le |x_u-x_p|\le1$。在 1460 中只使用了第一次读数。此处第二次读数恰好多带一份组号差。

## 3　为每个远端组取得上式

只需考虑 $q\le R^{1/4}$，否则 [1707 的上界](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)已足够。以下处理充分大的 $R$，使 $b\le R$。取 $t=\lceil q^\alpha\rceil$。按 1460 第 2、3 节取预刺点，三角形、线段及单点的质量门槛为 $\theta=w/(10^6 b)$，其中 $w=c_\xi/(R L^2)$。另按该篇第 5 节在每组预放弱网，保证漏掉的凸集在任一组中所含质量小于 $w/(8t)$。取 $t>b$ 时同样可放这些点，届时下面的远端质量已经不可能。两部分费用见末节。

设重凸集漏掉这些点，取其所含标号的凸包 $K$。沿用 1460 式 (3) 的选择。只作平移、竖直剪切及反射，基弦在横轴上。为免与横距比混淆，记两端点群为 $P_0,V_0$，局部高度参数为 $H_0$。有
$$
\begin{gathered}
  P_0<r<s<V_0,\quad g=b_{rs},\quad \mu(P_0),\mu(V_0)\ge w/4,\\
  H_0/2\le y_i\le H_0\qquad(i\in P_0\cup V_0),\\
  0<g(x_p)-y_p\le\delta\le g(x_v)-y_v\le H_0/512
                     \qquad(p\in P_0,\ v\in V_0).
\end{gathered}
$$
$b_{ij}$ 为两点的割线图，$\ell$ 为左基端点。全部所选点到 $\ell$ 的横距至少为所选点群总横跨度。

在 $P_0$ 丢掉质量小于 $w/(16b)$ 的各组片段。每个留下的片段按横坐标取前、后两段，每段质量至少为该片段的三分之一，由单点门槛可行。可以留下总质量至少 $w/30$ 的前段点 $p$，各自有同组后段的 $u$ 使
$$
                      b_{pu}(x_\ell)\ge0,\qquad b_{pu}(x_r)>y_r .
$$
如 1460 第 4 节，固定 $u$ 时第一项失败的 $p$ 在弦 $\ell u$ 与基线间，固定 $p$ 时第二项失败的 $u$ 在弦 $pr$ 与基线间，各至多有 $2\theta$ 质量。这些梯形都在 $K$ 中且可分作两个三角形。故每片段质量为 $M$ 时，坏对的乘积质量至多 $4M\theta$，整段无伙伴的前段点质量至多 $12\theta$。求和即得断言。记所留前段点为 $P_1$。

固定 $p,u$。在 $V_0$ 丢掉质量低于 $w/(16b)$ 的组片段。仍有至少 $3w/16$ 的质量，故至少 $t$ 个不同组。在任一这样的片段选 $v<v'$ 使 $y_v>b_{uv'}(x_v)$。取最后一点为 $v'$ 即可，失败的前点在弦 $uv'$ 与基线间，至多 $2\theta$ 质量。又 $b_{pu}(x_u)<g(x_u)$ 及 $b_{pu}(x_r)>g(x_r)$ 给出 $b_{pu}>g$ 于整个远端。所以 $p,u,v,v'$ 满足第 2 节的严格斜率条件。由左基端点条件，$b_{pu}(x_{v'})\le2H_0$，从而
$$
              \delta\le z=b_{pu}(x_{v'})-y_{v'}\le 2H_0.
$$
这些变换保持横距、竖距及行列式绝对值，故可用事先确定的表。由 (4) 每个 $p\in P_1$ 在同一整数区间
$$
              I=[\lceil\log\delta\rceil,\lfloor\log(H_0/4)\rfloor]
$$
有至少 $t$ 个合格差值。该区间非空，把 $\log z$ 移到最近的区间内整数最多花四。

## 4　刺点费用

在第 1 节的每个预选整数 $k$ 处给 $p$ 做两份竖移 $\pm 2^k$，各赋原质量。由上节，每个 $p\in P_1$ 的一份下移落在基线和 $g-\delta$ 之间。这个范围限制到 $P_1$ 的横跨度内是 $K$ 中的梯形，因为两端的上顶点都在原点与基线间。故一个梯形至少收集 $w/30$ 权。总权为 $O(Wq^{2+\alpha})$。用有界 VC 维的梯形强网，费用 $O_\xi(R L^3 Wq^{2+\alpha})$，这里可先假设 $W\le R$，否则二次界已足够。

取 $0<\xi'<\min(\xi,1/4)$ 作 1460 所用的指数。该篇的预刺点及分组网合计至多
$$
         O_{\xi'}((R L^2\max(b,t))^{1+\xi'}
                              +R L^5 t q^2 W).
$$
组内面积档数按第 1 节的对数覆盖直接得 $O(q^2W)$，因为两个分母的对数各在一个长 $W$ 的区间内。第一项由 $\max(b,t)\ll q$ 和指数余量吸收。合并得 (1)。$\square$

<a id="english"></a>

# The same outer chord and projective images with controlled horizontal span

**Theorem.** Suppose each site of a finite planar probability $\mu$ has the form
$$
          (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
          z_p\in[-H,H]^q\cap\mathbb Z^q
$$
for a common real matrix, $q\ge2$ and $H\ge1$. Choose any affine coordinate $x$ separating the sites. Let $P$ be the ratio of the largest to smallest positive abscissa gap, taking $P=1$ for one site. Put
$$
 L=\log_2(2R),\qquad W=\lceil\log_2(32qHP)\rceil,\qquad
                        \alpha=497/1000.
$$
For the minimum weak $1/R$-net size against all convex sets and every fixed $\xi>0$,
$$
               f(\mu,R)\ll_\xi R^{1+\xi}+R L^5 q^{2+\alpha}W.       \tag{1}
$$
In particular, for polynomially bounded $H,P$ in $R$, the condition $q\le R^{500/2497-\delta}$ with fixed $\delta>0$ gives a power saving below $3/2$. [Note 1460](1460_extending_a_same_class_secant_to_a_distant_group.md#english) had the threshold $1/5$ and does not pay for $P$. The previous bound may be used for large $P$. The present result allows arbitrarily precise coefficients and denominators of either sign.

## 1. A list at each site

We may assume at least two sites. Normalize the abscissa span to one and complete to an affine chart, incorporating this change in $T$. In base two logarithms let $j(p)=\lfloor\log|d_p|/W\rfloor$ with class indices in $\mathcal J$. There are $b=O(q)$ classes by [the logarithmic cover lemma](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). Put
$$
 M_p(u,v)=|\det((p,1),Tz_u,Tz_v)|,\qquad
 \mathcal B_p=\{\lfloor\log M_p(u,v)/W\rfloor-2j(p):M_p(u,v)>0\}.
$$
For fixed $p$ this determinant is a linear reading on $q^2$ integer products bounded by $H^2$. As $\log(2q^2H^2)\le2W$, the same covering lemma gives $|\mathcal B_p|=O(q^2)$.

Set $\mathcal D_p=\mathcal J-j(p)$ and $\mathcal C_p=\mathcal B_p+\{-4,\ldots,4\}$. For an integer interval $I$ call $d\in\mathcal D_p$ eligible if some $b_0\in\mathcal B_p$ satisfies
$$
     b_0+d\in\mathcal C_p,\qquad
                  \operatorname{dist}(W(b_0-d),I)\le8W.              \tag{2}
$$
We can prepare $O(Wq^{2+\alpha})$ integers at $p$ meeting every interval with at least $q^\alpha$ eligible differences. Indeed intersect the intervals with the fixed integer box between the extremes of $W(b_0-d)$ enlarged by $8W$ on either side. This preserves eligibility. If the witness lists are empty no choices are needed. By the least right endpoint algorithm it suffices to bound the size of a disjoint family. Order it from the left and take indices modulo $20W$. Within a residue class the distances exceed $16W$, so $b_0-d$ determines the interval. Apply [Note 1710, (4)](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#english) in each residue class. The numerical witness may vary with $d$ in the same interval.

## 2. Reading two areas

Suppose $p,u,v,v'$ have increasing abscissae and the three successive slopes strictly decrease. For the absolute affine determinants $D_1,D_2$ of $p,u,v'$ and $p,v,v'$ respectively,
$$
                               1/P\le D_2/D_1\le P.                 \tag{3}
$$
Subtract the common outer chord $pv'$. By concavity, the ratio of the two inner heights in the order $v,u$ is between $(x_{v'}-x_v)/(x_{v'}-x_u)$ and $(x_v-x_p)/(x_u-x_p)$. This ratio equals $D_2/D_1$.

If $j(u)=j(p)$ and $j(v)=j(v')=j(p)+d$, write $z$ for the vertical distance of $v'$ from the line $pu$. Taking $b_0=\lfloor\log M_p(u,v')/W\rfloor-2j(p)$ gives
$$
          b_0+d\in\mathcal C_p,\qquad |W(b_0-d)-\log z|\le3W.       \tag{4}
$$
Indeed $M_p(u,v')=|d_ud_{v'}|D_1$ and $M_p(v,v')=|d_vd_{v'}|D_2$. The difference of the second and first logarithms divided by $W$ is within two of $d$ by (3), and rounding costs at most one more. Also $D_1=|x_u-x_p|z$ with $1/P\le |x_u-x_p|\le1$. The second reading supplies one extra copy of the class difference.

## 3. Finding the four points for each distant class

Assume $q\le R^{1/4}$ by [Note 1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english) and take $R$ sufficiently large that $b\le R$. Set $t=\lceil q^\alpha\rceil$. Use the guards in Sections 2 and 3 of Note 1460, with triangle, segment and singleton mass threshold $\theta=w/(10^6 b)$ for $w=c_\xi/(RL^2)$. As in its Section 5, also use a weak net in each class so that a missed convex set has mass below $w/(8t)$ in each class. We may use this precaution when $t>b$ as well, in which case the distant group below is already impossible.

For the hull $K$ of the sites in any missed heavy convex set, apply (3) of Note 1460. In coordinates obtained by translation, vertical shear and reflections the base is on the horizontal axis. Write $b_{ij}$ for the affine graph through $i,j$. The two groups $P_0,V_0$, the graph $g$ and the height $H_0$ satisfy
$$
\begin{gathered}
  P_0<r<s<V_0,\quad g=b_{rs},\quad \mu(P_0),\mu(V_0)\ge w/4,\\
  H_0/2\le y_i\le H_0\qquad(i\in P_0\cup V_0),\\
  0<g(x_p)-y_p\le\delta\le g(x_v)-y_v\le H_0/512
                       \qquad(p\in P_0,\ v\in V_0).
\end{gathered}
$$
Every selected site is at horizontal distance at least the selected span from the left base endpoint $\ell$.

In $P_0$ drop parts of classes of mass less than $w/(16b)$. Split each surviving part into an earlier and a later piece, each of mass at least a third by the atom bound. Earlier sites $p$ of total mass at least $w/30$ have later partners $u$ of the same class with
$$
                b_{pu}(x_\ell)\ge0,\qquad b_{pu}(x_r)>y_r.
$$
Indeed for fixed $u$ failure of the first condition puts $p$ between the chord $\ell u$ and the base, while for fixed $p$ failure of the second puts $u$ between $pr$ and the base. These regions triangulate inside $K$ and have mass at most $2\theta$. In a part of mass $M$ at most $4M\theta$ pair weight fails, so earlier sites having no partner have mass at most $12\theta$. Summing proves the assertion. Denote the selected earlier sites by $P_1$.

Fix $p,u$. In $V_0$ also discard parts of classes of mass less than $w/(16b)$. Mass at least $3w/16$ remains, representing at least $t$ classes. In each take $v'$ last and choose an earlier $v$ with $y_v>b_{uv'}(x_v)$. The failing earlier sites are between the chord $uv'$ and the base and have mass at most $2\theta$. Moreover $b_{pu}(x_u)<g(x_u)$ and $b_{pu}(x_r)>g(x_r)$ imply $b_{pu}>g$ throughout the distant group. Hence the three successive slopes on $p,u,v,v'$ strictly decrease. By the left endpoint condition $b_{pu}(x_{v'})\le2H_0$. It follows that
$$
                   \delta\le z=b_{pu}(x_{v'})-y_{v'}\le2H_0 .
$$
All the temporary transformations preserve absolute determinants, horizontal gaps and vertical distances. By (4) at each $p\in P_1$ there are at least $t$ eligible differences for the same integer interval
$$
               I=[\lceil\log\delta\rceil,\lfloor\log(H_0/4)\rfloor].
$$
It is nonempty and $\log z$ is within four of some integer in it.

## 4. Cost

For each integer $k$ prepared in Section 1 put copies of its site at vertical displacements $\pm2^k$, each with the original mass. One downward copy at every $p\in P_1$ lies between the base and $g-\delta$. Restricted to the horizontal span of $P_1$ this is a trapezoid in $K$ since its upper endpoints lie between the base and their respective sites. It receives at least $w/30$ weight, out of $O(Wq^{2+\alpha})$ total. The bounded VC dimension net for trapezoids costs $O_\xi(RL^3 Wq^{2+\alpha})$. We may take $W\le R$ here by the elementary quadratic bound.

Choose $0<\xi'<\min(\xi,1/4)$ in Note 1460. The guards and the nets within classes together cost
$$
            O_{\xi'}((R L^2\max(b,t))^{1+\xi'}
                               +R L^5 t q^2 W).
$$
The same-class area count is $O(q^2W)$ by Section 1 since both denominator logarithms lie in an interval of length $W$. Using $\max(b,t)\ll q$ and the slack in the first exponent proves (1). $\square$
