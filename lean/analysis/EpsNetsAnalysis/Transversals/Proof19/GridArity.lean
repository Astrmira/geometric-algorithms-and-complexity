module

public import EpsNetsAnalysis.Transversals.Proof19.GridMoment

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] [Fintype J] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}

open Curve
theorem dual_bound {S : Finset I} (a : S.card ≤ k) : Small (dual k S) (2*amp I k) := by
  have c (n : ℕ) : |(roots S).coeff n| ≤ amp I k :=
    (coeff_bound S n).trans (pow_le_pow_right₀ (by simp) (by omega))
  refine Small.joined (fun _ => ?_) (fun r => ?_)
  · rw [head]
    have := constant S
    have := abs_le.mp (c 0)
    rw [abs_le]
    omega
  have := abs_le.mp (c (r.val+1))
  rw [abs_le]
  omega

omit [Fintype J] in
theorem moment (a : ∀ j, (req R j).card ≤ k) (b : 2*amp I k ≤ T) :
    Nonempty (Frame R (Unit ⊕ Fin (2*k)) T) := by
  have h : 0 ≤ amp I k := by unfold amp;positivity
  exact ⟨mon k,fun j => dual k (req R j),fun i => (mon_bound i k).mono (by omega),
    fun j => (dual_bound (a j)).mono b,fun i j => mem_req.symm.trans (sign _ i (a j))⟩

def Frame.swap (h : Frame R D T) : Frame (fun j i => R i j) D T :=
  ⟨h.right,h.left,h.right_le,h.left_le,fun i j => (h.sign j i).trans (by rw [comm])⟩

theorem smaller {f s : ℕ} (a : ∀ j, (req R j).card ≤ f)
    (b : ∀ i, (req (fun j i => R i j) i).card ≤ s) (z : k = min f s)
    (u : 2*amp I k ≤ T) (v : 2*amp J k ≤ T) :
    Nonempty (Frame R (Unit ⊕ Fin (2*k)) T) := by
  rcases le_total f s with h|h
  · rw [min_eq_left h] at z
    subst k; exact moment a u
  rw [min_eq_right h] at z
  subst k
  obtain ⟨y⟩ := moment b v
  exact ⟨y.swap⟩

end
end EpsNets3D.Transversals.Hard.Grid
