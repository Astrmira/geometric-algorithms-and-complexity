# A causal iid-driven process with deterministic all-window strong-net bounds

The stationary version of [compact odometer](../c1-compact-odometer/README.md)
is not mixing: even the root advances periodically. Here we remove that
obstruction without losing **any** starting times, or even changing the
one-site distribution. This is distinct from independent samples.

Take precisely the compact atomless law μ, address tree and countable
rational-centred unit-ball library of compact odometer, with any prescribed
common core B(0,1−η), 0<η<1. There exists a stationary sequence X on
the integers, each term distributed as μ, which is a causal factor of
iid uniform random variables. It is mixing of all orders in the ergodic
theory sense. At each fixed finite address depth the process is finitely
coded from the past with an exponentially decaying coding-radius tail
(constants depend on depth). The sites are pairwise distinct. Simultaneously
on every consecutive N-block and every integer 1≤k≤N the minimum
sample transversal of k-heavy tests satisfies, with R=N/k,

    τ ≥ c min{N, R (1+log₂(1+log₂ R))},
    τ ≥ c min{N, R log₂ N}                 when k≤(log₂ N)^4.

These bounds hold for **every path in the topological support**, not
just eventually almost surely. For any fixed 0<α<2/3 the extra banks
of [stretched odometer](../c1-odometer-stretched/README.md) may also be
included, preserving its bounds on every block with the corresponding
augmented marginal. Neither uniform mixing rates over arbitrary events
nor independent observations nor the unrestricted single-log C1 result
are asserted.

## A finite clock with aperiodic returns and uniform output

For S children (S even, ≥4), emit cyclic sweeps 0,...,S−1. At an eligible
sweep independently choose ordinary with probability 1/2 or special
with probability 1/2. In a special sweep choose j uniformly from the
S symbols and insert one extra j **before** the ordinary occurrence
of (j+S/2) mod S. After a special sweep force the next S sweeps to
be ordinary, then return to eligibility. Ordinary eligible sweeps
return directly to eligibility. In particular successive symbols are
never equal, including across a sweep boundary.

This is a finite Markov chain at emission times: use the eligible
pre-sweep state and deterministic private countdown paths for each
option, with the emission attached to the transition. The return
lengths S and S(S+1)+1 are coprime. Stationary output is uniform:
each excursion on average gives equal counts to every symbol, so
normalizing expected visits per excursion gives the invariant law and
the claimed output. For any v successive activations and any symbol
its count a obeys

    v/(S+1)−2 ≤ a ≤ (1+1/S)v/S + 4.                         (1)

Indeed ≥v/(S+1)−2 full sweeps fit, ≤v/S+2 intersect, and of the latter
at most 1+(v/S+2)/(S+1) are special. Ignoring inserted symbols, the
remaining regular symbols form a consecutive cyclic run of length
at least v−2−v/S. We will only need the lower estimate for this run.

## Causal realization and support

At each integer time start at the root clock (S=16), emit a child
and activate only that child's clock at the next depth, continuing
forever. Every reached clock advances once, every other clock is
frozen. At a node use independent random transition maps indexed by
**global** time: for each possible state draw a transition according
to its law, independently across states, nodes and times. A countable
array at a time is obtained by splitting the digits of one iid uniform.

For clarity, every clock has a finite positive-probability synchronizing
word of maps. All states can reach the eligible state in one common
number m of steps by their fixed countdowns and the two coprime returns
(all sufficiently large integers are nonnegative combinations). At
each successive step prescribe for every state able to reach that
target in the remaining steps an edge retaining this property.
Independent maps realize all these prescriptions with probability p>0.
A run of b activations therefore fails to synchronize with probability
at most (1−p)^floor(b/m).

Build from the infinite past recursively. The root is synchronized
almost surely. Given the whole strict ancestor history, a node's
activation times are fixed and independent of its maps. By iterating
the lower half of (1) it receives at least c_node n−C_node activations
in **every** interval of length n. Thus its stationary state before
each activation is also uniquely determined, and the conditional
output at a specified activation is uniform. Induction gives the
product uniform address law at each time, namely μ. The construction
commutes with time shifts. For a finite truncation, divide the n past
times into as many consecutive epochs as there are clock levels.
Synchronize the root in the first, then every clock of the second
level in the next, and so on. Given synchronized ancestors, their
subsequent activation choices are fixed by the maps, and the
synchronization bound and a finite union bound give failure ≤C exp(−cn).
This event can be checked from the maps alone by propagating all
possible initial states. Thus finite prefixes need only a finite
random past with the asserted tails. Mixing of all orders follows
directly by approximating any finite collection of events pulled
back to the iid stream by finite-time cylinders, independent under
sufficiently separated shifts.

The space of bi-infinite legal clock trajectories with their outputs
is compact: impose the transition and activation constraints at each
node and time on the product of finite discrete spaces. Projection to
the site process is continuous by the shrinking patch neighborhoods.
Hence all support paths have such lifts. If two times share a node and
choose the same next child, the gap in local activation indices falls
from g to at most floor(g/2), since equal emissions are never consecutive.
They must eventually separate, hence represent distinct sites.

## Transferring the geometric estimates

For any one of the bank roots and a parent after q address bits in
that bank put P=2^q. Its visits v in a block of N obey uniformly

    c N/P − 4 ≤ v ≤ C N/P + 8.                              (2)

Indeed iterate (1), including the root. The multiplicative corrections
are bounded above and below by products of (1+1/S) and their reciprocals:
Σ1/S is uniformly bounded since S=2^D and D doubles down the bank.
The additive errors sum geometrically since (1+1/S)/S≤5/16.
There is no demand that the parent be visited at periodic times.

Use the original calendar with z=log₂ N in the near bank, choosing
.4D≤z−q≤.8D. Then v=Θ(2^(z−q)), hence v≪2^D and v≫2^(D/4).
Ignoring the inserted visits leaves a run of distinct consecutive
cyclic slots of length ≥v/2. As in compact odometer §4, complete
isolated groups cover Ω(v) visits after dropping the two cut groups.
Additional visits, even repetitions of slots, cannot offer a cheaper
transversal: each available point projects to its own group and input
and all test signs persist on its descendants. Summing the local bound
over complete groups proves the second inequality. The same argument
with whole isolated groups applies verbatim to the stretched banks
(the root clock then has 24 children).

For k≥(log₂ N)^4 take z=log₂ R large in the far bank, with
t=floor(z−q), T the window end. Now v may exceed 2^D. In the regular
cyclic run every position contains a residue class modulo a divisor
of 2^D of density ≥c/(D·2^T), by the reversed-bit order of compact
odometer §5. It thus receives at least

    c' N/(P D·2^T) − 1 ≥ c' k/(D·2^(T−t)) − 1

visits after adjusting constants, using (2). This tends uniformly to
infinity since 2^(T−t)≤D and D=O(log N). Therefore each
h=ceil(C' D·2^(T−t))-heavy local test is k-heavy for sufficiently
large fixed C'. The identical position projection and summation of
§5 give Ω(R log₂ D). Bounded R or bounded N use the global covering
ball; for smaller k the near bound suffices. This proves both claims.

Run python3 -B check.py for finite checks of legal trajectories,
synchronizing map existence, stationary occupation and the cyclic
residue transfer. The asymptotic result uses the cited geometric proofs.
