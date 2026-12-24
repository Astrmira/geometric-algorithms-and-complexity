# 1342　逐行、逐线束单独换射影坐标后，加法能量仍节省固定幂

2026-12-24 UTC · 手册第 2 问 · [小差集](1341_low_doubling_sets_and_their_projective_quotients_cannot_cover_the_early_stars.md#main) · [精度](1338_a_power_saving_for_independent_local_lists_on_either_side_of_the_early_table.md#main) · [Reiher–Schoen](https://arxiv.org/abs/2308.10245) · [English proof](#english)

<a id="main"></a>

## 1　允许在换图后比较近似相等的和

沿用 1338 的反设、早期表、
$B=2n/\omega$ 与 $\eta=H_-B^{-\log^2(2m)}$。选任意一个方向。行上 $t$ 取指定点的横坐标，线束中 $t$ 取指定行的斜率，均在 $[0,1]$ 中。不同标号重复计数。

对每个中心 $i$ 独立选择实一维射影变换和精度
$$
 \phi_i(t)=\frac{a_it+b_i}{c_it+d_i},\quad
 \max(|a_i|,|b_i|,|c_i|,|d_i|)=1,\quad
 D_i=|a_id_i-b_ic_i|>0,\qquad 0\le\delta_i\le D_i\eta/16 .
$$
略去映至无穷的项，每中心至多 $m^{o(1)}$ 项。令 $U_i$ 为余下像的标号多重集，$E_i$ 为其中有序四元组满足
$$
                         |u_1+u_2-u_3-u_4|\le\delta_i             \tag{1}
$$
的数目。

**定理。** 存在绝对的 $\sigma>0$，使得在上述序列上充分大时
$$
                                  \sum_i E_i\le m^{6-\sigma}.     \tag{2}
$$
允许正误差和零误差混用，对行与线束各自成立。特别地无需对所选变换的条件数作统一限制，也不限制像的大小。

<a id="proof"></a>

## 2　从近似和到小差集

$\delta_i>0$ 时令 $z$ 为离 $u/\delta_i$ 最近的整数，$u'=\delta_i z$。$\delta_i=0$ 时令 $z=u'=u$。反函数在取整前的分母绝对值为
$$
            |-c_i u+a_i|=D_i/|c_i t+d_i|\ge D_i/2 .
$$
取整后仍至少 $D_i/4$，且
$$
                |\phi_i^{-1}(u')-t|\le 8 |u'-u|/D_i\le \eta/4.    \tag{3}
$$
故每个 $z$ 的重数至多为 $g=m^{o(1)}$，用的是 $2\eta<\omega$ 和原窗口界。

令 $Z_i$ 为去重后的 $z$ 集合。式 (1) 迫使两对 $z$ 的和相差不超过三的整数。记 $E(Z)$ 为普通精确加法能量。以 $r$ 记各和的表示数，逐一在整数偏移 $j$ 上用 $\sum_s r(s)r(s+j)\le\sum_s r(s)^2$，得
$$
                      E_i\le 7g^4 E(Z_i)\le 7g^4 |Z_i|^3 .
$$

若 (2) 对任何 $\sigma$ 均失败，取反例子列，有 $m^{3-o(1)}$ 个中心各自满足 $E_i\ge m^{3-o(1)}$。这是由中心数 $m^{3+o(1)}$ 和单中心上界 $m^{3+o(1)}$ 截断得到。故这些 $Z_i$ 大小为 $m^{1+o(1)}$，且 $E(Z_i)\ge |Z_i|^3/K_i$，其中 $K_i=m^{o(1)}$。

由 [Reiher 与 Schoen 的 Balog–Szemerédi–Gowers 定理](https://arxiv.org/abs/2308.10245)，每个这样的 $Z_i$ 有子集 $A_i$ 满足
$$
 |A_i|\ge \tfrac12 K_i^{-1/2}|Z_i|,\qquad
 |A_i-A_i|\le O(K_i^4)|A_i|.
$$
只用该定理的多项式依赖。用 $A_i$ 作该中心唯一的集合，取有理函数 $z\mapsto\phi_i^{-1}(\delta_i z)$，零误差时把括号里的 $\delta_i z$ 改为 $z$。由 (3) 可解释 $m^{4-o(1)}$ 个关联，违反 1341。$\square$

<a id="sum"></a>

## 3　可选子集的和集

至多 $m^{3-\sigma/2}$ 个中心有 $E_i>m^{3-\sigma/2}$。其余每个中心的任意 $m^{1-\sigma/16}$ 个或更多有效标号的两项和，按长度 $\delta_i$ 的区间覆盖时至少需要 $m^{1+\sigma/4}$ 个区间。零误差时按不同的和值计数。事实上指派每个有序对给覆盖它的一个区间，柯西不等式给出下界 $|V|^4/E_i$，这里 $V$ 是选出的标号集。

这排除了以逐行仿射等距列或逐线束独立射影格点来逼近多数参数。一般实数集的加法能量可以远低于 (2)，所以还需从跨行几何推出相反方向的限制。

<a id="english"></a>

## English proof

In either orientation of 1338 choose for each center $i$ an arbitrary projectivity $\phi_i(u)=(a_i u+b_i)/(c_i u+d_i)$ of maximum coefficient magnitude one and absolute determinant $D_i>0$. Choose $0\le\delta_i\le D_i\eta/16$. Map the designated abscissae on each line, or slopes in each pencil, omitting poles. Count ordered quadruples of images whose two pair sums agree within $\delta_i$. The total count is at most $m^{6-\sigma}$ for some $\sigma>0$.

For a positive tolerance round each image $u$ to $u'=\delta_i z$ with $z$ the nearest integer to $u/\delta_i$. For zero tolerance take $u'=z=u$. The inverse denominator initially has magnitude at least $D_i/2$ since the true input $t$ lies in $[0,1]$. It remains at least $D_i/4$, so $|\phi_i^{-1}(u')-t|\le 8|u'-u|/D_i\le\eta/4$. The multiplicity of any $z$ is at most $g=m^{o(1)}$ by the window bound. Write $Z_i$ for their set. The rounded sum difference is an integer of magnitude at most three. By Cauchy–Schwarz at each shift the count is at most $7g^4 E(Z_i)\le 7g^4|Z_i|^3$, where $E$ denotes ordinary additive energy.

If the assertion fails along $\sigma\to0$, then $m^{3-o(1)}$ centers each contribute at least $m^{3-o(1)}$. For them $|Z_i|=m^{1+o(1)}$ and $E(Z_i)\ge |Z_i|^3/K_i$ with $K_i=m^{o(1)}$. By the Balog–Szemerédi–Gowers theorem in the form of [Reiher and Schoen](https://arxiv.org/abs/2308.10245), each has a subset of size at least $|Z_i|/(2\sqrt{K_i})$ with difference ratio $O(K_i^4)$. The composed scaling and inverse map, or inverse map alone at zero tolerance, explain $m^{4-o(1)}$ flags from these subsets. This contradicts 1341. Outside at most $m^{3-\sigma/2}$ centers, any $m^{1-\sigma/16}$ or more retained labels have pair sums requiring at least $m^{1+\sigma/4}$ intervals of length $\delta_i$, by Cauchy–Schwarz. $\square$
