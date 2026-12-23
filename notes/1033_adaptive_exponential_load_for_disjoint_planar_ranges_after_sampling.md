# 1033　先看样本再选互不相交的平面范围，全部漏检质量仍有指数尾

2026-12-23 UTC · [互不相交的迹](1032_linear_vc_dimension_for_disjoint_planar_convex_unions_and_unlabelled_traces.md#main) · [English proof](#english)

<a id="main"></a>

## 1　对每份样本取最坏的分组

有限平面点表 $P$，点 $i$ 以概率 $q_i\in[0,1]$ 独立入样，记样本为 $R$。$Q=\sum_i q_i$。底层凸范围族 VC 维至多 $v\ge1$。也可直接取 1032 的抽象迹族，选出的迹必须凸包两两不交。写
$$
              z(A)=\sum_{i\in A}q_i,\qquad
              x(A)=(z(A)-16|R\cap A|)_+ .
$$
所有允许的迹在抽样以前给定。对 $u\ge1$，令 $K_u$ 为 $x(A)\ge vu$ 的迹中可同时选出凸包互不相交的最大个数。

**定理 1。** 存在绝对常数 $C,c>0$，有
$$
       \mathbb E K_u\le C(Q/v)e^{-cu},\qquad
       \boxed{\displaystyle \mathbb E
             \max_{\mathcal H}\sum_{A\in\mathcal H}
                     x(A)\exp(c x(A)/v)\le C Q.}                  \tag{1}
$$
极大值取遍数目不限、凸包互不相交的迹族 $\mathcal H$。特别地，所有空范围可直接用 $z$ 代替 $x$。不要求各区域在删样时能被认出，也不要求样本中有点决定它们的边界。

## 2　一次取并处理很多重范围

取独立同分布的另一表 $R'$。若 $K_u\ge k$，依 $R$ 选 $k$ 只合格范围，令其并为 $A$。于是
$$
             z(A)\ge kvu,\qquad |R\cap A|\le z(A)/16.
$$
当 $u$ 大于绝对常数时，给定 $R$，以至少 $1/2$ 的条件概率有 $|R'\cap A|\ge z(A)/2$。此时 $T=R\cup R'$ 内至少有 $kvu/2$ 个点在 $A$，其中属于 $R$ 的至多八分之一。

给定 $T$，其中各点是否入 $R$ 相互独立，入样概率 $1/(2-q_i)\ge1/2$。因此固定一份 $T$ 上有至少 $kvu/2$ 个点的迹，要观测到这个比例，概率至多 $e^{-c_0 kvu}$。按 1032，在 $T$ 上全部候选并的迹数至多
$\exp(C_0kv\log(2+|T|/(kv)))$。原来不相交的凸包在限制后仍分离，空块可删。令 $h=kv$，使用
$$
 \log(2+|T|/h)\le\log(2+Q/h)+|T|/(h+Q),\qquad
 \mathbb E e^{s|T|}\le\exp(2Q(e^s-1)).
$$
取 $s=C_0h/(h+Q)$，第二式右端为 $\exp(O(h))$ 的上界。并合后有
$$
       \Pr(K_u\ge k)
          \le 2\exp\left(C_1kv\log(2+Q/(kv))-c_0kvu\right).         \tag{2}
$$

## 3　小于一的期望也不补常数

可设 $Q>0$，置 $\delta=c_0/(4C_1)$。对
$k\ge (Q/v)e^{-\delta u}$
且 $u$ 足够大，(2) 至多 $2e^{-c_0kvu/2}$。余下正整数个数至多 $(Q/v)e^{-\delta u}$。若 $Q<vu$ 则 $K_u=0$。否则 $Q/v\ge u$，所以几何尾之和也被 $C(Q/v)e^{-c_2u}$ 控制。有界的 $u\ge1$ 用 $K_u\le Q/(vu)$。这证明第一式。

任意一份分组中，$x<v$ 的项由 $\sum z\le Q$ 支付。对 $jv\le x<(j+1)v$ 的项，逐份以 $K_j$ 为个数上界。取 (1) 第二式中的指数率小于第一式中指数率的一半，累加得到第二式。$\square$

<a id="variants"></a>

## 4　有许多边的范围

[594 定理 1](594_exponential_occupancy_of_adaptive_sample_empty_planar_cells.md#main) 已处理等概率下空多边形的同时估计。对上述非等概率且允许有少量命中的情形，也能同时按各自边数归一化。

平面开凸 $h$ 边形可从内部用至多 $h-2$ 只开三角形读取给定有限点表上的迹。先略向内缩、微扰各角，保留严格内部点并排除外部和边界点，使全部对角线避开点表，再作扇形剖分。由 1032 其 VC 维为 $O(h)$。故 (1) 可逐个复杂度档使用。若同一张输入表上同时允许各种复杂度，逐档都付 $C Q$ 不能直接相加。

事实上，对成对不交的开凸多边形 $D$，按各自边数 $h_D$，有
$$
          \mathbb E\sup\sum_D x(D)
                        e^{c x(D)/(h_D-2)}=O(Q).                  \tag{3a}
$$
逐只作上述开三角形分割。对应的非负偏差之和至少为 $x(D)$。对凸增函数 $t\mapsto t e^{ct}$ 用 Jensen 不等式，(3a) 的每个加数至多对应各只三角形的 $x e^{cx}$ 之和。全部三角形开部两两不交，故只用一次 (1) 即得。

另一个可相加的形式为，对任意成对不交的空开凸多边形 $D$，令 $h_D$ 是其边数。有绝对常数 $A$ 使
$$
           \mathbb E\sup\sum_{D:\ z(D)>A h_D^2} z(D)^2=O(Q).      \tag{3}
$$
事实上 $H\le h_D<2H$ 内取 $v=C_2H$。对 $z>A H^2$ 有
$z^2\le C H \exp(-c_3 H)\,z\exp(c z/v)$，
常数 $c_3>0$。逐档使用 (1)，再对二进 $H$ 相加。这个结论的每一项都按该多边形自身的边数读取，外部还可以有任意多只小负担多边形。

<a id="english"></a>

## English proof

Sample planar data independently with probabilities $q_i$ of total $Q$. Give a range its expected count minus sixteen times its observed count, truncated at zero. For any convex-hull-disjoint collection with $k$ deficits at least $vu$, the union has expected count at least $kvu$ and observed count at most one sixteenth of its expectation. Select the witnesses before an independent second sample. For large $u$ this sample sees at least half the expectation with conditional probability at least one half.

In the union of the samples, each point independently belongs to the first with probability at least one half. The witness trace has at least $kvu/2$ points but at most one eighth in the first sample. Combine the exponential tail with the count of Note 1032. The exponential moment of the union size gives (2). Sum it starting at $(Q/v)e^{-\delta u}$, using the deterministic zero bound if $Q<vu$. This proves the first part of (1). For any adaptive collection use $\sum z\le Q$ below $v$ and the simultaneous counts in integer multiples of $v$ above it.

Open convex polygons with at most $h$ sides have VC dimension $O(h)$ by shrinking and triangulating on the finite test set. The sum of triangle deficits on such a triangulation dominates the polygon deficit. Jensen's inequality for the convex function $t e^{ct}$ gives (3a) with one application of (1) to the triangles. In a dyadic bin $H\le h<2H$, deficits of empty polygons above $A H^2$ allow the second power to be paid with factor $O(H e^{-c_3H})$ against the exponential moment. Sum over bins to get (3).
