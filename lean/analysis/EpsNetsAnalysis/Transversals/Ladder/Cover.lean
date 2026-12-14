module

public import EpsNetsAnalysis.Transversals.Ladder.Step

@[expose] public section

namespace EpsNets3D.Transversals.Ladder
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {x y z a t u v : ℝ}
  {l r i j k d : ℤ} {s : Bool} {m n D : ℕ}


theorem apart (i k l : ℤ) : step i/3 ≤ |edge false i k-edge true i l| := by
  have p : (1:ℝ)/3 ≤ |(k:ℝ)-((l:ℝ)+offset true i)| := by
    unfold offset
    simp only [↓reduceIte]
    rw [le_abs]
    split
    · rcases le_or_gt k l with q|q
      · right;linarith only [show (k:ℝ) ≤ l by exact_mod_cast q]
      left
      linarith only [show (l:ℝ)+1 ≤ k by exact_mod_cast (show l+1 ≤ k by omega)]
    rcases le_or_gt l k with q|q
    · left;linarith only [show (l:ℝ) ≤ k by exact_mod_cast q]
    right
    linarith only [show (k:ℝ)+1 ≤ l by exact_mod_cast (show k+1 ≤ l by omega)]
  rw [edge,edge,show offset false i=0 from rfl,add_zero,←mul_sub,abs_mul,
    abs_of_pos (positive i)]
  exact le_trans (by rw [←div_eq_mul_one_div]) (mul_le_mul_of_nonneg_left p (positive i).le)

theorem cut (p : x ≤ y) (h : label s i x ≠ label s i y) :
    ∃ k,x < edge s i k ∧ edge s i k ≤ y := by
  refine ⟨label s i x+1,?_,?_⟩
  · have e := high s i x
    unfold edge at *
    push_cast
    linarith
  by_contra! u
  have t : edge s i (label s i x)+step i = edge s i (label s i x+1) := by
    unfold edge;push_cast;ring
  exact h (cell.mpr ⟨(low s i x).trans p,u.trans_eq t.symm⟩).symm

theorem choose (p : x ≤ y) (h : 3*(y-x) < step i) :
    ∃ s,label s i x=label s i y := by
  by_contra! v
  obtain ⟨k,a,b⟩ := cut p (v false)
  obtain ⟨l,c,d⟩ := cut p (v true)
  have t := apart i k l
  rw [le_abs] at t
  rcases t with t|t <;> linarith

theorem enclosed (g : label s i x=label s i y) (u : x ≤ z) (v : z ≤ y) :
    label s i x=label s i z :=
  (increasing s i u).antisymm ((increasing s i v).trans_eq g.symm)

end
end EpsNets3D.Transversals.Ladder
