module

public import EpsNetsAnalysis.Transversals.Navigation.Euclid
public import Mathlib.Algebra.Polynomial.BigOperators

@[expose] public section

namespace EpsNets3D.Transversals.Orbit
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology Polynomial
variable {r d m n : ℕ} {p : ℝ[X]} {δ x y : ℝ} {S : Finset (Fin m)} {i j : Fin m}

def product (S : Finset (Fin m)) : ℝ[X] :=
  ∏ i ∈ S,(X-C (i.val:ℝ))^2

theorem monic (S : Finset (Fin m)) : (product S).Monic :=
  monic_prod_of_monic _ _ (fun _ _ => (monic_X_sub_C _).pow 2)

theorem degree (S : Finset (Fin m)) : (product S).natDegree = 2*S.card := by
  unfold product
  rw [natDegree_prod_of_monic _ _ (fun _ _ => (monic_X_sub_C _).pow 2)]
  simp only [natDegree_pow,natDegree_X_sub_C,one_mul,sum_const,smul_eq_mul,mul_comm]

theorem zeros (h : i ∈ S) : eval (i.val:ℝ) (product S) = 0 := by
  rw [product,eval_prod]
  exact prod_eq_zero h (by simp)

theorem outside (h : i ∉ S) : 1 ≤ eval (i.val:ℝ) (product S) := by
  rw [product,eval_prod]
  refine prod_induction _ (fun x : ℝ => 1 ≤ x) (fun a b h l => one_le_mul_of_one_le_of_one_le h l) le_rfl ?_
  intro j t
  simp only [eval_pow,eval_sub,eval_X,eval_C]
  have u : i.val≠j.val := fun e => h (Fin.ext e ▸ t)
  rcases lt_or_gt_of_ne u with e|e
  · have l : (i.val:ℝ)+1 ≤ j.val := by exact_mod_cast e
    nlinarith
  have l : (j.val:ℝ)+1 ≤ i.val := by exact_mod_cast e
  nlinarith

def bend (p : ℝ[X]) (δ : ℝ) (k : ℕ) := p.coeff k * δ^(p.natDegree-k)

theorem bent (p : ℝ[X]) (δ x : ℝ) (k : ℕ) :
    bend p δ k * (δ*x)^k = δ^p.natDegree*(p.coeff k*x^k) := by
  rcases le_or_gt k p.natDegree with a|a
  · rw [bend,mul_pow]
    calc
      _ = δ^(p.natDegree-k)*δ^k*(p.coeff k*x^k) := by ring
      _ = _ := by rw [←pow_add,Nat.sub_add_cancel a]
  simp [bend,coeff_eq_zero_of_natDegree_lt a]

theorem expansion (h : p.natDegree ≤ d) (δ x : ℝ) :
    (∑ i : Fin d,bend p δ (i.val+1) * (δ*x)^(i.val+1)) =
      δ^p.natDegree*(eval x p-p.coeff 0) := by
  rw [eval_eq_sum_range' (Nat.lt_succ_of_le h),sum_range_succ',pow_zero,mul_one,
    add_sub_cancel_right,mul_sum,←Fin.sum_univ_eq_sum_range]
  exact sum_congr rfl fun i _ => bent ..

theorem limit_coeff (g : p.Monic) (k : ℕ) :
    bend p 0 k = if k=p.natDegree then 1 else 0 := by
  rcases lt_trichotomy k p.natDegree with a|a|a
  · simp [bend,zero_pow (Nat.sub_pos_of_lt a).ne',a.ne]
  · simp [bend,a,g.coeff_natDegree]
  simp [bend,coeff_eq_zero_of_natDegree_lt a,a.ne']

end
end EpsNets3D.Transversals.Orbit
