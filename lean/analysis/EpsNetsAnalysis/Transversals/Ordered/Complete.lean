module

public import EpsNetsAnalysis.Transversals.Ordered.Sample

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


open LocalSample Real Shallow

variable {C : Type} [Fintype I] [Fintype J] [DecidableEq J] [DecidableEq C] [Nonempty I]
    {tag : J → C} {ord : C → I → κ} {U : C → Finset I} {G : J → Finset I}
    {b h c : ℕ} {A : I → Test 4} {t : ℝ}


def factor (s h c : ℕ) := rate s h*(2*c*4^(s+1)) + 1

theorem factor_ge (s : ℕ) (a : 1 ≤ h) (c : ℕ) :
    (c:ℝ)*4^(s+1) ≤ factor s h c := by
  have y := mul_le_mul_of_nonneg_right (rate_one s a) (show 0 ≤ 2*(c:ℝ)*4^(s+1) by positivity)
  unfold factor
  linarith [show 0 ≤ (c:ℝ)*4^(s+1) by positivity]

theorem Pieces.complete (g : Pieces F tag ord U s (h*b)) (e : 1 ≤ h) (v : 1 ≤ b) (a : 1 ≤ c)
    (p0 : Fintype.card I ≤ 2^(16*b) ∨ Fintype.card J ≤ 2^(16*b))
    (hi : ∀ j, Strict A (G j)) (sub : ∀ j,F j ⊆ G j) (T : 1 ≤ t)
    (y : ∀ j,(Fintype.card I:ℝ) ≤ c*(F j).card*t) :
    ∃ V : Finset I, (V.card:ℝ) ≤ factor s h c * (t*(1+log b)) ∧
      ∀ j,∃ i ∈ V,i ∈ G j := by
  let x := (Fintype.card I:ℝ)/(c*4^(s+1)*t)
  let l := ⌊x⌋₊
  have t0 : 0 < t := by linarith
  have rl := rate_one s e
  have m := log_nonneg (by exact_mod_cast v : (1:ℝ) ≤ b)
  have t1 : 1 ≤ t*(1+log b) := one_le_mul_of_one_le_of_one_le T (by linarith)
  have u : (Fintype.card I:ℝ) < ((l:ℝ)+1)*(c*4^(s+1)*t) :=
    (div_lt_iff₀ (by positivity)).mp (Nat.lt_floor_add_one x)
  by_cases z : l=0
  · refine ⟨univ,?_,fun j => ?_⟩
    · rw [z,Nat.cast_zero,zero_add,one_mul] at u
      rw [card_univ]
      exact u.le.trans (mul_le_mul (factor_ge s e c)
        (le_mul_of_one_le_right t0.le (by linarith)) t0.le
        ((show 0 ≤ (c:ℝ)*4^(s+1) by positivity).trans (factor_ge s e c)))
    have p : (F j).Nonempty := by
      by_contra! n
      have f := y j
      rw [n,card_empty,Nat.cast_zero,mul_zero,zero_mul] at f
      exact (not_lt.mpr f) (by positivity)
    obtain ⟨i,r⟩ := p
    exact ⟨i,mem_univ _,sub _ r⟩
  have l0 : 0 < l := Nat.pos_of_ne_zero z
  have lower : (l:ℝ) ≤ x := Nat.floor_le (show 0 ≤ x by unfold x; positivity)
  have v0 := (le_div_iff₀ (by positivity : 0 < (c:ℝ)*4^(s+1)*t)).mp lower
  have r (j) : 4^(s+1)*l ≤ (F j).card := by
    have p : (4:ℝ)^(s+1)*l ≤ (F j).card := by
      apply le_of_mul_le_mul_right _ (show 0 < (c:ℝ)*t by positivity)
      linarith [y j]
    exact_mod_cast p
  obtain ⟨V,mv,bv⟩ := g.sample l0 e v p0 hi sub r
  refine ⟨V,mv.trans ?_,bv⟩
  have p : (Fintype.card I:ℝ)/l ≤ 2*c*4^(s+1)*t := by
    rw [div_le_iff₀ (by positivity)]
    have le : (1:ℝ) ≤ l := by exact_mod_cast l0
    linarith [mul_le_mul_of_nonneg_right le (show 0 ≤ (c:ℝ)*4^(s+1)*t by positivity)]
  rw [mul_div_assoc]
  have pos : 0 ≤ rate s h := by linarith
  apply (add_le_add (mul_le_mul_of_nonneg_left p (by positivity : 0 ≤ rate s h * (1+log b))) t1).trans_eq
  unfold factor
  ring


end
end EpsNets3D.Transversals.Ordered
