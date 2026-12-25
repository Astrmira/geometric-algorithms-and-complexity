# 1541　超过最大次数一半时的逆定理，曲面必有平面直线模型

2026-12-25 UTC · 手册第 2 问的关联几何支线 · [次数精确上界](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#main) · [曲面上的次数问题](https://arxiv.org/pdf/2007.04081#page=7) · [English proof](#english)

<a id="main"></a>
## 1　从次数反推参数化

复不可约射影曲面 $X$ 的次数记作 $e$。假定每个一般点都有无穷多条包含于 $X$ 的次数至多 $D$ 的不同不可约曲线经过。由[上一条上界](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#main)有 $e\le D^2$。

**逆定理。** 若 $e>D^2/2$，则存在次数 $d\le D$ 的平面有理映射，双有理地参数化 $X$，一族覆盖一般点的曲线正是平面一般直线的像。这里的次数指齐次公式约去公因子后的次数。每个至少二维的这类不可约曲线族都有这样的模型，允许不同族取不同模型。

若 $e=D^2$，参数化没有基点。正规化就是 $\mathbb P^2$，嵌入公式来自 $D$ 次 Veronese 映射的线性投影。反之这样的无基点双有理映射都给出等号。**一半这个分界不能降低。** 对每个偶数 $D\ge6$，在 $e=D^2/2$ 就有非有理的例子。

## 2　参数维数也由次数限制

在解消曲面上记一般成员的严格变换为 $C$，曲线族的维数为 $h\ge2$。有
$$
               h-1\le C^2\le d^2/e,\qquad d=\deg C_{\rm image}.
$$
左端来自法丛截面数，右端来自 Hodge 指标定理。若 $e>D^2/h$，中间被迫取 $h-1$，曲线族在解消曲面上是无基点完备线性系中的稠密族，给出到 $\mathbb P^h$ 中次数 $h-1$ 的曲面的双有理映射。

在三维空间的关联计数中，超过平方一半便可把这些曲线作为至多二参数的族处理。这里不要求从一般凸集中找出代数曲线。那一步仍然开放。

<a id="english"></a>
# An inverse theorem above half the maximum degree for infinitely ruled surfaces

**Abstract.** An irreducible complex projective surface of degree greater than $D^2/2$ that is infinitely ruled by curves of degree at most $D$ admits a birational parametrization of degree at most $D$ by the plane. A general ruling curve in a covering family with at least two parameters is the image of a line. At the maximum degree $D^2$ the normalization is the plane. At exactly half the maximum there are nonrational examples in three-space for every even $D\ge6$.

## 1. Family dimension and self-intersection

Let $X\subset\mathbb P^n$ be an irreducible complex surface of degree $e$. A family of curves means an irreducible algebraic family of distinct integral curves, counted by their images in the parameter space of cycles. We may shrink to a dense open subset. Write $h$ for the dimension of the family and $d$ for the degree of a general curve. These degrees refer to $X$ with its given embedding.

**Theorem 1.** Suppose $h\ge2$. On a smooth projective resolution $\pi:S\to X$ take the strict transform $C$ of a general member and let $H$ be the pullback of the hyperplane class. Then
$$
                      h-1\le C^2\le d^2/e.                            \tag{1}
$$
If $C^2=h-1$, the general $C$ is smooth and rational. The transformed family is dense in the complete base-point-free linear system $|C|$ of dimension $h$. This system maps $S$ birationally to a nondegenerate surface of degree $h-1$ in $\mathbb P^h$. In particular equality on the left of (1) is forced when $e>d^2/h$.

*Proof.* The transformed family still has dimension $h$. Indeed on the open subset where $\pi$ is an isomorphism a general member has a dense trace that recovers it. Take the closure of the transformed generic curve over the parameter variety and shrink the base so the family is flat with integral fibers. Equivalently one can work on the corresponding locus in the Hilbert scheme of $S$. Distinct integral curves remain distinct there.

The [Hilbert scheme tangent space formula, Theorem 10.2](https://people.tamu.edu/~jml/strommeHilb.pdf#page=19) and the Cartier property on $S$ give
$$
                       h\le h^0(C,\mathcal O_C(C)).
$$
Pull back to the normalization. On a smooth projective curve a line bundle with a section has at most its degree plus one independent sections, by imposing zeros at distinct points. Hence $h\le C^2+1$. The [Hodge index theorem](https://perso.univ-rennes1.fr/serge.cantat/Articles/dyn-aut.pdf#page=6) on numerical divisor classes gives $e C^2\le (H\cdot C)^2=d^2$ since $H^2=e>0$.

Suppose $C^2=h-1=k\ge1$. On the normalization the pullback of $\mathcal O_C(C)$ has exactly $k+1$ independent sections and all come from $C$. Subtract $k-1$ distinct points. The remaining degree-one bundle has at least two sections and so gives an isomorphism to $\mathbb P^1$. The original full system on the normalization is now $|\mathcal O_{\mathbb P^1}(k)|$. In particular it is an embedding and has no base point. Since all its sections descend, $\mathcal O_C(C)$ has no base point and the embedding factors through $C$. Its image is the same reduced curve as the image of $C$. The inverse of the embedding gives an inverse to the normalization map, with the identities checked on dense open sets. Thus $C$ is smooth rational.

For each such $C$, the conormal sequence has outer terms $\mathcal O_C(-C)$ and $\Omega_C^1$ of degrees $-k$ and $-2$. Consequently a holomorphic one-form on $S$ restricts to zero as a section of $\Omega_S^1|_C$. The curves cover a dense subset since there are infinitely many distinct ones on a surface. By [Hodge decomposition and symmetry](https://www.math.stonybrook.edu/~lmarquand/beauville.pdf#page=6) we obtain $H^1(S,\mathcal O_S)=0$.

The exact sequence for restriction from $\mathcal O_S(C)$ to $\mathcal O_C(C)$ gives $h^0(S,\mathcal O_S(C))=k+2$. The section defining $C$ has no zeros off $C$, and on $C$ the full degree-$k$ system is available, so there is no base point. The transformed family is dense in $|C|$. Indeed the complete system is a closed irreducible family of dimension $h$ in the Hilbert scheme. At the chosen member the tangent space has dimension $h$, so the local ring is regular of dimension $h$ and only one component passes through this member. Both families have that dimension.

The image in $\mathbb P^h$ is a nondegenerate surface since $C^2>0$. Its degree is at least $h-1$, the usual minimum-degree inequality. Here one can also see this directly. A general hyperplane cuts out a smooth rational $C$ upstairs, and the restriction to it is the full degree-$k$ system. Its image has degree $k$ and is contained in the hyperplane section. The product of the generic degree of the map and the degree of the image is $C^2=k$. This proves both assertions. $\square$

## 2. The two-parameter case

**Theorem 2.** Suppose $X$ is infinitely ruled by curves of degrees at most $D$, in the sense of [Sharir and Solomon](https://arxiv.org/pdf/2007.04081#page=6), and $e>D^2/2$. There exists a birational rational map
$$
                     \psi:\mathbb P^2\dashrightarrow X
$$
given by forms of the same degree $d\le D$ without a common factor. A general plane line maps to a general curve of one covering family. Every irreducible family of these degrees and dimension at least two admits such a description, possibly by a different map.

If $e=D^2$, the map has no base point and is the normalization. Equivalently the surface is a birational linear projection of the degree-$D$ Veronese surface with center disjoint from it. Conversely such projections realize equality.

*Proof.* Curves of bounded degree are parametrized by finitely many constructible families using the Chow varieties of the finitely many degrees. For the parameter-space viewpoint see [Hwang, Section 2](https://arxiv.org/pdf/math/0407311#page=3). The incidence with a point on a curve adds one dimension. If a family has dimension at most one, it accounts for only finitely many curves through a general point, by the dimension of fibers. Some family therefore has dimension at least two.

In any such family (1) forces $h=2$ and $C^2=1$. Write $f:S\to\mathbb P^2$ for the morphism of Theorem 1. Then $\psi=\pi\circ f^{-1}$ is birational. The pullback of a general plane line by $f$ is a general member of the transformed family. Its image has degree $H\cdot C=d$. A general line misses the finite base locus of reduced homogeneous formulas for $\psi$. Its restriction is generically one-to-one, so these formulas have degree $d$.

If $e=D^2$, then $d=D$. Two general hyperplanes of the target cut the surface in $e$ distinct points where the map is an isomorphism. Their pullbacks are plane curves of degree $d$ without a common component. Indeed outside the finite base locus they have just the indicated preimages, on choosing the intersection to avoid the image of the exceptional locus. Bézout leaves no intersection for a base point. The resulting morphism is finite since its hyperplane pullback $\mathcal O_{\mathbb P^2}(D)$ has positive degree on every curve. It is birational with normal source. The converse follows from the degree formula and images of lines through a general point. $\square$

## 3. Why the strict threshold is necessary

Let $D=2a$, $a\ge3$. Take the smooth double cover $S\to\mathbb P^2$ with equation
$$
                    w^2=F(x,y,z)
$$
in weights $(1,1,1,a)$, where $F$ is a general form of degree $2a$. Take the branch curve smooth and require the coefficients of $x^{2a-1}y$ and $x^{2a-1}z$ to be nonzero. These are simultaneous nonempty open conditions. The map
$$
                 [x:y:z:w]\longmapsto[x^a:y^a:z^a:w]
$$
is defined everywhere. On $z=1$ any additional preimage changes $x,y$ by $a$-th roots of unity $\xi,\eta$, leaving $w$ unchanged. For a general point this requires $F(\xi x,\eta y,1)=F(x,y,1)$ as a polynomial identity since there are only finitely many choices. The two specified coefficients force $\xi=\eta=1$. Thus the map is birational onto its image $X$ in $\mathbb P^3$.

The pullback of a hyperplane is $a$ times the pullback of a plane line. Hence $\deg X=2a^2=D^2/2$. A general plane line lifts to an integral double cover branched at $2a$ distinct points. Its image has degree $2a=D$, and infinitely many such lines pass through a general point of the plane. Their images give the required ruling of $X$.

The surface is not rational. On $z=1$ the expression $dx\wedge dy/w$ defines a nonzero regular two-form. At a branch point use $F$ and a transverse coordinate on the plane and substitute $dF=2w\,dw$. At infinity the coordinate change to either other chart adds a factor of the new coordinate for the line at infinity to exponent $a-3\ge0$, up to sign. Thus the form extends over $S$. A smooth projective rational surface has no such form by birational invariance of the geometric genus. This gives nonrational examples at the endpoint for every indicated $D$. $\square$

The [sharp degree bound](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#english) needs only a single smooth point with infinitely many curves. Here the ruling through a general point supplies the moving family, a stronger hypothesis.
