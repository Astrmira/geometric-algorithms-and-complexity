# 462　直接换面和侧向换面都能同时定位到两张三角形的真边

2026-12-18 · [English proof](#english) · [两条出口线](461_two_exit_lines_localize_a_single_arrangement_face.md#main) · [全部通道](268_cuttings_from_the_channels_met_by_input_edges.md#result) · [先前的代数分割](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main)

<a id="main"></a>

## 1　给每张切片单独选直线

取 [415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) 的一般位置三维三角形表、共同竖直方向和开通道换面费用 $w_{e,jk}=p\,\mathbb E X_{e,jk}(R)$，$p=r/n$。在每条原边 $e$ 的竖直切片 $P_e$ 中任选至多 $D$ 条测试直线，$D\ge1$。分出的开室只用来记账。凡有正权的换面点 $v$，两条定义截段 $a_j,a_k$ 的端点都取在**原来的真实三角形边**上，不按通道、视线、外框或 $e$ 裁短。测试线可取为避开截段端点及真交点的一般位置。

称一次换面在本切片内就近，如果 $v$ 所在的开室同时含 $a_j$ 的一个真端点和 $a_k$ 的一个真端点。记 $P$ 为在至少一张切片内有就近换面的无序对 $\{j,k\}$ 的任一超集。

**定理 1。** 不就近的全部换面合计满足
$$
       \sum_{(e,j,k)\ \text{不就近}} w_{e,jk}
                  =O\big(r^2\mathcal A(\min\{D,r\})\big).            \tag{1}
$$
故 [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 给出
$$
 \boxed{\tau(S,r)=O\left(mp^3+r^2\mathcal A(\min\{D,r\})
                    +\sum_{\{j,k\}\in P}w_{jk}\right)},\qquad
                          w_{jk}=\sum_e w_{e,jk}.                   \tag{2}
$$
在 $r=n$ 时可要求零冲突。把样本费用完全换成 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的实际普通横穿次数，(1) 在 $r=n$ 也成立。可以同时要求就近且通过 [415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main) 的至多 $D$ 次支撑测试，剔除的权重仍满足 (1)。

<a id="slit"></a>

## 2　去掉开缝制造的端点

固定 $e$ 和样本，按 [184 第 3 节](184_harmonic_single_faces_and_all_visible_edges.md#slit) 在别的截段与 $e$ 相交处开极小缺口，得到一张参考面。换面处的指定角在这张面的闭包中。这对直接和侧向换面都成立，因为每处都来自开内部遇 $e$ 的同一个凸通道。对 190 的顺序墙，先撤掉更早的墙和外框，仍可在相应的面内回到 $e$。每个点在同一切片上只数常数次。

**开缝要另加两条测试线。** 在 $P_e$ 内沿 $e$ 的支撑直线取一条极窄开带，含全部新端点而闭包不遇任何要计的真交点。先按原截段的有限个真横穿选择带宽，再取缺口。一般位置保证别的两条截段的交点不在 $e$ 的支撑直线上。加入开带两条边界，需要时微动，保持上述严格分离。

假如 $v$ 所在的原测试开室不含定义段 $a_j$ 的任何原端点。开缝后包含 $v$ 的那一段，两端或为原端点或为新端点。从 $v$ 走向原端点一定横穿某条原测试线，走向新端点一定横穿开带的一条边界。因此每个不就近的位置至少给出 [461](461_two_exit_lines_localize_a_single_arrangement_face.md#main) 的一个可检出位置。没有把与 $e$ 的交点误算成真实原边上的端点。

有 $s$ 个别的样本标签时，段数至多 $2s$。所得上界为 $O(s\mathcal A(\min\{D+2,2s\}))$。若 $D\le r$ 直接取期望。其余情形在 $s\le4r$ 上直接估计，在 $s>4r$ 上用 $O(s^2)$ 和二项上尾，期望仍为 $O(r\mathcal A(r))$。对至多 $3n$ 条边求和再乘 $p$ 即得 (1)。附加支撑测试的部分用 415 式 (1) 取并。$\square$

<a id="planes"></a>

## 3　空间中可以只查原边

若测试线来自共同的 $D$ 张一般位置平面，将每条原边穿过的三维开室记在一份表上。**两张三角形只有原边开室表有交，才可能有就近换面。** 还可要求同一室遇到真实交段。确实，同一切片开室完全落在同一个三维开室，按第 1 节应用即可。对每个三维开室 $C$，记遇到它的不同原边数为 $b_C$，令 $b=\max_C b_C$。可用一份与 $r$、样本和原边先后无关的名单，满足
$$
               |P|\le\sum_C\binom{b_C}2
                         \le \tfrac32 n(D+1)b .                   \tag{3}
$$
一条原边至多经过 $D+1$ 个开室。只求名单时可以在每个室把同标签对去掉，再按无序对去重。

这把 389 中只查直接换面所用的分割思想扩展到整张参考面，在平面测试下没有弦包络因子，也没有按每次切断计费。389 用的是一般代数曲面，可以调用对直线的多项式分割定理。本篇没有断言 $D$ 张平面能取得同样的 $b=O(n/D^2)$。事实上，把许多边放在同一平面内并使其支撑两两在边内相交，每个交点都需两条边同室或正好在测试平面上。对一般位置的测试若不经过交点，(3) 强制 $b=\Omega(n/(D+1))$。这个共面例只说明直接取平面分割的困难。

<a id="english"></a>

## English proof

Use the notation of [415](415_plane_section_tests_and_fractional_separation_of_spatial_folds.md#main), with $p=r/n$. In each vertical plane $P_e$ choose independently up to $D$ generic test lines. A switch of $a_j,a_k$ at $v$ is local if the open chamber of $v$ contains an endpoint of each **original** section segment, before slitting or clipping. Both direct and lateral switches are counted. Then
$$
     \sum_{\text{nonlocal }(e,j,k)} p\,\mathbb E X_{e,jk}(R)
          =O\big(r^2\mathcal A(\min\{D,r\})\big).
$$
Consequently the bound of [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) is
$$
          O\left(mp^3+r^2\mathcal A(\min\{D,r\})
                            +\sum_{\{j,k\}\in P}w_{jk}\right)
$$
for every list $P$ containing the pairs admitting a local switch. At $r=n$ this gives a conflict-free subdivision. The nonlocal estimate also holds for the static ordinary crossings of [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result). One can simultaneously impose the support tests of 415 by adding their exceptional weights.

Fix $e$ and a sample. Slit at the crossings with $e$ as in [184](184_harmonic_single_faces_and_all_visible_edges.md#slit). All relevant sectors are accessible on the reference face since their convex channels meet $e$. In the static version one can remove earlier walls and the frame to recover a path to $e$. Multiplicity is bounded. Before slitting, put a thin open strip around the line of $e$ avoiding every true crossing of the other segments even in its closure. Make the slits so small that all artificial endpoints belong to the strip. Add its two boundary lines to the tests.

If a defining segment has neither original endpoint in the chamber of $v$, moving from $v$ to either endpoint of the piece containing it crosses a test line. Original endpoints are separated by the given tests, artificial endpoints by strip boundaries. For $s$ other sampled labels, [461](461_two_exit_lines_localize_a_single_arrangement_face.md#main) now gives $O(s\mathcal A(\min\{D+2,2s\}))$ such occurrences. Take expectations. For $D>r$ use the quadratic bound on $s>4r$ with the binomial tail. Summing over the edges and multiplying by $p$ proves the estimate.

If the tests are traces of $D$ common planes, list all label pairs with original edges meeting a common open chamber, optionally also requiring their true intersection to meet that chamber. For $b_C$ edges in chamber $C$ and $b=\max b_C$, the list has size at most
$$
               \sum_C\binom{b_C}2\le \tfrac32 n(D+1)b
$$
since each edge visits at most $D+1$ chambers. This list works for all samples and orders. The bound has no chord term. It gives no general $O(n/D^2)$ bound on $b$ comparable to polynomial partitioning in [389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main). For instance, coplanar segments with all pairwise crossings in their interiors force $b=\Omega(n/(D+1))$ for generic tests avoiding these crossings.
