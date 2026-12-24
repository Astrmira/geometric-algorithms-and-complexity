# 1441　随机平均点的内接多胞体和单形选择紧阶，抽取数可以增长

2026-12-24 UTC · 手册第 2 问的相关选择问题 · [共同平移和加数门槛](1440_a_sharp_number_of_summands_for_weak_nets_from_projective_sumsets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　两个极值量

固定 $d\ge1$，令 $m=\lfloor d/2\rfloor$。给定 $n$ 个点，每点可选任意正的齐次提升。均匀独立抽 $s$ 次，将提升向量相加后投回原图。若末坐标全为一，就是通常的算术平均。以下选择均在抽样**以前**做出。

* 希望以至少 $1-\delta$ 的概率捕获结果，$0<\delta\le1/2$。在 $d\ge2$ 时，以输入点为顶点的内接多胞体所需顶点数的最坏紧阶为
$$
          \Theta_d\left(\min\left\{n,\ 1+\frac ns\log(1/\delta)\right\}\right).
$$
* 只许选一个以输入点为顶点的单形。最大捕获概率在最坏输入上的紧阶为
$$
           \Theta_d\left(\min\{1,(s/n)^{\min(s,m)}\}\right).
$$
一维时整个区间至多需两个端点。单形结论对均匀不放回的抽取也成立。多胞体的上界同样适用。其关于 $\delta$ 的下界只对有放回的模型断言。

这里的 $s$ 无需固定。在 $s=m+1$ 时，第一篇和集引理给出同阶的有序元组计数，且保留同一份平移。本篇处理 $s$ 任意增长时的概率，不能据此去掉和集弱网定理中的增长条件。

<a id="method"></a>

## 2　为何少数输入点的凸包足够

先剥离多份互不相交的最大体积基。只要某个线性函数在留下的点集上还有大读数，每份基中至少有一个读数可与它相比。抽样时这些方向可以同时得到足够多的正贡献。对余下点集，只需另放常数个点，就能让非负线性函数的均值控制绝对值均值。按最大读数正则化二阶矩，控制所有方向的抽样偏差。两边相加后，投影点落在选定的凸包内。

把该凸包三角剖分得到单形下界。反向在矩曲线上按足够大公比取参数。抽中参数里最大的若干个不同值，都必须出现于任何捕获它们平均点的输入顶点表中。由此既可计单形概率，也可计高置信度的顶点开销。

<a id="english"></a>

# Inscribed polytopes for random averages and a sharp simplex selection theorem

**Abstract.** Draw $s$ times uniformly from $n$ points of fixed dimension $d$. An inscribed polytope on $O_d(1+(n/s)\log(1/\delta))$ input points contains the average with probability at least $1-\delta$. For independent draws in dimension at least two this is sharp up to constants and the trivial cutoff at $n$. With only one input simplex, the optimal probability guaranteed on every input is of order $\min\{1,(s/n)^{\min(s,\lfloor d/2\rfloor)}\}$. This remains true without replacement. The estimates are uniform in the sample size, and the upper constructions allow arbitrary positive homogeneous representatives.

## 1. Statements

Let $D=d+1$, $m=\lfloor d/2\rfloor$, $d\ge1$. Give each of $n\ge1$ labels a vector $a_i=\lambda_i(p_i,1)$ with $p_i\in\mathbb R^d$ and $\lambda_i>0$. Sample $s\ge1$ indices uniformly with replacement, or uniformly without replacement when $s\le n$. We seek to capture
$$
                         Z=\pi\left(\sum_{\rm draws}a_i\right),
                \qquad \pi(v,t)=v/t .
$$
When the last coordinates are one this is the sample average. The capturing set must be chosen before sampling.

**Theorem 1.** For $0<\delta\le1/2$ there is a set $V$ of input labels with
$$
             |V|\le C_d\min\{n,1+(n/s)\log(1/\delta)\},
         \qquad \Pr[Z\in\operatorname{conv}\{p_i:i\in V\}]\ge1-\delta.
                                                                    \tag{1}
$$
For $d\ge2$ and sampling with replacement the worst necessary size matches this order, even when all lifts have last coordinate one.

**Theorem 2.** In either sampling model the infimum over inputs of the maximum probability of capturing $Z$ by a simplex on input points is
$$
                  \Theta_d\left(\min\{1,(s/n)^{\min(s,m)}\}\right).   \tag{2}
$$
All constants are independent of $n$ and $s$. Lower dimensional simplices are allowed. The examples for the upper estimate in (2) also work for simplices with arbitrary vertices inside the input hull.

The proof of (1) constructs a cone containing the random sum. Large values of a functional on the remaining input are controlled by repeatedly removing whole bases. The rest of the argument controls the negative contribution from the remaining sample by a constant times the maximum reading and the logarithmic confidence parameter.

## 2. Two sampling facts

We record the details needed for sampling without replacement as well. For any population of real values, the exponential moment of a sum of $s$ draws without replacement is at most the corresponding moment with replacement. Indeed the normalized elementary symmetric function of order $s$ of the exponentiated values is at most their arithmetic mean to power $s$. Averaging two entries increases the elementary symmetric function or keeps it fixed, as seen by separating terms using both entries. Repeated averaging of a maximum and a minimum proves the bound. Thus the usual exponential bounds apply to both models.

For clarity, a count of expectation $v$ has probability at most $\exp(-v/8)$ of falling below $v/2$, by applying the exponential bound at $-\log 2$. For centered values bounded in magnitude by $b$ with sum of individual variances at most $\sigma^2$, the two-sided bound at level $u>0$ is
$$
                   2\exp\left(-\frac{u^2}{2(\sigma^2+bu/3)}\right).
                                                                    \tag{3}
$$
For independent draws, expand each exponential, use $j!\ge2\cdot3^{j-2}$ for $j\ge2$, and bound the log moment at $\theta$ by $\theta^2\sigma^2/(2(1-b|\theta|/3))$. Take $\theta=u/(\sigma^2+bu/3)$ for the upper tail and change signs for the lower tail. Deterministic sums can be treated directly. The moment comparison proves (3) in the second model.

We need one uniform counting fact. For a population in $\mathbb R^D$ and ranges
$$
                         \{|f(x)|\ge b\}
$$
with $f$ linear, a uniform sample of $q$ points meets every range of population fraction at least $1/D$ in at least $q/(4D)$ positions, except with probability at most $C_D\exp(-c_Dq)$. In the model without replacement we use this only for $2q$ at most the population size.

Here is a proof. If the first sample fails, select one failing range and draw a second sample of size $q$, continuing without replacement in that model. In the remaining population the chosen range has fraction at least $1/D$, since it was underrepresented. With conditional probability at least $1/2$ for large $q$ the second half contains at least $q/(2D)$ of its members. Condition now on all $2q$ positions before random division into halves. The number of traces is polynomial in $q$ for fixed $D$ since each range is a union of two halfspaces. This follows also by counting faces of the arrangement of the $4q$ comparison hyperplanes in the parameters of $f,b$. Any trace witnessing the two counts has size at least $q/(2D)$, with fewer than a third of its positions in the first half. For a fixed trace the chance of this imbalance is exponentially small in $q$ by (3) for a random half. A union bound gives the assertion.

## 3. Bases removed from the population

Put $L=\log(2/\delta)$, with natural logarithms. In any span of dimension $r$ choose a maximum absolute determinant basis from the current labels, using any coordinates in the span. Every remaining vector has coefficients of magnitude at most one in this basis by the replacement formula.

Remove
$$
                        k=\lceil C L n/s\rceil
$$
successive bases, each from the remaining labels in their current span. The constant $C$ will depend only on $D$. Write $U$ for their union. If we exhaust the labels we can use all of them since $n\le Dk$. Otherwise let $P$ be the remaining population, and for each linear functional $f$ put
$$
                         M_f=\max_{i\in P}|f(a_i)|.
$$
Every removed basis contains a vector with $|f(a_i)|\ge M_f/D$. Thus these indices form a fraction at least $1/D$ of $U$ for every $f$.

The expected number of draws from $U$ is $v=s|U|/n\ge CL$. Except with probability $\exp(-v/8)$ there are at least $q=\lfloor v/4\rfloor$ such draws. Conditional on the number, the first $q$ draws from $U$ are uniform there with the original sampling convention. Without replacement $2q\le|U|$. By Section 2, except with total probability at most $\delta/2$, every $f$ has at least $q/(4D)$ drawn indices from $U$ with absolute reading at least $M_f/D$. Consequently every $f$ nonnegative on $U$ has
$$
                  \sum_{\text{draws }i\in U} f(a_i)
                                \ \ge\ \frac{q}{4D^2}M_f.           \tag{4}
$$
In particular the coefficient of $LM_f$ can be made as large as any prescribed dimension constant by increasing $C$.

## 4. The remaining contribution

Let $X$ be one uniform draw from the original input, replaced by zero on $U$, and let $\mu=\mathbb E X$. Use the symmetric convex body in the span of $P$ given by
$$
              \mathcal Z=\left\{\frac1n\sum_{i\in P}\theta_i a_i:
                                                 |\theta_i|\le1\right\}.
$$
Choose a maximum determinant basis $z_1,\ldots,z_r$ in $\mathcal Z$. Its support function satisfies
$$
                   \mathbb E|f(X)|\le r\max_j |f(z_j)|.
$$
Each $\mu\pm z_j$ belongs to the cone of $P$. By conic Carathéodory include at most $2r^2$ extra labels $V_0$ generating these vectors in their cone. Every $f$ nonnegative on $V_0$ then has
$$
                            f(\mu)\ge \mathbb E|f(X)|/D.            \tag{5}
$$

We next show, with probability at least $1-\delta/2$, that for all $f$,
$$
  \left|\sum_{\rm draws} f(X_i)-s f(\mu)\right|
        \le C_D\left(\sqrt{L s\,\mathbb E f(X)^2}+L M_f\right).      \tag{6}
$$
Take a maximum determinant basis $b_1,\ldots,b_r$ of $P$. On its span use the positive definite matrix
$$
                    G=s\mathbb E XX^\top+L\sum_j b_j b_j^\top .
$$
For any unit vector $e$ there, $g(x)=e^\top G^{-1/2}x$ has $s\mathbb E g(X)^2\le1$ and $\sum_j g(b_j)^2\le1/L$. The coefficient bound in the basis gives $|g(X)|\le\sqrt{D/L}$. Apply (3) to the centered readings with $b=2\sqrt{D/L}$ at $u=C_D\sqrt L$. A union bound over an orthonormal basis gives
$$
              \left\|G^{-1/2}\left(\sum X_i-s\mu\right)\right\|_2
                            \le C'_D\sqrt L .
$$
By Cauchy–Schwarz and $\sum_j f(b_j)^2\le D M_f^2$ this is (6). No conditioning on the earlier event is used.

For $f$ nonnegative on $V_0$ put $a=s\mathbb E|f(X)|$. From (5), (6) and $s\mathbb E f(X)^2\le a M_f$ the remaining sum is at least
$$
                 a/D-C_D\sqrt{LaM_f}-C_D L M_f
                                    \ge -C'_D L M_f .
$$
Choose $C$ in Section 3 so that (4) covers this loss. With probability at least $1-\delta$ the full sum is nonnegative under every linear functional nonnegative on the fixed labels $V=U\cup V_0$. By separation it belongs to their closed polyhedral cone. All last coordinates are positive, so its projection lies in their convex hull. This proves (1).

## 5. From the polytope to a simplex

Apply (1) with $\delta=1/2$. A polytope with $v$ vertices in dimension at most $d$ can be covered by $O_d(v^m)$ simplices on its own vertices. Triangulate the boundary by pulling vertices and cone to a fixed vertex. The bound on boundary facets follows from the [upper bound theorem for simplicial spheres](https://www.csun.edu/~ctoth/Handbook/chap17.pdf#page=9). A point or segment needs just one simplex. Hence some simplex captures probability at least $c_d\min(1,(s/n)^m)$. For $s<m$, one prescribed sequence of $s$ labels with distinct indices when required has probability at least $n^{-s}$, and its projected average lies in a simplex on those sites by Carathéodory. Since $s<m$ is bounded, this proves the lower bound in (2).

## 6. Sharpness on a spaced moment curve

For $d\ge2$ use points $p_i=(t_i,t_i^2,\ldots,t_i^d)$ with $t_i=B^i$ for $1\le i\le n$, equal last coordinates in the lifts, and $B>100s(d+1)$. If an average is in the hull of some input labels, the largest $\min(m,k)$ distinct sampled parameters must all be among those labels, where $k$ is the number of distinct sampled parameters.

Indeed let $a$ be the $j$-th largest distinct sampled parameter, $j\le m$. The polynomial
$$
        (t-a/(8s))(t-2a)
                  \prod_{\substack{b>a\\ b\ {\rm distinct\ sampled}}}
                                     (t-b)^2
$$
has degree $2j\le d$ and hence defines an affine functional on the curve. It is nonnegative on all input points except the one at $a$, and zero at all larger sampled parameters. At $a$ its value is at most
$$
                    -\tfrac12 a^2\prod_{b>a} b^2 ,
$$
since $(1-1/(8s))(1-1/B)^{2(j-1)}>1/2$. At any smaller sampled parameter its value is at most $a^2\prod_{b>a} b^2/(4s)$. The sum is strictly negative, proving the claim.

For (1) with replacement, a capturing list of $v$ labels must therefore satisfy $(1-v/n)^s\le\delta$. This gives the claimed order, including the lower bound of one. The one-dimensional case is exceptional for (1), since two endpoints always suffice.

For (2), any inscribed simplex lies in the hull of at most $(d+1)^2$ input labels by Carathéodory's theorem. To hit this simplex the sample must include at least $\min(s,m)$ draws, with multiplicity, in that fixed list. Indeed if fewer than $m$ distinct labels occur then all sampled labels must be in the list. A union bound over positions gives probability $O_d((s/n)^{\min(s,m)})$ in either model. This proves the upper estimate, with the trivial cap at one. In dimension one the full segment gives probability one, as in (2). $\square$

The result concerns the distribution of averages within an input. Conditioning all draws to be in a heavy subset costs its mass to the power $s$, so (2) alone does not determine the weak-net order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
