module

public import EpsNetsAnalysis.Transversals.Service.Marks
public import EpsNetsAnalysis.Transversals.Octant.Hull

@[expose] public section

namespace EpsNets3D.Transversals.Service
noncomputable section
open scoped Classical
open Finset

open Real TimeGrid Shallow
variable {I J : Type} {S A X : Finset I} {d L : ℕ} {M w h t C E : ℝ}
  {P : I → Test d} {R T V : Finset I → Finset I → Prop}

variable {G Z : J → Finset I} {Y : ℕ → Finset J}

variable {f g : I → ℝ} {H : ℝ}


def Flat (X : Finset I) (f g : I → ℝ) : Class I :=
  fun S A => A ⊆ X ∧ Octant.hull f g (fun x => -g x) X A ⊆ S

theorem rectangle :
    Flat X f g S A ↔ A ⊆ X ∧ ∀ x ∈ X,(∃ y ∈ A,f x ≤ f y) → (∃ y ∈ A,f y ≤ f x) →
      (∃ y ∈ A,g x ≤ g y) → (∃ y ∈ A,g y ≤ g x) → x ∈ S := by
  simp only [Flat,Octant.hull,Finset.subset_iff,mem_filter,neg_le_neg_iff,and_imp]

theorem Flat.swap (h : Flat X f g S A) : Flat X g f S A := by
  rw [rectangle] at *
  exact ⟨h.1,fun _ d a b u v => h.2 _ d u v a b⟩

theorem Flat.reflect (h : Flat X f g S A) : Flat X (fun p => -f p) g S A := by
  rw [rectangle] at *
  simp only [neg_le_neg_iff]
  exact ⟨h.1,fun _ d a b u v => h.2 _ d b a u v⟩

def flatFee (d L : ℕ) (M w H : ℝ) := M*(L*Octant.stripRate d w H)

theorem flat [Fintype I] [DecidableEq I]
    (dim : 4 ≤ d) (n : X.card ≤ 2^L) (e : 0 < w) (a : 0 ≤ H)
    (p : (L:ℝ)+1 ≤ exp H) (f g : I → ℝ) :
    Rate P (Flat X f g) L M w (flatFee d L M w H*X.card) := by
  intro J _ G Y v
  apply Budget.constant (C:=Octant.stripRate d w H*X.card)
    _ (by unfold flatFee;exact le_of_eq (by ring))
  intro i t
  obtain ⟨A,h⟩ := fixed e (R:=Flat X f g) (Y:=Y) (G:=G)
    (fun i r j m => (v _ r _ m).2.2)
  apply Octant.envelopes (Z:=({()} : Finset Unit)) (U:=fun _ => X)
    (D:=fun _ => Y i) (A₀:=A) (fun _ _ => Subset.refl _)
    (fun _ m => ⟨(),mem_singleton_self _,m⟩) _ n a e (by positivity) _ dim
    (fun _ m => (v _ t _ m).1)
  · exact fun _ _ => ⟨f,g,fun x => -g x,fun j m =>
      ⟨(h i t j m).2.1,(h i t j m).2.2,(h i t j m).1⟩⟩
  simpa only [sum_singleton] using mul_le_mul_of_nonneg_right p (Nat.cast_nonneg X.card)

end
end EpsNets3D.Transversals.Service
