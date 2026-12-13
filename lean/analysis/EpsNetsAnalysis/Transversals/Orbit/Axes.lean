module

public import EpsNetsAnalysis.Transversals.Orbit.Polynomial
public import EpsNetsAnalysis.Transversals.Navigation.Dense

@[expose] public section

namespace EpsNets3D.Transversals.Orbit
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology Polynomial
variable {r d m n : ℕ} {p : ℝ[X]} {δ x y : ℝ} {S : Finset (Fin m)} {i j : Fin m}

def center (d : ℕ) : Space d := WithLp.toLp 2 (fun i => if i.val=0 then (4:ℝ) else 1)
def tail (d : ℕ) (x : ℝ) : Space d := WithLp.toLp 2 (fun i => x^(i.val+1))
def coeffs (d : ℕ) (p : ℝ[X]) (δ : ℝ) : Space d :=
  WithLp.toLp 2 (fun i => bend p δ (i.val+1))

def base (d : ℕ) (δ x : ℝ) : Space d := center d + tail d (δ*x)
def denom (d : ℕ) (p : ℝ[X]) (δ : ℝ) :=
  inner ℝ (center d) (coeffs d p δ) - δ^p.natDegree*(p.coeff 0-1/2)
def source (d : ℕ) (δ x : ℝ) : Space d := pole (base d δ x)
def target (d : ℕ) (p : ℝ[X]) (δ : ℝ) := (2*denom d p δ)⁻¹ • coeffs d p δ

theorem center_big (a : 0 < d) : 4 ≤ ‖center d‖ := by
  have h := PiLp.norm_apply_le (center d) ⟨0,a⟩
  norm_num [center] at h
  exact h

theorem base_zero (x : ℝ) : base d 0 x = center d := by
  have e : tail d 0 = 0 := by ext;simp [tail]
  rw [base,zero_mul,e,add_zero]

theorem coeffs_limit (g : p.Monic) (i : Fin d) :
    coeffs d p 0 i = if i.val+1 = p.natDegree then 1 else 0 := limit_coeff g _

def peak (d : ℕ) (p : ℝ[X]) (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) : Fin d :=
  ⟨p.natDegree-1,by omega⟩

theorem axis_test (g : p.Monic) (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) (v : Space d) :
    inner ℝ (coeffs d p 0) v = v (peak d p a h) := by
  rw [inner_sum,sum_eq_single (peak d p a h)]
  · rw [coeffs_limit g,ite_eq_left (by unfold peak;dsimp;omega),one_mul]
  · intro i _ b
    rw [coeffs_limit g,ite_eq_right (by intro l;apply b;ext;unfold peak;dsimp;omega),zero_mul]
  simp

theorem base_axis (g : p.Monic) (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) :
    inner ℝ (coeffs d p 0) (center d) = 1 := by
  rw [axis_test g a h]
  change (if p.natDegree-1=0 then (4:ℝ) else 1) = 1
  rw [ite_eq_right (by omega)]

theorem den_one (g : p.Monic) (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) :
    denom d p 0 = 1 := by
  rw [denom,real_inner_comm,base_axis g a h,zero_pow (by omega : p.natDegree≠0),zero_mul,sub_zero]

theorem axis_pair {q : ℝ[X]} (g : p.Monic) (f : q.Monic)
    (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) :
    inner ℝ (coeffs d p 0) (coeffs d q 0) = if p.natDegree=q.natDegree then 1 else 0 := by
  rw [axis_test g a h,coeffs_limit f]
  simp only [peak,Nat.sub_add_cancel (by omega : 1 ≤ p.natDegree)]

end
end EpsNets3D.Transversals.Orbit
