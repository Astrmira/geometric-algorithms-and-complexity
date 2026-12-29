# 1958　七步游走在固定两端后的五个自由坐标

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [有根路径](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main) · [三步重数](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) · [交叉项](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split) · [附加实数](1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md#main) · [闭路](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) · [有限核验](../experiments/handbook_20261223/inverse_branches_seven_steps_and_polygon_coordinates.py) · [English proof](#english)

<a id="main"></a>

## 1　所有坏端点对都由少数端点覆盖

假设一般平面弱网主幂为 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。七步游走写作
$$
          i_0,\ p_1,\ i_2,\ p_3,\ i_4,\ p_5,\ i_6,\ p_7 .
$$
$i$ 为行，$p$ 为点，下标是位置，允许回退和重复。固定两端 $i_0,p_7$，读出
$$
              W=(x_3,s_4,b_4,u,v),\qquad u=x_1,\quad v=s_6.        \tag{1}
$$
也可预先规定把 $u$ 换成 $s_2$ 或把 $v$ 换成 $x_5$，或两者都换。

**定理。** 固定非负整数 $b_0$。有 $C,\sigma>0$，当 $m$ 充分大且
$$
       2\le D\le m^\sigma,\quad H\ge1,\quad
       B=D^C(H+\log(2m))\le L
$$
时，可在两侧合计排除至多 $m^{3-\sigma}$ 个起止标号。对任意两个未排除的端点，任给这一对自己的至多 $m^\sigma$ 组实参数，每组至多 $b_0$ 个数。至多 $m^{4-\sigma}$ 条连接它们的七步游走能满足
$$
                   P\ne0,\qquad |P(W)|\le e^{-B}\|P\|_\infty .     \tag{2}
$$
整式可逐路选择，代入一组参数前总次数至多 $D$、系数绝对值和至多 $e^H$。非零和系数范数在代入后检验。例外标号可以依赖 $D,H$，与给各对选择的表无关。两端坐标可放进本对参数。

这里七步有三步、一步、三步的分解。固定两端之间的全部游走至多 $m^{4+o(1)}$ 条，见 [1942 式 (3)](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split)。排除的只是作为起止标号的资格，内点仍可经过这些标号。

<a id="anchors"></a>

## 2　三个读数要对所有额外参数成立

**证明。** 若定理失效，取 $C\to\infty,\sigma\downarrow0$ 的反例及相应 $D,H$。四种坐标选择中可固定一种。于是 $D=m^{o(1)}$，$B$ 合格。把有某张表能使成功数超过 $m^{4-\sigma}$ 的端点对连边。这些边不能用 $m^{3-\sigma}$ 个顶点覆盖。取极大匹配，其两端覆盖全部边，故可得到 $m^{3-o(1)}$ 对互不重复的坏端点。

在左端 $i_0$ 看三步路 $i_0,p_1,i_2,p_3$ 的三元组 $(x_3,y_3,u)$。在右端 $p_7$ 看反向三步路 $p_7,i_6,p_5,i_4$ 的 $(s_4,b_4,v)$。由 [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main)，两者在全体有根三步路中都能作逐路换式的检验，允许每个根独立取任意固定个实参数。

要选一对端点，使**单个根**发出的两套三步路都按 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#main) 在 $h=3$ 时避开短方程。为此对任意固定整数 $k\ge1$，允许 $k$ 个实参数、次数 $D^k$、对数系数和 $MD^k$，$M=H+\log(2m)$。由 1937，取充分大的固定 $c_k$ 和某个 $\delta_k>0$，在门槛 $MD^{c_k}$ 的失败数按根各自取最大再求和，至多 $m^{6-2\delta_k}$。确实可把每根达到最大数的那份表同时给出，预算要求最终低于合格 $B$。所以除至多 $m^{3-\delta_k}$ 个根外，每根的最大失败数至多 $m^{3-\delta_k}$。

对任意固定前若干个 $k$，这些根还不足以碰到上述匹配的每一对。让前缀长度充分慢地趋向无穷，在匹配中每次取两端均合格的一对。沿所得子列，每个固定预算最终已被考虑，且每个合格门槛都超过其所需的 $MD^{c_k}$。因而两套三步路有要求的排除性质，连后来才决定的公共参数也允许。

<a id="sample"></a>

## 3　把两端的三步路分别固定到中间顶点

固定这对端点和一张见证表，选最常用参数组，仍有 $m^{4-o(1)}$ 条成功路。记左三步路到 $p$ 的重数为 $a_p$，右三步路到 $i$ 的重数为 $b_i'$。由 [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths)
$$
                  \sum_p a_p^2,\quad\sum_i(b_i')^2\le m^{3+o(1)}.
$$
可限于 $a_p,b_i'\le K=m^{o(1)}$ 而仍有完整主幂的成功路。为核对这一点，先取 $K=m^\epsilon$，$\epsilon>0$ 固定。按两重数二进分档，左档超过 $K$ 的支撑数 $s\le m^{3-2\epsilon+o(1)}$，右档支撑数 $r\le m^{3+o(1)}$。两档重数上端的乘积至多 $m^{3+o(1)}/\sqrt{sr}$。由 [1942 第 3 节](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split)，中间旗数除以 $\sqrt{sr}$ 至多
$$
                        m^{o(1)}((sr)^{1/6}+O(\sqrt m)).
$$
所以这些档的路数有固定幂节省。右档过重同理。让 $\epsilon$ 缓慢趋零即可。

每个可用 $p$ 独立均匀选一条左三步路，给它标记 $u_p$。每个可用 $i$ 独立均匀选一条右三步路，给它标记 $v_i$。给定中间旗，每对尾路只产生一条七步路。所选成功旗数的期望至少为成功路数除以 $K^2$。故可使 $m^{4-o(1)}$ 面中间旗满足 (2)。

对所选旗的点侧三元组，任何一次预算下的例外都来自第 2 节左根出发的例外三步路，每条至多重复 $m^{1+o(1)}$ 次。公式可随重复改变，因为在三步路检验中只问是否存在一式。右侧同理。故满足 [1957](1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md#main) 的两个假设。这与五元组的 (2) 矛盾。$\square$

---

<a id="english"></a>

# Five free coordinates of a seven-step walk with both ends fixed

Assume exponent $3/2$ and use the early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Write a seven-step walk, allowing repeats and backtracking, as
$$
                  i_0,p_1,i_2,p_3,i_4,p_5,i_6,p_7
$$
with rows $i$ and points $p$. Fix the ends and take $W=(x_3,s_4,b_4,u,v)$ with $u=x_1,v=s_6$. Either or both may instead be prescribed as $s_2,x_5$ respectively.

**Theorem.** Fix $b_0\ge0$. There exist $C,\sigma>0$ such that for sufficiently large $m$ and $2\le D\le m^\sigma,H\ge1,B=D^C(H+\log(2m))\le L$, one may exclude at most $m^{3-\sigma}$ endpoints in total. For any two nonexcluded ends give this pair any list of at most $m^\sigma$ groups of at most $b_0$ reals. At most $m^{4-\sigma}$ walks between them satisfy
$$
                    P\ne0,\qquad |P(W)|\le e^{-B}\|P\|_\infty .
$$
Choose a group and an integer polynomial per walk, of total degree at most $D$ and coefficient sum at most $e^H$ before substitution. Test nonvanishing and the coefficient norm after substitution. Exclusions may depend on $D,H$ and are independent of the lists. Endpoint coordinates may be included as parameters. Excluded labels can occur internally. By [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english) each fixed pair has at most $m^{4+o(1)}$ walks.

**Proof.** Take counterexamples with $C\to\infty,\sigma\downarrow0$. Then $D=m^{o(1)}$ and $B$ is admissible. Join pairs for which some list gives more than $m^{4-\sigma}$ successes. No $m^{3-\sigma}$ vertices cover these edges. The endpoints of a maximal matching cover them, so the matching has $m^{3-o(1)}$ pairs.

Use the three-step triples $(x_3,y_3,u)$ from $i_0$ and $(s_4,b_4,v)$ in reverse from $p_7$. By [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#english) both tests are allowed over rooted paths with separate parameters per root. We select one pair whose two individual roots have the avoidance property of [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#english) at $h=3$. For fixed $k\ge1$ allow $k$ real parameters, degree $D^k$ and log coefficient sum $MD^k$, $M=H+\log(2m)$. For sufficiently large fixed $c_k$ and some fixed $\delta_k>0$, 1937 bounds the sum over roots of their individual maximum failure counts at threshold $MD^{c_k}$ by $m^{6-2\delta_k}$. Indeed use a maximizing list per root simultaneously. The required threshold eventually fits below $B$. Thus at most $m^{3-\delta_k}$ roots can exceed $m^{3-\delta_k}$ failures.

For every fixed finite prefix of $k$ these exclusions miss some matched pair on both sides. Take a sufficiently slowly increasing prefix and select such a pair each time. Every fixed budget is eventually covered and any admissible threshold eventually exceeds its $MD^{c_k}$. This includes common parameters chosen later.

Fix a witnessing list and its most frequent group, retaining $m^{4-o(1)}$ successes. Let $a_p,b_i'$ count three-step tails from the respective ends to the central vertices. By [1900](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#english) both sums of squares are at most $m^{3+o(1)}$. Restrict to $a_p,b_i'\le K=m^{o(1)}$ retaining full exponent. Indeed first use $K=m^\epsilon$ for fixed $\epsilon>0$. On two dyadic bins with the left above $K$, support sizes satisfy $s\le m^{3-2\epsilon+o(1)},r\le m^{3+o(1)}$, and the product of upper multiplicities is at most $m^{3+o(1)}/\sqrt{sr}$. By [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english) the central incidence count divided by $\sqrt{sr}$ is at most $m^{o(1)}((sr)^{1/6}+O(\sqrt m))$. These walks cost a power saving. Exchange sides and take $\epsilon$ slowly decreasing to zero.

Independently choose a uniform left tail for each available $p$ and a uniform right tail for each available $i$, assigning their readings as marks. Given a central flag, each tail pair determines one walk. The expected successful flag count is at least the successful walk count divided by $K^2$. Fix choices giving $m^{4-o(1)}$ successful flags. Each exceptional triple from the selected left root repeats on at most $m^{1+o(1)}$ flags, even if each repeat changes polynomial, since only existence is tested on the tail. Likewise on the right. The two assumptions of [1957](1957_a_joint_test_for_one_extra_real_at_each_end_of_a_flag.md#english) hold, contradicting the joint test. $\square$
