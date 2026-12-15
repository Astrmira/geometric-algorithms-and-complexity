module

public import EpsNetsAnalysis.Transversals.Cross.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}

open TimeGrid
variable {F : ℕ → I → α} {H : ℕ → I → β} {N : ℕ}


variable {x : I}

theorem positive (F : ℕ → I → α) (H : ℕ → I → β) (m : x ∈ X) (i j : ℕ) :
    0 < population X F H x i j := pos _ m

theorem lower (m : x ∈ X) (h : X.card ≤ N) (F : ℕ → I → α) (H : ℕ → I → β) (i j : ℕ) :
    0 ≤ field N X F H x i j :=
  sub_nonneg.mpr (log_le_log (positive F H m i j)
    (Nat.cast_le.mpr ((card_le_card (sub _ _)).trans h)))

theorem Grid.up (r : Grid X F H) (m : x ∈ X) (u : i ≤ j) (k : ℕ) :
    field N X F H x i k ≤ field N X F H x j k :=
  sub_le_sub_left (log_le_log (positive _ _ m _ _)
    (Nat.cast_le.mpr (card_le_card (Cross.refine (r.rows u k) m)))) _

theorem Grid.down (r : Grid X F H) (m : x ∈ X) (u : k ≤ l) (i : ℕ) :
    field N X F H x i l ≤ field N X F H x i k :=
  sub_le_sub_left (log_le_log (positive _ _ m _ _)
    (Nat.cast_le.mpr (card_le_card (Cross.refine (r.cols u i) m)))) _

theorem along (N : ℕ) (F : ℕ → I → α) (H : ℕ → I → β) (m : x ∈ X) (i k l : ℕ) :
    exp (field N X F H x i k-field N X F H x i l) =
      population X F H x i l*(population X F H x i k)⁻¹ := by
  rw [field,field,sub_sub_sub_cancel_left,exp_sub,exp_log (positive _ _ m _ _),
    exp_log (positive _ _ m _ _),div_eq_mul_inv]

theorem four (N : ℕ) (F : ℕ → I → α) (H : ℕ → I → β) (m : x ∈ X) (i j k l : ℕ) :
    exp (field N X F H x j k+field N X F H x i l-field N X F H x i k-field N X F H x j l) =
    population X F H x j l*(population X F H x i k*(population X F H x j k)⁻¹*
      (population X F H x i l)⁻¹) := by
  rw [show ∀ a b c d : ℝ,a+b-c-d=(a-d)+(b-c) from fun _ _ _ _ => by ring,
    exp_add,along _ _ _ m,along _ _ _ m]
  ring

end
end EpsNets3D.Transversals.Cross
