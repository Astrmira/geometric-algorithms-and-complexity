module

public import EpsNetsAnalysis.Transversals.Remaining.DrawFlags

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

theorem bounded_copy (p : Law I) (n : ℕ) (a : Copies I n) :
    (divided p n).mass a ≤ 1/((n:ℝ)+1) := by
  have h := single_le_sum (s:=univ) (f:=p.mass) (fun j _ => p.nonneg j) (mem_univ a.1)
  rw [p.total] at h
  exact div_le_div_of_nonneg_right h (by positivity)

theorem flag_mass (p : Law I) (i : I) :
    p.avg (fun j => flag (j = i)) = p.mass i := by
  simp [Law.avg,flag]

variable [DecidableEq A]

theorem match_pair (p : Law I) {i j : A} (ne : i ≠ j) :
    (iid p A).avg (fun x => flag (x i = x j)) = p.avg p.mass := by
  let S : Finset A := {i}
  let a : S := ⟨i,mem_singleton_self _⟩
  let b : (Sᶜ:Finset A) := ⟨j,mem_compl.mpr (by simpa [S] using Ne.symm ne)⟩
  have t := split_avg p S (fun x y => flag (y b = x a))
  have q (k : I) : (iid p (Sᶜ:Finset A)).avg (fun y => flag (y b = k)) = p.mass k :=
    (iid_avg p b (fun z => flag (z = k))).trans (flag_mass p k)
  simp_rw [q] at t
  have g := t.trans (iid_avg p a p.mass)
  change (iid p A).avg (fun x => flag (x j = x i)) = _ at g
  exact (congrArg (iid p A).avg (funext fun x => congrArg flag (propext (eq_comm : x i = x j ↔ x j = x i)))).trans g

theorem bad_injection (p : Law I) (n : ℕ) (A : Type) [Fintype A] [DecidableEq A] :
    (iid (divided p n) A).avg (fun x => flag (¬Function.Injective x)) ≤
      (Fintype.card A:ℝ)^2 * (1/((n:ℝ)+1)) := by
  let d := divided p n
  let g (i j : A) (x : A → Copies I n) := flag (i ≠ j ∧ x i = x j)
  have h (x : A → Copies I n) :
      flag (¬Function.Injective x) ≤ ∑ i, ∑ j, g i j x := by
    have e i j : 0 ≤ g i j x := flag_nn _
    by_cases t : Function.Injective x
    · rw [show flag (¬ Function.Injective x) = 0 from ite_eq_right (not_not.mpr t)]
      exact sum_nonneg fun i _ => sum_nonneg fun j _ => e i j
    unfold Function.Injective at t
    push Not at t
    obtain ⟨i,j,b,n0⟩ := t
    refine (flag_le _).trans ?_
    apply le_trans _ (single_le_sum (f:=fun i => ∑ j, g i j x)
      (fun i _ => sum_nonneg fun j _ => e i j) (mem_univ i))
    exact (show 1 ≤ g i j x by simp [g,flag,n0,b]).trans
      (single_le_sum (fun j _ => e i j) (mem_univ j))
  apply ((iid d A).avg_le h).trans
  have k (i j : A) : (iid d A).avg (g i j) ≤ 1/((n:ℝ)+1) := by
    by_cases r : i = j
    · simp [g,flag,r]
      positivity
    have z : g i j = fun x => flag (x i = x j) := by ext x;simp [g,r]
    rw [z,match_pair d r]
    exact d.avg_mono (bounded_copy p n)
  simp only [Law.avg_sum]
  have w := sum_le_sum (s:=univ) (fun i _ => sum_le_sum (s:=univ) (fun j _ => k i j))
  simpa only [sum_const,nsmul_eq_mul,card_univ,sq,mul_assoc] using w

end
end EpsNets3D.Transversals.Records
