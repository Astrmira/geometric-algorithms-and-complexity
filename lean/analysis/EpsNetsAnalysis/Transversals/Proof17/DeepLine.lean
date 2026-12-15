module

public import EpsNetsAnalysis.Transversals.Proof17.DepthError

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Peel
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

theorem forced (g : General v univ) (n : 2 ≤ Fintype.card A)
    {c : ℝ} (h : Constant c) (y : ∀ p q : A, p ≠ q → Exposed v p q k) :
    c*Fintype.card A-5 ≤ (k:ℝ) := by
  by_contra! w
  let N : ℝ := Fintype.card A
  have e : 2 ≤ N := by unfold N;exact_mod_cast n
  have u : 0 < N := by linarith
  have d : c < 1/5 := by linarith [h.2.1]
  have z : (k:ℝ) < N/5 := by
    change (k:ℝ) < c*N-5 at w
    nlinarith
  let l := ⌊beta*N⌋₊
  have s := beta_range
  have m : (l:ℝ) ≤ beta*N := Nat.floor_le (mul_nonneg (by linarith [s.1]) u.le)
  have j : k ≤ l := Nat.le_floor (by nlinarith [s.1])
  have a : 5*k < Fintype.card A := by
    unfold N at z
    exact_mod_cast (show 5*(k:ℝ) < (Fintype.card A:ℝ) by linarith)
  have r : 2*l+2 ≤ Fintype.card A := by
    have q := Nat.cast_nonneg (α:=ℝ) k
    change (k:ℝ) < c*N-5 at w
    have v : 2*(l:ℝ)+2 ≤ N := by nlinarith [s.2]
    unfold N at v
    exact_mod_cast v
  obtain ⟨b⟩ := can_select v
  exact w.not_ge (comparison (by linarith : 1 ≤ N) h (Nat.cast_nonneg k)
    (Nat.cast_nonneg l) m (Nat.lt_floor_add_one _).le (limit_cost g b r a j y))

theorem deep_direction (g : General v univ) (n : 2 ≤ Fintype.card A)
    {c : ℝ} (h : Constant c) :
    ∃ p q : A, p ≠ q ∧ ∀ a : Score, a ≠ 0 → a (v p) = a (v q) →
      c*Fintype.card A-5 ≤ ((topAt v p a).card:ℝ) := by
  let D := c*Fintype.card A-5
  by_cases w : D ≤ 0
  · obtain ⟨i,_,j,_,e⟩ := one_lt_card.mp (show 1 < (univ:Finset A).card by rwa [card_univ])
    exact ⟨i,j,e,fun _ _ _ => w.trans (Nat.cast_nonneg _)⟩
  let k := ⌈D⌉₊-1
  have t := Nat.ceil_pos.mpr (lt_of_not_ge w)
  have z : (k:ℝ) < D := Nat.lt_ceil.mp (by unfold k;omega)
  by_contra! b
  refine z.not_ge (forced g n h (fun p q e => ?_))
  obtain ⟨a,u,x,l⟩ := b p q e
  have y := Nat.lt_ceil.mpr (show ((topAt v p a).card:ℝ) < D from l)
  exact ⟨e,a,u,x,by unfold k;omega⟩

/-- 穿过同一对点的每个平面，两侧开半空间都至少有 cn−5 个样本。 -/
theorem deep_pair (g : General v univ) (n : 2 ≤ Fintype.card A)
    {c : ℝ} (h : Constant c) :
    ∃ p q : A, p ≠ q ∧ ∀ u : Space 3, u ≠ 0 → ∀ t : ℝ,
      inner ℝ u (v p) = t → inner ℝ u (v q) = t →
      c*Fintype.card A-5 ≤ ((univ.filter (fun i => t < inner ℝ u (v i))).card:ℝ) ∧
      c*Fintype.card A-5 ≤ ((univ.filter (fun i => inner ℝ u (v i) < t)).card:ℝ) := by
  obtain ⟨p,q,r,d⟩ := deep_direction g n h
  refine ⟨p,q,r,fun u i t j k => ?_⟩
  let a : Score := (innerSL ℝ u).toLinearMap
  have w : a ≠ 0 := by
    intro e
    have z : inner ℝ u u = 0 := DFunLike.congr_fun e u
    rw [real_inner_self_eq_norm_sq] at z
    exact (sq_pos_of_pos (norm_pos_iff.mpr i)).ne' z
  have e : a (v p) = a (v q) := j.trans k.symm
  constructor
  · simpa [topAt,a,j] using d a w e
  simpa [topAt,a,j] using d (-a) (neg_ne_zero.mpr w) (by simpa)

end
end EpsNets3D.Transversals.Records.PairDepth
