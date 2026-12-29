# 1989　参数在移动时，用样本代替切片的代表点

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [参数与编码的共同分割](1988_partitioning_moving_algebraic_codes_and_counting_crossings_on_a_slice.md#main) · [固定坐标的预选](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) · [按参数数目选锥](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) · [有限核验](../experiments/handbook_20261223/moving_codes_and_two_differentials.py) · [English proof](#english)

<a id="main"></a>

## 1　要读的量

给 $n$ 个标号，目标各有至少 $K$ 个标号。写 $R=n/K$。每个目标可以选 [1988](1988_partitioning_moving_algebraic_codes_and_counting_crossings_on_a_slice.md#main) 的一份记录，每标号的 $r$ 个编码坐标由有界表给出，使用 $c$ 个公共实参数。在这些编码上，给每个目标固定多份多项式
$$
                            Q(u)=\sum_{|\alpha|\le D} q_\alpha u^\alpha .
$$
$D$ 固定，系数随目标任意选，同一目标内各标号共用。只检查编码存在的那些标号，且只要求读出实际非零的 $|Q(u)|$。记录数有限，不进入任何代价。下文假定 $r\ge1,\ c\ge0$。

**定理。** 取 $P>r+c$。给任意常数 $\eta,\delta>0$，可在读数之前选有限多份子表和门槛，具有
$$
               R_j\le R/2,\qquad \sum_j R_j^P\le \delta R^P ,
                            \quad R_j=n_j/K_j .                      \tag{1}
$$
另有固定有限多张预选表，给每标号列固定有限多个正数。若目标在每份子表中都未达门槛，就能选一张预选表及有界个正单位，使除至多 $\eta K$ 个标号外，全部所求读数都在固定倍数内等于一个表项乘一个单位。单位可依赖目标，一个读数用哪一项及哪个单位均可逐标号选。

单位数上界、比较倍数均与 $\eta,\delta$ 无关。子表和预选表的份数、单标号的表长可以依赖 $\eta,\delta$ 和固定的维数次数等，但不随 $n,K$、记录数增长。要求 $K$ 大于由这些常数决定的门槛，小 $K$ 时弱网可直接取全部输入。

<a id="pieces"></a>

## 2　小片单列处理

对有限记录把 [1988](1988_partitioning_moving_algebraic_codes_and_counting_crossings_on_a_slice.md#wall) 的改动取得充分小，使全部原先使用的非零多项式值的模至多改变两倍。原来为零的值无须保零。使用参数 $v$，舍弃的公共例外标号数只依赖 $v$ 和固定常数，取 $K$ 大到使之小于 $\eta K/4$。在每个改后记录中，使用改后的共同 $\theta$。

一份切片内的一个连通分支称为片。某个参数下，一个标号有任一允许的改后单根组合在此片内，就将它计入该片。按 [1988](1988_partitioning_moving_algebraic_codes_and_counting_crossings_on_a_slice.md#main)，片可在各切片上统一编号，数量至多 $A_v$，各标号是否计入每个编号有定复杂度的半代数检验，复杂度可依赖 $v$。一个标号可以进入多片。给 $s$ 充分大。按有界 VC 维的强网定理，能预选数量只依赖 $v,s$ 和固定常数的标号，命中所有参数下每个至少有 $n/s$ 个标号的片。确实，单个标号的方程系数可作为定长数据向量，成员关系只用这些数据、共同的分割及参数。对每个片编号取一次强网即可。

以下处理少于 $n/s$ 个标号的片。在 $c$ 维参数上，将全部标号的所有片成员检验的多项式符号一同作 [1379 引理 3](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的锥分解。按检验数乘大分辨率后，有 $O_v(s^c\log^{O_v(1)}(2s))$ 个锥，每锥除去至多 $n/s$ 个标号，其余标号的全部检验都可固定。为使三值符号固定，可以将锥再按开面细分。非冲突测试在各生成元上不会有严格反号，在开面内用全正系数表示，因而要么恒零要么有严格固定符号。生成元数只依赖本次次数维数。

每锥把冲突标号和**在未冲突标号中**不足 $n/s$ 的所有片的未冲突标号合并为一张子表，至多 $(1+A_v)n/s$ 项。它覆盖该锥参数下所有小片。门槛取 $\lceil\eta K/4\rceil$，固定 $v$ 后令 $s$ 足够大，这类在 (1) 的占用至多 $\delta R^P/3$。$c=0$ 时直接收集小片即可。

<a id="representatives"></a>

## 3　大片只用有界次数的代表

固定一份记录，在每个非小片以样本标号的一份单根组合作代表。代表数可依赖 $v$，但每个坐标方程的次数与 $v,s$ 无关。这个区别是用标号样本的理由。

令 $l=\binom{r+D}r$。如 [1591 第 2 节](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english)，在系数空间用各代表的单项式列及 $l$ 个坐标向量作测试。在实际系数所在的同号闭锥内，系数向量可写为至多 $l$ 个极射线向量的正组合，零多项式略去。每个射线向量可取 $l-1$ 个独立测试的带符号余子式列，取向可分别枚举。每一条射线对应一个 $u$ 多项式 $Q_j$。对每个代表，这些多项式的值不会有严格反号。

给全部整室子表设门槛
$$
                      \left\lceil\kappa K/v^{r-1}\right\rceil
$$
其中 $\kappa>0$ 充分小，只依赖 $\eta$、次数及固定常数。每条选用的射线多项式在至多 $C_D v^{r-1}$ 个片上符号不恒。因此只要没有达到子门槛，删去这些片内所有目标出现共损失至多 $\eta K/4$，使用小于向上取整门槛时的严格界。一张室表可能被多次计算，这只放大上界。整室子比值至多 $CR/(\kappa v)$，子表数至多 $Cv^{r+c}$，故先取 $v$ 充分大使其在 (1) 占用至多 $\delta R^P/3$。

各余标号在一非小片内，符号与代表相同。于是
$$
                     |Q(u)|=\sum_j \lambda_j |Q_j(u)|,\qquad
                                    \lambda_j>0 .                   \tag{2}
$$
最大项在 $l$ 倍内给出所需值。此处 $Q$ 在改后编码求值。各代表自身是否属于目标完全无关。

<a id="last"></a>

## 4　从射线向量回到原标号

对每条使用的射线，只需从有界个样本标号各选一组坐标，代入固定阶的余子式，再在当前标号的一组坐标上计算。可以预列全部样本下标、方程和符号，每次只涉及有界个根。用固定维量词消元，对每个标号得到可能的 $Q_j(u)$ 的有限集合。公式的自变量为共同的 $\theta$ 和输出值。每个根都来自专门化后非零的多项式，故纤维有限。任一非零输出值的模可按 [1984 式 (4)](1984_a_finite_list_from_a_small_logarithmic_differential.md#reading) 由有界次系数比的根估计。**这些系数作为 $\theta$ 的多项式，次数与 $v,s$ 无关。** 一次选择的样本编号可逐条射线枚举，无需把全部样本代入同一行列式。

对每份固定选择，将各标号的系数测试按 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) 作参数锥。用另一分辨率 $w$，每锥至多 $n/w$ 个例外，子表数合计 $O_{v,s}(w^c\log^{O(1)}(2w))$。取一份方案同时列出目标全部多项式所选的至多固定多条射线，故只需剔除实际方案中的一个锥的例外。门槛仍为 $\lceil\eta K/4\rceil$。最后取 $w$ 充分大，费用和小于 $\delta R^P/3$。三次分辨率均可保证子比值至多 $R/2$。

测试在锥内的生成元系数提供有界个未知单位，再与 (2) 中的系数相乘。单位数和倍数只依赖固定的原始复杂度。由四批损失和读数扰动界即得定理。$\square$

---

<a id="english"></a>

## Using label samples as representatives on moving slices

There are $n$ labels and finite targets of size at least $K$, with $R=n/K$. Each target can choose a record of Note 1988 with $r\ge1$ code coordinates and $c$ common parameters. A fixed bounded number of polynomials of degree at most $D$ in the code variables may be chosen for each target with arbitrary real coefficients. We ask for estimates of their nonzero absolute values on the specified labels.

**Theorem.** Let $P>r+c$. For any $\eta,\delta>0$ one can preselect boundedly many sublists of size $n_j$ with thresholds $K_j$ satisfying $R_j=n_j/K_j\le R/2$ and $\sum R_j^P\le\delta R^P$. Also preselect boundedly many tables of bounded positive lists per label. A target reaching none of the thresholds can choose one table and boundedly many positive units. Outside at most $\eta K$ labels, all requested estimates are given up to bounded factors by a list entry times one unit. Choices may vary by label. The comparison factors and unit count bounds are independent of $\eta,\delta$. Other bounds may depend on these two numbers and the fixed data, but are uniform in $n,K$ and the record count. Take $K$ sufficiently large in these constants.

**Small pieces.** In Note 1988 choose the changes small enough to preserve each used nonzero absolute polynomial value within a factor two. Finiteness suffices. Discard the common exceptional labels, fewer than $\eta K/4$ for large $K$. Work with each changed parameter.

Call a connected component on a slice a piece. Count a label in a piece if any admissible simple-root combination of its changed equations lies there. The pieces can be indexed uniformly with at most $A_v$ indices. Membership uses a bounded semialgebraic formula for each index, with complexity allowed to depend on $v$. A label may be counted in several pieces. A bounded VC dimension net, on labels viewed as lists of equation coefficients, preselects a sample of size bounded in terms of $v,s$ and the fixed data, meeting every piece of size at least $n/s$ at any parameter.

For all membership tests in $\theta$ use the cone decomposition of Lemma 3 of Note 1379. There are $O_v(s^c\log^{O_v(1)}(2s))$ cones, each with at most $n/s$ conflicting labels after adjusting resolution. One may subdivide by relatively open faces so every nonconflicting sign, including zero, is fixed. Indeed on a face use positive weights on all its generating rays and recall the absence of opposite strict signs. For each cone form a sublist of all conflicting labels and the nonconflicting members of each piece with fewer than $n/s$ nonconflicting labels. Its size is at most $(1+A_v)n/s$ and it contains every small piece for parameters of the cone. Use threshold $\lceil\eta K/4\rceil$. For fixed $v$, taking $s$ large makes the cost at most $\delta R^P/3$. For $c=0$ collect the small pieces directly.

**Large pieces.** Choose as representative of every large piece a sampled label and simple roots placing it there. Their degrees are independent of $v,s$. With $l=\binom{r+D}r$, use the monomial evaluations on representatives and the $l$ coordinate forms to define the closed sign cone of each coefficient vector, as in Note 1591. Express the vector as a positive combination of at most $l$ extreme rays. Each ray may be taken as a signed cofactor vector from $l-1$ independent tests. The corresponding polynomials $Q_j$ have no opposite strict signs on any representative.

Use each whole ambient sublist with threshold $\lceil\kappa K/v^{r-1}\rceil$, with $\kappa$ small depending on $\eta$ and the fixed data. Each chosen ray polynomial varies in sign on at most $C_D v^{r-1}$ pieces. If no threshold is reached, discarding these pieces loses at most $\eta K/4$ target labels in all, by the strict inequality with the rounded-up threshold. The subratios are at most $CR/(\kappa v)$ and the count at most $Cv^{r+c}$. Thus choose $v$ first to keep this cost at most $\delta R^P/3$. On each remaining label of the record,
$$
                    |Q(u)|=\sum_j\lambda_j |Q_j(u)|,\quad \lambda_j>0 .
$$
A largest term estimates this value up to a factor $l$.

**Returning to labels.** Each ray uses only boundedly many sampled labels and a cofactor of fixed order, followed by evaluation on one current label. Enumerate their indices, equations and signs. Elimination in bounded dimension gives a finite set of possible outputs for each $\theta$. Every nonzero output is estimated by roots of absolute coefficient ratios as in Note 1984, Section 4. The degrees in $\theta$ here are independent of $v,s$. No determinant needs the entire sample.

For each choice apply the parameter cones of Note 1976, Section 4, to these coefficients across labels, with a new resolution $w$. Each cone has at most $n/w$ exceptions and the total count is $O_{v,s}(w^c\log^{O(1)}(2w))$. List all rays actually needed together in one choice. Only the exceptions of its selected cone must be removed. Use threshold $\lceil\eta K/4\rceil$ and take $w$ last to make the cost at most $\delta R^P/3$. All three resolutions can ensure subratio at most $R/2$. The generator weights and the ray coefficients provide boundedly many units with the required uniformity. This accounts for the four losses and the initial factor two. $\square$
