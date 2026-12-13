module

public import EpsNetsAnalysis.Transversals.Rank.Decompose
public import EpsNetsAnalysis.Transversals.Rank.Indicator

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

variable {w : Finset I → ℝ}

theorem Repr.total (h : Repr E B n w) (a : State E t) : ∑ S,w S=1 := by
  simpa [a.unit] using (h.eq (.one n)).symm

theorem Repr.sq (h : Repr E B n w) (s : Low B f)
    (e : ∀ T : Finset I,T.card ≤ B → f T = if T=S then 1 else 0)
    (l : S.card ≤ B) (d : 2*B ≤ n) : E (f^2) = w S := by
  rw [h.eq (s.sq.raise (by omega)),sum_eq_single S]
  · simp [e S l]
  · intro T _ u
    rcases le_or_gt T.card B with v|v
    · simp [e T v,u]
    simp [h.tail _ v]
  simp

theorem Repr.pos (h : Repr E B n w) (a : State E t) (b : B ≤ t) (l : 2*B ≤ n)
    (S : Finset I) : 0 ≤ w S := by
  rcases le_or_gt S.card B with e|e
  · obtain ⟨f,g,j⟩ := indicator e
    rw [←h.sq g j e l]
    exact a.psd (g.raise b)
  rw [h.tail _ e]

theorem Repr.localized (h : Repr E B n w) (d : 2*B+1 ≤ n)
    (b : B < t) (u : Local E t g) (q : Low 1 g) (S : Finset I) :
    0 ≤ w S*g S := by
  rcases le_or_gt S.card B with v|v
  · obtain ⟨f,l,e⟩ := indicator v
    have a := u l b
    rw [h.eq ((q.mul l.sq).raise (by omega)),sum_eq_single S] at a
    · simpa [e S v] using a
    · intro T _ k
      rcases le_or_gt T.card B with y|y
      · simp [e T y,k]
      simp [h.tail _ y]
    simp
  rw [h.tail _ v,zero_mul]

theorem Repr.exact (h : Repr E B n w) (a : Relax R t c E)
    (b : B < t) (l : 2*B+1 ≤ n) : (opt R:ℝ) ≤ E cost := by
  have p := h.pos a.toState b.le (by omega)
  rw [h.eq (Low.cost.raise (by omega))]
  calc
    _ = ∑ S,w S*(opt R:ℝ) := by rw [←sum_mul,h.total a.toState,one_mul]
    _ ≤ _ := by
      apply sum_le_sum
      intro S _
      by_cases g : Cover R S
      · exact mul_le_mul_of_nonneg_left (by unfold cost;exact_mod_cast g.opt_le) (p S)
      obtain ⟨j,v⟩ := misses.mp g
      have e := h.localized l b (a.cover j) (Low.demand _) S
      rw [demand_apply,disjoint_iff_inter_eq_empty.mp v,card_empty,Nat.cast_zero,
        zero_sub,mul_neg_one] at e
      rw [show w S=0 by linarith [p S],zero_mul,zero_mul]

end
end EpsNets3D.Transversals.Rank
