module

public import EpsNetsAnalysis.Transversals.Rim.Offset

@[expose] public section

namespace EpsNets3D.Transversals.Rim
noncomputable section
open scoped Classical
open Finset

open Real Ladder Shell
variable {I J : Type} {X A S : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {σ τ : Bool}
  {g Y : I → ℝ} {p q : I} {f : I → ℕ} {K v : ℝ}

variable {u : Offset b} {Z : Finset ℤ} {a₀ : J → ℝ}

def drop (X : Finset I) (Y : I → ℝ) (σ : Bool) (b : ℕ) (K : ℝ) (ξ : ℤ) (x a : ℝ) :=
  exp K*(block X Y σ (scale b ξ x) a).card < (block X Y σ (parent b ξ x) a).card

theorem lag (e : 0 < b) (u : ShortWindows.time t x i) (r : ShortWindows.time t y j)
    (h : i+2 ≤ j) (ξ : ℤ) : parent b ξ y ≤ scale b ξ x := by
  have l := bounds e (wide u)
  have v := bounds e (wide r)
  have c := growing b h
  rw [double] at c
  norm_num at c
  have w := large b i
  unfold parent scale depth index
  omega

/-- 查询一侧的大损失沿时间层至多每两步就能作一次望远镜求和。 -/
theorem query_drops (e : 0 < b) (y : 0 ≤ v) (c : log X.card ≤ v) (u : 0 < K)
    (h : ∀ p ∈ A,ShortWindows.time t (g p) (f p) ∧ drop X Y σ b K ξ (g p) a) :
    ((A.image f).card:ℝ) ≤ Drops.allowance 2 v K := by
  have r (i) (s : i ∈ A.image f) : ∃ x : ℝ,
      ShortWindows.time t x i ∧ drop X Y σ b K ξ x a := by
    obtain ⟨p,m,rfl⟩ := mem_image.mp s
    exact ⟨_,h _ m⟩
  choose! x₀ m d using r
  apply Drops.shrink (t:=fun i : ℕ => (i:ℤ))
    (C:=fun i => block X Y σ (parent b ξ (x₀ i)) a)
    (B:=fun i => block X Y σ (scale b ξ (x₀ i)) a) _ u y _ _ (fun i t => (d i t).le)
  · exact fun _ _ _ _ q => Int.ofNat_inj.mp q
  · intro i r
    have z : (0:ℝ) < (block X Y σ (parent b ξ (x₀ i)) a).card :=
      lt_of_le_of_lt (mul_nonneg (exp_pos _).le (Nat.cast_nonneg _)) (d i r)
    exact ⟨Nat.cast_pos.mp z,(log_le_log z (Nat.cast_le.mpr (card_filter_le ..))).trans c⟩
  intro i u j v t
  exact along _ _ _ _ (lag e (m i u) (m j v) (by exact_mod_cast t) _)

end
end EpsNets3D.Transversals.Rim
