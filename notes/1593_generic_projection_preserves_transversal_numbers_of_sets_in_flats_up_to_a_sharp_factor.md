# 1593　同时投影的显式取法、不同原像的法空间直和与锐因子

2026-12-25 UTC · 手册第 2 问 · [已有的投影引理](265_projecting_flat_queries_and_quadratic_moments.md#main) · [不同仿射空间上的重子表](1393_one_net_for_queries_supported_on_different_flats_in_an_arbitrary_real_vector_space.md#main) · [非负损失](1520_a_rectangle_bound_for_nonnegative_affine_losses_and_a_sharp_profile_gap.md#main) · [English proof](#english)

<a id="main"></a>
## 1　第 265 篇的加强

第 265 篇引理 2、推论 3 已证明下述整数刺穿数的投影界。本篇处理同一原像对应多个平坦子空间时的法空间总和，说明因子的锐性和分数版本，并给出能在多张表上共用的显式矩阵。若输入空间族的系数落在固定可数子域中，一个超越该域的实数就足够。对一份给定的 $m$ 个空间，也可在 $m^{O_d(1)}$ 的非负整数范围中选矩阵元素。

给有限个至多 $k$ 维仿射空间，环境维数任意。集合族 $\mathcal F$ 的每个集合各自落在其中一个仿射空间内，允许集合族无限。写 $\tau$ 表示刺穿数。对任意 $d>k$，一般线性投影 $\pi$ 到 $d$ 维满足
$$
           \tau(\pi\mathcal F)\le\tau(\mathcal F)
                   \le\left\lfloor\frac{d}{d-k}\right\rfloor\tau(\pi\mathcal F).
$$
同一个投影对所有这样的集合族同时有效。分数刺穿数也一样。该因子不能减小。特别地，只需降到 $k+1$ 维，代价至多 $k+1$ 倍。降到 $2k+1$ 维时恢复第 1393 篇用过的无损结论。

## 2　为什么成立

同一投影点在不同仿射空间内可能有不同原像。让投影矩阵任意微动，公共投影点和原像都可随之光滑移动。用各投影空间的法向量消去原像的微分，得到一条规则。法向量的任意线性关系，在按原像的任意一个坐标逐项乘过以后，仍然是线性关系。选一个能分开所有不同原像的线性函数，就能用普通插值把同一条关系拆成每个原像上的独立关系。每个不同原像至少占 $d-k$ 维法空间。

一般投影的重数界有经典背景，见 [Mather 的结果及 Beheshti–Eisenbud 的讨论](https://arxiv.org/abs/0806.1928)。以下为有限仿射空间族给出初等证明，保留不同原像实际占用的法空间维数，不要求这些仿射空间互不相交。

<a id="english"></a>
# Explicit projections and grouped normal spaces for transversal numbers

**Abstract.** Suppose every set in a family lies in one of finitely many flats of dimension at most $k$. The projection bound of [Note 265](265_projecting_flat_queries_and_quadratic_moments.md#english) in dimension $d>k$ preserves its transversal number within a sharp factor of $\lfloor d/(d-k)\rfloor$. We show that the normal spaces grouped by distinct lifts form a direct sum. We also prove sharpness and give a finite grid of projection coefficients and a single explicit projection over a prescribed field.

## 1. A bound on the lifts of a point

Let $F_i=a_i+U_i$, $1\le i\le m$, be affine flats in $\mathbb R^n$, with $\dim U_i\le k<d$. A generic matrix below means any real matrix outside a proper algebraic subset of $\mathbb R^{d\times n}$. The exceptional set may depend on the given flats. If the ambient space is an arbitrary real vector space, first restrict to the finite-dimensional span of these flats.

**Theorem 1.** A generic matrix $P$ is injective on every $F_i$. Fix any $z\in\mathbb R^d$ and write $x_i$ for the unique preimage of $z$ in $F_i$ whenever it exists. For each distinct such $x$ put
$$
             W_x=\sum_{i:x_i=x}(P U_i)^\perp .
$$
Then the sum of the $W_x$ is direct. In particular,
$$
      \sum_x \dim W_x\le d,\qquad
      |\{x\in\textstyle\bigcup_i F_i:Px=z\}|
                     \le \left\lfloor\frac d{d-k}\right\rfloor .    \tag{1}
$$

For context, bounds on the number of distinct points in fibers of generic projections of smooth varieties go back to Mather, as discussed in [Beheshti and Eisenbud, Fibers of Generic Projections](https://arxiv.org/abs/0806.1928). The rank continuation below follows [Note 265, Lemma 2](265_projecting_flat_queries_and_quadratic_moments.md#transfer). We keep all normals belonging to each common lift, and use interpolation to separate the resulting spaces.

**Proof.** Injectivity on each direction space follows from nonvanishing minors. For each nonempty index set $I$ consider the linear system, with common unknown $z$ and separate unknowns $u_i$ in fixed bases of $U_i$,
$$
                    z-Pu_i=Pa_i,\qquad i\in I .                    \tag{2}
$$
Require maximal rank separately for its coefficient and augmented matrices as $P$ varies. These are finitely many nonempty Zariski open conditions, so their intersection is nonempty and open. Here and below $u_i$ denotes the vector in $U_i$ specified by its unknown coordinates.

Fix such a $P$ and any solution of (2). The solution extends differentiably to all nearby matrices. Indeed the ranks agree and are locally constant. Keep the free variables at their present values and solve on a fixed invertible pivot minor. The remaining equations hold by consistency and the rank condition. This observation works for every solution including those in a positive-dimensional solution space.

Take $I$ to contain all indices for the given $z$ with $z\in PF_i$. Vary $P$ with arbitrary velocity $H$. Differentiating (2) gives
$$
                         \dot z=H x_i+P\dot u_i .
$$
If $w_i\in (P U_i)^\perp$ and $\sum_{i\in I}w_i=0$, take inner products and sum to get $\sum_i w_i^\top Hx_i=0$. Since $H$ is arbitrary,
$$
           \sum_i w_i x_i^\top=0,\qquad
           \sum_i \lambda(x_i)w_i=0
                    \quad\text{for every linear form }\lambda.     \tag{3}
$$
The vectors $\lambda(x_i)w_i$ are still normal vectors, so the implication can be repeated. It holds with any polynomial in $\lambda(x_i)$ as the multiplier. Choose $\lambda$ separating all distinct lifts. By interpolation $\sum_{i:x_i=x} w_i=0$ for each lift $x$. This is precisely directness of the stated sum, and each summand has dimension at least $d-k$. $\square$

## 2. Transversals

Let $\mathcal F$ be any family of nonempty sets each contained in one of the flats. Write $\tau$ for its minimum number of piercing points and $\tau^*$ for the infimum total weight of finite weighted point sets supplying weight at least one to each member. The inequalities hold also with infinite values.

**Corollary 2.** With $h=\lfloor d/(d-k)\rfloor$ we have, simultaneously for all such $\mathcal F$,
$$
 \begin{aligned}
     \tau(P\mathcal F)&\le\tau(\mathcal F)\le h\,\tau(P\mathcal F),\\
     \tau^*(P\mathcal F)&\le\tau^*(\mathcal F)\le h\,\tau^*(P\mathcal F).
 \end{aligned}                                                     \tag{4}
$$
Projecting a transversal gives the first inequalities. In the reverse direction replace each piercing point of the projected family by all its lifts in the union of the flats, keeping its weight at each. A projected set containing the point has an original member containing at least one such lift. Equation (1) bounds the cost. The same argument applies to any prescribed individual demands on the indexed sets.

The factor is sharp. Take $h$ disjoint affine $k$-flats with independent direction spaces in a sufficiently large space, for instance translates of separate coordinate blocks by separate new basis vectors. Their images generically have independent normal spaces of total dimension $h(d-k)\le d$, as the images of the blocks can be chosen independently. The combined affine normal equations are then solvable for any translations. One point pierces all images, while $h$ points are necessary before projection. Both statements hold fractionally as well. For compact convex examples one can truncate the flats around the finitely many lifts of a common point and take sufficiently large closed balls in the flats. The same minimum persists for a neighborhood of that projection by the continuation in (2).

## 3. Application to heavy sublists

Given a finite point list, take any collection of sublists each of affine dimension at most $k$. Apply (4) to their convex hulls. Taking one more dimension than the individual affine dimension suffices for a factor of $k+1$, independently of ambient dimension. In particular the worst hitting number of such sublists with at least $n/R$ labels is at most $(k+1) f_{k+1}(R)$, where $f_j$ is the unrestricted weak-net function for convex sets in dimension $j$. For $d\ge2k+1$ the loss is one, recovering the injective reduction used in [Note 1393](1393_one_net_for_queries_supported_on_different_flats_in_an_arbitrary_real_vector_space.md#english).

In lower bounds one may first construct a family in high dimension, prove a large transversal number there, and project according to its largest individual affine dimension. Only that dimension matters for (4). A curved support of small intrinsic dimension can span a large flat, so intrinsic dimension by itself is insufficient for this application.

## 4. A finite grid and an explicit common projection

**Proposition 3.** Set $L=k(d+1)+1$. For $m\ge1$ given flats, one can use a projection with nonnegative integer entries at most
$$
              L\left(m+2\sum_{s=1}^{d+1}\binom ms\right).            \tag{5}
$$
For any fixed subfield $K\subset\mathbb R$, one matrix works simultaneously for all finite arrangements with base points and direction bases over $K$, provided a number $t$ transcendental over $K$ is available. In a fixed order of its $dn$ coordinates take the entries
$$
                      t^{(L+1)^j},\qquad 0\le j<dn .               \tag{6}
$$
For instance $t=e$ works for all real algebraic data.

**Proof.** It suffices to impose the rank conditions of (2) for at most $d+1$ flats at a time. Indeed at any projected point take a basis of each projected normal space. A relation among all these vectors decomposes as a sum of minimal-support relations, by subtracting multiples that cancel at least one coordinate at a time. Each minimal relation has at most $d+1$ terms. For the corresponding subfamily the proof of Theorem 1 splits the relation by lifts. Hence every relation splits by lifts, as required.

For each nonempty subfamily of size at most $d+1$ choose one nonzero maximal-rank minor of each matrix in (2). Its degree in the entries of $P$ is at most $k(d+1)+1$, since only the direction columns and one augmented column depend on $P$. Add one injectivity minor per flat, using the constant one if its dimension is zero. Their product is nonzero of degree at most (5). A nonzero polynomial of degree at most $B$ cannot vanish identically on the product grid $\{0,\ldots,B\}^{dn}$, by successive univariate interpolation. This proves the integer assertion.

For the second assertion use (6) on each minor separately. Distinct monomials of degree at most $L$ give distinct exponents by base-$L+1$ expansion. With coefficients in $K$, no nonzero such polynomial vanishes at these entries. This proof does not bound the bit cost of computing with a transcendental real. It provides an explicit choice for the geometric existence statement. $\square$
