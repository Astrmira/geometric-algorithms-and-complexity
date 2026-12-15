module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Expansion

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

def read (i j : I) (S T : Finset I) (x : Bool) :=
  (if i=j then Prob.obs x else 1) * cross C S T j x

theorem restricted (i : I) (S T : Finset I) :
    expectation C (bit i*(center C S * center C T)) =
      ∏ j,(trial C j).avg (read C i j S T) := by
  apply product
  intro ω
  simp only [Pi.mul_apply,bit_selected,factors,read,cross,prod_mul_distrib]
  have h : (∏ j,if i=j then Prob.obs (ω j) else 1) = Prob.obs (ω i) := by
    rw [prod_eq_single_of_mem i (mem_univ _)]
    · simp
    exact fun j _ n => ite_eq_right (Ne.symm n)
  rw [h]

theorem diagonal (i : I) (S T : Finset I) (u : i∈S ↔ i∈T) :
    expectation C (bit i*(center C S * center C T)) =
    (if i ∈ S then 1-C.p i else C.p i) * expectation C (center C S * center C T) := by
  rw [inner,restricted,←prod_erase_mul _ _ (mem_univ i),
    ←prod_erase_mul univ (fun j => (trial C j).avg (cross C S T j)) (mem_univ i)]
  have h : (∏ j ∈ univ.erase i,(trial C j).avg (read C i j S T)) =
      ∏ j ∈ univ.erase i,(trial C j).avg (cross C S T j) := by
    apply prod_congr rfl
    intro j v
    have n := (mem_erase.mp v).1.symm
    have e : read C i j S T = cross C S T j := by funext x; simp [read,n]
    rw [e]
  rw [h,mul_left_comm (if i ∈ S then 1-C.p i else C.p i)]
  congr 1
  by_cases q : i∈S
  · simp [read,cross,factor,trial,Prob.bern_avg,q,u.mp q,Prob.obs]
    ring
  simp [read,cross,factor,trial,Prob.bern_avg,q,mt u.mpr q,Prob.obs]

variable (w : Finset I → ℝ) (A : Finset (Finset I))

def part (S : Finset I) := (w S)^2*expectation C (center C S ^2)

theorem part_pos (S : Finset I) : 0 ≤ part C w S :=
  mul_nonneg (sq_nonneg _) ((law C).pos (fun _ => sq_nonneg _))

theorem pair_expand (g : Act I) :
    expectation C (g*basis C w A ^2) =
      ∑ S ∈ A,∑ T ∈ A,(w S*w T)*expectation C (g*(center C S*center C T)) := by
  rw [basis,pow_two,sum_mul,mul_sum,map_sum]
  refine sum_congr rfl fun i _ => ?_
  rw [mul_sum,mul_sum,map_sum]
  refine sum_congr rfl fun j _ => ?_
  rw [smul_mul_assoc,mul_smul_comm,mul_smul_comm,mul_smul_comm,map_smul,map_smul]
  simp only [smul_eq_mul,mul_assoc]

theorem norm (A : Finset (Finset I)) :
    expectation C (basis C w A ^2) = ∑ S ∈ A,part C w S := by
  have h := pair_expand C w A 1
  simp only [one_mul] at h
  rw [h]
  refine sum_congr rfl fun S s => ?_
  rw [sum_eq_single_of_mem S s]
  · simp only [part,sq]
  intro T _ n
  rw [orthogonal C n.symm,mul_zero]

theorem block (i : I) (r : ℝ) (h : ∀ S ∈ A,(if i∈S then 1-C.p i else C.p i) = r)
    (a : ∀ S ∈ A,∀ T ∈ A,i∈S ↔ i∈T) :
    expectation C (bit i*basis C w A ^2) = r * expectation C (basis C w A ^2) := by
  rw [pair_expand,←one_mul (basis C w A ^ 2),pair_expand,mul_sum]
  refine sum_congr rfl fun S s => ?_
  rw [mul_sum]
  refine sum_congr rfl fun T t => ?_
  rw [one_mul,diagonal C i S T (a S s T t),h S s,mul_left_comm]

end
end EpsNets3D.Transversals.Bernoulli16
