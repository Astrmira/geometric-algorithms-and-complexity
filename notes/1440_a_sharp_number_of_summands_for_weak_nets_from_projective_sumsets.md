# 1440　从射影和集到全维凸集弱网，所需加数个数的紧界

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [另一种算术条件](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#english) · [English proof](#english)

<a id="main"></a>

## 1　结论

设 $d\ge1$ 固定，$h=\lceil(d+1)/2\rceil$。给每个样本点 $x$ 选一个正齐次提升 $a=\lambda_x(x,1)$，$\lambda_x>0$，组成 $A$。记 $hA$ 为允许重复的 $h$ 重和集，$K_h=|hA|/|A|$。均匀输入的全部凸集都有大小
$$
                  O_d\big(R K_h\log(2R K_h)\big)
$$
的弱 $1/R$ 网。刺点可全部取为 $hA$ 向原仿射图的投影。特别地，平面和三维都只需两重和集。取 $\lambda_x=1$ 时只用两点中点。下文也给任意权重和同一点有多份提升的形式。

更具体地，在任意非空子集 $S\subseteq A$ 上，可固定 $h-1$ 个加数和一个由 $S$ 的射影像中的点张成的单形。把这 $h-1$ 个加数同时加给 $S$ 中正比例的向量，投影后全在该单形内。加法前后的向量个数不变。即便投影出现重合，取网时仍可按向量计权。

<a id="proof"></a>

## 2　关键一步和范围

在 $S$ 张成的线性空间中取体积最大的基。所有向量在基上的系数绝对值不超过一。保留一批系数符号相同、最大绝对值所在位置也相同的向量。将每个系数表除以自己的最大绝对值。两表相减，至少有一位为零。选一个相减方向，负项数至多是其余位数的一半。恢复被减数原来的倍数，只须对每个负项补一份相应基向量。按方向平均并固定负项的下标，就能让许多向量共用一份加数表。

矩曲线说明，若少一个加数，即使只求单形中有正比例个不同的和，而不要求同一份平移，也无法保证。这个紧性只针对上述单形内的和集计数，不是一般弱网的紧阶。第 5 节还给出格点凸集的强网推论。

<a id="english"></a>

# Weak nets from projective sumsets and a sharp number of summands

**Abstract.** Let $A$ be a finite set of positive homogeneous representatives in dimension $d+1$, and put $h=\lceil(d+1)/2\rceil$. There is a single translation by a sum of $h-1$ members of $A$ that sends a positive fraction of $A$, after projection, into a simplex spanned by the projected input. This number of summands is best possible even without requiring a common translation. Consequently, if $|hA|=K_h|A|$, all convex sets on the projected input have weak $1/R$-nets of size $O_d(RK_h\log(2RK_h))$. In dimensions two and three the ordinary sumset suffices. We include a weighted version and an application to strong nets on lattice points.

## 1. A common translation

Write $\pi(v,t)=v/t$ for $t>0$ and let $A$ be a nonempty finite subset of $\mathbb R^d\times(0,\infty)$. For a nonnegative integer $j$ let $jA$ be its $j$-fold sumset, with repetitions allowed and $0A=\{0\}$. Put
$$
                   h=\lceil(d+1)/2\rceil=1+\lfloor d/2\rfloor .
$$
A simplex may have dimension less than $d$.

**Lemma 1.** For every nonnegative weight function on $A$, there exist $s\in(h-1)A$, a simplex $T$ with vertices in $\pi(A)$ and a subset $B\subseteq A$ of at least a constant fraction $c_d>0$ of the total weight such that
$$
                              \pi(a+s)\in T\qquad(a\in B).
$$
In particular all $|B|$ translated vectors are distinct. The lemma also holds with $h$ replaced by $\lceil r/2\rceil$ for $r=\dim\operatorname{span} A$.

**Proof.** Choose a basis $b_1,\ldots,b_r$ from $A$ maximizing its absolute determinant in the span. Write $a=\sum_i u_i(a)b_i$. By replacing one basis element at a time,
$$
                       0<M_a=\max_i|u_i(a)|\le1 .
$$
Group the vectors by signs of all coefficients, assigning zero to the nonnegative sign, and by a chosen index of maximum magnitude. Some class $C$ has at least $1/(r2^r)$ of the weight. We may assume it has positive weight. Put $v_i(a)=u_i(a)/M_a$ for $a\in C$.

For two vectors $a,a'\in C$ the normalized lists agree at the chosen maximum index. At least one of $v(a)-v(a')$ and $v(a')-v(a)$ has at most $\lfloor(r-1)/2\rfloor$ negative entries. Sample the ordered pair independently with probabilities proportional to the weights on $C$. By symmetry the first difference has this property with probability at least $1/2$, including ties. Fix $a'$ for which at least half the weight of $C$ works. Restrict further to a common set $I$ of negative indices at cost at most a factor $2^r$.

On these indices $v_i(a)-v_i(a')\ge-1$ by the common signs. We obtain the nonnegative expansion
$$
       a+\sum_{i\in I} b_i
       =\frac{M_a}{M_{a'}}a'
          +\sum_i \big(M_a(v_i(a)-v_i(a'))+{\bf1}_{i\in I}\big)b_i.
$$
Add copies of the first basis vector to make exactly $h-1$ added terms. The same sum $s$ works throughout the remaining class. After projection, the vectors lie in the convex hull of $\pi(a'),\pi(b_1),\ldots,\pi(b_r)$ since every last coordinate is positive. By Carathéodory's theorem this hull is covered by a bounded number of simplices on these vertices. One of them retains a constant fraction of the weight. The argument uses at most $\lfloor(r-1)/2\rfloor$ terms before padding, as claimed. $\square$

The individual scale factors in $A$ need not be comparable. Using just signs of unnormalized differences would miss the common zero coordinate, which is needed when $r$ is even.

## 2. A weighted weak net

Equip $A$ with a probability $\mu$ and the projected support with its image measure. For $y\in hA$ define
$$
             w_y=\max\{\mu_a:a\in A,\ y-a\in(h-1)A\},
                       \qquad W=\sum_{y\in hA}w_y .
$$
In particular $W\ge1$ by any fixed translation. Different representatives of the same affine point are permitted.

**Theorem 2.** For $R\ge1$ the projected input has a weak $1/R$-net for all convex sets, contained in $\pi(hA)$, of size
$$
                         O_d\big(RW\log(2RW)\big).                  \tag{1}
$$
For uniform weights $W=|hA|/|A|$.

**Proof.** A heavy convex set $K$ gives the subfamily of vectors $a$ with $\pi(a)\in K$. Apply Lemma 1 within this subfamily, with the restricted weights. The resulting simplex is contained in $K$. It carries at least $c_d/R$ of the unnormalized weight on $hA$ after projection. Indeed each translated vector has weight at least the source weight, and translation is injective before projection. When projected locations coincide we add their weights.

Use a strong net for simplices on the projected measure with weights $w_y/W$ at threshold $c_d/(RW)$. This family has bounded VC dimension for fixed $d$, including the lower dimensional simplices, which can be described by boundedly many halfspaces. The [finite VC dimension net theorem](https://arxiv.org/pdf/1702.03676) gives (1). $\square$

For an ordinary point set $P$ take $A=\{(x,1):x\in P\}$. The candidates are the averages of $h$ points of $P$. When $d=2$ or $3$ this yields
$$
        O\left(R\,\frac{|P+P|}{|P|}
                      \log\left(2R\,\frac{|P+P|}{|P|}\right)\right).
$$
One may also minimize the bound over positive homogeneous lifts. A family of large required nets must have a large sumset in every such lift. For example if the required size for $d=2$ is at least $R^{3/2-o(1)}$, every uniform lift has $|A+A|/|A|\ge R^{1/2-o(1)}$.

## 3. Planar affine midpoints

There is a short direct proof for equal last coordinates in the plane. In a noncollinear subset choose a triangle of maximum area. The barycentric coordinates of every point of the subset have absolute values at most one, by the area formula, and sum to one. At most one is negative. Adding the vertex at this index and dividing by two puts the midpoint in the triangle. When no coordinate is negative use any vertex. Thus one fixed vertex works for at least one third of the weight. In a collinear set the whole segment suffices. This gives $c_2=1/3$ in this case.

## 4. Necessity of the summand count

**Proposition 3.** For $1\le j<h$ there are arbitrarily large sets of equal-height lifts for which every simplex inside the projected convex hull captures only $O_d(1)$ members of $jA$ after projection. The same holds for any inscribed polytope with a bounded number of vertices, allowing arbitrary vertices inside the hull, with the bound also depending on their number.

**Proof.** Use distinct points $(t,t^2,\ldots,t^d)$ with last lifting coordinate one. Any nonempty set $S$ of at most $j$ of them is the set of zeros on the input of the nonnegative affine functional given on the curve by
$$
                     \prod_{t_i\in S}(t-t_i)^2.
$$
Indeed $2j\le d$. Its zero face is precisely the convex hull of $S$. These points are affinely independent by the Vandermonde determinant.

An inscribed polytope with $b$ vertices is contained in the convex hull of at most $b(d+1)$ input points by Carathéodory's theorem. If an average of $j$ input points belongs to that smaller hull, take $S$ to be its distinct summands. Every representation by input points must use only points on the zero face. Uniqueness of barycentric coordinates on this face then requires all of $S$ among the $b(d+1)$ points. There are at most $(b(d+1))^j$ possible sums. $\square$

This is sharpness for capturing many sums inside a bounded-complexity inner polytope. It does not give a lower bound matching (1) for arbitrary weak nets.

## 5. A strong net on lattice points

Let $P$ be a nonempty finite set in a rank-$s$ lattice $\Lambda\subseteq\mathbb R^d$, $s\le d$, with
$$
                       P=\operatorname{conv}(P)\cap\Lambda .
$$
For the uniform measure on $P$ there is a strong $1/R$-net of size $O_d(R\log(2R))$. We give a weighted variant below.

For uniform weights, partition $P$ into at most $h^s$ residue classes modulo $h\Lambda$. In every heavy convex set one of the classes supplies at least $|P|/(Rh^s)$ points. Apply Lemma 1 to these points with last coordinate one. All averages used in the proof belong to $\Lambda$ and to $\operatorname{conv}(P)$, hence to $P$. Translation followed by division by $h$ is injective on this class. An inscribed simplex therefore contains at least $c_d |P|/(Rh^s)$ original sites. A strong simplex net on $P$ proves the assertion.

More generally assign to $x\in P$ the maximum mass of a possible first summand of an average equal to $x$, requiring all $h$ summands to lie in one residue class. The same argument with the total of these maxima gives (1) up to a dimension constant. If the original masses are at most $C/|P|$, this total is at most $C$. Concentration on an arbitrary subset need not give the uniform guarantee.

The general tight bound requested in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remains open.
