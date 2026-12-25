# 1486　在大块笛卡尔积上选择区间，按互不相交的支持数计费

2026-12-25 UTC · 手册第 2 问 · [对数尺度计数](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md) · [English proof](#english)

<a id="main"></a>
## 1　不要求积内取值相同

$n$ 个标号，固定正整数 $h$，设部分 $h$ 元组有取值，值域全序。对任意标号子集 $E$，只用 $E$ 中的标号能看到的不同值至多 $C|E|$。取正整数 $s$，记 $r=n/s\ge1$。区间 $I$ 的一份见证是 $h$ 个两两不交的 $s$ 项集的有序笛卡尔积，积中每个元组有值且值在 $I$ 内。各元组的值可以不同。记 $\nu(I)$ 为支持标号两两不交的见证最多能取几份。

**引理。** 给定 $1\le d\le r$，任何互不相交的区间族中，$\nu(I)\ge d$ 的区间至多
$$
                         O_{h,C}(r d^{-1/h})                      \tag{1}
$$
个。因此可以选这么多个值，使避开它们的每个区间都包含在一个空档内。对每个空档 $J$ 有 $\nu(J)<d$，且有 $U_J$ 满足
$$
 \begin{aligned}
    |U_J|&\le hs\,\nu(J),\\
    \sum_J \nu(J)^p&\le C_{h,C,p} r d^{p-1/h}\qquad(p>1/h).
 \end{aligned}                                                     \tag{2}
$$
每个由 $h$ 个两两不交的 $2s$ 项集组成、所有值均在 $J$ 的积中，有一组含 $U_J$ 至少 $s$ 项。故若这些组都来自某个重子表，只需在 $U_J$ 上按 $s$ 项门槛刺穿即可。

<a id="proof"></a>
## 2　抽样和选点

按概率 $1/(s d^{1/h})$ 独立抽取每个标号。一个 $s$ 项集被抽到的概率至少为 $(1-e^{-1})d^{-1/h}$，因为 $1-e^{-x}$ 在 $[0,1]$ 上凹。一份见证因此至少有 $(1-e^{-1})^h/d$ 的概率留下元组。区间内至少 $d$ 份不交见证同时落空的概率至多 $\exp(-(1-e^{-1})^h)$。每个成功区间至少贡献一个不同取值。对任一不交区间族比较期望，抽样后的取值数至多为 $C$ 乘抽样数，得到 (1)。

只在出现过的有限取值上操作。从当前最小值开始，向右取到首个使前缀的 $\nu$ 不小于 $d$ 的位置，把此位置选入，在下一位置重新开始。无此位置则停。每个选点对应一个不交区间，故有 (1) 的费用。剩余空档的 $\nu$ 严格小于 $d$，包括两端空档。对空档按 $\nu\in[2^j,2^{j+1})$ 分组应用 (1) 并求和得到 (2)。

对空档取最大不交见证族的支持并为 $U_J$。若一个大积每组都还能在并集外留下 $s$ 项，就多出一份不交见证，矛盾。证毕。

<a id="poly"></a>
## 3　用于实数读数

每个标号附固定个任意实数。对有序 $h$ 元组计算一个固定整系数多项式商的绝对值，取二进对数 $\lambda$，仅在分子分母非零且 $\lambda\ge1$ 时记值 $\lfloor\log_2\lambda\rfloor$。允许有界多个固定公式，或每标号另存任意实数供公式使用。在子集 $E$ 上，对每个公式用 [1483 式 (3)](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#count)，参数个数 $O(|E|)$，次数和对数高度固定。按奇偶各取被占用的档，每档各选一个读数，同一奇偶中相邻读数至少翻倍。因此不同档数至多 $O(|E|)$。这里允许实参数任意大，常数与参数值无关。

<a id="english"></a>
# Selecting intervals from disjoint products with linearly many observed values

**Abstract.** Suppose at most linearly many distinct values of an ordered tuple function occur on any subset of its ground set. We select a short list of values. For each gap in this list a small subset of the ground set meets every sufficiently large product with all values in the gap. The tuple function need not be constant on the product.

## 1. The selection lemma

There are $n$ labels. Some ordered $h$-tuples have values in a totally ordered set, with $h$ fixed. On any subset $E$ of labels at most $C|E|$ distinct values occur on tuples from $E$. Fix an integer $1\le s\le n$ and write $r=n/s$. A witness for an interval $I$ is an ordered Cartesian product of $h$ pairwise disjoint $s$-sets of labels such that every tuple has a value in $I$. Denote by $\nu(I)$ the largest number of witnesses with mutually disjoint supports, counting all $hs$ labels of a witness as its support.

**Lemma.** If $1\le d\le r$, any disjoint family of intervals contains at most
$$
                          O_{h,C}(r d^{-1/h})                      \tag{1}
$$
members with $\nu(I)\ge d$. One can select this many values or fewer so that every gap $J$ between them, including the end gaps, satisfies $\nu(J)<d$. To each gap assign a set $U_J$ with
$$
 \begin{aligned}
    |U_J|&\le hs\,\nu(J),\\
    \sum_J \nu(J)^p&\le C_{h,C,p}r d^{p-1/h}\qquad(p>1/h).
 \end{aligned}                                                     \tag{2}
$$
For every product of $h$ disjoint sets of $2s$ labels each with all tuple values in $J$, one of these sets contains at least $s$ labels of $U_J$.

## 2. Proof

Select labels independently with probability $1/(s d^{1/h})$. An $s$-set is hit with probability at least $(1-e^{-1})d^{-1/h}$ by concavity of $1-e^{-x}$ on $[0,1]$. A witness therefore supplies a surviving tuple with probability at least $(1-e^{-1})^h/d$. For an interval with at least $d$ disjoint witnesses, the probability that all fail is at most $\exp(-(1-e^{-1})^h)$. Each successful interval in a disjoint family supplies a distinct value. Compare the expected count with the upper bound $C r d^{-1/h}$ on the expected number of observed values to get (1).

Work on the finite list of all observed values in increasing order. Starting at the smallest remaining value, take the first position at which the current prefix has $\nu\ge d$, select that position and restart strictly to its right. Stop if the threshold is never reached. The intervals charged to the selections are disjoint, giving (1). The gaps have $\nu<d$ by minimality. Apply (1) to the disjoint gaps with $2^j\le\nu<2^{j+1}$ for each nonnegative integer $j$ and sum the geometric series to obtain (2).

For each gap take the union of the supports of a maximum collection of disjoint witnesses as $U_J$. If each set of the larger product had at least $s$ labels outside this union, an additional witness would be disjoint from the whole collection. This proves the last assertion. $\square$

## 3. Double logarithmic bins from arbitrary real data

Give each label a bounded number of real coordinates. On each ordered tuple evaluate a fixed quotient of integer polynomials in these coordinates. Let $\lambda$ be the binary logarithm of its absolute value and use the value $\lfloor\log_2\lambda\rfloor$ where the numerator and denominator are nonzero and $\lambda\ge1$. One may also use boundedly many fixed formulas or store additional arbitrary real readings on the labels.

On a nonempty subset $E$ the [doubling estimate, Section 3](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#english) applies with $O(|E|)$ parameters, bounded degree and bounded logarithmic coefficient height. Take one reading per occupied bin and split the bins by parity. The readings at least double from one bin to the next of the same parity. Thus there are at most $O(|E|)$ distinct bins. This supplies the hypothesis of the lemma without a height restriction on the real coordinates.
