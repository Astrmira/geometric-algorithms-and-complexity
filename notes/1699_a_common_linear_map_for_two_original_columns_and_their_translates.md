# 1699　用同一个线性映射压缩两列及其平移

2026-12-26 UTC · 手册第 2 问 · [三列抽取](1697_thinning_three_position_columns_while_matching_both_height_codes.md#main) · [有限表的熵公式](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) · [高斯应用](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

## 1　多出的条件熵系数

给定有限支撑整数随机变量 $X=(X_1,X_2,X_3),U$。用二进熵，记
$$
 \begin{aligned}
 F&=X_1+X_2+X_3,&d&=H(X\mid F),& h&=H(U\mid X),& p&=H(U),\\
 E&=\sum H(X_i),&Y&=\sum H(X_i-U),& Q&=\sum H(2X_i+D-U)
 \end{aligned}
$$
其中 $D$ 是独立公平比特。对 $6/5<\beta\le2$ 写
$$
 l=\beta/3,\qquad r=1-l,\qquad c=2-5\beta/6,\qquad
 \Phi=H(F)+\beta h-2rp-rE-lY .
$$

**定理。** 若 $Q\le 3+Y$，且
$$
                              \Phi+cd>0,                            \tag{1}
$$
则存在 [1505](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) 的有限表满足 $SM^\beta>K^4$。对于 $A=0$，[1697](1697_thinning_three_position_columns_while_matching_both_height_codes.md#main) 相应正余量是 $\Phi+rd$。这里 $c-r=1-\beta/2$。

若只问 $\Phi\le0$ 是否对所有有限整数律成立，则它等价于 $\Phi+cd\le0$ 对所有这类律成立。此等价不需 $Q$ 条件，也不涉及平方项。

先看两个自动的正性。因为 $E\ge H(X)$，且给定 $U$ 能从全部 $X_i-U$ 还原 $X$，有 $Y+p\ge H(X)+h$。用 $2r-l=2-\beta\ge0$ 和 $p\ge h$，得到
$$
          \Phi+cd\le (1-c)(2h-d).
$$
故 $h>d/2$。置
$$
        p'=p-d/2,\quad h'=h-d/2,\quad
        v=(2p'+E-Y)/3 .
$$
式 (1) 左侧等于
$$
           \beta(h'+v)-(E-H(X)+2p').
$$
由 $p'\ge h'>0$ 知 $v>0$。

## 2　同一矩阵的三次读数

先设联合律有理。为使三个槽位均匀，取六段各长 $n$ 的独立词，每段在 $(X,U)$ 的准确联合频数类上均匀抽，三正号列按六种排列分别置入 $(B,C,Z)$。总长 $N=6n$，$n$ 为分母的倍数。记总和词为 $F^*$、平移词为 $U^*$，整份原词为 $X^*=(B,C,Z)$。单字熵乘以 $N$ 与对应词熵的差为 $O(\log N)$，槽位读数先取排列平均。这由各像词在自己的频数类上均匀及多项式系数公式得到。

取固定素数 $q>3$，大于各单字整数的跨度，包括三个正号列的并与平移列。模 $q$ 只用于抽取，最后所有读数仍取普通整数。取 $k=\lfloor Nd/(2\log_2 q)\rfloor$。存在一个 $k\times N$ 的模 $q$ 矩阵 $L$，使
$$
        T=(LB,LZ,LU^*),\qquad H(T\mid F^*)\ge 3k\log_2 q-O(\log N). \tag{2}
$$

**两个正号读数。** 先固定 $F^*$。对任意 $(a,b)\ne(0,0)$，给定单字 $F$，非恒定系数向量 $(a,0,b)$ 的置换在模掉 $(1,1,1)$ 的二维空间中张成全空间。确实，交换两个系数不等的位置并相减得到坐标差，所有坐标差在 $q>3$ 时张满该商。可选两种排列构成基，同时再施加任意共同置换仍为基。故由这两种读数和 $F$ 可以还原三个模 $q$ 单字，再还原整数。用条件熵次可加性并对共同置换平均，得六种读数的平均条件熵至少 $d/2$。

给定 $F^*$，原词在 $2^{Nd+O(\log N)}$ 个实现上均匀。同理对指定 $aB+bZ$ 的模 $q$ 词，兼容实现数至多 $2^{Nd/2+O(\log N)}$。这包括只固定一列的情形。取两份条件独立的实现，比较两列的差向量。秩零的概率至多 $2^{-Nd+O(\log N)}$，因为两列与和确定第三列。秩一的概率至多 $2^{-Nd/2+O(\log N)}$，对 $q^2-1$ 个非零组合求和即可。

令 $L$ 各项独立均匀。差向量秩为 $i$ 时，两次 $(LB,LZ)$ 相同的概率为 $q^{-ki}$。所以给定 $F^*$ 的碰撞概率对矩阵的期望至多 $q^{-2k}N^{O(1)}$。由 $H(P)\ge-\log_2\sum P_j^2$ 和 Jensen 不等式，
$$
             \mathbb E_L H(LB,LZ\mid F^*)\ge2k\log_2 q-O(\log N).
$$

**平移读数。** 给定 $X^*$，$U^*$ 在 $2^{Nh+O(\log N)}$ 个词上均匀。不同词模 $q$ 不同，碰撞概率对同一随机矩阵的期望至多 $2^{-Nh+O(\log N)}+q^{-k}$。由 $h>d/2$ 得 $\mathbb E_L H(LU^*\mid X^*)\ge k\log_2 q-O(\log N)$。将两个期望相加，链式法则与条件熵单调性给出 (2)。

## 3　条件化与有限表

由 (2) 知 $H(F^*\mid T)\ge NH(F)-O(\log N)$。三份读数的任意非零标量组合都有熵至少 $k\log_2 q-O(\log N)$，因为能补成可逆变换。这特别适用于 $L(B-U^*)$ 和 $L(Z-U^*)$。每个组合都是对应整数词的函数，故条件于 $T$ 后相应词的熵至少减少 $k\log_2 q-O(\log N)$。此外已知 $X^*$ 时只有最后一个读数还能降低 $U^*$ 的熵。

条件熵可以一同实现为普通熵的归一化值。对每个 $T=t$ 的条件律取相应于其概率的整数重数，独立拼接，再除以总重数。输入、输出、条件平移熵均按这些重数相加。必要时用一个整数线性泛函同时保住所有有限取值的区别。于是按每个原字母计，$H(F)$ 至多损失 $o(1)$，$h$ 至多损失 $d/2+o(1)$，$E,Y$ 各至少减少 $d-o(1)$，$p$ 至少减少 $d/2-o(1)$。所以新 $\Phi$ 每字母至少为
$$
             \Phi+(r+r+l-\beta/2)d-o(1)=\Phi+cd-o(1).
$$
这证明第 1 节的等价，反向直接用 $d\ge0$。任意有限律可用有理律逼近。

为实现带平方项的表，条件化后加独立的 $N$ 个公平比特组成的词 $D^*$，取
$$
          a=t=0,\quad (b,c_{\rm pos},z)=(2B,2C+D^*,2Z),\quad
          v_{\rm shift}=2U^* .
$$
两码均为 $2F^*+D^*$，每字母输出熵至少 $H(F)+1-o(1)$，条件平移熵至少 $h'-o(1)$。各列原位与移后熵有如下上界，略去 $o(1)$。
$$
\begin{array}{c|cc}
            &\text{原位}&\text{移后}\\ \hline
 a&0&p'\\
 b,z & E/3-d/2 &Y/3-d/2\\
 c_{\rm pos}& E/3+1 &Y/3+1
\end{array}
$$
最后一行不要求压缩。移后平方项只需 $Q/3$，由条件化不增平均熵和单字次可加性可知。表中按 $Q\le 3+Y$ 放宽。

用 [1505 第 3、4 节](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) 的独立块补齐，三个特殊列各用速率 $p'/3$，自由平移用速率 $v$。具体地，若总字母数为 $N_0$，各参数取二的相应速率乘 $N_0$ 次幂向上取整。块内均匀取记录及允许平移，输出的熵增等于记录数对数，读数熵用相应值数对数作上界。三个正号列的移后减原位预算原本均为 $(Y-E)/3$，因而同时平衡。四列最大读数熵之和减输出熵每字母至多
$$
                    E-d-H(F)+2p'+o(1)=E-H(X)+2p'+o(1),
$$
条件平移熵至少 $h'+v-o(1)$。由 [1510 的熵公式](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) 得结论。若原律非有理且 $Q=3+Y$，先保留 (1) 的严格余量，用有理逼近造成的 $o(1)$ 额外平方项开销可直接计入分子。$\square$

<a id="english"></a>

# A common linear map for two original columns and their translates

For a finite integer law on $(X_1,X_2,X_3,U)$ use the notation of Section 1, with binary entropies and an independent fair bit $D$. For $6/5<\beta\le2$ put $l=\beta/3$, $r=1-l$, $c=2-5\beta/6$.

**Theorem.** If $Q\le3+Y$ and $\Phi+cd>0$, there is a [finite table](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) with $SM^\beta>K^4$. Separately, the universal validity of $\Phi\le0$ for finite integer laws is equivalent to that of $\Phi+cd\le0$, without any square constraint.

**Proof.** Since $E\ge H(X)$, $Y+p\ge H(X)+h$, $p\ge h$ and $2r\ge l$, we have $\Phi+cd\le(1-c)(2h-d)$. Thus $h>d/2$. Set $p'=p-d/2$, $h'=h-d/2$ and $v=(2p'+E-Y)/3$. The slack equals $\beta(h'+v)-(E-H(X)+2p')$, so $p'\ge h'>0$ implies $v>0$.

Start with a rational law. In each of six independent blocks of length $n$ divisible by the denominator, take a uniform word of exact joint type. Assign the three columns to $(B,C,Z)$ by the six permutations. Denote their concatenated tuple by $X^*$, its sum by $F^*$ and the shift by $U^*$, all of length $N=6n$. The entropy of each resulting image word is $N$ times the permutation-averaged letter entropy up to $O(\log N)$ by uniformity on type classes and multinomial counts.

Fix a prime $q>3$ exceeding the spans of the union of the three column alphabets and the shift alphabet. Set $k=\lfloor Nd/(2\log_2 q)\rfloor$. We claim that a common matrix $L$ of size $k\times N$ over the prime field satisfies (2). Only this selection step uses the field.

Condition on $F^*$. For $(a,b)\ne0$ the permutations of $(a,0,b)$ span the two-dimensional quotient by $(1,1,1)$. Subtract two permutations differing by a transposition of unequal entries to get a multiple of a coordinate difference. The differences span the quotient since $q>3$. Choose two permutations forming a basis. They remain a basis under a common permutation. The two readings and the integer sum recover the original letters, by the choice of $q$. Subadditivity and averaging over common permutations show that the average conditional entropy of the single reading given the sum is at least $d/2$.

Given $F^*$ the word $X^*$ is uniform on $2^{Nd+O(\log N)}$ choices. Fixing the residue word $aB+bZ$ leaves at most $2^{Nd/2+O(\log N)}$ choices by conditional type counts. Compare two independent choices given the sum. Rank zero for the differences of $B,Z$ has probability at most $2^{-Nd+O(\log N)}$, since the two columns and sum determine the third. Rank one has probability at most $2^{-Nd/2+O(\log N)}$ by taking a union over nonzero pairs $(a,b)$.

For a uniform random $L$ the collision probability of the two readings for rank $i$ is $q^{-ki}$. Hence their conditional collision probability averaged over matrices is at most $q^{-2k}N^{O(1)}$. The entropy lower bound by negative log collision probability and Jensen's inequality yield
$$
             \mathbb E_L H(LB,LZ\mid F^*)\ge2k\log_2 q-O(\log N).
$$
Given $X^*$, the shift is uniform on $2^{Nh+O(\log N)}$ words with different residues. Its expected collision probability under the same matrix is at most $2^{-Nh+O(\log N)}+q^{-k}$. As $h>d/2$, the expected entropy of $LU^*$ given $X^*$ is at least $k\log_2 q-O(\log N)$. Add these bounds and apply the chain rule to get a matrix satisfying (2).

Conditioning on $T=(LB,LZ,LU^*)$ costs the sum word only $O(\log N)$ entropy. Every nonzero scalar combination of the three readings has entropy at least $k\log_2 q-O(\log N)$ by completing it to an invertible transformation. In particular, each of $B,Z,U^*,B-U^*,Z-U^*$ determines such a combination and loses at least that much entropy. Given $X^*$ only the final reading can reduce shift entropy.

To realize all conditional entropies simultaneously, independently concatenate the laws given $T=t$ with integer multiplicities proportional to their probabilities. Normalize by total multiplicity. A single integer linear form can preserve all distinctions on the finite sets. Per letter, $E,Y$ each decrease by at least $d-o(1)$, $p$ decreases by at least $d/2-o(1)$, $h$ decreases by at most $d/2+o(1)$, and $H(F)$ loses $o(1)$. The new $\Phi$ per letter is at least $\Phi+(2r+l-\beta/2)d-o(1)$. This proves the equivalence by continuity, since $2r+l-\beta/2=c$ and $d\ge0$.

For the table use the same conditional laws and add an independent fair bit word $D^*$. Set the negative column and clock exponent to zero, the positive columns to $2B,2C+D^*,2Z$, and the shift to $2U^*$. Both codes equal $2F^*+D^*$. Their entropy per letter is at least $H(F)+1-o(1)$ and conditional shift entropy is at least $h'-o(1)$. The budgets are in the table of Section 3. The shifted double of the middle column costs at most $Q/3$ per letter by subadditivity before conditioning, within budget by assumption.

Use the independent blocks of [1505](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) at rates $p'/3$ for each special positive column and $v$ for free shifts. Choose records and allowed shifts uniformly. Code entropy increases by the log record count, while log cardinalities bound reading entropies. The three positive columns initially have the same shifted minus original budget $(Y-E)/3$, so the blocks balance all four columns. Per letter the sum of maximum reading entropies minus code entropy is at most $E-H(X)+2p'+o(1)$, and conditional shift entropy is at least $h'+v-o(1)$. Apply [1510](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy). Rational approximation is harmless even at $Q=3+Y$, since the extra cost can be absorbed by the strict slack. $\square$
