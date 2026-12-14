module

public import EpsNetsAnalysis.Transversals.Ladder.Cover
public import EpsNetsAnalysis.Transversals.Ladder.Align

@[expose] public section

namespace EpsNets3D.Transversals.Ladder
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {x y z a t u v : ℝ}
  {l r i j k d : ℤ} {s : Bool} {m n D : ℕ}


theorem nested_le (h : i ≤ j) (p : x ≤ y) (q : label s i x=label s i y) :
    label s j x=label s j y := by
  by_contra e
  obtain ⟨l,a,b⟩ := cut p e
  obtain ⟨k,r⟩ := align s i l (j-i).toNat
  rw [Int.toNat_of_nonneg (sub_nonneg.mpr h),add_sub_cancel] at r
  rw [r] at a b
  have g : k ≤ label s i x := ((at_edge s i k).symm.trans_le (increasing s i b)).trans_eq q.symm
  have u : edge s i k ≤ edge s i (label s i x) :=
    mul_le_mul_of_nonneg_left (add_le_add_left (Int.cast_le.mpr g) _) (positive _).le
  exact a.not_ge (u.trans (low ..))

theorem nested (h : i ≤ j) (q : label s i x=label s i y) :
    label s j x=label s j y := by
  rcases le_total x y with p|p
  · exact nested_le h p q
  exact (nested_le h p q.symm).symm

theorem branching (X : Finset I) (g : I → ℝ) (l : ℤ) (h : j=i+(n:ℤ))
    (q : ∀ x ∈ X,label s j (g x)=l) :
    (X.image (fun x => label s i (g x))).card ≤ 2^n := by
  obtain ⟨k,u⟩ := children s i l n
  have f : X.image (fun x => label s i (g x)) ⊆ Ico k (k+(2:ℤ)^n) := by
    intro z m
    obtain ⟨y,a,rfl⟩ := mem_image.mp m
    exact u _ (h ▸ q y a)
  exact (card_le_card f).trans_eq (by
    simp [Int.card_Ico]
    rw [show (2:ℤ)^n=↑((2:ℕ)^n) by push_cast;rfl,Int.toNat_natCast])

theorem lines (X : Finset I) (g : I → ℝ) (s : Bool) (i : ℤ) (x : I)
    (h : j=i+(n:ℤ)) :
    ((Cross.part X (fun x => label s j (g x)) x).image (fun x => label s i (g x))).card ≤ 2^n := by
  apply branching _ _ (label s j (g x)) h
  exact fun _ m => (Cross.mem.mp m).2

end
end EpsNets3D.Transversals.Ladder
