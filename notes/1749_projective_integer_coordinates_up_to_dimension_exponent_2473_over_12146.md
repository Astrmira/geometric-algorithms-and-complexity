# 1749　射影整数像的维数门槛提高到 $2473/12146$

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [两端延长](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#main) · [两带重抽](1744_resampling_a_displacement_from_the_two_strip_count.md#main) · [上一步](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#main) · [核验](../experiments/handbook_20261223/mixed_displacement_endpoints.py) · [English proof](#english)

<a id="main"></a>

**定理。** 对平面有限支撑概率，除去质量不超过 $R^{-\delta}$ 的点后，假设其余点共享表示
$$
            (p,1)=Tz_p/d_p,\qquad z_p\in[-H,H]^q\cap\mathbb Z^q,\quad
              0\ne d_p\in\mathbb R,\qquad H\ge1,\ q\ge2 .
$$
矩阵 $T$ 任意，$V=\lceil\log_2(32RqH)\rceil$。对任何固定 $\delta>0$，若
$$
               \max\{q^2V,\ q^{6073/2473}V^{2345/2473}\}\le R^{1/2-\delta},
                                                                    \tag{1}
$$
则有大小 $O_\delta(R^{3/2-c_\delta})$ 的弱 $1/R$-网，其中 $c_\delta>0$。多项式高度时允许 $q\le R^{2473/12146-\eta}$，$\eta>0$ 固定。相对 1745 的指数增量为 $393/95091034$。在 [1739](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#main) 的取小式里可加入 (1) 的第二项，它在 $V=q^{v_0+o(1)}$、$0\le v_0<1/44$ 时严格改进此前的组合。一般实输入仍用 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

## 1　两种损失共用一个预算

沿 [1745](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#main) 反设有需要 $R^{3/2-o(1)}$ 的序列，用该篇第 1 节的起点、行及中心。仍有 $m=R^{1/2+o(1)}$，$k=m/(Vq^2)\ge m^\eta$（$\eta>0$ 可另取）。继续用二进对数，允许 $o(\log m)$ 加性误差，记
$$
   Q=\log q,\quad M=2Q,\quad w=\log k,\quad R_0=w+\log V,\quad
   l=\log b,\quad s=\log t,\qquad l\le Q,\quad 2s\ge l .
$$
沿 1744 记 $z,\bar z$ 为第一对中心，$T$ 在下文仅指其标号之差。令
$$
    \delta_2=4s-2\sigma-H(z,\bar z),\quad \kappa=2s-2\sigma,\quad
    \chi=I(T;z),\quad p_0=H(T\mid z),\quad
    \epsilon=12s-l-2R_0-L-2U .
$$
这里 $\sigma$ 为截断距离的平均负对数。由 1744 式 (2) 及两对中心都确定差值，
$$
 H(T)\le l-2\sigma+\epsilon-2\delta_2,\qquad
 p_0\ge l-2\sigma-\delta_2,\qquad
                     0\le\delta_2,\chi,\quad\delta_2+\chi\le\epsilon.          \tag{2}
$$
于是该篇式 (5) 可写成
$$
 u_*\ge a-s+L-\Delta,\qquad
 \Delta\le2s-d+2(2s-l)+4\chi+2\delta_2.                            \tag{3}
$$

## 2　只调整第二次抽取

以下读数熵均条件于起点。给定第二读数 $C$，独立取两份第一读数 $B,B'$，$h=H(B-B'\mid P)$。只在 $B'$ 端按该端中心的核另取一次调整量，将其变为 $B_*$。给定起点和 $C$ 后，$B,B_*$ 正是 [1748](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#main) 的独立抽取。由 1744 式 (4) 的证明，
$$
       h_0\ge h-\chi,\qquad a_*\ge a-\chi,\qquad
       \alpha_*\le u+l-J+\chi,\qquad\beta_*=\alpha_*+v-u_* .
$$
第一式只损失一次 $\chi$，因为给定这一个调整量就能恢复旧位移。代入 1748 式 (1) 并除以二，原律仍用 $\alpha=u+d-J,\ \beta=v+d-J$，得到
$$
        3a+h+\tfrac92 u_*\le
                     21u+\tfrac{25}2v+13d+12l-25J+14\chi .          \tag{4}
$$
按 (2)(3)，$\frac92\Delta+14\chi$ 中关于两种误差的部分是 $32\chi+9\delta_2\le32\epsilon$。

最后 $a\ge M+w,\ J=a+s,\ u,v\le M,\ d\le l$。由 1745 式 (2)(3)，置 $c=l-w-s$，有
$$
 \begin{aligned}
 h+L&\ge4J-4M-2d,\\
 L&\ge2l-M+3w-29c+4(l-d),\\
 \epsilon&\le M+22l-17s-32w-2R_0 .
 \end{aligned}
$$
代 (3) 到 (4)，左边的 $h+\tfrac92L$ 写成 $(h+L)+\tfrac72L$，乘二整理，
$$
 \begin{aligned}
 297w+198s-216l-9M+49(l-d)&\le64\epsilon,\\
       2345w+128R_0+1286s&\le1624l+73M .
 \end{aligned}
$$
用 $2s\ge l,\ l\le Q$ 即得 $2473w+128\log V\le1127Q+o(\log m)$。这给出 $m\le q^{6073/2473}V^{2345/2473}m^{o(1)}$，与 (1) 矛盾。$\square$

<a id="english"></a>

# 1749　A dimension exponent of $2473/12146$ for projective integer images

**Theorem.** Let a finitely supported planar probability admit, outside mass at most $R^{-\delta}$, a common representation
$$
 (p,1)=Tz_p/d_p,\quad z_p\in[-H,H]^q\cap\mathbb Z^q,\quad d_p\ne0,
 \quad H\ge1,\quad q\ge2 .
$$
The matrix is real and unrestricted. Put $V=\lceil\log_2(32RqH)\rceil$. For fixed $\delta>0$ the condition
$$
      \max\{q^2V,\ q^{6073/2473}V^{2345/2473}\}\le R^{1/2-\delta}
$$
gives a weak $1/R$-net of size $O_\delta(R^{3/2-c_\delta})$ for some $c_\delta>0$. At polynomial height this allows $q\le R^{2473/12146-\eta}$ for any fixed $\eta>0$. One may include the second term in the minimum of [1739](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#english), improving the previous combination for $V=q^{v_0+o(1)}$ with $0\le v_0<1/44$.

**Proof.** Suppose along a sequence the required size is $R^{3/2-o(1)}$. Use the anchors, rows and centers in Section 1 of [1745](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#english) with $m=R^{1/2+o(1)}$, $k=m/(Vq^2)\ge m^\eta$ for some $\eta>0$. Use binary logarithms and suppress additive $o(\log m)$ terms. Write
$$
 Q=\log q,\quad M=2Q,\quad w=\log k,\quad R_0=w+\log V,\quad
 l=\log b,\quad s=\log t,\qquad l\le Q,\quad 2s\ge l .
$$
Use [1744](1744_resampling_a_displacement_from_the_two_strip_count.md#english) with first center pair $z,\bar z$, label difference $T$, mean negative logarithm of the truncated distance $\sigma$, and
$$
   \delta_2=4s-2\sigma-H(z,\bar z),\quad \chi=I(T;z),\quad
   \epsilon=12s-l-2R_0-L-2U .
$$
Both pairs determine the difference. By (2) of 1744,
$$
 H(T)\le l-2\sigma+\epsilon-2\delta_2,\qquad
 H(T\mid z)\ge l-2\sigma-\delta_2,\qquad
 \delta_2,\chi\ge0,\quad \delta_2+\chi\le\epsilon .
$$
Keeping the two losses separate in (5) there gives
$$
 u_*\ge a-s+L-\Delta,\qquad
 \Delta\le 2s-d+2(2s-l)+4\chi+2\delta_2.
$$

Condition reading entropies on the anchor. Draw $B,B'$ independently given the second reading $C$, with $h=H(B-B'\mid P)$. Apply the adjustment kernel at the center of $B'$ only, obtaining $B_*$. These are the two conditionally independent draws of [1748](1748_extending_either_end_of_an_entropy_path_with_two_different_edge_laws.md#english). By the argument for (4) of 1744,
$$
 h_0\ge h-\chi,\quad a_*\ge a-\chi,\qquad
 \alpha_*\le u+l-J+\chi,\quad \beta_*=\alpha_*+v-u_* .
$$
Revealing just one adjustment recovers the old displacement from the new one, so its entropy loses at most $\chi$. Substituting into (1) of 1748, using $\alpha=u+d-J,\ \beta=v+d-J$, gives
$$
  3a+h+\tfrac92u_*\le21u+\tfrac{25}2v+13d+12l-25J+14\chi .
$$
The error terms in $\frac92\Delta+14\chi$ contribute at most $32\chi+9\delta_2\le32\epsilon$.

We have $a\ge M+w$, $J=a+s$, $u,v\le M$, $d\le l$. Put $c=l-w-s$. From (2) and (3) of 1745,
$$
 h+L\ge4J-4M-2d,\quad L\ge2l-M+3w-29c+4(l-d),\quad
 \epsilon\le M+22l-17s-32w-2R_0 .
$$
Insert the lower bound on $u_*$, write $h+\tfrac92L=(h+L)+\tfrac72L$, and double the resulting bound. We obtain
$$
 \begin{aligned}
 297w+198s-216l-9M+49(l-d)&\le64\epsilon,\\
 2345w+128R_0+1286s&\le1624l+73M .
 \end{aligned}
$$
Since $2s\ge l$ and $l\le Q$, this gives $2473w+128\log V\le1127Q+o(\log m)$. Thus $m\le q^{6073/2473}V^{2345/2473}m^{o(1)}$, a contradiction. $\square$
