# 1390　前面的坐标只需单尺度反集中，最后一个坐标任意

2026-12-24 UTC · 手册第 2 问 · [分位区间](1389_a_determinant_quantile_in_each_heavy_list_suffices.md#main) · [两维自由的旧界](1247_perturbing_only_d_minus_two_coordinates_even_with_arbitrary_dependence_between_labels.md#english) · [English proof](#english)

<a id="main"></a>

## 1　条件只涉及输入的一部分

令 $d\ge2,\ a=d-1,\ b=\lceil(d+1)/2\rceil,\ R\ge2$，取 $0<\delta<1$。记 $\rho=\rho_d$ 为 1389 的常数。令 $Z$ 为前 $a$ 个坐标组成的 $n$ 行随机表，取值于 $[0,1]^a$。不要求各标号独立。设存在 $0<\ell\le1$，使任一标量条目在给定其余全部条目后，对几乎每份条件数据，落入任意长度至多 $\ell$ 的闭区间的条件概率至多
$$
                        \frac{\rho\delta}{4a R^d}.                  \tag{1}
$$

**定理。** 以至少 $1-\delta$ 的概率，对所有在观察 $Z$ 后选取的最后一列实数，都存在大小至多
$$
           C_d R^b\log(2R)(1+\log(1/\ell))^{b-1}                    \tag{2}
$$
的凸集弱 $1/R$ 网。事件只看 $Z$，网可以依赖最后一列。

**证明。** 若 $n\le 4d^2 R/\rho$，取全表即可。其余情况下，在任意 $k=\lceil n/R\rceil$ 项中独立有放回取 $d$ 项，位置对应标号重复的概率至多 $\binom d2/k<\rho/4$。

对任一有序的互异 $d$ 个标号，在 $Z$ 中依次观察其各行。令 $s=\ell/(2\sqrt a)$。每一步从第二行起，选择一个包含前面诸点仿射包的超平面，取其单位法向量的最大绝对分量，至少为 $1/\sqrt a$。给定其余全部标量，当前行到该超平面的距离至多 $s$，只允许该分量对应的条目取某个长至多 $\ell$ 的区间内的值。超平面与分量由前面诸点选定，故可逐个可能的分量应用 (1) 再平均。于是各步到前面仿射包的距离至多 $s$ 的概率至多 (1) 右端。齐次行列式绝对值为这些距离的乘积，至多 $a!$，小于 $s^a$ 的概率至多 $\rho\delta/(4R^d)$。

全表互异标号坏元组数期望至多 $\rho\delta(n/R)^d/4$。由马尔可夫不等式，以至少 $1-\delta$ 的概率这类元组总数不超过 $\rho(n/R)^d/4$，因此每个 $k$ 项内所占比例至多 $\rho/4$。把重复元组加回，1389 的 (1) 同时成立，取 $V=a!,\ \Delta=a!/s^a$，投影为保留常数及前 $a$ 个坐标。由此得 (2)。$\square$

<a id="examples"></a>

## 2　连续与离散扰动

若各标量条件密度至多 $\Lambda$，取 $\ell=\rho\delta/(4a\Lambda R^d)$ 即得
$$
                    O_d(R^b\log(2R)\log^{b-1}(2\Lambda R/\delta)).
$$
若条件分布在等距网格上且单个原子质量不超过 (1) 的右端，可取 $\ell$ 为网格间距的一半。不需要连续密度。五维例子中，若 $\delta^{-1},\Lambda$ 至多是 $R$ 的固定次幂，上界为 $O(R^3\log^3(2R))$。这不限制最后一列的位数，也不提供对任意五维实输入的相同结论。

<a id="english"></a>

## English proof

Put $a=d-1\ge1$, $b=\lceil(d+1)/2\rceil$ and take the constant $\rho$ of 1389. Suppose the first $a$ coordinates form a random table in the unit cube. Given all other entries, each scalar entry has conditional probability at most $\rho\delta/(4aR^d)$ in any closed interval of length $\ell\le1$, almost surely. Then with probability at least $1-\delta$ every subsequent choice of the final real coordinate admits a weak net of size (2).

If $n\le 4d^2R/\rho$ take all labels. Otherwise in every $k$-list, $k=\lceil n/R\rceil$, the repeated-label fraction of ordered $d$-tuples with replacement is below $\rho/4$. Fix an ordered tuple of distinct labels. Expose the projected rows one at a time. From the second row on, take a hyperplane containing the affine span of the preceding rows and a largest absolute component of its unit normal. These choices use only the preceding rows. Conditional on all other scalar entries, distance at most $s=\ell/(2\sqrt a)$ to this hyperplane restricts the selected entry to an interval of length at most $\ell$. Apply the hypothesis separately on the events selecting each component and average. The absolute homogeneous determinant is the product of the successive distances to the previous affine spans. It is at most $a!$ and below $s^a$ with probability at most $\rho\delta/(4R^d)$.

With probability at least $1-\delta$ the total number of bad distinct tuples is at most $\rho(n/R)^d/4$ by Markov's inequality. In any $k$-list this costs at most a $\rho/4$ fraction of all tuples. Including repetitions, 1389 applies with $\Delta=a!/s^a$ simultaneously for all choices of the last coordinate, proving (2). For conditional densities bounded by $\Lambda$, take $\ell=\rho\delta/(4a\Lambda R^d)$. On a grid, half the spacing suffices if the atom bound holds. $\square$
