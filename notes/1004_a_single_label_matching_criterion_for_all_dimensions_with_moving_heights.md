# 1004　任意维的变高单形，只用单角名字和单标签分数匹配

2026-12-23 UTC · [逐面可行域](994_recovering_each_facet_separately_even_when_its_projection_collapses.md#main) · [重心](993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md#boundary) · [平均匹配](1003_a_matching_test_for_single_hits_with_nonuniform_vertex_budgets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　大表不必把一个面交给小表

用 994 的一般位置、大小样本、$d\ge3$、$p=r/n$、$N_d=r^{d-1}+mp^d$。大表是任意一组开部不交、避开 $R$ 的满维单形。每次取其一个面 $F$，用 994 的 $d$ 个上端 $(x_j,u_j)$ 及真实高度 $z_j$，满足该篇的凸包条件。允许上端就是原顶点。下述试验在给定小表以后进行。

列出名字集 $V$，每个名字给一个空间上端。方向可按固定的有限种试验分别处理。给出一批允许的 $d$ 元名字组，可以直接用全部组。对每组、每个允许方向，用小表真面 $R'$ 依 994 取固定名单及参数多面体的全部极点名单。名单与 $R'$ 相交则删去。也可直接使用 994 的开动名单 $J(z)$，列所有满足 $J(z)\cap R'=\varnothing$ 的高度，**只保留不同的标签集**。后一种表有限，且不需要保住任何定义极点的附加支撑。

每份名单 $C$ 作一条超边，入射于所用的上端名字。允许相同的名字组有任意多条超边，也允许先给出只依赖小资料的其他有限候选清单。对每个 $i\in T$，只取 $C\cap T=\{i\}$ 的超边，在该批中做容量 $b_v$ 的分数匹配，值记 $\nu_i(T,b)$。$T$ 取 1003 的试验率，$q_i=\Pr(i\in R\mid\mathcal S)$。条件 (1) 为
$$
          \mathbb E_T\sum_{i\in T}\nu_i(T,b)
                         \le D\sum_{v\in V} b_v
                 \quad\text{对每档和每个 }b\ge0 .                 \tag{1}
$$
$D\ge1$ 为常数。这里只对一份名单中看到**一个**标签的候选做检验。匹配之间不共用容量约束。

<a id="result"></a>

## 2　充分条件

大面找回成功指该面的所有上端在 $V$ 中且它们的组是允许组。用极点表时，还要求 994 所指定至多 $d$ 张额外真面同时保留，以找回一份至少覆盖该面横穿权 $1/(d+2)$ 的名单。用所有高度时，不用额外保留，固定名单和真实高度动名单中有一份至少覆盖一半。两种方式的名单均避开大表 $R$。

设给定大表，每次面出现都以至少 $\delta>0$ 的概率成功。对固定的大小表，给成功出现指派所找回的名字，记每个单名被用次数为 $h_v$。同面在不同单形中按出现次数计。若 $K$ 是单名期望个数，则

**定理 1。** 条件 (1) 下，大单形开冲突的 $\mu$ 权满足
$$
 \boxed{\displaystyle
  \mathbb E\sum_\sigma(1+w(\sigma))^d
    \le C_d\left[r(1+\log r)^{d-1}+
     \frac{D^d}{\delta}
       \left(K+\mathbb E\sum_v h_v\log^d(2+h_v)\right)\right].}       \tag{2}
$$
若预先给每个名字正容量 $w_v$，括号内也可换成
$\mathbb E\sum_v(w_v+h_v\log^d(2+h_v/w_v))$。
若覆盖面上横穿时还需另计 $O_d(1)$ 个例外，同一结论成立。

**证明。** 在 1003 的分数覆盖证明中改成 $\sum_{v\in e}x_{vi}\ge1$。将阈值改成 $1/d$，得每个顶点的期望颜色表长至多 $dD$。1002 的留一位等式不变。若一条边完全避开 $R_*$，每个标签在某一个端点至少出现于 $k/d$ 批。把名单频率门槛取为 $1/d$，坏批限制为少于 $k/(2d)$。将单批坏阈值取成足够大的 $d$ 相关常数乘 $kD$，二项尾和实际权的割线证明给每个名字 $U_v$，有条件指数矩的统一上界。对避开 $R$ 的边，自动避开 $R_*$，故以 $k$ 为足够大常数乘端点价格之和，就有一次所有端点均好的内部选择。由此得
$$
           C_e\cap R=\varnothing\quad\Longrightarrow\quad
             w(C_e)\le C_d D\sum_{v\in e}U_v                       \tag{3}
$$
同时对所有候选成立。重复上端只算一次亦可。

每次面出现用成功指示乘横穿权的 $d$ 次方，先给定大表取期望，再按 (3) 求和，得到常数乘 $D^d\mathbb E\sum_v h_v U_v^d$。常数一也可按名字付。1001 第 3 节的比较给两种括号。最后用 993 从开冲突转到各面及重心，得到 (2)。$\square$

若 $\delta$ 有正常数下界、括号为 $O_d(N_d)$，其余区域已付清，则按 994 第 4 节局部切割达到手册原阶。即使给定一组名字后仍有许多允许高度，结论也不出现其名单数。代价转移到 (1)，把所有高度都留下未必有利。

<a id="obstruction"></a>

## 3　一组角不能任意接受所有的高度

三维取三列在 $(0,0),(1,0),(0,1)$，上端等高十。让前两个下端高度独立变化，第三个固定为零。选 $M\ge2$ 个不同的 $t_j\in(0,1)$，取
$$
             z^{(j)}=(t_j,(1-t_j)^2,0).
$$
正向量 $a_j=(2(1-t_j),1)$ 在这条曲线上线性取值的唯一最小点为 $t_j$。把 $a_j$ 归一成和为 $1/2$ 的前两项，添第三项 $1/2$，得相对内点 $\lambda_j$。于是
$$
         \lambda_j\cdot z^{(j)}<b_j<
              \min_{k\ne j}\lambda_j\cdot z^{(k)}
$$
可同时成立。以 $\lambda_j$ 的投影为中心，在常高度 $b_j$ 上放很小的三角形 $T_j$。在整个小投影内保留上式对应的严格比较，另取充分小的一般扰动，投影之间可不交。取 $R'=\varnothing$，真实动名单 $J(z^{(j)})$ 正好是 $\{j\}$。三个名字都给单位容量，检验的左侧为 $\mathbb E|T|$，所有 $q_i$ 一致且为正常数时第一档就为 $\Omega(M)$。

在这份例子中只用盒的极点就没有这个问题，空 $R'$ 的参数多面体只有常数个极点。这个例子说明 (1) 的确约束了高度选择，不是手册上界的反例。原题还需找到同时满足恢复、负载和单标签匹配的几何表。

<a id="english"></a>

## English proof

Use one name per upper endpoint. For any allowed tuple form the fixed and extreme lists of Note 994 in the small data, or use all distinct moving lists feasible for those data. Treat each list as a hyperedge on its endpoint names. For every color in an independent dyadic test sample take a fractional matching of lists meeting that sample only in this color. Assume the expected sum is bounded by a constant times total vertex capacity for every choice of capacities.

Linear programming duality gives fractional covers, as in Note 1003. Round at $1/d$. In Note 1002 keep a label at a vertex if at least a fraction $1/d$ of the batches put it there. Require fewer than $1/(2d)$ bad batches at that vertex, enlarging the single-batch threshold by a dimension-dependent factor. Every label of an empty hyperedge has a vertex listing it in at least a fraction $1/d$ of the batches. The same exponential estimates prove (3). Charge successful facet recoveries and then the actual vertex multiplicities as in Note 1001. Note 993 pays the centroid contribution. This proves (2) without counting candidate tuples or feasible heights.

The matching test can fail even for one tuple if all feasible heights are retained. For the strictly convex decreasing curve in Section 3 a positive normal exposes each selected point as a strict minimum. Tiny triangles over the corresponding barycentric positions at intermediate heights give all singleton lists, robustly under perturbation. With empty small real data the extreme-point method instead needs only the box vertices. This exhibits a limitation of the larger list family, not a lower bound for cuttings.
