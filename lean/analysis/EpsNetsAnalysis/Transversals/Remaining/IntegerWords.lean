module

public import EpsNetsAnalysis.Transversals.Remaining.Cage
public import Mathlib.Algebra.Polynomial.Roots

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open Polynomial

variable {s D L : ℕ}

abbrev Digits (s L : ℕ) := Fin s → Fin L

def digits (s L : ℕ) : Fin (L^s) ≃ Digits s L :=
  (Fintype.equivFinOfCardEq (by simp [Digits])).symm

def encoding (a : Digits s L) : ℤ[X] :=
  ∑ j, C ((a j).val : ℤ) * X^j.val

def reading (a : Digits s L) (d : Fin D) : ℕ :=
  ∑ j, (a j).val * (d.val+1)^j.val

theorem coeff_read (a : Digits s L) (i : Fin s) :
    (encoding a).coeff i.val = (a i).val := by
  rw [encoding,finsetSum_coeff,sum_eq_single i]
  · simp
  · intro j _ ne
    simp [(Fin.val_ne_of_ne ne).symm]
  simp

theorem encoding_inj : Function.Injective (encoding (s:=s) (L:=L)) := by
  intro a b e
  funext i
  have t := (coeff_read a i).symm.trans ((congrArg (fun p : ℤ[X] => p.coeff i.val) e).trans
    (coeff_read b i))
  exact Fin.ext (Int.ofNat_inj.mp t)

theorem encoding_deg (a : Digits s L) : (encoding a).natDegree ≤ s-1 := by
  apply natDegree_sum_le_of_forall_le
  intro i _
  exact (natDegree_C_mul_X_pow_le _ _).trans (by omega)

theorem read_num (a : Digits s L) (d : Fin D) :
    eval ((d.val:ℤ)+1) (encoding a) = reading a d := by
  simp [encoding,reading,eval_finsetSum]

theorem few_same {a b : Digits s L} (h : a ≠ b) {S : Finset (Fin D)}
    (e : ∀ d ∈ S, reading a d = reading b d) : S.card ≤ s-1 := by
  let f : Fin D → ℤ := fun d => (d.val:ℤ)+1
  have inj : Function.Injective f := by intro i j k; unfold f at k;omega
  have pn : encoding a - encoding b ≠ 0 := sub_ne_zero.mpr (encoding_inj.ne h)
  rw [← card_image_of_injective S inj]
  refine (card_le_degree_of_subset_roots (p:=encoding a - encoding b) ?_).trans
    ((natDegree_sub_le _ _).trans (max_le (encoding_deg a) (encoding_deg b)))
  intro z m
  obtain ⟨d,w,rfl⟩ := mem_image.mp (show z ∈ S.image f from m)
  rw [mem_roots pn,IsRoot.def,eval_sub]
  unfold f
  rw [read_num,read_num,e _ w,sub_self]

end
end EpsNets3D.Transversals.Parametric
