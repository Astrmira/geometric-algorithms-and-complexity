module

public import EpsNetsAnalysis.Transversals.Cross.Keep
public import EpsNetsAnalysis.Transversals.Cross.Typical
public import EpsNetsAnalysis.Transversals.TimeGrid.Marks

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

variable {U : ℕ → I → γ} {V : ℕ → I → ζ} {z z' : I → ℝ}

variable {times : I → ℕ} {S : Finset I} {W q : ℝ}


/-- 同一时刻共享交块。不同时刻共享较粗的纵块和较粗的横块。 -/
structure Walk (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β)
    (U : ℕ → I → γ) (V : ℕ → I → ζ) (z z' : I → ℝ) (D : ℕ) (K : ℝ)
    (times : I → ℕ) (A S : Finset I) : Prop where
  group : A ⊆ X
  hit : A ⊆ S
  limit : ∀ x ∈ A,times x < D
  data : ∀ x ∈ A,regular X F U K (times x) x ∧ inner X U V z z' (times x) x S
  common : ∀ x ∈ A,∀ y ∈ A,times x ≤ times y →
    F (times x) x=F (times x) y ∧ H (times y) x=H (times y) y

theorem Walk.weight (r : Walk X F H U V z z' D K times A S) (m : x ∈ A) :
    qty A times x ≤ population X F H x (times x) (times x) := by
  apply Nat.cast_le.mpr
  apply card_le_card
  intro y b
  obtain ⟨a,c⟩ := mem.mp b
  obtain ⟨p,q⟩ := r.common y a x m c.le
  rw [c] at p
  exact mem.mpr ⟨r.group a,box_eq.mpr ⟨p,q⟩⟩

theorem Walk.agreement (r : Walk X F H U V z z' D K times A S) (p : Grid X F H)
    (m : x ∈ A) (n : y ∈ A) (e : times x ≤ times y) (u : i ≤ times x) :
    view N D X F H x i (times y)=view N D X F H y i (times y) := by
  obtain ⟨g,b⟩ := r.common x m y n e
  have a := r.limit y n
  have c := (u.trans e).trans_lt a
  have t := box_eq.mpr (show F i x=F i y ∧ H (times y) x=H (times y) y from ⟨p.first u g,b⟩)
  rw [view_eq _ _ _ _ _ c a,view_eq _ _ _ _ _ c a,field,field,population,population,same X t]

theorem diagonal {v r : ℝ} (p : 0 < r) (e : r / exp W ≤ v)
    (y : v ≤ exp (4*K)*(2*r)) (h : 4*K+log 2 ≤ W) :
    |(log N-log v)-(log N-log r)| ≤ W := by
  have a := log_le_log (div_pos p (exp_pos W)) e
  have b := log_le_log ((div_pos p (exp_pos W)).trans_le e) y
  rw [log_div p.ne' (exp_pos _).ne',log_exp] at a
  rw [log_mul (exp_pos _).ne' (by positivity),log_exp,log_mul (by norm_num) p.ne'] at b
  rw [abs_le]
  constructor <;> linarith

end
end EpsNets3D.Transversals.Cross
