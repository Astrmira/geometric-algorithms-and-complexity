module

public import EpsNetsAnalysis.Transversals.Rank.State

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

omit [Fintype I] in
theorem line_union (h : Disjoint S T) : line (S∪T) = line S+line T := by
  unfold line
  exact sum_union h

theorem line_univ : line (univ : Finset I) = cost := cost_sum.symm

omit [Fintype I] in
theorem line_le (h : State E t) (u : S ⊆ T) (l : Low d f) (v : d < t) :
    E (line S*f^2) ≤ E (line T*f^2) := by
  simp only [line,sum_mul,map_sum]
  refine sum_le_sum_of_subset_of_nonneg u fun i _ _ => ?_
  have g := h.psd (((Low.bit i).mul l).raise (by omega))
  rwa [mul_pow,bit_idem] at g

omit [Fintype I] in
theorem internal (S : Finset I) : line S * X S = (S.card:ℝ) • X S := by
  unfold line
  rw [sum_mul]
  have l : (∑ i ∈ S,bit i*X S) = ∑ _ ∈ S,X S :=
    sum_congr rfl fun _ u => by rw [mul_comm,X_bit_of_mem u]
  rw [l,sum_const,Nat.cast_smul_eq_nsmul]

theorem State.internal_le (h : State E t) (v : S.card < t) :
    (S.card:ℝ)*E (X S) ≤ E (cost*X S) := by
  have e := line_le h (subset_univ S) (Low.monoX S le_rfl) v
  rwa [X_idem,line_univ,internal,map_smul,smul_eq_mul] at e

theorem Relax.missed (h : Relax R t c E) (v : S.card < t) (s : ¬Cover R S) :
    ((S.card:ℝ)+1)*E (X S) ≤ E (cost*X S) := by
  obtain ⟨j,g⟩ := misses.mp s
  have e := line_le h.toState (subset_univ (req R j ∪ S)) (Low.monoX S le_rfl) v
  rw [line_union g,X_idem,line_univ,add_mul,internal,map_add,map_smul,smul_eq_mul] at e
  have a := h.cover j (Low.monoX S le_rfl) v
  rw [demand,sub_mul,X_idem,one_mul,map_sub] at a
  linarith

end
end EpsNets3D.Transversals.Rank
