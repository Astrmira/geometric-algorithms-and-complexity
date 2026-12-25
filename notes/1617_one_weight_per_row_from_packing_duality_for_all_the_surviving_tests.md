# 1617　从可分出质量的行数到弱网，每行只需要一份权重

2026-12-25 UTC · 手册第 2 问 · [可重复用点的富空间计数](1616_one_power_less_for_rich_real_flats_with_bounded_mass_on_lines.md#main) · [分块前的费用问题](1605_a_transfer_from_partition_crossings_and_local_residual_moments_to_hull_transversals.md#main) · [English proof](#english)

<a id="main"></a>
## 1　同一行可以有任意多个重子集

给定总量至多一的有限标号测度。对每行给出若干类受限制的子集。第 $j$ 类在质量 $u$ 下限额为 $c_j u^{b_j}$，其中 $b_j\ge1$。若行内能从原权重分出一份质量 $u$ 的子测度，且每个受限集合都满足各自的限额，就把该行计入 $N(u)$。

要刺中每行内任意质量至少 $t$ 的子表像的凸包。先刺中各行第 $j$ 类各个受限集合内质量至少 $c_jt^{b_j}/8$ 的子表。再设单行任意重赋权时、逆密度 $v$ 的弱网代价至多 $H(v)$，$H$ 单调不降。剩下的所有测试共需至多
$$
                         \sum_{u=2^i t\le1,\ i\ge0} N(u)H(4u/t)
$$
个刺点。

难处在于，同一行中来自不同测试的子测度不能直接相加。选该行最后一个可以分出指定质量的尺度 $u$，用下一个尺度 $2u$ 的线性规划对偶做一份质量小于 $2u$ 的新权重。在**每一个**未命中测试上，这份权重仍保留至少 $7t/8$。证明无须各尺度的可行性单调。

<a id="english"></a>
# One weight per row from packing duality for all surviving tests

**Abstract.** A rich-support count may only guarantee that each counted row admits some submeasure satisfying the prescribed caps. The subsets to be hit can each admit a different one. A finite linear program produces a single measure on each row which suffices for all tests surviving a preliminary transversal. This converts a count into a bound for reweighted nets with no dependence on the number of tests per row.

## 1. A packing count

Let $X$ be a finite set of labels carrying a measure $\mu$ of mass at most one. Each row $i$ specifies a set $E_i\subseteq X$ and physical images of its labels. The rows form a finite indexed family. For each $i$ there are finitely many types of subsets of $E_i$. A subset $J$ of type $j$ has cap
$$
                      h_j(u)=c_j u^{b_j},\qquad c_j>0,\quad b_j\ge1 .
$$
It suffices to keep the distinct traces for each type. The same subset can have several types. For $0<u\le1$ count a row towards $N(u)$ if it supports a measure $\theta\le\mu$ of mass $u$ on $E_i$ satisfying $\theta(J)\le h_j(u)$ for every specified subset of every type.

A test on the row is the convex hull of the images of any $T\subseteq E_i$ with $\mu(T)\ge t$, where $0<t\le1$. Suppose a transversal has already been taken for all hulls of subsets of each specified $J$ of mass at least $h_j(t)/8$. On an individual row with arbitrary probability weights, let a nondecreasing $H(v)$ bound the size of a transversal at mass threshold $1/v$ for $v\ge1$.

**Theorem 1.** The remaining tests admit a transversal of size at most
$$
                 \sum_{\substack{u=2^a t\le1\\ a\ge0\ \mathrm{integer}}}
                             N(u)\,H(4u/t).                           \tag{1}
$$
Both the initial cost and the single-row estimate concern the same physical images as the target tests. No relation between the choices of witnesses for different rows is needed.

## 2. A common weight on one row

Consider a row with a surviving test $T$. For each specified $J$ of type $j$ we have
$$
                         \mu(T\cap J)<h_j(t)/8.                       \tag{2}
$$
Indeed the hull on the intersection lies in the tested hull. Reducing the restriction of $\mu$ to $T$ proportionally to mass $t$ shows that the row is counted at $t$.

Choose the largest dyadic multiple $u=2^a t\le1$ at which this row is counted. On $E_i$ maximize $\sum_x p_x$ subject to
$$
       0\le p_x\le\mu(x),\qquad \sum_{x\in J}p_x\le h_j(2u)
                               \quad(J\text{ of type }j).
$$
The maximum is strictly less than $2u$. When $2u>1$ this follows from total mass. Otherwise a feasible mass at least $2u$ could be reduced to $2u$. This argument uses only maximality on the finite list of scales.

By finite linear programming duality there are nonnegative numbers $y_x$ and $a_{j,J}$ with
$$
 \begin{aligned}
             y_x+\sum_{j,J:\ x\in J}a_{j,J}&\ge1
                                      &&(x\in E_i),\\
      \sum_{x\in E_i}\mu(x)y_x+\sum_{j,J}a_{j,J}h_j(2u)&<2u .
 \end{aligned}                                                       \tag{3}
$$
We can decrease any $y_x>1$ to one. Put $W_i(x)=\mu(x)y_x$ on the row and zero elsewhere. This measure is determined before choosing which surviving tests it will serve.

For any such test $T$ choose $\theta\le\mu$ on $T$ of mass $t$. Multiply the first inequality of (3) by $\theta(x)$ and sum. By (2) and $h_j(t)/h_j(2u)\le t/(2u)$,
$$
       W_i(T)\ge t-\sum_{j,J}a_{j,J}\theta(J)
                \ge t-\frac{t}{16u}\sum_{j,J}a_{j,J}h_j(2u)
                \ge 7t/8 .                                         \tag{4}
$$
Normalize $W_i$, whose mass is less than $2u$. The surviving subsets have normalized mass at least $t/(4u)$. One net of cost at most $H(4u/t)$ works on this row. At most $N(u)$ rows use that scale. Summing proves (1). $\square$

## 3. Exponents and variations

Suppose $N(u)\le C u^{-p}$ and $H(v)\le C v^s L(v)$ with $L$ nondecreasing and $L(v)=v^{o(1)}$. With $R=1/t\ge2$, (1) is at most a constant times
$$
                  \begin{cases}
                    R^p,                 &s<p,\\
                    R^p L(4R)\log(2R),   &s=p,\\
                    R^s L(4R),           &s>p.
                  \end{cases}                                         \tag{5}
$$
For the first case use $L(4v)\ll v^{(p-s)/2}$ in the dyadic sum. For the other two bound it by $L(4R)$ before summing.

The argument still works if different specified sets have different positive cap functions with $h(u)/u$ nondecreasing on $(0,2]$. It only uses preliminary hits on subsets belonging to surviving tests and contained in a specified set. In particular (2) can instead be imposed directly on a mass-$t$ submeasure of each test, in which case that same submeasure is used in (4).
