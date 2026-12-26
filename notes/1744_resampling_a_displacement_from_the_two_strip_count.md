# 1744　两条带的计数还能给出一次近独立的移位调整

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [两条带](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) · [交替链](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) · [应用](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#main) · [English proof](#english)

<a id="main"></a>

用二进对数。$m\to\infty$，所有熵估计允许一致的 $o(\log m)$ 加性误差，计数允许 $m^{o(1)}$ 因子。本文只用 [1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#main) 的起点和中心的球、带计数及该篇式 (4)。起点 $P$ 在 $m^{3+o(1)}$ 项上均匀。记
$$
          s=\log t,\quad l=\log b,\quad R_0=\log(1/r),\quad 1/m\le r\le1 .
$$
中心总数至多 $t^2$，标号至多 $b$ 种，每个标号至多 $t^2/b$ 个中心。半径或半宽 $u\ge r$ 的球、带至多有 $t^2u^2,t^2u$ 个中心，对起点改用 $m^3u^2,m^3u$。

## 1　行、移位与要证的不等式

给定 $P$ 选整数行号 $A$，再从该行 $2^{s+o(\log m)}$ 个不同整数移位中均匀取 $Y$。每个移位对应一个给定中心 $z=z(P,A,Y)$，标号 $y=Y+g(P)$。它离该行指定的过 $P$ 直线至多 $m^{o(1)}r$，离 $P$ 至少 $m^{-o(1)}$。另假定该行在半径 $\rho\ge r$ 的任何球内至多用 $m^{o(1)}t\rho$ 个中心。

置 $B=A+Y,\ C=A+2Y$。给定 $P,C$，独立再取一次 $Y$ 记为 $X$，令 $A'=C-2X$。记 $H_P,I_P$ 表示条件于 $P$，写
$$
 \begin{aligned}
 a&=H_P(A),& d&=H_P(Y),& u&=H_P(B),& v&=H_P(C),& J&=H_P(B,C),\\
 h&=H_P(Y-X),& U&=H_P(Y,X),& L&=H_P(Y\mid A,A'),\\
 \epsilon&=12s-l-2R_0-L-2U .
 \end{aligned}
$$
由 1734，$\epsilon\ge0$。**定理。** 有
$$
 \boxed{12a+h+9L\le 26u+13v-26J+27s+26l-9d+18(2s-l)+85\epsilon.}     \tag{1}
$$
关键在于当原计数几乎取等时，可只按一个中心重抽调整量，使反向两步的位移熵几乎不减，并增加第一读数所需的熵。

## 2　估计调整量与单个中心的互信息

给定 $P,A,A'$，独立重抽一份 $(\bar Y,\bar X)$。有
$$
                         T=\bar Y-Y=\bar X-X .
$$
写 $z,\bar z$ 为 $Y,\bar Y$ 的中心，$z_x,\bar z_x$ 为 $X,\bar X$ 的中心。令 $\rho=\max(r,|z-\bar z|)$，超过一时截为一，记 $\sigma=\mathbb E\log(1/\rho)$。另一对的相应期望相同。两条直线夹角正弦与 $r$ 的较大者记作 $\theta$，置 $\phi=\mathbb E\log(1/\theta)$。各尺度均可分二进档，记档的熵为 $o(\log m)$。

写 $G_2=H(z,\bar z)$，$G_4=H(z,\bar z,z_x,\bar z_x)$。沿 1734 式 (2)、(4)，有
$$
 \begin{aligned}
 U&\le4s-\phi,\qquad G_2\le4s-2\sigma,\\
 G_4&\ge U+L+2R_0-2\sigma-\phi
           \ge 8s-l-2\sigma-\epsilon .                             \tag{2}
 \end{aligned}
$$
第一式在给定起点和第一中心后数一个宽度为 $\theta$ 量级的带。第二式在给定 $z$ 后数半径 $\rho$ 的球。为得第三式，四个中心给定后，起点条件熵至多 $H(P)-2R_0+2\sigma+\phi$，由两条带交的面积界即得。反向给定起点，四个中心恢复 $Y,X,T$，且 $H_P(T\mid Y,X)\ge H_P(T\mid Y,X,A,A')=L$。

给定第一对后，$T$ 已知。选 $z_x$ 后 $\bar z_x$ 的标号即定，故 $G_4\le G_2+4s-l$。两对各自都确定 $T$，所以 $H(T)\le2G_2-G_4$。又 $H(T\mid z)\ge G_2-2s-(2s-l)$，因为给定 $z,T$ 后 $\bar z$ 至多有 $t^2/b$ 种。代入 (2) 得
$$
        \chi:=I(T;z)\le\epsilon,\qquad
        p_0:=H(T\mid z)\ge l-2\sigma-\epsilon .                   \tag{3}
$$
实际还要用 $L\le s-\sigma$。确实在已知起点、行对及原移位后，按 $\rho$ 档计数该行在 $z$ 附近的可用中心即可。

## 3　只按 $z$ 再取一次

现在按 $T\mid z$ 的核抽 $T_*$，给定 $z$ 时与其余原变量独立。记
$$
     Y_*=Y+T_*,\quad B_*=B-T_*,\quad A_*=B_*-Y_*=A-2T_* .
$$
于是 $C=B_*+Y_*$，且 $Y_*+g(P)$ 在原标号集中。令 $a_*,u_*,d_*,J_*,h_*$ 为新对 $(B_*,C)$ 的相应熵。设
$$
                    \alpha_*=u_*+d_*-J_*,\qquad \beta_*=v+d_*-J_* .
$$
则
$$
       a_*\ge a-\chi,\qquad h_*\ge h-2\chi,\qquad
                    \alpha_*\le u+l-J+\chi .                       \tag{4}
$$
第一式条件于调整量。为得第二式，在原来的两次条件抽取上按各自中心独立作调整，给定 $P,C$ 后正好得到新对的两次条件抽取。两个调整量与全部原变量的互信息至多 $2\chi$。最后，$(B,T_*)$ 和 $(C,Y_*)$ 都确定 $B_*$，合在一起确定 $(B,C,T_*)$。由次模性
$$
          u_*+J+p_0\le u+H(T)+J_* ,
$$
再用 $d_*\le l$ 即得。

**第一读数的下界。** 令 $\kappa=2s-2\sigma$。在抽 $T_*$ 时同时按同一条件律抽对应的第二中心。用两中心距离对应的二进档，按该档上端为边长作方格。令 $G$ 记录档及 $z$ 所在格。于是 $H(G)\le 2\sigma$。由行内球计数，
$$
         H_P(Y\mid A,G)\le s-\sigma,\qquad H_P(A\mid G)\ge a-\sigma .
$$
给定 $P,G$，$Y$ 和 $Y_*$ 各自的熵至多 $\kappa$，因为中心都在该格的常数倍扩张内。记 $H_0,I_0$ 表示条件于 $P,G$。给定 $P,A,Y$ 时 $z$ 已知，另给 $G$ 只多给了档，故
$$
          H_0(T_*\mid A,Y)\ge p_0,\qquad H_0(Y)\ge d-2\sigma .
$$

此处用下节式 (7) 的第一条，在 $T_*,Y$ 上得
$$
 \begin{aligned}
 H_0(T_*-Y)&\le 2\kappa-H_0(Y)+4\chi+\kappa-p_0,\\
 H_0(A)&\le u_*+H_0(T_*-Y)-p_0.
 \end{aligned}
$$
第一式用了 $I_0(T_*;Y)\le\chi$，$I_0(T_*+Y;Y)\le\kappa-p_0$。第二式因 $A=B_*+(T_*-Y)$，给定 $A$ 后两项的联合熵仍至少为 $H_0(T_*\mid A,Y)$。于是由 (3) 和 $\sigma\le s-L$，
$$
 \begin{aligned}
  u_*&\ge a-s+L-\Delta,\\
  \Delta&=2s-d+4\chi+2(\kappa-p_0)
                       \le 2s-d+2(2s-l)+6\epsilon .               \tag{5}
 \end{aligned}
$$

## 4　只用到五步

对任意有限支撑整数对 $(B,C)$，所有熵也可条件于一个公共变量。沿用第 1 节的记号，$Y=C-B,\ A=2B-C$，置 $\alpha=u+d-J,\ \beta=v+d-J$。令 $h_j$ 为从 $B$ 侧开始交替走 $j$ 步的位移熵，$e_j$ 为位移与末端的互信息。由 [1721 式 (5)](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main)，
$$
      a\le h_{j+1}-h_j+u+\alpha+2e_j,\qquad
      e_j\le \lfloor j/2\rfloor\alpha+\lceil j/2\rceil\beta .       \tag{6}
$$
后一式从终点反读，终点和已读增量确定当前状态，下一增量给终点增加的互信息至多是该增量与当前状态的互信息。正向每条边的到达侧为 $C,B,C,\ldots$。另有 $h_j\le u+e_j$。从 $C$ 开始时右侧的起点项 $u$ 改成 $v$，$e_j$ 的两系数互换，单独的 $\alpha$ 不变。

因此
$$
 \begin{aligned}
       a&\le2v-d+4\alpha+\beta,\\
       3a+h_2&\le 4u+13\alpha+13\beta .                            \tag{7}
 \end{aligned}
$$
第一式从 $C$ 开始走第一步，接 $h_2^C\le v+\alpha+\beta$。第二式将 (6) 在 $j=2,3,4$ 相加，再用 $h_5\le u+2\alpha+3\beta$。

对新对用第二式。因 $\beta_*=\alpha_*+v-u_*$，用 (4)、(5) 有
$$
 \begin{aligned}
  3a+h&\le -9u_*+13v+26\alpha_*+5\chi\\
      &\le -9(a-s+L-\Delta)+13v+26(u+l-J)+31\chi .
 \end{aligned}
$$
整理并用 $9\cdot6+31=85$ 即得 (1)。$\square$

<a id="english"></a>

# Resampling a displacement from the two-strip count

Use binary logs. As $m\to\infty$ allow uniform additive $o(\log m)$ errors in entropy estimates and factors $m^{o(1)}$ in counts. We use just the ball and strip hypotheses of [1734](1734_two_intersecting_strips_control_the_common_shift_entropy.md#english) and its intersection estimate (4). The anchor $P$ is uniform on $m^{3+o(1)}$ entries. Put
$$
          s=\log t,\quad l=\log b,\quad R_0=\log(1/r),\quad 1/m\le r\le1 .
$$
There are at most $t^2$ centers and $b$ labels, with at most $t^2/b$ centers per label. Balls of radius $u$ and strips of half-width $u$, $u\ge r$, contain at most $t^2u^2,t^2u$ centers respectively, and similarly for anchors with $m^3$ in place of $t^2$.

## 1. Rows, shifts and the bound

Given $P$ choose an integer row index $A$ and then a uniform $Y$ among $2^{s+o(\log m)}$ distinct integer shifts of the row. Each shift has a specified center $z=z(P,A,Y)$ of label $y=Y+g(P)$, at distance at most $m^{o(1)}r$ from a prescribed line of the row through $P$ and at least $m^{-o(1)}$ from $P$. Assume also that this row uses at most $m^{o(1)}t\rho$ centers in each ball of radius $\rho\ge r$.

Put $B=A+Y,\ C=A+2Y$. Given $P,C$, make an independent second draw of $Y$ called $X$, and let $A'=C-2X$. With $H_P,I_P$ denoting conditioning on $P$, write
$$
 \begin{aligned}
 a&=H_P(A),& d&=H_P(Y),& u&=H_P(B),& v&=H_P(C),& J&=H_P(B,C),\\
 h&=H_P(Y-X),& U&=H_P(Y,X),& L&=H_P(Y\mid A,A'),\\
 \epsilon&=12s-l-2R_0-L-2U .
 \end{aligned}
$$
By 1734, $\epsilon\ge0$. **Theorem.** We have
$$
 \boxed{12a+h+9L\le 26u+13v-26J+27s+26l-9d+18(2s-l)+85\epsilon.}     \tag{1}
$$
When the original count is nearly sharp, resampling a correction from just one center preserves most of the two-step displacement entropy and forces a large entropy for the first reading.

## 2. Information shared by a displacement and a single center

Given $P,A,A'$ draw an independent copy $(\bar Y,\bar X)$. Then
$$
                         T=\bar Y-Y=\bar X-X .
$$
Write $z,\bar z$ for the centers of $Y,\bar Y$ and $z_x,\bar z_x$ for those of $X,\bar X$. Put $\rho=\min(1,\max(r,|z-\bar z|))$ and $\sigma=\mathbb E\log(1/\rho)$. The other pair gives the same expectation. Let $\theta$ be the larger of $r$ and the absolute sine of the angle between the two lines and put $\phi=\mathbb E\log(1/\theta)$. All dyadic scale indices here have entropy $o(\log m)$.

Write $G_2=H(z,\bar z)$ and $G_4=H(z,\bar z,z_x,\bar z_x)$. By 1734 (2), (4),
$$
 \begin{aligned}
 U&\le4s-\phi,\qquad G_2\le4s-2\sigma,\\
 G_4&\ge U+L+2R_0-2\sigma-\phi
           \ge 8s-l-2\sigma-\epsilon .                             \tag{2}
 \end{aligned}
$$
For the first bound count a strip of width comparable up to subpower factors to $\theta$ after specifying the anchor and first center. For the second count a ball of radius $\rho$ after specifying $z$. For the third the four centers leave conditional entropy at most $H(P)-2R_0+2\sigma+\phi$ for the anchor by the area estimate for two intersecting strips. Conversely, given the anchor the four centers recover $Y,X,T$, with $H_P(T\mid Y,X)\ge H_P(T\mid Y,X,A,A')=L$.

The first pair determines $T$, so choosing $z_x$ next fixes the label of $\bar z_x$. This gives $G_4\le G_2+4s-l$. Both pairs determine $T$ and hence $H(T)\le2G_2-G_4$. Also $H(T\mid z)\ge G_2-2s-(2s-l)$ since $z,T$ leave at most $t^2/b$ choices for $\bar z$. Substitution gives
$$
        \chi:=I(T;z)\le\epsilon,\qquad
        p_0:=H(T\mid z)\ge l-2\sigma-\epsilon .                   \tag{3}
$$
We also have $L\le s-\sigma$ by counting allowed centers of the same row near $z$ by scale, given the anchor, row pair and original shifts.

## 3. A new draw based only on $z$

Draw $T_*$ from the kernel $T\mid z$, independently of the other original variables given $z$. Put
$$
     Y_*=Y+T_*,\quad B_*=B-T_*,\quad A_*=B_*-Y_*=A-2T_* .
$$
Then $C=B_*+Y_*$ and $Y_*+g(P)$ belongs to the original label set. Let $a_*,u_*,d_*,J_*,h_*$ denote the corresponding entropies for the new pair $(B_*,C)$. Set
$$
                    \alpha_*=u_*+d_*-J_*,\qquad \beta_*=v+d_*-J_* .
$$
Then
$$
       a_*\ge a-\chi,\qquad h_*\ge h-2\chi,\qquad
                    \alpha_*\le u+l-J+\chi .                       \tag{4}
$$
For the first inequality condition on the correction. For the second take independent corrections from the two centers in the original conditional draws. These give two conditional draws for the new pair given $P,C$. The two corrections jointly have mutual information at most $2\chi$ with all the original variables. Finally both $(B,T_*)$ and $(C,Y_*)$ determine $B_*$, and together they determine $(B,C,T_*)$. Thus
$$
          u_*+J+p_0\le u+H(T)+J_* ,
$$
and $d_*\le l$ gives the claim.

**Lower bound for the first reading.** Let $\kappa=2s-2\sigma$. In drawing $T_*$ include the corresponding second center under the same conditional law. Use the dyadic scale of the distance as above and a square grid of side equal to the upper endpoint of that scale. Let $G$ record the scale and the cell of $z$. Then $H(G)\le2\sigma$. By the row ball count
$$
         H_P(Y\mid A,G)\le s-\sigma,\qquad H_P(A\mid G)\ge a-\sigma .
$$
Given $P,G$, the entropies of $Y$ and $Y_*$ are each at most $\kappa$ since both centers lie within a constant enlargement of the cell. Let $H_0,I_0$ indicate conditioning on $P,G$. Given $P,A,Y$ we know $z$, so $G$ adds only the scale. Hence
$$
          H_0(T_*\mid A,Y)\ge p_0,\qquad H_0(Y)\ge d-2\sigma .
$$

Use the first inequality of (7) below on $T_*,Y$ to get
$$
 \begin{aligned}
 H_0(T_*-Y)&\le 2\kappa-H_0(Y)+4\chi+\kappa-p_0,\\
 H_0(A)&\le u_*+H_0(T_*-Y)-p_0.
 \end{aligned}
$$
Here $I_0(T_*;Y)\le\chi$ and $I_0(T_*+Y;Y)\le\kappa-p_0$. The second line uses $A=B_*+(T_*-Y)$ and the fact that given $A$ the two summands still have joint entropy at least $H_0(T_*\mid A,Y)$. By (3) and $\sigma\le s-L$ this yields
$$
 \begin{aligned}
  u_*&\ge a-s+L-\Delta,\\
  \Delta&=2s-d+4\chi+2(\kappa-p_0)
                       \le 2s-d+2(2s-l)+6\epsilon .               \tag{5}
 \end{aligned}
$$

## 4. Five steps suffice

For any finitely supported integer pair $(B,C)$ we may condition all entropies on one common variable. Use the notation of Section 1 with $Y=C-B,\ A=2B-C$ and set $\alpha=u+d-J,\ \beta=v+d-J$. Starting from the $B$ side of the alternating chain write $h_j$ for displacement entropy at step $j$ and $e_j$ for its mutual information with the endpoint. By [1721 (5)](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#english),
$$
      a\le h_{j+1}-h_j+u+\alpha+2e_j,\qquad
      e_j\le \lfloor j/2\rfloor\alpha+\lceil j/2\rceil\beta .       \tag{6}
$$
For the latter bound read backwards. The endpoint and increments read so far determine the current state. The next increment adds information about the endpoint at most equal to its mutual information with that state. The arrival sides in forward order are $C,B,C,\ldots$. Also $h_j\le u+e_j$. Starting from $C$ changes the initial term $u$ on the right to $v$ and exchanges the two coefficients in the bound on $e_j$, keeping the standalone $\alpha$.

Consequently
$$
 \begin{aligned}
       a&\le2v-d+4\alpha+\beta,\\
       3a+h_2&\le 4u+13\alpha+13\beta .                            \tag{7}
 \end{aligned}
$$
For the first line start at $C$, take the first step and apply $h_2^C\le v+\alpha+\beta$. For the second sum (6) over $j=2,3,4$ and use $h_5\le u+2\alpha+3\beta$.

Apply the second line to the new pair. Since $\beta_*=\alpha_*+v-u_*$, by (4), (5)
$$
 \begin{aligned}
  3a+h&\le -9u_*+13v+26\alpha_*+5\chi\\
      &\le -9(a-s+L-\Delta)+13v+26(u+l-J)+31\chi .
 \end{aligned}
$$
Collect terms and use $9\cdot6+31=85$ to obtain (1). $\square$
