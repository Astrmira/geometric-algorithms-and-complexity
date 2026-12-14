module

public import EpsNetsAnalysis.Transversals.Raffle.Groups

@[expose] public section

namespace EpsNets3D.Transversals.Occurrences
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β : Type} {X : Finset I} {A : Finset J} {Z : Finset α}
  {U : α → Finset I} {F : α → ℝ} {k : J → α} {w : ℝ}


def through (Z : Finset α) (U : α → Finset I) (x : I) :=
  Z.filter fun a => x ∈ U a

theorem incident {x : I} {a : α} : a ∈ through Z U x ↔ a ∈ Z ∧ x ∈ U a := mem_filter

theorem counting (s : ∀ a ∈ Z,U a ⊆ X) (F : α → ℝ) :
    ∑ a ∈ Z,F a*(U a).card = ∑ x ∈ X,∑ a ∈ through Z U x,F a := by
  have r (a) (m : a ∈ Z) : F a*(U a).card = ∑ x ∈ X,if x ∈ U a then F a else 0 := by
    have e : X.filter (fun x => x ∈ U a)=U a := by
      ext x
      rw [mem_filter];exact and_iff_right_of_imp (fun v => s a m v)
    rw [←sum_filter,e,sum_const,nsmul_eq_mul,mul_comm]
  rw [sum_congr rfl r,sum_comm]
  exact sum_congr rfl (fun _ _ => by rw [through,sum_filter])

theorem bill (s : ∀ a ∈ Z,U a ⊆ X) (t : ∀ x ∈ X,∑ a ∈ through Z U x,F a ≤ w) :
    ∑ a ∈ Z,F a*(U a).card ≤ w*X.card := by
  rw [counting s F]
  exact (sum_le_sum t).trans_eq (by rw [sum_const,nsmul_eq_mul,mul_comm])

theorem count (s : ∀ a ∈ Z,U a ⊆ X) (t : ∀ x ∈ X,((through Z U x).card:ℝ) ≤ w) :
    (∑ a ∈ Z,((U a).card:ℝ)) ≤ w*X.card := by
  simpa only [one_mul] using bill (F:=fun _ => 1) s
    (fun x b => by simpa using t x b)

theorem charge [DecidableEq β] {g : α → β} {Y : Finset β} {u : β → ℝ}
    {n : β → ℕ} (s : ∀ a ∈ Z,g a ∈ Y)
    (cap : ∀ y ∈ Y,(Z.filter fun a => g a=y).card ≤ n y)
    (p : ∀ y ∈ Y,0 ≤ u y) (f : ∀ y ∈ Y,n y*u y ≤ w) :
    ∑ a ∈ Z,u (g a) ≤ Y.card*w := by
  rw [←sum_fiberwise_of_maps_to s]
  apply (sum_le_sum (g:=fun _ => w) ?_).trans_eq
  · rw [sum_const,nsmul_eq_mul]
  intro y m
  rw [sum_congr rfl (g:=fun _ => u y) (fun _ b => by rw [(mem_filter.mp b).2]),
    sum_const,nsmul_eq_mul]
  exact (mul_le_mul_of_nonneg_right (Nat.cast_le.mpr (cap y m)) (p y m)).trans (f y m)

end
end EpsNets3D.Transversals.Occurrences
