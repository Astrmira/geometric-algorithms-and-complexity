module

public import EpsNetsAnalysis.Transversals.Curvature.Arc
public import Mathlib.Analysis.Calculus.LocalExtr.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset Real

variable {ι : Type} {S : Finset ι} {x y : ι → ℝ}

def stretch (p q t : ℝ) := exp (2*t)*p^2 + exp (-2*t)*q^2

def volume (S : Finset ι) (x y : ι → ℝ) (t : ℝ) :=
  ∏ i ∈ S, stretch (x i) (y i) t

theorem single_derivative (p q : ℝ) :
    HasDerivAt (stretch p q) (2*p^2-2*q^2) 0 := by
  have hu := hasDerivAt_id' (0:ℝ)
  have hv := (((hu.const_mul 2).exp).mul_const (p^2)).add
    (((hu.const_mul (-2)).exp).mul_const (q^2))
  convert! hv using 1
  simp
  ring

theorem derivative (hd : ∀ i ∈ S, x i^2+y i^2 = 1) :
    volume S x y 0 = 1 ∧
    HasDerivAt (volume S x y) (∑ i ∈ S, (4*x i^2-2)) 0 := by
  induction S using Finset.induction_on with
  | empty =>
    unfold volume
    simp only [prod_empty,sum_empty]
    exact ⟨trivial,hasDerivAt_const _ _⟩
  | @insert i s hi ih =>
    obtain ⟨ha,hb⟩ := ih (fun j hj => hd j (mem_insert_of_mem hj))
    have h := hd i (mem_insert_self _ _)
    have he : stretch (x i) (y i) 0 = 1 := by simpa [stretch] using h
    have hq : volume (insert i s) x y = fun t => stretch (x i) (y i) t * volume s x y t :=
      funext fun t => prod_insert hi
    rw [hq,sum_insert hi]
    refine ⟨by simp only [he,ha,one_mul],?_⟩
    convert! (single_derivative (x i) (y i)).mul hb using 1
    rw [he,ha]
    linarith

-- 坐标轴任取。对角伸缩保行列式，驻点条件给出每一个方向的平方投影和。
theorem isotropic (hd : ∀ i ∈ S, x i^2+y i^2 = 1)
    (hm : IsLocalMin (volume S x y) 0) :
    ∑ i ∈ S, x i^2 = (S.card : ℝ)/2 := by
  have e := (derivative hd).2.deriv
  rw [hm.deriv_eq_zero,sum_sub_distrib,← mul_sum,sum_const,nsmul_eq_mul] at e
  linarith

theorem short_arc (hd : ∀ i ∈ S, x i^2+y i^2 = 1)
    (hm : IsLocalMin (volume S x y) 0) (hs : S.card = 5) :
    (S.filter fun i => 23/25 ≤ |x i|).card ≤ 2 := by
  let T := S.filter fun i => 23/25 ≤ |x i|
  have h₁ : ∑ i ∈ T, (23/25:ℝ)^2 ≤ ∑ i ∈ T, x i^2 := by
    refine sum_le_sum fun i hi => ?_
    simpa only [sq_abs] using pow_le_pow_left₀ (by norm_num)
      (show 23/25 ≤ |x i| from (mem_filter.mp hi).2) 2
  have h₂ : ∑ i ∈ T, x i^2 ≤ ∑ i ∈ S, x i^2 :=
    sum_le_sum_of_subset_of_nonneg (filter_subset _ _) fun _ _ _ => sq_nonneg _
  rw [sum_const,nsmul_eq_mul] at h₁
  rw [isotropic hd hm,hs] at h₂
  by_contra! hk
  have h₃ : (3:ℝ) ≤ T.card := by exact_mod_cast (show 3 ≤ T.card from hk)
  norm_num at h₂
  linarith

end
end EpsNets3D.Transversals.Darboux
