module

public import EpsNetsAnalysis.Transversals.Dyadic16.Matrix

@[expose] public section

namespace EpsNets3D.Transversals.Dyadic16
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Grid Nav Fusion16
variable {I J E : Type} {k h q i B x y : ℕ} {s : Bool}

open Transfer16

abbrev Core (h k : ℕ) := Item (Rows h k) (Fin (Fintype.card (Rows h k))) (Queries h k)

theorem quadratic (m : 1 ≤ h) : h*(h+3) ≤ 4*2^h := by
  induction h, m using Nat.le_induction with
  | base => decide
  | succ h m ih =>
    by_cases a : h=1
    · subst h;decide
    rw [pow_succ]
    have : 2 ≤ h := by omega
    nlinarith

theorem rows_le (p : 1 ≤ k) (s : k ≤ h) : Fintype.card (Rows h k) ≤ 4^h := by
  apply Nat.le_of_mul_le_mul_left _ (by decide : 0 < 4)
  rw [rows h p]
  have a := (Nat.mul_le_mul_left h (Nat.add_le_add_right s 3)).trans (quadratic (p.trans s))
  apply (Nat.mul_le_mul a (Nat.pow_le_pow_right (by decide : 0 < 2) s)).trans
  rw [mul_assoc,←mul_pow]
  exact le_rfl

theorem query_count (h k : ℕ) : Fintype.card (Queries h k) ≤ 2^(2*k*h) := by
  have a := Fintype.card_le_of_injective (Subtype.val : Queries h k → Choices h k) Subtype.val_injective
  rw [Fintype.card_fun,Fintype.card_fin,square_size,←pow_mul,←pow_mul,←mul_assoc k 2 h,mul_comm k 2] at a
  exact a

theorem count_core (p : 1 ≤ k) (s : k ≤ h) :
    Fintype.card (Core h k) ≤ 2^(2*k*h+2*h+1) := by
  change Fintype.card (Rows h k ⊕ (Fin (Fintype.card (Rows h k)) × Queries h k)) ≤ _
  rw [Fintype.card_sum,Fintype.card_prod (α:=Fin (Fintype.card (Rows h k))),Fintype.card_fin]
  have g := rows_le p s
  calc
    _ ≤ 4^h + 4^h * 2^(2*k*h) := Nat.add_le_add g (Nat.mul_le_mul g (query_count h k))
    _ ≤ 4^h * 2^(2*k*h) + 4^h * 2^(2*k*h) := by
      gcongr
      exact Nat.le_mul_of_pos_right _ (by positivity)
    _ = _ := by
      rw [show (4:ℕ)=2^2 by decide,←pow_mul,←pow_add,add_comm (2*h),pow_succ,mul_two]

theorem sign_dimension (h : ℕ) : Fintype.card (Dyadic16.Axis h)+1+16*h = 20*h+2 := by
  simp [Dyadic16.Axis]
  omega

theorem source (p : 1 ≤ k) (s : k ≤ h) {d : ℕ} (a : 20*h+2 ≤ d) :
    ∃ P : Core h k → Space d,Function.Injective P ∧ Valid P ∧
      short P (2^(144*(k+h))) ∧ lp (Eucl P) ≤ 2^k ∧
      (h:ℝ)*(k+3)/8 ≤ gap (Eucl P) := by
  let _ := exists_query (p.trans s) p
  have q : Solvable (board h k) := possible (positive (p.trans s) p)
  have b := transfer q q.cap (p.trans s) (rows_le p s) ((sign_dimension h).le.trans a) (matrix h p)
  obtain ⟨P,i,v,l,_,x,y⟩ := b
  have e : ((height h k)^8)^9 = 2^(144*(k+h)) := by
    rw [height,show (4:ℝ)=2^2 by norm_num,←pow_mul,←pow_mul,←pow_mul]
    ring_nf
  rw [e] at l
  refine ⟨P,i,v,l,?_,?_⟩
  · rw [y]
    simpa using budget (R:=tests h k) (N:=2^k) (positive (p.trans s) p)
  rw [gap,x,y,le_div_iff₀ (zero_lt_one.trans_le q.one)]
  have t : lp (board h k) ≤ 2^k := by
    simpa using budget (R:=tests h k) (N:=2^k) (positive (p.trans s) p)
  have g : (h:ℝ)*(k+3)*2^k ≤ 4*(2*(opt (board h k):ℝ)) := by
    exact_mod_cast (rows h p).symm.le.trans (Nat.mul_le_mul_left 4 (lower (p.trans s) p))
  apply (mul_le_mul_of_nonneg_left t (by positivity : 0 ≤ (h:ℝ)*(k+3)/8)).trans
  linarith only [g]

end
end EpsNets3D.Transversals.Dyadic16
