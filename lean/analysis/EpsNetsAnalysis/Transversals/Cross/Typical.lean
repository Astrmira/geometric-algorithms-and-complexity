module

public import EpsNetsAnalysis.Transversals.Cross.Mesh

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


def inner (X : Finset I) (U : ℕ → I → γ) (V : ℕ → I → ζ)
    (z z' : I → ℝ) (i : ℕ) (x : I) (S : Finset I) :=
  initial X (box U V i i) z x ⊆ S ∨ initial X (box U V i i) z' x ⊆ S

def regular (X : Finset I) (F : ℕ → I → α) (U : ℕ → I → γ) (K : ℝ) (i : ℕ) (x : I) :=
  qty X (F i) x ≤ exp K*qty X (U i) x

def sees (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β)
    (U : ℕ → I → γ) (V : ℕ → I → ζ) (z z' : I → ℝ) (K : ℝ) (i : ℕ) (x : I) :=
  regular X F U K i x → ∀ S, inner X U V z z' i x S →
    population X F H x i i ≤ exp (4*K)*S.card

theorem Mesh.visible (r : Mesh X F H U V) (z z' : I → ℝ) (K : ℝ) (i : ℕ) :
    Most X K (259*X.card) (sees X F H U V z z' K i) := by
  have h := (r.vert K i).both (r.hor K i)
  have g := (ranks X (box U V i i) z K).both (ranks X (box U V i i) z' K)
  refine (h.both g).mono ?_ (by linarith)
  rintro x _ ⟨⟨a,b⟩,c,d⟩ e S y
  have t : qty X (box U V i i) x ≤ exp K*S.card := by
    rcases y with m|m
    · exact c.trans (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr (card_le_card m)) (exp_pos _).le)
    exact d.trans (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr (card_le_card m)) (exp_pos _).le)
  apply (a e).trans
  rw [show 4*K=2*K+(K+K) by ring,exp_add,exp_add, mul_assoc,mul_assoc]
  exact mul_le_mul_of_nonneg_left (b.trans (mul_le_mul_of_nonneg_left t (exp_pos _).le))
    (exp_pos _).le

def typical (N D : ℕ) (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β)
    (U : ℕ → I → γ) (V : ℕ → I → ζ) (z z' : I → ℝ) (K : ℝ) (x : I) :=
  Surface (view N D X F H x) K ∧ ∀ i ∈ range D,sees X F H U V z z' K i x

theorem Mesh.usual (r : Mesh X F H U V) (z z' : I → ℝ) (K : ℝ)
    (u : 0 < D) (m : X.card ≤ N) :
    Most X K (261*(D:ℝ)^4*X.card) (typical N D X F H U V z z' K) := by
  have e : (1:ℝ) ≤ D := by exact_mod_cast u
  have a : (D:ℝ)^3 ≤ D^4 := pow_le_pow_right₀ e (by decide)
  have b : (D:ℝ) ≤ D^4 := le_self_pow₀ e (by decide)
  have s := (r.coarse.steady K u m).both (Most.steps D (r.visible z z' K))
  apply s.mono (fun _ _ p => p)
  linarith only [mul_le_mul_of_nonneg_right a (Nat.cast_nonneg X.card),
    mul_le_mul_of_nonneg_right b (Nat.cast_nonneg X.card)]

end
end EpsNets3D.Transversals.Cross
