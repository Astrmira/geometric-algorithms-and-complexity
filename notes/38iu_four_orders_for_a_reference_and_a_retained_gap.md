# 38iu　不设高度门槛时的四种端点次序

沿用 [38it §1](38it_all_orders_localization_of_crossing_partners.md) 的记号，**不要求**该篇 (2)。一条左伙伴弦满足
\[
    P_a\le p_a< L_w^0\le P_w\le p_w<q_a\le Q_a^*,\qquad
    x<\alpha<P_w\le p_w<\beta<y.
\]
设 \(W_a=[P_a,Q_a^*]\)，\(J=[x,y]\)，\(r_1<r_2<r_3\) 为 \(a,w\) 三根，\(I_{aw}=[r_1,r_2]\)，\(I_{jw}=[\alpha,\beta]\)。两段 \(W_a,J\) 都含 \(p_w\) 为内点，四个端点互不相同。这里 \(P_a,Q_a^*\) 用全部指定同色晚弦的真实首末标，可能不是本弦端点。

## 1　包含与反包含

* **\(W_a\subset\operatorname{int} J\)。** 有 \(f_a>f_j\) 于整个 \(W_a\)，且 \(I_{aw}\subset\operatorname{int} I_{jw}\)。[38it (6)、(7)、(10)](38it_all_orders_localization_of_crossing_partners.md) 全部成立。这里不依赖小量假设。确实 \(x,P_a,Q_a^*,y\) 处 \(f_a-f_j\) 为 \(-,+,+,-\)，故在中间严格为正。在 \(r_1,r_2\in W_a\) 处 \(f_w=f_a>f_j\)，且两点均在 \(J\) 内，故必在前两根之间。
* **\(J\subset\operatorname{int} W_a\)。** 有 \(f_j>f_a\) 于整个 \(J\)，并且
\[
              p_a<r_1<\alpha<\beta<r_2<q_a,\qquad
                          p_a<x<y<q_a.                           \tag{1}
\]
确实 \(P_a,x,y,Q_a^*\) 处 \(f_a-f_j\) 为 \(+,-,-,+\)。因 \(J\) 中间没有 \(a\) 的独占标记，必有 \(p_a<x<y<q_a\)。在 \(\alpha,\beta\) 处 \(f_w=f_j>f_a\)，且 \(r_3>R_a^0\ge q_a\)，故两点均在 \((r_1,r_2)\) 内。注意在 \(x,y\) 处 \(f_w\) 和 \(f_a\) 都低于 \(f_j\)，仅凭这一点不能比较 \(w,a\)。只有再知 \(f_w>f_a\) 于 \(x,y\) 两处时才可断言
\[
                        r_1<x<y<r_2.                            \tag{2}
\]

上述四点论证各自在外层弧上限制隐式差，整段位于外层弧的指定轴侧。中间即使仅有相切也会给出至少四个按重数计的零点。两条根区间包含都是必要条件，无意从它们反推标记次序。

## 2　交错与形状割线

记 \(s_{uv}=(\gamma_v-\gamma_u)/(C_v-C_u)\)，沿用 [38hi (2)–(3)](38hi_shape_secants_for_separated_real_ellipse_returns.md) 的侧别 \(\sigma\)。

* **\(P_a<x<Q_a^*<y\)。** 有
\[
 \begin{split}
   &P_a<L_j^0,\quad R_a^0<y,\qquad
    \sigma C_a<\sigma C_j<\sigma C_w,\\
   &\sigma s_{aj}<\sigma s_{aw}<\sigma s_{jw}.
 \end{split}                                                      \tag{3}
\]
* **\(x<P_a<y<Q_a^*\)。** 有
\[
 \begin{split}
   &x<L_a^0,\quad R_j^0<Q_a^*,\qquad
      \sigma C_j<\sigma C_a<\sigma C_w,\\
   &\sigma s_{ja}<\sigma s_{jw}<\sigma s_{aw}.
 \end{split}                                                      \tag{4}
\]

每种次序都给一对有四个真实私标的弧，早名在第一、第三位置，晚名在第二、第四位置。第一种早晚为 \(a,j\)，第二种为 \(j,a\)。不需要这两个名字的标记在本列相邻。两枚左守卫中至少有一枚不在另一列，右守卫同理，否则原表有四圈。因此首根在晚名左锚之前，第三根在早名右锚之后，见 [38hr (1)](38hr_nested_empty_gaps_with_two_sided_branching.md) 的同一论证。由 38hi 即有两条横标约束和纵中心的方向。其余两对 \(a,w\) 和 \(j,w\) 已各有自己的真实三根。

对 (3)，在 \(j\) 上比较 \(s_{aj}\) 和 \(s_{jw}\)，前者相对 \(\kappa_j\) 的带符号差至多 \(C\theta\Psi_j(d_j)\)，后者至少 \(c\Psi_j(d_j)\)。割线 \(s_{aw}\) 是前后两者的严格凸组合。对 (4) 改在 \(a\) 上比较，\(s_{jw}\) 是严格凸组合。尤其对所有与同一 \(w\) 从左交错的 \(a\)，两类交错次序分别把 \(\sigma s_{aw}\) 放在固定门槛 \(\sigma s_{jw}\) 的不同侧。

## 3　单色大组与计数

每个目标的保留间隙先取一条非末尾晚弦。固定 \(r\ge2\)，可从这些用途反复取出 \(r\) 条两两内交弦，要求**任意** \(i<l\) 时 \(W_{w_i}\) 对 \(J_l\) 都处于同一种次序。最末余量为
\[
                         (4R_4(r)-2)s
\]
以内，其中 \(R_4(r)\) 表示完全图边四着色的对角 Ramsey 数。理由是在 [38in (1)](38in_projecting_private_gaps_and_regrouping_references.md) 中先取 \(R_4(r)\) 条，按每对前者的首末标与后者的保留间隙着色，只拿走选出的 \(r\) 条再重复。也可第一次只从每个目标取一条用来保证目标互异。此时需所取的目标数相对 \(s\) 任意大，38ii §1 可由每列保留度有固定上界及再缩小 \(\eta\) 保证。

第一种包含次序的整组直接满足 38it (11)，无需 \(\mu_G\) 的下界。反包含次序在每一对上给出相反的根区间夹持。两种交错次序分别给 (3)、(4) 在同一批形状上的严格不等式。该分组本身允许同一批名字在不同组中复用。要推出无权线性界，可以分别控制四类组的**总次数**，没有理由要求每个单组的长度都有常数上界。
