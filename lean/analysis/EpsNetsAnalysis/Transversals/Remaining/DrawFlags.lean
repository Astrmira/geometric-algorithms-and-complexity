module

public import EpsNetsAnalysis.Transversals.Remaining.DrawProduct

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

def flag (e : Prop) : ℝ := if e then 1 else 0
theorem flag_nn (e : Prop) : 0 ≤ flag e := by unfold flag;split <;> norm_num
theorem flag_le (e : Prop) : flag e ≤ 1 := by unfold flag;split <;> norm_num
theorem flag_mono {e f : Prop} (h : e → f) : flag e ≤ flag f := by
  by_cases s : e
  · simp [flag,s,h s]
  · simpa [flag,s] using flag_nn f

theorem flag_and (e f : Prop) : flag (e ∧ f) = flag e * flag f := by
  by_cases h : e <;> simp [flag,h]

theorem flag_not (e : Prop) : flag (¬e) = 1-flag e := by
  by_cases h : e <;> simp [flag,h]

omit [Fintype A] in
theorem flag_all (s : Finset A) (P : A → Prop) :
    flag (∀ j ∈ s, P j) = ∏ j ∈ s, flag (P j) := by
  by_cases h : ∀ j ∈ s, P j
  · rw [prod_eq_one (fun i hi => by simp [flag,h i hi])]
    exact ite_eq_left h
  · rw [show flag _ = 0 from ite_eq_right h]
    push Not at h
    obtain ⟨j,w,m⟩ := h
    exact (prod_eq_zero w (by simp [flag,m])).symm

omit [Fintype A] in
theorem flag_sum (s : Finset A) (P : A → Prop) :
    (∑ j ∈ s, flag (P j)) = ((s.filter P).card:ℝ) := sum_boole P s

theorem either_mass (p : Law I) (P : I → Prop) :
    0 ≤ p.pr P ∧ p.pr P ≤ 1 :=
  ⟨(p.avg_const 0).symm.le.trans (p.avg_le (fun i => flag_nn (P i))),
   p.avg_mono (fun i => flag_le (P i))⟩

theorem pr_neg (p : Law I) (P : I → Prop) : p.pr (fun i => ¬ P i) = 1-p.pr P := by
  change p.avg (fun i => flag (¬P i)) = 1-p.avg (fun i => flag (P i))
  simp_rw [flag_not,Law.avg_sub,Law.avg_const]

theorem pr_all (p : Law I) (P : I → Prop) (A : Type) [Fintype A] [DecidableEq A] :
    (iid p A).pr (fun x => ∀ a, P (x a)) = (p.pr P)^(Fintype.card A) := by
  have h := product_avg (fun _ : A => p) (fun _ i => flag (P i))
  have e (x : A → I) : (∏ i, flag (P (x i))) = flag (∀ i, P (x i)) := by
    simpa only [mem_univ,forall_true_left] using (flag_all univ fun i => P (x i)).symm
  simp_rw [e,prod_const,card_univ] at h
  exact h

end
end EpsNets3D.Transversals.Records
