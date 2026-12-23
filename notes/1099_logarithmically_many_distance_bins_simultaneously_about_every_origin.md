# 1099　任意事后原点只留下对数个距离档

2026-12-23 UTC · 手册第 2 问 · [固定原点](1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md#fixed) · [二分树旧版](369_uniform_control_of_distance_bins_about_every_origin.md#rank) · [English proof](#english)

<a id="main"></a>

## 1　统一的网

给定平面 $n$ 个标号 $P$，允许重合，非恒定仿射坐标 $x$，整数 $1\le K\le n$，$R=\max(2,n/K)$。给定 $c\in\mathbb R$，按 $x=c$ 及 $x-c$ 的符号与 $|x-c|$ 的二进档分组。

**定理。** 对任意 $0<\epsilon<1$，可取大小为 $O_\epsilon(R^{1+\epsilon})$ 的网，使对每个未命中凸集 $Q$ 和每个实数 $c$，除去少于 $K$ 个标号，$P\cap Q$ 落在至多
$$
                            O_\epsilon(\log(2R))                    \tag{1}
$$
个组内。$Q,c$ 可以在看到网后选取。等价的应用形式是，若所考察的一批标号无法在丢弃少于 $K$ 项后压缩到 (1) 那么多组，则含有它们的每个凸集都被命中。

**证明。** 将 $x$ 非降排序，打破并列。取 $b=\lceil R^{\epsilon/4}\rceil$，$h=\lceil\log_b(16R)\rceil=O_\epsilon(1)$。每节点均分成至多 $b$ 个连续孩子，至深度 $h$，单项先停。每叶至多 $\lceil n/b^h\rceil\le K/8$ 项，这里 $K<16(h+1)$ 时取全表即可。

每一内部节点都预存按孩子分界的全部非空后缀，并存全表。任意 $x>c$ 的后缀由至多 $h+1$ 个预存块和一个至多 $K/8$ 项的零头组成。在含有首项的路径上，每层只用一次该孩子右边全部兄弟的并。若路径以单项结束，也把这项计入零头。预存块总长至多 $(1+bh)n$。

对每个预存块取其中最小坐标 $s$，在块内 $x>s$ 的部分上按坐标 $x-s$ 用 1098 推论 3，门槛 $K'=\lfloor K/(8(h+1))\rfloor$，指数 $\epsilon/4$。不足门槛则整部分作为例外，不建网。每块的 $N/K'\le16(h+1)R$，由总长知费用至多
$$
             O_\epsilon(b R^{1+\epsilon/4})=O_\epsilon(R^{1+\epsilon}).
$$

给定未命中凸集及 $c$，在上述后缀分解的每个预存块里有 $s>c$。该块中 $x=s$ 的全部标号只用一档。一个 $x-s$ 档在加上 $s-c>0$ 后至多遇两个 $x-c$ 档。故正侧共用 $O_\epsilon(\log(2R))$ 档，例外至多 $K/8+(h+1)K'\le K/4$ 项。对负侧反射坐标另作一次。加上零组，得到 (1)。$\square$

<a id="consequence"></a>

## 2　多方向和分离例子

1. 取两正交坐标，分别以 $\lceil K/2\rceil$ 作门槛。未命中凸集内对任意中心，去掉不足 $K$ 项后，欧氏距离的非零值只有 $O_\epsilon(\log(2R))$ 个档。因为距离在两坐标差绝对值的较大者及其 $\sqrt2$ 倍之间。两绝对坐标差的正积及有定义的正商各至多 $O_\epsilon(\log^2(2R))$ 档。
2. 可同时允许预先固定的 $O(R^{\epsilon/2})$ 个投影方向，对每一方向用定理的 $\epsilon/2$ 版本。例外标号可以随方向而变。这里没有对任意事后方向作出保证。
3. 固定 $\epsilon$ 的改进在于适用门槛。旧证明 [369](369_uniform_control_of_distance_bins_about_every_origin.md#main) 的费用是 $(n/K)\exp(O(\sqrt{\log R}))$，留下 $\exp(O(\sqrt{\log R}))$ 个距离档。本证明把档数降到 (1)，费用中允许固定的小幂。对坐标量级完全不受限的输入，档号本身可以离得任意远。

若将许多不交的横坐标段各自选原点，(1) 逐段给出的总数还要乘段数。特别地，不能把这个结论直接当作 [1095 所需的内段条件](1095_linear_piercing_across_all_widths_for_pairs_away_from_both_ends.md#weak)。

<a id="english"></a>

## English proof

For each fixed affine coordinate, a net of size $O_\epsilon(R^{1+\epsilon})$ leaves all but fewer than $K$ labels in any missed convex set in $O_\epsilon(\log(2R))$ signed distance bins about every origin. The origin can be chosen afterwards.

Bisecting by rank would introduce a further logarithm. Instead use branching $b=\lceil R^{\epsilon/4}\rceil$ to depth $\lceil\log_b(16R)\rceil=O_\epsilon(1)$, storing every suffix of the child list at each node. The total length is at most $(1+bh)n$. The suffix $x>c$ is covered by a constant number of these blocks with at most $K/8$ labels left over. In each block with minimum $s$ use 1098 at threshold $\lfloor K/(8(h+1))\rfloor$ and exponent $\epsilon/4$ on $x>s$. The total cost is within budget. In a complete block of the suffix, $s>c$. Adding $s-c$ to a positive dyadic bin meets at most two bins. Keep $x=s$ separately. The exceptions cost at most $K/4$ per side. Reflect for the other side and add the zero group.

Two fixed orthogonal coordinates also control all radial distances about an arbitrary center, since distance differs from the larger coordinate distance by at most a factor of $\sqrt2$. Different origins in many disjoint pieces would still cost the number of pieces in this count.
