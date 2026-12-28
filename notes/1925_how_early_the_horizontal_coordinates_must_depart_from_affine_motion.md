# 1925　若靠逐阶变形获得超线性幂次，横坐标必须在每行很早就散开

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [首次弯曲](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) · [横向秩](1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md#main) · [伸缩因子](1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#main) · [有限核验](../experiments/handbook_20261223/projected_velocities_and_slopes_on_stopped_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　每行、每个子集单独选择

采用 [1924](1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#main) 的形式级数。固定 $a>0,\ \eta>0$，假设
$$
          |P|,J\le m^{a+o(1)},\qquad \max_p b_p\le m^{o(1)},\qquad
             B\le m^{1-\eta}.
$$
可给定同行公共的斜率猜测 $G_i$，每点的系数表示同 1924，次数上限取 $(\log m)^C$，参数个数与 $C$ 固定。设 $S_i-G_i=O(T^{\beta_i})$，$0\le\beta_i\le n_i$。尤其可取 $G_i=0$，也可取 $G_i=S_i(0)$，后一种只需从斜率第一次变化起计时。

固定 $0<\epsilon<1$。写
$$
      c_i=n_i-\beta_i,\qquad
      R=(1-\epsilon)\frac{\log\log m}{\log\log\log m}.
$$
每行任取一个子集 $A_i$，使得在这个子集上，$X_p$ 的每个次数
$$
                         0\le v\le\lfloor c_i/R\rfloor              \tag{1}
$$
的系数都为 $x_p$ 的仿射函数。允许各次使用不同的仿射函数。

**定理。** 有固定的 $\sigma>0$，使
$$
                   \boxed{\qquad \sum_i |A_i|\le m^{a+1-\sigma}
                                \qquad}                            \tag{2}
$$
对充分大的 $m$ 成立。特别地，若总关联为 $m^{a+1+o(1)}$，则即使每行只选最有利的仿射子集，也要损失一个固定幂。结论只检查弯曲以前开头的一段。行的其余横向系数以及相邻使用阶之间的间隙均无限制。

<a id="scales"></a>

## 2　把行送到横向第一次明显分开的那一档

反设沿子列可留 $m^{a+1-o(1)}$ 次关联。多出的可删掉，以下保留总数的主幂。取足够小的固定 $\delta>0$ 使 $(1+\delta)(1-\epsilon)<1-\epsilon/2$。令
$$
    K_j=\lceil(1+\delta)^j\rceil,\quad j=0,1,\ldots
$$
略去重复项并重新编号。对行 $i$，取不超过 $\lfloor c_i/R\rfloor+1$ 的最大一档 $K_j$。则
$$
                      c_i<(1+\delta)R K_j .                         \tag{3}
$$
确实，下一档是某个不超过 $(1+\delta)K_j$ 的数向上取整，且超过整数 $\lfloor c_i/R\rfloor+1$。此时 $X_p$ 在 $K_j$ 以下逐项仿射。

置 $L=\lceil\log_2(4m)\rceil$。设当前行的子集为 $A$，在 $K_j$ 以下仍仿射。若 $K_j>c_i$ 就结束，称为第一类。否则在该子集上寻找最大的一份子集使 $X_p$ 的系数在 $K_{j+1}$ 以下逐项仿射。

* 若找到的子集至少有 $|A|/L^{20}$ 项，改用它并上升一档。
* 否则在 $K_j$ 停止，保留当前 $A$ 全部，称为第二类。

由 (3)，每行至多上升 $O_\delta(1+\log(2R))$ 次。这一步的总保留比例至少 $m^{-o(1)}$。各行始终只选一个子集。

第一类直接用 $Z=Y_p-G_i X_p$。在 $n_i$ 及以前，$(S_i-G_i)X_p$ 只用 $c_i$ 及以前的横向系数，故逐项仿射。由 [1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) 及固定点清分母后的单项式计数，第一类至多有
$$
                 m^{o(1)}\big[J B+|P|\,\max b_p\big]
$$
次关联，不能占所需主幂。下文只取第二类。

<a id="copy"></a>

## 3　一个点只需保留很少的档

对每个非空的停止档 $j$，把从 $K_j$ 到 $K_{j+1}-1$ 的横向系数按共同一般实系数合成一列 $Z_j(p)$。列按档从小到大排列。行停在 $j$，则之前的列全仿射，本列上每条直线包含的项数至多 $|A|/L^{20}$。事实上对每个原来并非逐项共线的三元组，只需避开一个真超平面。总共只有有限多个条件。横坐标互异，故合成后任何共线子集在原来每一项上都共线。

记 $I'$ 为第二类当前总出现数，仍为 $m^{a+1+o(1)}$。点 $p$ 在档 $j$ 的当前度数记为 $d_{pj}$。把 $d_{pj}<u$ 的点档对上的出现取出来，其中
$$
             u=\frac{I'}{|P|L^{30}}=m^{1-o(1)}
$$
（此处及以下 $m^{1-o(1)}$ 只需作为下界）。按取出以前的行长 $|A|$ 分二进档，在每一组中对取出的出现用 [1819 式 (1)](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main)。位置处的全部旗向量相同，求值秩至多一，层重数至多 $u$。行长在 $[v,2v)$ 的一组用 $B'=2v/L^{20}$，停止条件保证 $B'\ge1$。合计取出的出现数至多
$$
       O_a\big(JL^8+ I'L^{-15}+L^3 |P|u\big)=o(I').                  \tag{4}
$$
其中有 $O_a(L)$ 组，前两项按各组行数和原长度分别相加。

删掉这些出现，将点按余下的档复制，点数至多
$$
                  I'/u=|P|L^{30}.
$$
复制只会降低同一阶的重数。每行现在只有一种 $K_j$，每个复制点也只在这一档出现。由 (3)，取 $r=\lceil(1+\delta)R\rceil$ 即可应用 [1924](1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#main)。具体地，第一轮每个复制点按自己的 $K_j$ 给出横向系数，在其后补零到统一长度。相邻行与该点的 $K_j$ 一致，故仍能读出同一份行伸缩因子，后续各轮照用。所有档在一个图上进行，$r$ 满足 1924 的轮数限制，可将其中的 $\epsilon$ 取为 $\epsilon/3$。式 (3) 的秩结论给出
$$
                  I'-o(I')\le m^{o(1)}
                      [BJ+(\max b_p)(J+|P|L^{30})],
$$
与左侧主幂矛盾。若无固定幂损失可取对角子列得到上述反设，故 (2) 成立。$\square$

**边界。** 一般实点表即使具有相差很多数量级的行宽，仍没有给出 (1) 所在的共同精确级数模型。在模型内，本结论也保留了横坐标很早就散开的可能，因而未判定弱网的主幂。

---

<a id="english"></a>

# 1925　How early the horizontal coordinates must depart from affine motion

Use the real formal series in [1924](1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#english). Fix $a,\eta>0$ and assume $|P|,J\le m^{a+o(1)}$, $\max b_p\le m^{o(1)}$ and $B\le m^{1-\eta}$. Give each row a common guess $G_i$, with the representation at every site from 1924 of degree at most $(\log m)^C$ in a fixed number of parameters. Assume $S_i-G_i=O(T^{\beta_i})$, $0\le\beta_i\le n_i$. One may take zero, or take the constant slope and start counting at its first change.

Fix $0<\epsilon<1$. Write
$$
        c_i=n_i-\beta_i,\qquad
        R=(1-\epsilon)\frac{\log\log m}{\log\log\log m}.
$$
On each row choose any subset $A_i$ on which the coefficients of $X_p$ of orders $0\le v\le\lfloor c_i/R\rfloor$ are individually affine in $x_p$.

**Theorem.** There is a fixed $\sigma>0$ such that for all sufficiently large $m$,
$$
                         \sum_i |A_i|\le m^{a+1-\sigma}.
$$
Thus even the most favorable subset on each row loses a fixed power when the total number of flags is $m^{a+1+o(1)}$. Only an initial segment of the horizontal coefficients is tested. Later coefficients and the gaps between orders are unrestricted.

**Proof.** Assume on a subsequence that $m^{a+1-o(1)}$ flags can be kept, discarding any excess. Choose a small fixed $\delta>0$ with $(1+\delta)(1-\epsilon)<1-\epsilon/2$. Form the list $K_j=\lceil(1+\delta)^j\rceil$, $j\ge0$, dropping repetitions and reindexing. On row $i$ start at the largest $K_j\le\lfloor c_i/R\rfloor+1$. Then
$$
                          c_i<(1+\delta)R K_j .
$$
Indeed the next level is the ceiling of a number at most $(1+\delta)K_j$ and exceeds the integer $\lfloor c_i/R\rfloor+1$. At this stage $X_p$ is coefficientwise affine below $K_j$.

Set $L=\lceil\log_2(4m)\rceil$. With current row subset $A$ and level $j$, finish in the first class if $K_j>c_i$. Otherwise find a largest subset of $A$ with all coefficients below $K_{j+1}$ affine. If it has at least $|A|/L^{20}$ entries, adopt it and move up one level. Otherwise stop in the second class at $j$ keeping all of $A$. Each row moves up at most $O_\delta(1+\log(2R))$ times, so the total fraction retained is at least $m^{-o(1)}$. Each row uses only one final subset.

In the first class take $Z=Y_p-G_iX_p$. Through order $n_i$, the product $(S_i-G_i)X_p$ uses only horizontal coefficients through order $c_i$ and is coefficientwise affine. By [1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#english) and counting monomials at a site after clearing denominators, there are at most $m^{o(1)}[JB+|P|\max b_p]$ such flags. This leaves $I'=m^{a+1+o(1)}$ flags in the second class.

For each occupied stopping level $j$ take a generic common real linear combination $Z_j(p)$ of horizontal coefficients from $K_j$ through $K_{j+1}-1$. Keep the order of the levels. On a row stopping at $j$ all previous columns are affine, and no line contains more than $|A|/L^{20}$ entries in the current column against $x_p$. In fact, each triple failing collinearity in at least one coefficient excludes one proper hyperplane. There are finitely many triples. Distinct abscissae then give simultaneous collinearity in all those coefficients for any collinear subset of the combined column.

Write $d_{pj}$ for the current degree of site $p$ in stopping level $j$. Take out the flags with $d_{pj}<u$, where $u=I'/(|P|L^{30})$. Group rows by dyadic length $|A|$ before this removal. In each group apply [1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#english) to the flags taken out. All flag data at a fixed site are identical, giving evaluation rank at most one, and the multiplicity per level is at most $u$. For lengths in $[v,2v)$ take the line cap $2v/L^{20}$, at least one by the stopping condition. Summing over $O_a(L)$ groups bounds the number taken out by
$$
              O_a(JL^8+I'L^{-15}+L^3|P|u)=o(I').
$$
Here the first two terms sum the counts of rows and their original lengths respectively.

Discard those flags and make one copy of each site for every remaining level it uses. There are at most $I'/u=|P|L^{30}$ copies. This can only decrease multiplicities at a fixed order. Each row and all its neighboring copies now have the same $K_j$. Apply [1924](1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#english) with $r=\lceil(1+\delta)R\rceil$ on the entire graph. In detail, in the first round each copy supplies its horizontal coefficients below its own $K_j$, padded by zeros to a common length. Its neighbors agree on the cutoff, so one still reads a single dilation per row. All subsequent steps are unchanged. The round bound holds with $\epsilon/3$ there. We get
$$
           I'-o(I')\le m^{o(1)}[BJ+(\max b_p)(J+|P|L^{30})],
$$
a contradiction in the leading exponent. Failure of every fixed saving would give the assumed subsequence by diagonal selection. $\square$

Widely separated widths in a real table alone do not furnish this exact series model. Even within the model, early departure from affine horizontal motion remains possible. The general weak-net exponent is open.
