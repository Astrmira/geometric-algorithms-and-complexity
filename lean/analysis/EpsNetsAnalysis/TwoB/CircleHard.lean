module

public import EpsNetsAnalysis.TwoB.CircleTable

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset

open Upper

variable {u v l h ρ ε : ℝ} {n r : ℕ}

def cheap (ε : ℝ) (k : ℕ) := 1600000*ε*k ≤ (invAck (1/ε):ℝ)

/-- 只需要一张带严格不等号的有限三次表，无需预先实现为椭圆。 -/
structure Example (ε : ℝ) where
  I : Type
  J : Type
  [fi : Fintype I]
  [fj : Fintype J]
  Q : I → Pt
  C : J → CubicPoly
  S : Finset I
  pos : S.Nonempty
  bad : ∀ N ⊆ S, cheap ε N.card → ∃ (j : J) (A : Finset I),
    A ⊆ S ∧ ε*S.card < (A.card:ℝ) ∧
    (∀ x ∈ A, (Q x).2 < (C j).eval (Q x).1) ∧
    (∀ x ∈ N, ¬ ((Q x).2 < (C j).eval (Q x).1))

attribute [instance] Example.fi Example.fj

theorem big (ep : 0 < ε) (hr : 24000 ≤ r) (hr' : invAck (1/ε) ≤ 2*r)
    (z : (ack (r+3) 3 : ℝ) < 1/ε) : Nonempty (Example ε) := by
  obtain ⟨n,h,bn,⟨T⟩⟩ := hard_size r hr
  have rp : (0:ℝ) < r := by exact_mod_cast (show 0 < r by omega)
  have np : (0:ℝ) < n := by exact_mod_cast (show 0 < n by omega)
  have a : (8:ℝ)*n ≤ r*(ack (r+3) 3 : ℝ) := by exact_mod_cast bn
  have d : ε*n < r/8 := by
    linarith only [mul_le_mul_of_nonneg_left a ep.le,
      mul_lt_mul_of_pos_left ((lt_div_iff₀ ep).mp z) rp]
  obtain ⟨k,hk,b,y⟩ := fit_scale (mul_pos ep np) (show 0 < (r:ℝ)/8 by positivity)
  obtain ⟨W⟩ := T.copies k hk
  have lim : ε * ((k*n : ℕ) : ℝ) < r/4 := by push_cast; linarith
  refine ⟨⟨W.X,W.V,W.Q,W.C,W.R,W.ne,?_⟩⟩
  intro N s u
  have w : 100000*N.card ≤ k*n := by
    by_contra! f
    have i : ((k*n:ℕ):ℝ) < 100000*N.card := by exact_mod_cast f
    have j : (invAck (1/ε):ℝ) ≤ 2*r := by exact_mod_cast hr'
    unfold cheap at u
    push_cast at i
    linarith only [u,j,b,mul_lt_mul_of_pos_left i ep]
  obtain ⟨j,A,t,v,m,q⟩ := W.hard N s w
  have g : (r:ℝ) ≤ 4*A.card := by exact_mod_cast v
  have e : ε*W.R.card ≤ ε*((k*n:ℕ):ℝ) :=
    mul_le_mul_of_nonneg_left (by exact_mod_cast W.size) ep.le
  exact ⟨j,A,t,by linarith only [lim,e,g],m,fun x a => (q x a).not_gt⟩

theorem small (ep : 0 < ε) (eu : ε < 1) (z : invAck (1/ε) ≤ 24004) :
    Nonempty (Example ε) := by
  obtain ⟨k,hk,b,y⟩ := fit_small ep eu
  let Q (i : Fin k) : Pt := (i.val,0)
  let C (i : Fin k) : CubicPoly := ⟨1-(i.val:ℝ)^2,2*i.val,-1,0⟩
  have g (i j : Fin k) : (Q i).2 < (C j).eval (Q i).1 ↔ i = j := by
    simp only [Q,C,CubicPoly.eval]
    constructor
    · intro m
      have d : (i.val:ℝ)+1 ≤ j.val ∨ i = j ∨ (j.val:ℝ)+1 ≤ i.val := by
        rcases lt_trichotomy i j with t|t|t
        · exact .inl (by exact_mod_cast (show i.val+1 ≤ j.val from t))
        · exact .inr (.inl t)
        · exact .inr (.inr (by exact_mod_cast (show j.val+1 ≤ i.val from t)))
      rcases d with e|e|e
      · nlinarith
      · exact e
      · nlinarith
    · rintro rfl
      nlinarith
  let _ : Nonempty (Fin k) := ⟨⟨0,hk⟩⟩
  refine ⟨⟨Fin k,Fin k,Q,C,univ,univ_nonempty,?_⟩⟩
  intro N sub q
  have sz : (univ : Finset (Fin k)).card = k := by simp
  have w : N ≠ univ := by
    intro e
    have j : (invAck (1/ε):ℝ) ≤ 24004 := by exact_mod_cast z
    unfold cheap at q
    rw [e,sz] at q
    linarith only [j,b,q]
  obtain ⟨i,_,u⟩ := not_subset.mp (fun a : univ ⊆ N => w (Subset.antisymm sub a))
  refine ⟨i,{i},subset_univ _,by simpa only [sz,card_singleton,Nat.cast_one] using y,
    fun x hx => (g x i).mpr (mem_singleton.mp hx),?_⟩
  intro x hx d
  exact u ((g x i).mp d ▸ hx)

theorem hard (ep : 0 < ε) (eu : ε < 1) : Nonempty (Example ε) := by
  let d := invAck (1/ε)
  by_cases h : 24005 ≤ d
  · let r := d-5
    have a : r+3+1 < invAck (1/ε) := by change r+3+1 < d; unfold r; omega
    exact big (r := r) ep (by unfold r; omega) (by change d ≤ 2*r; unfold r; omega)
      (invAck_gt.mp a)
  exact small ep eu (by change d ≤ 24004; omega)

end
end EpsNets3D.TwoB.Patch
