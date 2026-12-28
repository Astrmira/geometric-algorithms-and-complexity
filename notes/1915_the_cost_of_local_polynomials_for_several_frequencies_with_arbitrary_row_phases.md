# 1915　按行任意调整相位后，在每个点用一元多项式读出多个频率的代价

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [真实有序行](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [时间差](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#bound) · [停读](1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md#main) · [有限核验](../experiments/handbook_20261223/projection_growth_and_stopped_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　一个只含横坐标和斜率的检验

在 [1818 第 4 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 的条件下取固定 $a=q/(q-1)\ge3$。记点横坐标为 $x_p$，第 $r$ 行拟合线为 $\ell_r(x)=s_r x+b_r$，高度为 $H_r$，行数 $J=m^{a+o(1)}$。任取 $m^{a+1-o(1)}$ 次出现组成 $E$。

**定理。** 可以先选一个子表 $E'\subset E$，仍有 $m^{a+1-o(1)}$ 次出现，及一列正频率
$$
  1/H_J\le\omega_1<\cdots<\omega_l\le 201/H_1,\qquad
                 \omega_{j+1}/\omega_j\ge \exp(c\log^2 m).
$$
每条使用行 $r$ 有自己的截止下标 $j(r)$，同一行所有点共用，$l\le J$。对每个使用点 $p$ 任意给各出现一个参数 $u_{pr}$，模至多一。同一位置的互异参数相距至少 $m^{-O(1)}$，允许重复。

每条使用行在每个频率任选一份单位复数 $\lambda_{rj}$，每个点在每个频率任选一个次数至多 $k$ 的复多项式 $P_{pj}$。若
$$
 \left|\lambda_{rj}\exp(\mathrm i\omega_j x_p s_r)-P_{pj}(u_{pr})\right|
        \le m^{-\omega(1)}
       \qquad ((r,p)\in E',\ 1\le j\le j(r)),                       \tag{1}
$$
则
$$
                       \boxed{\quad k\ge m^{1/2-o(1)}.\quad}        \tag{2}
$$
若要求对全部 $1\le j\le l$ 满足 (1)，则即使不限制参数间距，也有
$$
                                  k\ge m^{1-o(1)}.                  \tag{3}
$$
这里 $m^{-\omega(1)}$ 表示误差小于任意固定负幂，与频率的下标无关。也可要求误差至多 $m^{-C}$，此时对于任意预定 $\eta>0$，取 $C=C(a,\eta)$ 即可在 (2)、(3) 分别得到 $k\ge m^{1/2-\eta}$、$k\ge m^{1-\eta}$。

读出参数可以在看到全部频率以后选取。同一点各行的局部秩次除以总行数是允许的参数。若在该表上斜率有多项式间距且大小有多项式界，例如 [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 中的分离段，参数可直接用斜率作线性归一。拟合斜率和同行割线的差在该段小于任意固定负幂。参数可以选割线斜率，而指数中的 $s_r$ 仍指满足窄带条件的拟合斜率。

<a id="frequency"></a>

## 2　给整块选一个频率

沿用 [1910 第 2 节](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#bound) 在 $E$ 内按时间差分档的证明。取 $t=m^{o(1)}$ 充分大，使去掉每点最初 $t$ 次使用及各行各档不足 $8Am/t$ 项的损失合计为 $o(|E|)$。这可行，因为 $A=m^{o(1)}$，$|E|=m^{a+1-o(1)}$。取端点最多的一档 $w$。在每个行号块 $b$ 内有相应的 $h_b,H_b^+$，每个位置在此块至多保留 $t$ 次。用
$$
                   v_{pr}=y_p-s_r x_p .
$$
每条在用行中至少一半留下的点可以两两配对，满足
$$
           h_b/32<|v_{pr}-v_{qr}|\le H_b^+/50 .                    \tag{4}
$$
这是该篇 $d_r=1,\ \alpha_r=b_r$ 的未扰动情形。每个使用块有 $H_b^+/h_b>50/32$。

按 $b$ 模三留最多的一组，依高度从小到大排列其使用块，下一块的 $h$ 至少为上一块的 $H^+$。再按**使用块的次序**模 $\lceil\log^2(2m)\rceil$ 留端点最多的一组。于是相邻保留块间，后一块的 $h$ 至少为前一块 $H^+$ 的 $\exp(c_0\log^2 m)$ 倍。端点总数仍为 $m^{a+1-o(1)}$。

对每个保留块，在 $[1/h_b,201/h_b]$ 中均匀抽 $\omega$。针对 (4) 的每一有符号差 $d$，
$$
   |\mathbb E\exp(\mathrm i\omega d)|\le
           2h_b/(200|d|)< 0.32 .
$$
因此 $|\exp(\mathrm i\omega d)-1|^2$ 的均值大于 $1.36$，最大值至多四。某个频率让该块固定正比例的配对相差至少 $1/2$。保留这些对的两端作为 $E'$，每块只用这个频率。将各块按**高度递减**列出，频率便递增并满足所需间距。行 $r$ 的截止时刻就是所在块的下标。每条行只在一个块内。

<a id="phase"></a>

## 3　同一行的相位在比较中消掉

对截止于第 $j$ 步的同行两端 $p,q$，所有 $i<j$ 都有
$$
 \left|\exp(-\mathrm i\omega_i v_{pr})-
              \exp(-\mathrm i\omega_i v_{qr})\right|
       \le \omega_i H_b^+/50\le \exp(-c_1\log^2 m).
$$
第 $j$ 步的差至少是 $1/2$。给同一行两端乘相同的 $\lambda_{ri}$ 不改变差的模。而乘 $\exp(-\mathrm i\omega_i y_p)$ 可在固定点和频率下吸收进 $P_{pi}$ 的系数。因此 (1) 给出一组 [1914](1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md#main) 的多项式读数，统一再除以二使已给的读数模至多一。以前各差为 $m^{-\omega(1)}$，本层差至少 $1/8$。

每个位置在同一层至多用 $t=m^{o(1)}$ 次，全部端点 $I=m^{a+1-o(1)}$，位置可取原来的 $m^{a+o(1)}$ 个。故停读版本给出 (2)，完整版本给出 (3)。若只求带有固定 $\eta$ 的结论，先在 [1913](1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md#main) 或 [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main) 选 $D>2(a+2)/\eta$，再取 $C>(a+2)(D+5)$ 即可。$\square$

对满表 $E$ 选出的频率不保证在任意再删小表后都有效。本结论允许先删任意多出现只保住主幂，然后重新选频率。指数里的实数乘积 $\omega_j x_p s_r$ 很大，本文没有把振荡函数本身当成低次多项式，因而尚未排除这些有序链的存在。

---

<a id="english"></a>

# 1915　The cost of reading several frequencies by local polynomials after arbitrary row phases

## 1　A test involving only abscissae and slopes

Under item 4 of [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english) fix $a=q/(q-1)\ge3$. Write $x_p$ for the abscissae and $\ell_r(x)=s_r x+b_r$ for the affine fit to row $r$ of height $H_r$. There are $J=m^{a+o(1)}$ rows. Take any $m^{a+1-o(1)}$ occurrences as $E$.

**Theorem.** One may first choose a subset $E'\subseteq E$ still having $m^{a+1-o(1)}$ occurrences, and positive frequencies
$$
  1/H_J\le\omega_1<\cdots<\omega_l\le 201/H_1,\qquad
                  \omega_{j+1}/\omega_j\ge\exp(c\log^2 m).
$$
Each used row $r$ has a stopping index $j(r)$ common to all its points, and $l\le J$. At each point $p$ assign an arbitrary parameter $u_{pr}$ of modulus at most one to each occurrence. Distinct parameters at that site are separated by at least $m^{-O(1)}$. Repetitions are allowed.

For every row and frequency choose any complex unit $\lambda_{rj}$. For every point and frequency choose a complex polynomial $P_{pj}$ of degree at most $k$. If
$$
   \left|\lambda_{rj}\exp(\mathrm i\omega_j x_p s_r)-P_{pj}(u_{pr})\right|
       \le m^{-\omega(1)}
       \qquad ((r,p)\in E',\ 1\le j\le j(r)),                       \tag{1}
$$
then
$$
                            k\ge m^{1/2-o(1)}.                      \tag{2}
$$
If (1) holds through all $1\le j\le l$, without any parameter spacing restriction one has
$$
                            k\ge m^{1-o(1)}.                        \tag{3}
$$
Here $m^{-\omega(1)}$ denotes decay faster than every fixed negative power, independently of the frequency notation. For any prescribed $\eta>0$ the error bound $m^{-C}$ with suitable $C=C(a,\eta)$ suffices for $k\ge m^{1/2-\eta}$ and $k\ge m^{1-\eta}$ respectively.

The parameters can be chosen after seeing all frequencies. Local ranks of the rows at a point divided by the total row count are allowed. For slopes with polynomial spacing and polynomial size, as on the separated stages in [1854](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english), one can use linearly rescaled slopes. On such a stage the fitted slope differs from a row secant slope by less than any fixed negative power. One can use the secant as parameter while keeping the fitted slope satisfying the narrow strip condition in the exponential.

## 2　One frequency for an entire block

Use the time-difference partition in [1910, Section 2](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#english) inside $E$. Choose $t=m^{o(1)}$ sufficiently large that skipping the first $t$ uses per site and dropping groups of fewer than $8Am/t$ terms per row costs $o(|E|)$ altogether. This is possible since $A=m^{o(1)}$ and $|E|=m^{a+1-o(1)}$. Keep the largest time-difference group $w$. Each block $b$ has corresponding $h_b,H_b^+$ and at most $t$ retained occurrences per site. Put
$$
                         v_{pr}=y_p-s_r x_p .
$$
In each used row at least half the retained sites can be paired with
$$
                 h_b/32<|v_{pr}-v_{qr}|\le H_b^+/50 .               \tag{4}
$$
This is the unperturbed case $d_r=1,\ \alpha_r=b_r$ there. Every used block has $H_b^+/h_b>50/32$.

Keep the largest class modulo three in $b$. Order its used blocks by increasing height. The next $h$ is at least the previous $H^+$. Now take the largest class of **ranks among used blocks** modulo $\lceil\log^2(2m)\rceil$. Between successive retained blocks the new $h$ is at least $\exp(c_0\log^2 m)$ times the preceding $H^+$. There are still $m^{a+1-o(1)}$ ends.

For each retained block choose $\omega$ uniformly from $[1/h_b,201/h_b]$. For every signed difference $d$ in (4),
$$
       |\mathbb E\exp(\mathrm i\omega d)|
                    \le2h_b/(200|d|)<0.32 .
$$
Thus $|\exp(\mathrm i\omega d)-1|^2$ has mean greater than $1.36$ and is at most four. Some frequency gives a difference of modulus at least $1/2$ for a fixed positive fraction of the pairs in the block. Keep their ends as $E'$, using just this frequency for the block. List the blocks by **decreasing height** to obtain increasing frequencies with the claimed spacing. The stopping index of a row is its block index, and each row belongs to only one block.

## 3　The common phase of a row drops out

For a pair $p,q$ on a row stopping at step $j$, at every $i<j$ we have
$$
 \left|\exp(-\mathrm i\omega_i v_{pr})-
               \exp(-\mathrm i\omega_i v_{qr})\right|
         \le \omega_i H_b^+/50\le \exp(-c_1\log^2 m).
$$
At step $j$ the difference has modulus at least $1/2$. Multiplying both by $\lambda_{ri}$ preserves the difference in modulus. At fixed point and frequency one can absorb $\exp(-\mathrm i\omega_i y_p)$ into the coefficients of $P_{pi}$. Thus (1) gives polynomial readouts for [1914](1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md#english), after dividing by two to keep all required values bounded by one. Earlier differences are $m^{-\omega(1)}$ and the current difference is at least $1/8$.

At most $t=m^{o(1)}$ ends per site are used in one layer, and $I=m^{a+1-o(1)}$ on the original $m^{a+o(1)}$ sites. The stopped version gives (2) and the full version gives (3). For the bounds with fixed $\eta$, first choose $D>2(a+2)/\eta$ in [1913](1913_removing_ends_after_the_first_difference_with_a_reverse_basis.md#english) or [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#english), then $C>(a+2)(D+5)$. $\square$

The frequencies chosen for one $E$ need not work after arbitrary further deletions. The selection can be made anew for every $E$ retaining the full exponent. The real arguments $\omega_j x_p s_r$ can be very large. The theorem does not give low-degree approximants to the oscillatory functions, so it still allows the existence of the ordered chains.
