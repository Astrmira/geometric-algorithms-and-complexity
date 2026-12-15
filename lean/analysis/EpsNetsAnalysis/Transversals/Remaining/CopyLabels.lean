module

public import EpsNetsAnalysis.Transversals.Remaining.CopySpace

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {h : ℕ}

theorem same_flip (x y : Word h) : same x y = same y x := by
  unfold same
  congr 1
  ext i; simp [eq_comm]

theorem words (p : 0 < h) (n : ℕ) (t : n ≤ 2^h) :
    ∃ S : Finset (Word h), S.card = n ∧ Far S := by
  induction n with
  | zero => exact ⟨∅,rfl,by simp [Far]⟩
  | succ n ih =>
    obtain ⟨S,q,f⟩ := ih (by omega)
    obtain ⟨y,g⟩ := fresh p (S:=S) (by omega)
    have k : y ∉ S := by
      intro m
      have u := g y m
      simp [same] at u
      omega
    refine ⟨insert y S,by rw [card_insert_of_notMem k,q],?_⟩
    intro a ma b mb v
    rcases mem_insert.mp ma with rfl|l <;> rcases mem_insert.mp mb with rfl|r
    · exact (v rfl).elim
    · rw [same_flip]; exact g _ r
    · exact g _ l
    exact f _ l _ r v

def Code {n : ℕ} (w : Fin n → Word h) := ∀ i j, i ≠ j → same (w i) (w j) < 6*h

theorem labels (p : 0 < h) {n : ℕ} (t : n ≤ 2^h) : ∃ w : Fin n → Word h, Code w := by
  obtain ⟨S,q,h⟩ := words p n t
  let e := Fintype.equivFinOfCardEq (α:=↥S) (n:=n) (by simpa using q)
  refine ⟨fun i => (e.symm i).val,fun i j a =>
    h _ (e.symm i).property _ (e.symm j).property ?_⟩
  exact fun b => a (e.symm.injective (Subtype.ext b))

def sign (x : Word h) (i : Fin (8*h)) : ℤ := if x i then 1 else -1

theorem sign_square (x : Word h) (i : Fin (8*h)) : (sign x i)^2 = 1 := by
  unfold sign; split <;> decide

theorem sign_sum (x y : Word h) :
    ∑ i, sign x i * sign y i = 2*(same x y : ℤ) - 8*h := by
  have e (i : Fin (8*h)) : sign x i * sign y i = 2*(if x i = y i then 1 else 0)-1 := by
    unfold sign
    cases x i <;> cases y i <;> decide
  simp_rw [e]
  rw [sum_sub_distrib,← mul_sum,sum_boole,sum_const,nsmul_eq_mul,card_univ,Fintype.card_fin,same]
  push_cast
  ring

end
end EpsNets3D.Transversals.Parametric
