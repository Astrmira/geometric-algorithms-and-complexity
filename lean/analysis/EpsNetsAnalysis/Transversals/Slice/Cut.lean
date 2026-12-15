module

public import EpsNetsAnalysis.Transversals.Slice.High
public import EpsNetsAnalysis.Transversals.Slice.Low
public import EpsNetsAnalysis.Transversals.Slice.Short

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {f g : I → ℝ} {S : Finset I}

structure Regular (b : ℕ) (A : Curve) (f g : I → ℝ) : Prop where
  tag : Short b A.a ∨ ∀ i,Short b (f i)
  bound : ∀ i,A.hit (f i) (g i) → |f i| ≤ 2*base b ∧ |g i| ≤ 2*base b
  close : ∀ i j,A.hit (f i) (g i) → A.hit (f j) (g j) → |g i-g j| < 4*step b 0 →
    |A.rad (g i)-A.rad (g j)| ≤ (thin b)^2/2

omit [Fintype I] [DecidableEq I] in
theorem Regular.reflect (p : Regular b A f g) (e : Bool) :
    Regular b (A.swapY e) f (flip e ∘ g) := by
  constructor
  · exact p.tag
  · intro i q
    simp only [Function.comp_apply,Curve.hit_swapY] at q
    simp only [Function.comp_apply,flip_abs];exact p.bound i q
  intro i j v w t
  simp only [Function.comp_apply,Curve.hit_swapY] at v w
  simp only [Function.comp_apply,Curve.rad_swap]
  apply p.close i j v w
  cases e
  · exact t
  change |-g i - -g j| < _ at t
  rwa [show -g i - -g j = -(g i-g j) by ring,abs_neg] at t

omit [Fintype I] [DecidableEq I] in
theorem Segment.steady (p : Segment A f g S l u) (r : Regular b A f g)
    (wide : thin b ≤ √(A.rad u)) (small : u-l < 4*step b 0)
    (z : y ∈ Set.Icc l u) : A.rad u ≤ 512*A.rad y := by
  obtain ⟨i,m,t⟩ := p.left
  obtain ⟨j,n,s⟩ := p.right
  have h := r.close j i ((p.inside j).mp n).1 ((p.inside i).mp m).1 (by
    rw [s,t,abs_of_nonneg (sub_nonneg.mpr p.ord)];exact small)
  rw [s,t,abs_le] at h
  have e := p.positive (Set.right_mem_Icc.mpr p.ord)
  have v := pow_le_pow_left₀ (thin_pos b).le wide 2
  rw [sq_sqrt e.le] at v
  linarith [p.rise (Set.left_mem_Icc.mpr p.ord) z z.1]

omit [DecidableEq I] in
theorem Segment.cut (p : Segment A f g S l u) (h : 1 ≤ b) (r : Regular b A f g)
    (wide : thin b ≤ √(A.rad u)) :
    Piece b f g S 258 := by
  have bound (i) (v : i ∈ S) := r.bound i ((p.inside i).mp v).1
  by_cases small : u-l < 4*step b 0
  · apply p.high h wide (fun i v => (bound i v).1) le_rfl p.ord
      (fun _ z => p.steady r wide small z)
    rw [filter_true_of_mem (fun i v => ((p.inside i).mp v).2.1)]
    omega
  obtain ⟨i,m,t⟩ := p.left
  obtain ⟨j,z,s⟩ := p.right
  have d : (u-l)/4 ≤ 4*base b := by
    have v := abs_le.mp (bound i m).2
    have w := abs_le.mp (bound j z).2
    linarith [base_pos b]
  obtain ⟨n,v,y,q⟩ := choose_step h (show step b 0 ≤ (u-l)/4 by linarith) d
  let a := wall (step b n) (cell (step b n) u)
  have w : a ≤ u := wall_le (step_pos ..) _
  have e : (l+u)/2 ≤ a := by
    have j : u < a+step b n := wall_lt (step_pos ..) _
    linarith [step_pos b n]
  have la : l ≤ a := by linarith [p.ord]
  by_cases many : S.card ≤ 2*(S.filter fun i => a ≤ g i).card
  · exact p.high h wide (fun i v => (bound i v).1) la w
      (fun _ z => p.top_bound (e.trans z.1) z.2) many
  apply p.low v (a:=a) (k:=cell (step b n) u) rfl la w (by linarith)
  have c : S ⊆ (S.filter fun i => a ≤ g i) ∪ (S.filter fun i => g i ≤ a) := by
    intro i m
    rcases le_total a (g i) with o|o
    · exact mem_union_left _ (mem_filter.mpr ⟨m,o⟩)
    exact mem_union_right _ (mem_filter.mpr ⟨m,o⟩)
  have := (card_le_card c).trans (card_union_le ..)
  omega


end
end EpsNets3D.Transversals.Slice
