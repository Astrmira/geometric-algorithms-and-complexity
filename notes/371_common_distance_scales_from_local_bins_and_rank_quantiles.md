# 371　从每个中心各自的档号到全表共用的距离尺度

2026-12-17 · [English proof](#english) · [局部结论](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) · [密度选择](354_density_selection_and_spread_over_recovery_blocks.md#main) · [任意横坐标的恢复](372_affine_height_recovery_on_arbitrary_planar_inputs.md#main)

<a id="main"></a>

## 1　不同中心的档号无需对齐

设 $E=\exp(\sqrt{\log(2R)})$。$N=rm$ 个标号上有 $J$ 行，每行 $m$ 个不同标号，$m\ge R^c$，$c>0$ 固定。给定常数 $p>1$、$G>0$，满足对任一非空标号集 $W$ 和 $0<\lambda\le1$，
$$
        \#\{i:|S_i\cap W|\ge\lambda m\}
                     \le J(|W|/N)^p\lambda^{-G}.                   \tag{1}
$$
横坐标 $x$ 任意。假设在每行内，对任一行内标号 $u$，去掉至多 $E^{C_0}$ 项后，其余项的 $x_v-x_u$ 分布在至多 $E^{C_0}$ 个有符号二进档中，零值另列。这里 $C_0$ 固定。[370](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#main) 与 [354](354_density_selection_and_spread_over_recovery_blocks.md#main) 给出这样的条件。

**引理 1。** 给定任意固定 $b\ge1$，可以从全表选一份至多 $E^{O(1)}$ 个标号的公共表 $Z$。除至多 $J E^{-b}$ 行外，每行除至多 $m^2 E^{-b}$ 个有序对外，每个正距离 $D=|x_u-x_v|$ 都有 $z,z'\in Z$ 满足
$$
         |x_z-x_u|\le E^{-b} D,\qquad
         |x_{z'}-x_v|\le E^{-b} D .                                 \tag{2}
$$
特别地，有一份全表共用、长 $E^{O(1)}$ 的二进档号表覆盖这些距离。常数可依赖 $b,c,C_0,p,G$。可以对至多 $E^{C_1}$ 个预给坐标同时作此选择，常数也可依赖 $C_1$。

<a id="proof"></a>

## 2　证明

先证一个坐标。为留余量，取 $B=2b+C_0+10$，$\lambda=E^{-B}$。取大常数 $F$，使 $(p-1)F>BG+b+2$。将标号按横坐标排序，每 $\lceil N/E^F\rceil$ 项为一块，末块可以较短。取每块第一项为 $Z$。因 $N\ge R^c$，充分大的 $R$ 下每块相对大小至多 $2/E^F$。用 (1)，有某块含本行至少 $\lambda m$ 个标号的行合计至多
$$
             J\lambda^{-G}\sum_{V\text{ 为块}} (|V|/N)^p
                        \le J E^{BG}(2/E^F)^{p-1}<J E^{-b}.
$$
在其余每行，任何含该行至少 $\lambda m$ 个标号的横坐标区间都含 $Z$ 中某项的横坐标。因为它在排序中是连续段，若不含任何块首项，只能落在同一个块内。并列值不影响这一点。

固定这样的行及标号 $u$。把它给出的每个非零档 $[2^j,2^{j+1})$ 或其反射等分成 $\lceil E^b\rceil$ 个小档。忽略原有例外和含本行不足 $\lambda m$ 项的小档，共忽略至多
$$
                       E^{C_0}+2E^{C_0+b}\lambda m
                                      \le m E^{-b}/3
$$
项。对余下的 $v$，若 $D>0$，含 $v$ 的小档在平移回原坐标后含某个 $z'\in Z$，且 $|x_{z'}-x_v|\le E^{-b}D$。对反向有序对再作同样检查，总共例外至多 $2m^2E^{-b}/3$。这就得到 (2)。对足够大的 $R$，$|x_z-x_{z'}|$ 落在 $[D/2,2D]$ 中，取所有 $Z$ 中正距离的档号及相邻档即可。

对多坐标取 $b+C_1+2$ 代替 $b$，把公共表取并，例外行和例外对数分别求和。$\square$

<a id="triple"></a>

## 3　三点同时满足的形式

**推论 2。** 设 $r\ge R^{c'}$，$c'>0$ 固定，$r\le R^{O(1)}$，行内横坐标互异。对除 $o(J)$ 行外的每行，按横坐标排序，两端各取 $\lfloor m/\log(2r)\rfloor$ 项，其余为中段。有 $\Omega(m^3/\log^2(2r))$ 个三元组在三段中各取一项，而且三对距离的档号都在同一份 $r^{o(1)}$ 长度的公共表中。

**证明。** 原有三元组数为所述量级。含例外点对的至多 $O(m^3E^{-1})=o(m^3/\log^2(2r))$。按引理 1 取 $b=1$ 即可。$\square$

这个公共表控制每行大部分点对的横距。它不控制任意三点到共线的偏差，也不要求表外的极小距离消失。

<a id="english"></a>

## English proof

Let $E=\exp(\sqrt{\log(2R)})$. On $N=rm$ labels let $J$ rows have size $m\ge R^c$ for fixed $c>0$. Assume the density inequality (1) for fixed $p>1,G>0$. In each row and about each of its labels $u$, assume that after at most $E^{C_0}$ exceptions the signed differences $x_v-x_u$ occupy at most $E^{C_0}$ signed dyadic bins, with zero separate. The lists can depend on the row and the center.

**Lemma 1.** For any fixed $b\ge1$ one can select a common set $Z$ of $E^{O(1)}$ labels such that, except for at most $J E^{-b}$ rows and in each remaining row at most $m^2 E^{-b}$ ordered pairs, each pair at positive distance $D$ has both endpoints approximated by members of $Z$ to horizontal error $E^{-b}D$. Thus a common list of $E^{O(1)}$ bins covers these distances. The constants can depend on $b,c,C_0,p,G$. Up to $E^{C_1}$ predetermined coordinates can be treated together with dependence on $C_1$ as well.

**Proof.** For one coordinate take $B=2b+C_0+10$, $\lambda=E^{-B}$ and $(p-1)F>BG+b+2$. In order of abscissa partition the table into blocks of $\lceil N/E^F\rceil$ labels, possibly with a shorter final block. Select the first of each for $Z$. Each block has relative size at most $2/E^F$ for large $R$. By (1) the number of rows with at least $\lambda m$ labels in some block is at most
$$
           J\lambda^{-G}\sum_V (|V|/N)^p
                      \le J E^{BG}(2/E^F)^{p-1}<J E^{-b}.
$$
Here $V$ ranges over the blocks. In any remaining row every horizontal interval containing at least $\lambda m$ row labels contains a member of $Z$, since its consecutive segment in the order would otherwise lie within a single block. This includes ties.

In such a row fix $u$ and split each nonzero signed bin around $u$ into $\lceil E^b\rceil$ equal subintervals. Discard the original exceptions and every subinterval containing fewer than $\lambda m$ labels of the row. The loss is at most $E^{C_0}+2E^{C_0+b}\lambda m\le m E^{-b}/3$. For every remaining $v$ at positive distance $D$, the subinterval containing $v$ in the original coordinates has a member of $Z$ within $E^{-b}D$ of $x_v$. Repeat in reverse. The two exceptional counts sum to at most $2m^2 E^{-b}/3$ over ordered pairs. The resulting distance in $Z$ is between $D/2$ and $2D$ for large $R$. Include each occupied positive distance bin of $Z$ and its neighbors.

For multiple coordinates replace $b$ by $b+C_1+2$, take the union of the selected lists and sum the exceptional counts. $\square$

**Corollary 2.** Assume $R^{c'}\le r\le R^{O(1)}$ for fixed $c'>0$ and distinct abscissae within a row. Take the first and last $\lfloor m/\log(2r)\rfloor$ labels in horizontal order and the remaining middle. Except in $o(J)$ rows there are $\Omega(m^3/\log^2(2r))$ triples meeting all three parts whose three distance bins are on one common list of length $r^{o(1)}$. Indeed, by the lemma with $b=1$, at most $O(m^3 E^{-1})=o(m^3/\log^2(2r))$ triples contain an exceptional pair.

This controls most pair distances in most rows. It gives no such assertion for deviations from collinearity.
