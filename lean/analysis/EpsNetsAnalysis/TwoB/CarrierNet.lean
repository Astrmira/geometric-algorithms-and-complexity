module

public import EpsNetsAnalysis.TwoB.CarrierGrid
public import EpsNetsAnalysis.TwoB.ChartOpen

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Upper
variable {x y : ℝ → ℝ} {A : Set ℝ} {Q : Ell → Prop} {ε : ℝ}
  {P N : Finset Pt} {D k : ℕ} {E : Ell}

def lies (x y : ℝ → ℝ) (A : Set ℝ) (P : Finset Pt) :=
  ∀ p ∈ P, ∃ t ∈ A, p = (x t,y t)

def linear (x y : ℝ → ℝ) (A : Set ℝ) (Q : Ell → Prop) :=
  ∃ B : ℕ, ∀ ε : ℝ, 0 < ε → ∀ P : Finset Pt, P.Nonempty → lies x y A P →
    ∃ N ⊆ P, (N.card:ℝ) ≤ B/ε ∧
      ∀ E, Q E → ∀ d : Bool, ε*P.card ≤ ((P.filter (hit d E)).card:ℝ) →
        ∃ p ∈ N, hit d E p

def level (x y : ℝ → ℝ) (E : Ell) (t : ℝ) := radialSq E (x t,y t) - 1

theorem level_continuous (cx : ContinuousOn x A) (cy : ContinuousOn y A) (E : Ell) :
    ContinuousOn (level x y E) A := by
  unfold level radialSq
  exact (((cx.sub continuousOn_const).div_const E.a).pow 2 |>.add
    (((cy.sub continuousOn_const).div_const E.b).pow 2)).sub continuousOn_const

def cuts (x y : ℝ → ℝ) (A : Set ℝ) (Q : Ell → Prop) (D : ℕ) :=
  ∀ E, Q E → (∃ t ∈ A, level x y E t < 0) → few A (level x y E) D

theorem grid_cuts (o : A.OrdConnected) (cx : ContinuousOn x A) (cy : ContinuousOn y A)
    (m : cuts x y A Q D)
    {z : Pt → ℝ} (u : Grid P N z k (D+1)) (s : N ⊆ P)
    (v : ∀ p ∈ P, z p ∈ A ∧ p = (x (z p),y (z p))) (a : 0 < k) (e : Q E)
    (h : k ≤ (P.filter (hit false E)).card) : ∃ p ∈ N, hit false E p := by
  have q (p) (b : p ∈ P) : hit false E p ↔ level x y E (z p) < 0 := by
    change radialSq E p < 1 ↔ radialSq E (x (z p),y (z p)) - 1 < 0
    rw [sub_neg,← (v p b).2]
  rw [filter_congr q] at h
  obtain ⟨p,hp⟩ := card_pos.mp (a.trans_le h)
  obtain ⟨w,j⟩ := mem_filter.mp hp
  obtain ⟨t,b,c⟩ := grid_hits u s (fun p e => (v p e).1) o (level_continuous cx cy E)
    (m E e ⟨_,(v p w).1,j⟩) h
  exact ⟨t,b,(q t (s b)).mpr c⟩

theorem cuts_linear (o : A.OrdConnected) (cx : ContinuousOn x A) (cy : ContinuousOn y A)
    (m : cuts x y A Q D) (w : ∀ E, Q E → ∀ t (h : 0 < t), Q (dilate E t h)) :
    linear x y A Q := by
  refine ⟨D+1,?_⟩
  intro ε e P p L
  have d : ∀ q : Pt, ∃ t : ℝ, q ∈ P → t ∈ A ∧ q = (x t,y t) := by
    intro q
    by_cases b : q ∈ P
    · obtain ⟨t,a⟩ := L _ b
      exact ⟨t,fun _ => a⟩
    exact ⟨0,fun h => (b h).elim⟩
  choose z q using d
  obtain ⟨G,s,b,u⟩ := small_grid P p z D e
  refine ⟨G,s,by push_cast; exact b,?_⟩
  have a : 0 < ⌈ε*P.card⌉₊ := Nat.one_le_ceil_iff.mpr (mul_pos e (by exact_mod_cast card_pos.mpr p))
  intro E f c H
  obtain ⟨t,pt,h⟩ := strict_dilation (Subtype.val : ↥P → Pt) E c
  have eq (r) (i : r ∈ P) : hit c E r ↔ hit false (dilate E t pt) r := by
    have j := h ⟨r,i⟩
    exact ⟨j.1,fun g => by_contra (fun k => (j.2 k).not_ge (le_of_lt (show radialSq _ _ < 1 from g)))⟩
  rw [filter_congr eq] at H
  obtain ⟨r,n,g⟩ := grid_cuts o cx cy m u s q a (w E f t pt) (Nat.ceil_le.mpr H)
  exact ⟨r,n,(eq r (s n)).mpr g⟩

end
end EpsNets3D.TwoB.Carrier
