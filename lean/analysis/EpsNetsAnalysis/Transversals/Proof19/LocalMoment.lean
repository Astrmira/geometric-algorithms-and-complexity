module

public import EpsNetsAnalysis.Transversals.Proof19.RowQuotient

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

theorem relation (h : Expands H τ) (z : 2*(d+2) ≤ τ) (l : Low d f) (e : J) :
    moment H τ (f * demand (row (H e))) =
      Fintype.card F * moment H τ (f * pair (H e)) := by
  induction l with
  | monoX S w =>
    rw [moment,eval_mul_X,eval_mul_X]
    have p (a : I → F) : 2*(wt (mask S a)+2) ≤ τ := by
      have u : wt (mask S a) ≤ d := (card_le_card (box_le (in_mask S a))).trans w
      omega
    unfold block avg
    simp only [fun a => shifted_row h (p a) e,←mul_sum,mul_div_assoc]
  | add _ _ a b => rw [add_mul,map_add,a,b,add_mul,map_add,mul_add]
  | smul r _ a =>
    rw [smul_mul_assoc,map_smul,a,smul_mul_assoc,map_smul]
    simp only [smul_eq_mul];ring

theorem localizing (h : Expands H τ) (z : 4*(t+1) ≤ τ) (e : J) :
    Local (moment H τ) t (demand (row (H e))) := by
  intro f d l q
  rw [mul_comm,relation h (by omega) l.sq]
  have k : Low 2 (pair (H e)) := (Low.bit _).mul (.bit _)
  have v : pair (H e)^2 = pair (H e) := by rw [pair,mul_pow,bit_idem,bit_idem]
  have w := (as_state h z).psd ((l.mul k).raise (by omega))
  rw [mul_pow,v] at w
  exact mul_nonneg (by positivity) w

theorem zero_clause (h : Expands H τ) (z : 4*(t+1) ≤ τ) (e : J) :
    Clause (moment H τ) t (row (H e)) := by
  intro f d l q
  let S := row (H e)
  have g : miss S * f * demand S = -(miss S * f) := by
    ext T
    by_cases u : Disjoint S T
    · simp [miss_apply,demand_apply,u,disjoint_iff_inter_eq_empty.mp u]
    simp [miss_apply,u]
  have k : miss S * f * pair (H e) = 0 := by
    ext T
    by_cases u : Disjoint S T
    · have p : H e none ∉ T := disjoint_left.mp u (mem_row none)
      simp [pair,p]
    simp [miss_apply,u]
  have p := relation h (by unfold S at *;omega) ((Low.miss S).mul l) e
  rw [g,k,map_neg,map_zero,mul_zero] at p
  exact neg_eq_zero.mp p

end
end EpsNets3D.Transversals.Hard.Code
