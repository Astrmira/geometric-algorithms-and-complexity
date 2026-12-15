module

public import EpsNetsAnalysis.Transversals.Cross.Family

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

open Raffle Shallow
variable [DecidableEq I] {W C q h : ℝ} {S : J → Finset I} {Y₀ : Finset J}
  {P : I → Test d} {L : ℕ} {Y₁ : ℕ → Finset J}


structure Regime (N D L : ℕ) (M K W q h : ℝ) : Prop where
  clock : ∃ n k m T δ,Schedule D n k m T M K W δ
  cap : W ≤ D
  height : 4*K+log 2 ≤ W
  scale : 0 < q
  thin : 4*q*D ≤ exp W
  rare : 261*M*D^4 ≤ exp K
  span : log N ≤ D
  levels : L ≤ D
  nonempty : 1 ≤ (D:ℝ)
  overhead : 0 ≤ h
  buffer : M*h ≤ W

omit [DecidableEq I] in
theorem Regime.pos (r : Regime N D L M K W q h) : 0 < M := by
  obtain ⟨_,_,_,_,_,e⟩ := r.clock
  exact lt_of_lt_of_le zero_lt_one e.cap

omit [DecidableEq I] in
theorem Regime.small (r : Regime N D L M K W q h) (g : Mesh X F H U V) (m : X.card ≤ N)
    (z z' : I → ℝ) :
    M*(failSet X (typical N D X F H U V z z' K)).card ≤ X.card := by
  have e : 0 < D := by exact_mod_cast r.nonempty
  have p := g.usual z z' K e m
  unfold Most at p
  have u := (mul_le_mul_of_nonneg_right r.rare (Nat.cast_nonneg _)).trans p
  apply (mul_le_mul_iff_right₀ (show 0 < 261*(D:ℝ)^4 by positivity)).mp
  linarith only [u]

omit [DecidableEq I] in
theorem Regime.local (r : Regime N D L M K W q h) (m : X.card ≤ N) : log X.card ≤ D := by
  rcases X.card.eq_zero_or_pos with a|a
  · simp [a]
  exact (log_le_log (by positivity) (Nat.cast_le.mpr m)).trans r.span

def thick (Y₀ : Finset J) (S : J → Finset I) (E : Finset I) (i : ℕ) (q : ℝ) :=
  Y₀.filter fun j => 2^i/(4*q) ≤ ((S j ∩ E).card:ℝ)

variable [Fintype I]

theorem Regime.outside (r : Regime N D L M K W q h) (m : A.card ≤ N)
    (dim : 4 ≤ d) (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (S j))
    (b : M*A.card ≤ X.card) :
    Budget S (fun i => thick (Y₁ i) S A i q) L M (1600*q*d*X.card*D^2) := by
  have e := r.scale
  have p := r.pos
  apply Budget.constant (C:=4*q*(400*d*D*A.card))
  · intro i l
    exact increase (exceptional_net dim r.nonempty (r.local m) (y i l) (by positivity))
      (by positivity)
  have u := mul_le_mul_of_nonneg_left b (show 0 ≤ 1600*q*d*D*D by positivity)
  have v := mul_le_mul_of_nonneg_left (Nat.cast_le.mpr r.levels : (L:ℝ) ≤ D)
    (show 0 ≤ M*(4*q*(400*d*D*A.card)) by positivity)
  linarith only [u,v]

end
end EpsNets3D.Transversals.Cross
