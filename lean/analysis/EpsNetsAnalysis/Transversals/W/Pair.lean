module

public import EpsNetsAnalysis.Transversals.W.Fees

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

def chance (l : Labels g) (m : Book I) (r k : ℕ) (S : I) (p : Kind) :=
  gate (active l k S p r) (price k (m k S p))

def bill (z : Stops l) (m : Book I) (k j : ℕ) (S T : I) (p q : Kind) :=
  price k (fee z k j S p T (m k S p)) * m j T q

def joined (l : Labels g) (m : Book I) (k j : ℕ) (S T : I) (p q : Kind) :=
  ∑ r ∈ range (5*g.D), chance l m r k S p * chance l m r j T q

variable {m : Book I} {S T : I} {k j : ℕ} {p q : Kind}

theorem chance_pos (a : Plan z m) (r k S p) : 0 ≤ chance l m r k S p :=
  gate_nonneg _ (price_pos _ (a.pos _ _ _))

theorem bill_pos (a : Plan z m) (k j S T p q) : 0 ≤ bill z m k j S T p q :=
  mul_nonneg (price_pos _ (fee_pos z _ _ _ _ _ (a.pos _ _ _))) (a.pos _ _ _)

theorem pay (a : Plan z m) (h : covers z k j S p T) :
    joined l m k j S T p q ≤ bill z m k j S T p q := by
  unfold joined bill
  rw [← marginal a j T q,mul_sum]
  apply sum_le_sum
  intro r _
  apply mul_le_mul_of_nonneg_right _ (chance_pos a r j T q)
  exact (gate_le _ (price_pos k (a.pos k S p))).trans
    (div_le_div_of_nonneg_right (fee_le (a.pos k S p) h) (wp' k).le)

theorem chance_live (a : Plan z m) {r} (h : chance l m r k S p ≠ 0) :
    z.idx S ≤ k ∧ active l k S p r := by
  by_cases e : active l k S p r
  · refine ⟨(a.budget k).wallet.live S p ?_,e⟩
    exact (a.pos k S p).lt_of_ne (fun v => h (by simp [chance,price,←v]))
  exact (h (gate_off e _)).elim

/-- 交叠时段按一个方向计费。无共同格或有零权份额时联合概率为零。 -/
theorem pay_pair (a : Plan z m) (u : g.Touch S T) (k j p q) :
    joined l m k j S T p q ≤ bill z m k j S T p q + bill z m j k T S q p := by
  by_cases e : covers z k j S p T
  · exact (pay a e).trans (le_add_of_nonneg_right (bill_pos a _ _ _ _ _ _))
  by_cases f : covers z j k T q S
  · have rev : joined l m k j S T p q = joined l m j k T S q p :=
      sum_congr rfl fun _ _ => mul_comm _ _
    rw [rev]
    exact (pay a f).trans (le_add_of_nonneg_left (bill_pos a _ _ _ _ _ _))
  apply le_trans _ (add_nonneg (bill_pos a _ _ _ _ _ _) (bill_pos a _ _ _ _ _ _))
  apply le_of_eq
  unfold joined
  apply sum_eq_zero
  intro r _
  by_contra bad
  obtain ⟨s,b⟩ := chance_live a (left_ne_zero_of_mul bad)
  obtain ⟨t,c⟩ := chance_live a (right_ne_zero_of_mul bad)
  exact (covers_pair u s t b c).elim e f

def prob (l : Labels g) (m : Book I) (r : ℕ) (S : I) :=
  ∑ k ∈ range g.D, ∑ p, chance l m r k S p

theorem prob_bounds (a : Plan z m) (r S) : 0 ≤ prob l m r S ∧ prob l m r S ≤ 1 := by
  refine ⟨sum_nonneg (fun _ _ => sum_nonneg fun _ _ => chance_pos a _ _ _ _),?_⟩
  apply le_trans _ (a.total S).le
  exact sum_le_sum fun k _ => sum_le_sum fun p _ =>
    (gate_le _ (price_pos k (a.pos k S p))).trans (cheap k (a.pos k S p))

theorem prob_sum (a : Plan z m) (S) : (∑ r ∈ range (5*g.D), prob l m r S) = 1 := by
  unfold prob
  rw [sum_comm]
  apply Eq.trans _ (a.total S)
  refine sum_congr rfl fun k _ => ?_
  rw [sum_comm]
  exact sum_congr rfl fun p _ => marginal a k S p

end
end EpsNets3D.Transversals.W
