module

public import EpsNetsAnalysis.Transversals.Proof17.Middle

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {o v : Center} {r s t : ℝ} {p : Arc → Center} {a b c : Arc}

def along (o v : Center) (s : ℝ) : Center := (o.1+s*v.1,o.2+s*v.2)

def Between (r s t : ℝ) := (r ≤ s ∧ s ≤ t) ∨ (t ≤ s ∧ s ≤ r)

theorem middle_exists (r s t : ℝ) :
    Between r s t ∨ Between s t r ∨ Between t r s := by unfold Between;grind

theorem affine {l : Form} (b : Between r s t) (h : value l (along o v r) < 0)
    (k : value l (along o v t) < 0) : value l (along o v s) < 0 := by
  let m : ℝ := l.a*v.1+l.b*v.2
  have u (a : ℝ) : value l (along o v a) = value l o + m*a := by
    unfold value m along;simp only;ring
  rw [u] at h k ⊢
  rcases b with ⟨x,y⟩ | ⟨x,y⟩ <;> rcases le_total 0 m with z|z
  · exact lt_of_le_of_lt (add_le_add_right (mul_le_mul_of_nonneg_left y z) _) k
  · exact lt_of_le_of_lt (add_le_add_right (mul_le_mul_of_nonpos_left x z) _) h
  · exact lt_of_le_of_lt (add_le_add_right (mul_le_mul_of_nonneg_left y z) _) h
  exact lt_of_le_of_lt (add_le_add_right (mul_le_mul_of_nonpos_left x z) _) k

theorem no_middle {u w z : Payload} (d : Between r s t)
    (h : Region i u (along o v r)) (k : Region i w (along o v s))
    (l : Region i z (along o v t)) (m : Fails i u w z) : False := by
  obtain ⟨j,y,q,n⟩ := m
  have A := region_iff.mp h j y
  have B := region_iff.mp k j y
  have C := region_iff.mp l j y
  have e : test i z j = test i u j := by simp [test,←q]
  rw [e] at C
  have g := affine d A C
  by_cases a : has u j
  · have f : ¬has w j := by tauto
    simp [test,a,f,linear] at g B
    linarith
  have f : has w j := by tauto
  simp [test,a,f,linear] at g B
  linarith

end
end EpsNets3D.Transversals.Records.Assign
