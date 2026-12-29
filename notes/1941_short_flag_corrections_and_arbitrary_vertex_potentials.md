# 1941　即使在两端各给任意实数，仍不能用短公式逐边修正非平凡的多项式读数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [三步传播](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) · [参数组](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) · [三点反解](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#main) · [闭路](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) · [有限核验](../experiments/handbook_20261223/contact_derivatives_and_closed_walk_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　逐边改公式，两端各减一个数

假设平面一般弱网主幂为 $3/2$。在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早段，点与行各 $m^{3+o(1)}$ 个，度数均为 $m^{1+o(1)}$，同行横距与共点斜率差至少 $1/m$，旗误差 $O(\tau)$，$L=\log(1/\tau)\ge m^{1-o(1)}$。取固定 $d\ge2$，令 $f$ 是 [1939 式 (1)](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) 中基的任意实线性组合，最大系数模为一。组合可随整张表改变。给两侧标号分别任意实数 $u_p,v_i$。

给全图一张公共表，允许 $m^\lambda$ 组，每组至多 $b_0$ 个实数。读数 $k_{pi}$ 的定义与 [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main) 一致，选一组，用单值公式，局部量词至多 $d_0$ 个，每个整式次数至多 $D\ge2$，系数绝对值和至多 $e^H$，$H\ge1$。组和公式可逐旗选择。$u,v$ 在下式中直接出现，公式只使用公共表。

**定理。** 固定 $d,b_0,d_0$，可取 $\lambda=1/100$，存在 $C,\sigma>0$，对充分大的 $m$ 及 $B=D^C(H+\log(2m))\le L$，至多 $m^{4-\sigma}$ 面旗可以有这样的读数使
$$
           |u_p-v_i-f(x_p,s_i,b_i)-k_{pi}|\le e^{-B}.              \tag{1}
$$
常数对 $f$ 和所有表值一致。特别地，$f=x b$ 时，(1) 检验两点沿连线给出的面积能否同时写成两点标号值之差加短读数。

<a id="cut"></a>

## 2　切小一侧，保住该侧的长星

**证明。** 否则取反例子列 $C\to\infty,\ \sigma\downarrow0$，有 $m^{4-o(1)}$ 面成功旗。按 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) 选方向，使 $\|X^2Yf\|_\infty\ge c_d$。必要时用对偶，交换 $u,v$，把边权与读数取负，(1) 的误差多 $O_d(\tau)$，无碍。下文在该方向继续记作点、行及 $f$。

可以要求每面余旗有 $|(X^2Y f)(x_p,s_i,b_i)|\ge m^{-A}$，$A$ 为充分大的固定数。用 [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) 的单边树，选三个坐标 $x_p,s_i,b_i$，未选的 $y_p$ 就能接收这条边。取任意一组实数存下微分多项式全部系数。用固定整式次数及固定整数预算，故门槛为固定负幂，去掉的旗有固定幂损失。在对偶时，也可先把微分多项式换回原坐标再应用，所引起的 $O_d(\tau)$ 误差比门槛小。

取 $\beta=1/1000,\ a=m^\beta$。按 [1897 第 4 节](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#cut) 对成功旗作整星切分，将每点的保留旗放在同一块，参数为 $m/a$。两侧都能用割线区间，这是 [1854 第 1 节](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 的性质。由该处切分和剥度得到一块有
$$
       ma^2 m^{o(1)}\ \text{点},\qquad m^2a m^{o(1)}\ \text{行},
              \qquad m^2a^2m^{o(1)}\ \text{旗},
$$
点度 $m^{1+o(1)}$，行度 $am^{o(1)}$。这一步只使用原图的规模、最大度和遗传关联界，成功旗可以任意分布。

<a id="propagate"></a>

## 3　把两端的未知量从读数中去掉

对这块用 [1940](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#read)。把参照点的真实坐标和 $u$ 值、$f$ 的系数列作可用输入。每个点的两坐标只需三个参照点和六个读数。为此将三个点和六个读数所用的公共参数组合并成一组，附上 $f$ 的系数，枚举所有下标。总组数至多
$$
                  m^{3\beta+6\lambda+o(1)} .                        \tag{2}
$$
每个新组仍只有固定个实数。精度为 $m^{O(1)}e^{-B}$，因为 $\tau\le e^{-B}$。这一步的公式使用选定的六次单值读取，再解三个未知数，量词总数有固定上界。真实的 $u,v$ 可以很大，反解的导数上界不含它们。

由每行的两个已读邻点，求出本块全部行。在原图上它们的数目超过 $m^{2+\beta/2}$，由 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#main) 再更新三轮，点侧已知 $m^{3+o(1)}$ 个标号。连同首次连线，四轮内每个输出至多用十六个 (2) 的组。两邻居运算的分母有 $1/m$ 间距保障，实际约束误差 $O(\tau)$。如 [1935 第 2 节](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#transfer) 所述，最后误差至多 $e^{-B/2}$，次数 $D^{O(1)}$，对数系数和 $(H+\log(2m))D^{O(1)}$，局部量词数有固定界。

枚举这十六个组号，总数至多
$$
           m^{16(3\beta+6\lambda)+o(1)}=m^{1.008+o(1)}.
$$
每点能由其中同一个合并组读出两坐标，违反 [1935 第 1 项](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#main)。确实 $B/2$ 比该项对放宽后预算要求的门槛还大，因为原 $C\to\infty$。$\square$

这里排除有一张大旗表能同时满足 (1)。若权本身为 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) 的点函数加行函数，取相应的 $u,v$ 即可使误差 $O(\tau)$，无需逐旗补偿。若 $B$ 接近 $L$，这个观察只说明误差的量级。

---

<a id="english"></a>

# Short edge corrections cannot reconcile a nontrivial polynomial weight with arbitrary vertex potentials

Assume exponent $3/2$ for general planar weak nets. Use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english) with $m^{3+o(1)}$ labels per side, all degrees $m^{1+o(1)}$, separation at least $1/m$ for abscissae on rows and slopes at points, flag errors $O(\tau)$ and $L=\log(1/\tau)\ge m^{1-o(1)}$. Fix $d\ge2$. Let $f$ be any real linear combination in the basis of [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english) with maximum absolute coefficient one. The combination can depend on the graph. Supply arbitrary reals $u_p,v_i$ on its two sides.

Give the graph a common table of at most $m^\lambda$ groups of up to $b_0$ reals. As in [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#english) each reading $k_{pi}$ uses one group and a single-valued formula with at most $d_0$ local quantifiers. Each integer polynomial has degree at most $D\ge2$ and coefficient sum norm at most $e^H$, $H\ge1$. The group and formula can change at every flag. The potentials appear directly in the test, with only the common table available for the readings.

**Theorem.** For fixed $d,b_0,d_0$ take $\lambda=1/100$. There exist $C,\sigma>0$ such that for sufficiently large $m$ and $B=D^C(H+\log(2m))\le L$, at most $m^{4-\sigma}$ flags admit readings satisfying
$$
           |u_p-v_i-f(x_p,s_i,b_i)-k_{pi}|\le e^{-B}.               \tag{1}
$$
The constants are uniform in $f$ and all table entries. For $f=xb$ this tests a simultaneous representation of signed area contributions on two-step paths by differences of point values with short corrections.

**Proof.** Otherwise take $C\to\infty,\sigma\downarrow0$ and counterexamples with $m^{4-o(1)}$ successful flags. Orient by [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english) so $\|X^2Yf\|_\infty\ge c_d$. Dualization exchanges $u,v$, negates the weight and reading and adds $O_d(\tau)$ to the error. Keep the notation in the resulting orientation.

Require $|(X^2Y f)(x_p,s_i,b_i)|\ge m^{-A}$ on remaining flags for a large fixed $A$. Apply [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#english) to one edge with three selected coordinates $x_p,s_i,b_i$. The unselected $y_p$ can receive the edge. Use a single group of reals for all coefficients of the differentiated polynomial. With fixed degree and integer budgets the threshold is a fixed inverse power. The removed flags have a power saving. In the dual orientation one may also transform the polynomial back before applying the bound, since $O_d(\tau)$ is below that threshold.

Take $\beta=1/1000,\ a=m^\beta$. Use the cut of [1897, Section 4](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#cut) with parameter $m/a$ on the successful flags, keeping each point's remaining star together. Secant intervals are available on both sides by [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english). The cut and degree pruning give a block of $ma^2 m^{o(1)}$ points, $m^2a m^{o(1)}$ rows and $m^2a^2m^{o(1)}$ flags with point degrees $m^{1+o(1)}$ and row degrees $am^{o(1)}$. The argument uses only sizes, maximum degrees and the hereditary incidence bound, allowing arbitrary distribution of the successful flags.

Apply [1940](1940_recovering_two_coordinates_and_one_unknown_from_three_references.md#english) here. Use the actual reference coordinates and $u$ values and the coefficients of $f$ as additional inputs. Each point needs three references and six readings for its two coordinates. Enumerate groups combining those references, the six groups of the common table and the coefficients of $f$. Their number is at most
$$
                         m^{3\beta+6\lambda+o(1)}.                  \tag{2}
$$
Each still has a bounded number of reals. The precision is $m^{O(1)}e^{-B}$ since $\tau\le e^{-B}$. Use the six single-valued readings followed by the three-variable solution, which keeps the total number of quantifiers bounded. The inverse derivative estimates do not depend on the magnitudes of the potentials.

Read every row of the block from two of its points. Their number exceeds $m^{2+\beta/2}$. By [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) three further updates in the original graph reach $m^{3+o(1)}$ point labels. Including the first join, the four rounds use at most sixteen groups from (2) per output. The two-neighbor operations have denominators protected by the $1/m$ separation and incur incidence errors $O(\tau)$. As in [1935, Section 2](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#transfer) the final error is at most $e^{-B/2}$, degree $D^{O(1)}$, logarithmic norm $(H+\log(2m))D^{O(1)}$, with boundedly many local quantifiers.

Enumerating the sixteen group indices gives at most $m^{16(3\beta+6\lambda)+o(1)}=m^{1.008+o(1)}$ groups. Each output uses one combined group for both coordinates, contradicting part 1 of [1935](1935_quadratically_many_common_groups_and_a_cube_root_per_center.md#english). Indeed $B/2$ exceeds its required threshold for the enlarged budgets since the original $C\to\infty$. $\square$

A fixed weight of the form in part 2 of [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english) permits potentials giving error $O(\tau)$ with no corrections. When $B$ is close to $L$ this last observation only describes the order of the error.
