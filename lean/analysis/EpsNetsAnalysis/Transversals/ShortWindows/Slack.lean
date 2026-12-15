module

public import EpsNetsAnalysis.Transversals.ShortWindows.Bill
public import EpsNetsAnalysis.Transversals.ShortWindows.Placement

@[expose] public section

namespace EpsNets3D.Transversals.ShortWindows
noncomputable section
open scoped Classical
open Finset

open Real Occurrences
variable {I J : Type} {D L i j a b d s p : ℕ} {x y w t h r : ℝ}
  {X A : Finset I} {Y : Finset J} {S : J → Finset I}

open CurveOrder Shallow
variable {g t₀ : I → ℝ} {F : J → Finset I} {times : J → I → ℕ}
  {origin : J → ℝ} {B : J → Branch b} {X₀ Y₀ : I → ℝ} {P : I → Test d} {u : I} {c : J}


def slack (s p D : ℕ) := Occurrences.overhead s p+2*log D+1

theorem slack_pos (s p : ℕ) (r : 0 < D) : 0 ≤ slack s p D := by
  have e := log_nonneg (show (1:ℝ) ≤ D by exact_mod_cast r)
  unfold slack
  linarith [overhead_pos s p]

theorem discount (p₀ : 0 < D) (l : i ≤ j) (u : slack s p D ≤ h) :
    Occurrences.overhead s p+tariff D (i,j) ≤ (j:ℝ)-i+h := by
  change Occurrences.overhead s p+log ((D:ℝ)^2*count i j) ≤ _
  unfold count
  push_cast
  rw [log_mul (by positivity) (by positivity),log_pow,log_pow,Nat.cast_add,Nat.cast_sub l]
  push_cast
  unfold slack at u
  have a : (i:ℝ) ≤ j := by exact_mod_cast l
  linarith only [u,mul_le_mul_of_nonneg_left (show log 2 ≤ 1 by linarith [log_two_lt_d9])
    (show (0:ℝ) ≤ j-i+1 by linarith)]

variable [DecidableEq I] {Z : Finset J} {l r₀ : J → ℕ} {A₀ : J → Finset I}

theorem Placement.pieces (v : Placement X Y S F g X₀ Y₀ origin times B D)
    (m : c ∈ Y) (e : Witness (F c) (times c) D w h i j A) :
    A ⊆ piece X₀ Y₀ B (strip X g (tag i j (origin c))) (full (strip X g (tag i j (origin c)))) c := by
  intro x k
  obtain ⟨a,_,u,t⟩ := v.place _ m _ (e.2.2.1 k)
  have d := e.2.2.2.1 _ k
  have z := (in_strip (g:=g) (u:=x)).mpr ⟨a,reaches u d.1 d.2⟩
  exact in_piece.mpr ⟨mem_inter.mpr ⟨z,z⟩,t⟩

theorem Placement.works (v : Placement X Y S F g X₀ Y₀ origin times B D)
    (u : Z ⊆ Y) (l r₀ : J → ℕ) (a : Tag) :
    Supports X₀ Y₀ B (strip X g a) (full (strip X g a)) S
      (assigned Z (fun j => tag (l j) (r₀ j) (origin j)) a) := by
  intro j m x k
  obtain ⟨b,rfl⟩ := member.mp m
  obtain ⟨y,z⟩ := in_strip.mp (mem_inter.mp k).1
  exact v.valid j (u b) x y (ahead z)

end
end EpsNets3D.Transversals.ShortWindows
