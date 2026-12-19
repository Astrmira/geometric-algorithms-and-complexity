# 770　截点可以有许多来源，只查当前的一份

2026-12-19 · [English proof](#english) · [余量](763_a_geometric_reserve_for_the_first_observed_stop.md#main) · [条带](765_recovering_a_mark_inside_a_strip_from_two_lateral_scans.md#main) · [内线](769_an_interior_trace_to_a_post_beyond_the_target_join.md#main) · [固定站数](612_exponential_wall_costs_for_the_entire_unsampled_population.md#launch)

<a id="main"></a>

## 1　三态同时抽薄

固定 612 的 $A$。其余每个标号有状态 $0<g<1$，依次为未入样、纯边标记、真面，概率为 $1-p,p/2,p/2$。表 $T$ 按逐项次序比较。可以固定一些常驻几何资料。

给定一张按状态构造的有限名单 $\mathcal B(T)$，条目只按名字去重。不同表可出现同样的名字。不要求成员资格单调。固定常数 $a$。给名字 $v$ 定义
$$
 h_v(T)=\min\left\{\#\{i:U_i\ne T_i\}:
 \begin{array}{l}
        P\le U\le T,\quad |\operatorname{supp}P|\le a,\\
        v\in\mathcal B(V)\quad\text{对一切 }P\le V\le U
 \end{array}\right\}.                                             \tag{1}
$$
空最小值为无穷。可规定 $P$ 还要保留名字本身的若干必要标号，例如指定的一条边与两张真面。这样的要求固定于名字，均计入 $a$。以固定规则选一份最优的 $(P,U)$。

**定理 1。** 对任意放回 $J$，有
$$
        h_v(T+J)\le h_v(T)+|J| .
$$
若 $h_v(T+J)<h_v(T)$，在 $T+J$ 上选出的 $P$ 一定有一项支撑来自 $J$。

现把 $T$ 独立降至 $T_*$。有一常数 $0<\delta<1$，使每项在给定旧状态时，降至任一不高于原来的状态都有至少 $\delta$ 的概率。含保留原状。则
$$
  \boxed{\displaystyle
         \mathbb E\#\{v:h_v(T)\le j\}\le
                 \delta^{-a-j}\mathbb E|\mathcal B(T_*)| .}       \tag{2}
$$

**证明。** 旧证据仍是新表的候选，增加的改动数至多 $|J|$。反向若新证据的 $P$ 未用到 $J$，取 $U\wedge T$ 作上端即可得到旧表证据。对 $J$ 外各项不变，$J$ 内原先无需改动的仍无需改动。故费用不增。

给定旧表，让 $T_*$ 在 $\operatorname{supp}P$ 和所有改动处恰取 $U$ 的状态，就有 $P\le T_*\le U$。该事件的概率至少为 $\delta^{a+j}$。按名字相加，不计有多少种证据，得 (2)。$\square$

同一证明可用于只降真面、只降纯标记等阶段。只要改用 $U\wedge T_*$，并在 $\operatorname{supp}P$ 保持旧状态，就有 $h_v(T_*)\le h_v(T)$。后一保持结论不需要 (2) 中降至每种状态的概率下界。

<a id="scan"></a>

## 2　插入后不用找旧证据

给每个名字固定一份竖列记录。在 $h_v(T)$ 上加 764 的竖列秩。也可用一个在出现额外接触以前满足同样增长条件的局部高度检验。765、769 仍成立，竖列秩用闭区间计、旧开列没有其他截高时可取 $b=2$。若有至多 $e$ 个例外，765 可用 $b=2+e$。

确实放回以前不必把来源表选给读取者。唯一需要它的情形，是放回后某个旧高度处出现原来没有的生效记录。竖列秩此时只增不减。故 (1) 的值严格变小，定理 1 说明在**新表**列出当前 $\operatorname{supp}P$ 即可。该论证也允许另要求一个固定高度区间，前提是比较沿用的全部新旧高度都在该区间内，且区间本身在保留必要标号时不变。

若 $\mathbb E|\mathcal B(T_*)|=O(N)$，给各名字用 763 的余量，取 $0<\lambda<\delta$，则对某个 $c>0$
$$
               \mathbb E\sum_{v:\,K_v\ge h_v(T)}e^{cK_v}=O(N).
                                                                     \tag{3}
$$
由独立性，对 $K_v=j$ 用 (2) 求和即可。每个名字若按秩从一处固定中心在两方向取前 $O(1+K_v)$ 个真实高度，式 (3) 对实际取到的高度记录仍成立，只需略降指数。常数个同高按重数算。

<a id="restore"></a>

## 3　直接用一张小表给两种权计费

可令真面以 $1/2,1/4,1/4$ 的概率分别保持、降至纯标记、降至未入样。纯标记以 $1/2$ 的概率保留。这样 $\delta=1/4$，小表中真面及纯标记的概率分别为 $p/4,3p/8$。给定小表，除常驻者外各项独立。小表纯标记升真面的概率为 $1/3$，小表未入样项的三个恢复概率正比于 $1-p,p/4,p/8$。由 763 第 3 节可取 $D=10$。

若小表名单长度逐份满足
$$
      |\mathcal B(T_*)|=O(1+|L_*|^2+H_*+m_{L_*}),
$$
则上述 $O(N)$ 假设成立。这里 $L_*$ 为含 $A$ 的小表入样集，$H_*$ 为 611 固定站及起始列的非 $A$ 入样截点总数。每项入样概率为 $O(p)$，前两项和三重交项由独立性即得。对 $H_*$ 按 612 第 2 节逐出发事件计。指定身份以外的原标号由 $A$ 截到的距离有 $p$ 尺度几何尾，此后非 $A$ 入样率为 $5p/8$，故同样成立。使用再抽薄的小表时，任意固定正概率的各级保留也给出相同阶的计数。

式 (1) 允许遍历有限状态表，只用于存在性。要把某类实际端线列为零代价名字，仍须证明在保留常数个标号后的**全部**允许减少中，都能从 $\mathcal B$ 读到它。仅有平均保留概率尚不满足这个要求。

<a id="english"></a>

## English proof

### A certificate interval in a product of three states

Fix $A$ of Note 612. Each remaining label independently has state $0<g<1$ with probabilities $1-p,p/2,p/2$, denoting absent, edge only and observed. Compare tables coordinatewise. Given a finite list $\mathcal B(T)$ of distinct names for each table, with no monotonicity assumption, define
$$
 h_v(T)=\min\left\{\#\{i:U_i\ne T_i\}:
 \begin{array}{l}
            P\le U\le T,\quad |\operatorname{supp}P|\le a,\\
            v\in\mathcal B(V)\quad\text{for all }P\le V\le U
 \end{array}\right\}.
$$
Empty minima are infinite. One may require $P$ to retain fixed defining labels of the name, counted within $a$. Break ties deterministically.

**Theorem 1.** Inserting $J$ raises $h_v$ by at most $|J|$. If it lowers $h_v$, the optimizing $P$ at the new table has a support label in $J$. If $T_*$ independently lowers the coordinates of $T$, assigning conditional probability at least $\delta>0$ to each possible lower or equal state, then
$$
         \mathbb E\#\{v:h_v(T)\le j\}
             \le\delta^{-a-j}\mathbb E|\mathcal B(T_*)|.
$$

**Proof.** The old interval remains a candidate under insertion. Conversely, if the new lower certificate avoids $J$, replace its upper endpoint by $U\wedge T$. It still contains the lower certificate, and no coordinate previously unmodified needs a modification now. For the expectation, require $T_*$ to equal $U$ on the support of $P$ and on the modified coordinates. With conditional probability at least $\delta^{a+j}$ this places $T_*$ in the interval. Sum once per name. $\square$

For any partial thinning, retaining the original states on the support of $P$ guarantees $h_v(T_*)\le h_v(T)$ by the same meet argument. This last assertion does not require every lower state to be available.

### Use only the current certificate

Add the closed vertical rank of Note 764 to the threshold. The results of Notes 765 and 769 apply with $b=2$ for an empty gap and Note 765 allows $b=2+e$ with $e$ exceptions. The source list is needed only when an old unchanged height acquires a new active post. Its vertical count cannot have fallen, so listing the support of the **current** optimizer suffices. A fixed height interval restriction is allowed when it is unchanged upon retaining the defining labels and contains the heights in the comparison.

If the expected list size is $O(N)$, use independent reserves of parameter $\lambda<\delta$. Summing the bound of Theorem 1 at $K_v=j$ gives
$$
                    \mathbb E\sum_{K_v\ge h_v(T)}e^{cK_v}=O(N)
$$
for some $c>0$. Taking the first $O(1+K_v)$ actual heights in either direction from a fixed center preserves the bound with a smaller exponent.

### Joint exposure

Retain an observed label with probability $1/2$ and lower it to each other state with probability $1/4$. Retain an edge-only label with probability $1/2$. Then $\delta=1/4$ and the two positive states of the thinned table have probabilities $p/4$ for observed and $3p/8$ for edge only. Conditional on this table the remaining states are independent. Edge-only labels become observed with probability $1/3$. For absent labels the recovery probabilities are proportional to $1-p,p/4,p/8$. Thus $D=10$ in Note 763.

For a list bounded by $O(1+|L_*|^2+H_*+m_{L_*})$ the required expected size holds. The sample $L_*$ includes $A$ and $H_*$ counts the nonfixed sampled heights on the fixed stations and starting columns of Note 611. Pair and triple terms follow by independence. For $H_*$ use Note 612, Section 2, at each defining event. After the geometric search at rate $p$ for the next fixed face the remaining sampling rate outside $A$ is $5p/8$. Further fixed positive retention factors give the same order.

The definition may enumerate finite tables and is used for existence. Claiming zero cost for a particular name still requires a certificate valid for every allowed reduction preserving its specified labels.
