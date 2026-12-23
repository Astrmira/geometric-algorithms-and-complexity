# 998　按单个预测计费，无需枚举端点对

2026-12-23 UTC · [双色抽薄](988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md#main) · [按取用次数计费](990_paying_only_a_logarithmic_moment_of_the_visible_constraints.md#subset) · [Hanneke 的学习定理](https://arxiv.org/pdf/1507.00473#page=7) · [English proof](#english)

<a id="main"></a>

## 1　同时控制所有配对的距离

这里把 [607 的逐点定价](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main) 扩展到双色条件分布、实际标签权和观察到的差异。沿用 988 的抽样。大资料为 $A,B,G$，真面 $R=A\cup B$，$L=R\cup G$。小资料 $\mathcal S$ 含 $A,B',G'$ 及独立给定的辅助资料。权 $\mu_i=p+{\bf1}_{i\in L}$。给定小资料后固定一个二值函数族 $\mathcal F\subseteq\{0,1\}^{[n]}$，VC 维至多 $v$。族可以依赖整份输入，不能再看大资料中的未揭露身份。令
$$
 d_\mu(f,g)=\sum_{f(i)\ne g(i)}\mu_i,\qquad
 d_R(f,g)=\#\{i\in R:f(i)\ne g(i)\}.
$$

**定理 1。** 存在随大小资料一起给出的非负数 $D(f)$，有绝对常数 $C$ 满足
$$
 \begin{aligned}
  d_\mu(f,g)&\le C\big(d_R(f,g)+D(f)+D(g)\big)
                      &&\text{对所有 }f,g\in\mathcal F\text{ 同时成立},\\
  \mathbb E[e^{D(f)}\mid\mathcal S]&\le e^{C(1+v)}
                      &&\text{对每个由小资料给定的 }f.              \tag{1}
 \end{aligned}
$$
特别地，可让 $M$ 个小表名字在大表里任意配对，只收 $M$ 份端点价格。若一端在许多对里反复出现，须按其使用次数计。允许大样本中有少数不相同的位，只按实际相异的真位数另加价。

这里第一行是对每对资料的确定性界，第二行不对事后挑出的最坏一个端点作无条件承诺。$D$ 的定义不使用后续选出的配对。

<a id="train"></a>

## 2　把一份训练样本藏在真面里

固定 $\mathcal S$。令 $q_i=\Pr(i\in R\mid\mathcal S)$。$A,B'$ 上为一，在 $G'$ 上为 $1/3$，其余为 $p/(8-5p)$。各标签独立，且
$$
              \mathbb E(\mu_i\mid\mathcal S)\le 11 q_i .
$$
取 $\tau=1/4$。给定大资料，只有真面才可能被挑入训练。对真面独立地以
$$
                       a_i=(1-e^{-\tau q_i})/q_i\le1/4
$$
的概率挑入。入选时再独立赋予参数 $\tau q_i$、条件为正的 Poisson 次数，其余记零。随机打乱整个多重表。给定小资料而平均大资料后，各次数恰为独立的 $\operatorname{Pois}(\tau q_i)$。总次数 $m$ 的均值为 $\tau Q$，$Q=\sum_i q_i$。给定次数总和时，依次为来自分布 $q_i/Q$ 的独立同分布抽取。

对于任一 $f$，用上述表及其 $f$ 位训练。固定同一个打破平局的方式，使用 [Hanneke，The Optimal Sample Complexity of PAC Learning，定理 2](https://arxiv.org/pdf/1507.00473#page=7) 的多数分类器。训练过的位置一律写回已知位，不增加错误。空表取同一个固定输出。记所得函数为 $P(f)$。算法只读取小资料、训练表及其上的位，不额外读取目标函数。特别地，用同一份随机表训练两个在表上相同的函数，所得预测逐位相同。

记 $E_f=\{i:P(f)(i)\ne f(i)\}$。对由小资料给定的 $f$，存在绝对常数 $a,C_1>0$ 使
$$
          \mathbb E\!\left[\exp\!\left(a\sum_{i\in E_f}q_i\right)
                               \mid\mathcal S\right]\le e^{C_1(1+v)}. \tag{2}
$$
确实在 $m\ge\tau Q/2$ 时，定理 2 给出除去至多 $e^{-t}$ 的概率，
$\sum_{i\in E_f}q_i\le C_2(1+v+t)$，$t\ge0$。右端超过 $Q$ 时自动成立。较小 $m$ 的概率至多 $e^{-\tau Q/8}$，损失总量至多 $Q$。积分并取小的 $a$ 得 (2)。这里使用的是同一算法对所有置信度的尾界。

<a id="weight"></a>

## 3　从平均权到大资料的实际权

给定小资料及完整训练表，未训练位的身份仍按位独立。其条件权均值至多 $11 e^\tau q_i$，因为只条件化了一次概率为 $e^{-\tau q_i}$ 的未入选。每位 $\mu_i\le2$。训练过的位没有错误。由 $[0,2]$ 上指数函数的割线界，对于足够小的绝对 $\gamma>0$，
$$
 \mathbb E\left[\exp\left(\gamma\sum_{i\in E_f}\mu_i\right)
               \,\middle|\,\mathcal S,\text{训练表}\right]
                        \le \exp\left(a\sum_{i\in E_f}q_i\right).
$$
设 $Z_f=\sum_{i\in E_f}\mu_i$。用内部训练随机性 $\mathcal U$ 定义
$$
        D(f)=\log\mathbb E_{\mathcal U}
                    [e^{\gamma Z_f}\mid\mathcal S,A,B,G].
$$
由 (2) 即有 (1) 的第二行。对于已经固定的两份资料，任意两函数以至少 $(3/4)^{d_R(f,g)}$ 的概率在训练表上完全相同。此时 $d_\mu(f,g)\le Z_f+Z_g$。因此
$$
 (3/4)^{d_R(f,g)}e^{\gamma d_\mu(f,g)/2}
      \le\mathbb E_{\mathcal U} e^{\gamma (Z_f+Z_g)/2}
      \le \exp\big((D(f)+D(g))/2\big).
$$
取对数即得第一行。证明没有对候选函数的二元组做并集界。$\square$

<a id="many"></a>

## 4　同一轮可以任意选边

给定大表的一组对象，每个使用有界多个函数及其间有界多个差异。假定一次小表实验中，对每个对象有概率至少 $\delta$ 同时找到所用函数各自的单独名字，成功后单名的累计使用重数至多 $b$。不必让小表认出哪些名字在同一对象中。在大表上令 $Y$ 是这些 $d_\mu$ 的和，$k$ 是对应 $d_R$ 的和，若方向或函数由所用名字重建，须在成功时保持这两个量。对固定 $v$ 与固定 $s\ge1$，
$$
 \mathbb E\sum_{\rm 大}(Y-C k)_+^s
              \le C_{s,v}\frac b\delta\,
                      \mathbb E\#\{\text{小表单名}\}.               \tag{3}
$$
事实上还有正指数矩版本。按 (1) 界住超额，凸性分给各单名，给定小资料用 (1) 第二行即可。$C$ 可取定理 1 的常数。若一份单名给出多种函数，可把它们都放入小表，或按 990 的取最大值办法支付对数矩。若单名恢复可由保住固定个数的身份实现，合并有界多个保留要求仍给常数 $\delta$。单独有正成功概率但成功事件互斥时，不满足这里的假设。

<a id="english"></a>

## English proof

Condition on the small data of Note 988 and choose a binary class of VC dimension $v$. The claim is the simultaneous pseudometric estimate (1) with an exponential moment for each name given by the small data. Let $q_i$ be the conditional real probability. The conditional mean of $\mu_i$ is at most $11q_i$. From the actual real labels retain each with probability $(1-e^{-q_i/4})/q_i\le1/4$. For retained labels generate independent positive-conditioned Poisson counts of means $q_i/4$ before conditioning. Shuffle. Averaging the large data gives independent Poisson counts, hence conditional on the total an i.i.d. sample from the normalized $q$ weights.

Apply Hanneke's Theorem 2 with a common deterministic choice of consistent learner, then overwrite the observed bits. Identical observations give identical predictions. For any target given by the small data, with at least half the mean sample size the theorem gives weighted error $O(1+v+t)$ except with probability at most $e^{-t}$. A smaller sample has probability at most $e^{-Q/32}$ with $Q=\sum q_i$, and the error is at most $Q$. Integration yields (2). Conditional on the training data the unobserved coordinates remain independent and have mean weights at most $11e^{1/4}q_i$. The secant bound for the exponential on $[0,2]$ transfers (2) to the actual error weight $Z_f$ for a sufficiently small exponent.

Define $D(f)$ by the conditional log moment in Section 3. For every pair of targets and every realized large sample the common training draws miss their real disagreements with probability at least $(3/4)^{d_R}$. On this event the two predictions agree, so the actual disagreement weight is bounded by the sum of the two error weights. Cauchy–Schwarz gives (1) simultaneously without enumerating pairs. Summing over successful recovery events and charging each endpoint its own potential gives (3). The names must be recoverable simultaneously for one actual use but need not be listed as tuples.
