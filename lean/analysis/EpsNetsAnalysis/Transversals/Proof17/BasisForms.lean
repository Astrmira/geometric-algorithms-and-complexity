module

public import EpsNetsAnalysis.Transversals.Proof17.Containment

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

omit [Fintype A] [DecidableEq A] in
theorem eval_sum {I : Type} (S : Finset I) (a : I → Form 3) (y : Space 3) :
    eval (∑ i ∈ S, a i) y = ∑ i ∈ S, eval (a i) y := by
  induction S using Finset.induction_on with
  | empty => simp [FreeSites.eval]
  | @insert i S n ih => rw [sum_insert n,sum_insert n,FreeSites.eval_add,ih]

omit [DecidableEq A] in
theorem four_test (g : General v univ) (n : Q.card = 4) :
    Function.Injective (trial v Q) := by
  have d : Module.finrank ℝ (Form 3) = Module.finrank ℝ (Q → ℝ) := by
    rw [Module.finrank_prod,Module.finrank_pi,Module.finrank_self,
      Fintype.card_coe,finrank_euclideanSpace,Fintype.card_fin,n]
  refine (LinearMap.injective_iff_surjective_of_finrank_eq_finrank d).mpr ?_
  intro f
  obtain ⟨a,t⟩ := g Q (subset_univ _) (by omega) (fun i => if h : i ∈ Q then f ⟨i,h⟩ else 0)
  exact ⟨a,funext fun i => (t i.val i.property).trans (by simp [i.property])⟩

/-- 四个仿射无关标号给出任意空间点的重心坐标，允许负系数。 -/
theorem bary (g : General v univ) (n : Q.card = 4) (p : Space 3) :
    ∃ u, Rep v p u ∧ ∀ i ∉ Q, u i = 0 := by
  choose b e using fun j => g Q (subset_univ _) (by omega) (fun i => if i=j then 1 else 0)
  let u (i) := if i ∈ Q then eval (b i) p else 0
  refine ⟨u,fun a => ?_,fun _ r => ite_eq_right r⟩
  have r : (∑ i ∈ Q, eval a (v i) • b i) = a := by
    apply four_test g n
    ext j
    change eval _ (v j.val) = eval a (v j.val)
    rw [eval_sum]
    simp_rw [eval_smul,fun i => e i _ j.property]
    simp [j.property]
  rw [← sum_subset (subset_univ Q) (fun i _ l => by simp [u,l])]
  have t := congrArg (fun b => eval b p) r
  change eval _ p = _ at t
  rw [eval_sum] at t
  refine Eq.trans ?_ t
  refine sum_congr rfl fun i h => ?_
  rw [eval_smul,show u i = _ from ite_eq_left h,mul_comm]

omit [DecidableEq A] in
theorem agree_on (g : General v univ) (n : Q.card = 4)
    (h : Rep v o w) (q : Rep v o u) (a : ∀ i ∉ Q, w i = u i) : w = u := by
  funext i
  by_cases m : i ∈ Q
  · obtain ⟨b,l⟩ := g Q (subset_univ _) (by omega) (fun j => if j=i then 1 else 0)
    have z : (∑ j, (w j-u j) * eval b (v j)) = 0 := by
      simp_rw [sub_mul]
      rw [sum_sub_distrib,h b,q b,sub_self]
    rw [← sum_subset (subset_univ Q) (fun j _ r => by rw [a j r,sub_self,zero_mul]),
      sum_eq_single_of_mem i m (fun j t r => by rw [l j t,ite_eq_right r,mul_zero]),
      l i m,ite_eq_left rfl,mul_one] at z
    exact sub_eq_zero.mp z
  exact a i m

end
end EpsNets3D.Transversals.Records.Gale
