# 854　按段数建树，按真实宽度读回，附加项只含宽度对数的四次方

2026-12-19 · [English proof](#english) · [极值](802_pricing_a_rectangle_from_both_extremes_near_one_end.md#main) · [短段](803_peeling_two_nearby_extremes_or_separating_them_by_a_balanced_split.md#bins) · [归还](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#cost) · [原柱](851_opening_a_blue_contact_between_two_original_stops.md#wall) · [两角](852_both_endpoint_records_on_either_outer_wall_of_a_stack.md#opposite)

<a id="main"></a>

## 1　一个求和规则

给对象 $u$ 非空表 $H_u$，表项 $D$ 有整数宽度 $d_D\ge1$。按 $j\ge0$ 分档，假设 $|H_u|\le C 2^j$，第 $j$ 档对象不超过 $C 2^{-j}M$ 个，每项在每档中出现至多 $C$ 次。则
$$
     \sum_u\left(1+\log\sum_{D\in H_u}d_D\right)^3
       \le C'\left(M+\sum_D(1+\log d_D)^4\right).               \tag{1}
$$

确实，设 $s_D=1+\log_2 d_D$，每个对数加一至多为常数乘 $1+j+\max_{H_u}s_D$。只用 $(1+j)^3$ 的部分可求和。最大项若超过 $1+j$，将其三次方交给一个取到最大者。固定 $D$ 只在 $j<s_D$ 的档内收取，每档至多 $C$ 次，得 (1)。也可令 $M$ 和各表随机，在每档的对象数只有期望控制时对右侧取期望。

同样，若每对象在该档另有有界数目的非负记录价，逐档总指数矩期望 $O(M_0)$，且该档期望对象数 $O(2^{-j}M_0)$，则全部记录价的三次方和期望 $O(M_0)$。取六次方和再用柯西不等式即可。组内非负费用总和受一份记录价控制时，先在组内用三次方或六次方的超可加性。

<a id="extremes"></a>

## 2　有共同带的列串

按 851 取长段，将若干段横向接成一串 $X$，有共同一行。以段为列，沿用 802 的最大公共区间 $[s_X,t_X]$，指定两只取到极值的段 $i,j$。在一头取包含两者的连续短段 $H_X$，记 $d(H_X)=\sum_{D\in H_X}d_D$。存在段价 $J_D$，满足
$$
 \begin{aligned}
     x_X+\omega(V_X)&\le C(J_i+J_j+1+\log d(H_X)),\\
     \mathbb E\sum_D e^{cJ_D}&=O(N).
 \end{aligned}                                                     \tag{2}
$$
可将段两面墙的全部端价计入 $J_D$。

**证明。** 若 $i=j$，从该段一面组墙用 852 式 (1) 的 $b=0$，墙可在 $X$ 内部。若不同，从 $i$ 在 $s_X$ 上的原记录沿公共蓝端读向 $j$。在 $j$ 朝 $i$ 的外侧，若 $t_X$ 是原端，取紧贴的 $j$ 内原列。若由 851 的横切产生，取此侧紧邻的另一段内那条原列。按 851 引理 1，它的端正是 $t_X$，且包含所用公共区间。这条原列仍在 $H_X$ 内。用 806 的宽度读法，取 $H$ 为这道组墙，从 $i$ 所用记录出发至多经过 $d(H_X)$ 条原列。得到 $x_X\le x_H$ 的所需界。两个见证均可在 $X$ 内或紧邻使用。由 710 得图权。原记录重数与 852 式 (1) 给出指数和。$\square$

<a id="return"></a>

## 3　叶子现在是一段

若每段在若干列串中只用常数次，仍按 803 的取极值或对半构树，所有节点的
$$
                      (1+x_X+\omega(V_X)+J_i+J_j)^3
$$
总和期望为
$$
            O\left(N+\mathbb E\sum_{b\in B}(1+\log |b|)^4\right). \tag{3}
$$
因为 803 引理 1 按段数直接给出 (1) 的三项条件，两个极值都在计数短段内。用 (2)、第 1 节及 851 式 (1) 即得。

故 804 的公共带下部和带接口的拆并可以原样执行到各自的 $V_D$，初始外来图的费用仍另计。具体地，沿组间墙红拆，每次改一端。需要外侧紧邻段作证时，取它在共墙上的原记录，新切处由 851 在该墙换岸即可，整排覆盖沿用 641。子图及过渡闭层的实际接触由母图和孩子最大公共区间的原边费控制，如 804 第 3 节。每个节点参与有界次。于是 (3) 也控制这些步骤的闭凸父体的立方和。这里不要求对 $\log d(H_X)$ 的附加项求指数矩。

<a id="english"></a>

## English proof

Suppose each object $u$ has a nonempty list $H_u$ of items with positive integer widths $d_D$. At scale $j$ let list lengths be at most $C2^j$, object count at most $C2^{-j}M$ and item multiplicity at most $C$. The sum of $(1+\log\sum_{H_u}d_D)^3$ is $O(M+\sum_D(1+\log d_D)^4)$. Indeed put $s_D=1+\log_2 d_D$. The logarithm plus one is $O(1+j+\max_{H_u}s_D)$. Sum the scale term by the count bound. If the maximum exceeds $1+j$, charge its cube to one attaining item, used a bounded number of times at each of fewer than $s_D$ scales. Expected counts suffice for the expected bound. For other record prices with expected exponential sum $O(M_0)$ per scale and expected count $O(2^{-j}M_0)$, sum cubes by Cauchy–Schwarz with the sixth moments. For a group of nonnegative shares use the corresponding power of its total.

On a string $X$ of long pieces with a common row use the maximal common interval $[s_X,t_X]$ of 802. Let $i,j$ attain its ends and let an end portion $H_X$ contain both. Write $d(H_X)=\sum_{D\in H_X}d_D$. Then
$$
   x_X+\omega(V_X)\le C(1+J_i+J_j+\log d(H_X)),
                      \qquad \mathbb E\sum_D e^{cJ_D}=O(N).
$$

If $i=j$ use (1) of 852 at $b=0$ on either outer wall of this piece, which may be internal to $X$. Otherwise start at an original record for $s_X$ at $i$ and read toward $j$. On the side of $j$ facing $i$, use the outermost original column of $j$ if $t_X$ is old. If new, the adjacent column toward $i$ has that original end by 851 and contains the entire common interval. It is still in $H_X$. Apply the width read of 806 at this wall with at most $d(H_X)$ original columns. It bounds $x_X$ by the split charge there. Use 710 for the graph and include all corner prices in $J_D$, with bounded reuse by 851 and 852.

For a collection using each piece a bounded number of times construct the trees of 803 in piece units. Its first lemma gives all three list conditions for the counted end portions. The two extremes lie in those portions. Thus the expected sum of $(1+x_X+\omega(V_X)+J_i+J_j)^3$ over nodes is $O(N+\mathbb E\sum_{b\in B}(1+\log |b|)^4)$ by (1) of 851.

Apply the common-band descent of 804 to the graphs $V_D$, including its interface version with the initial graph charged separately. Split on group walls and change one end at a time. For an adjacent witness use the common wall record, switching banks by 851 for a new end and using 641 for the covering run. Child and transition contacts are controlled by the old graph and the edge charge on the child's maximal common interval. Each node is used a bounded number of times. The same estimate therefore controls the closed convex parent cubes. No exponential bound on the new log width term is required.
