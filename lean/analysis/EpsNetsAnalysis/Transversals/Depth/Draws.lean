module

public import EpsNetsAnalysis.Transversals.Depth.Clique

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites Prob

variable {I A : Type} [Fintype I] {v : I → Space 3} {P : Law I} {β : ℝ}


variable [Fintype A] [DecidableEq A] {i j k : A}

theorem resample (P : Law I) (k : A) (F : (A → I) → ℝ) :
    (Prob.product (fun _ : A => P)).avg F =
    (Prob.product (fun _ : A => P)).avg (fun x => P.avg (fun y => F (Function.update x k y))) := by
  let Q := Prob.product (fun _ : A => P)
  rw [←Law.avg_fst Q P F,←Law.both_avg Q P (fun z => F (Function.update z.1 k z.2))]
  apply Fintype.sum_equiv (replaceOne k)
  rintro ⟨x,y⟩
  have a : (∏ j,P.mass (x j))*P.mass y =
      (∏ j,P.mass (Function.update x k y j))*P.mass (x k) := by
    rw [←mul_prod_erase _ _ (mem_univ k),
      ←mul_prod_erase _ (fun j => P.mass (Function.update x k y j)) (mem_univ k),
      Function.update_self]
    have b : (∏ j ∈ univ.erase k,P.mass (Function.update x k y j)) =
        ∏ j ∈ univ.erase k,P.mass (x j) :=
      prod_congr rfl fun j e => by rw [Function.update_of_ne (mem_erase.mp e).1]
    rw [b]
    ring
  simp [Law.both,Q,Prob.product,replaceOne,a]

variable (B : Caps v P β)

theorem Caps.one (a : i ≠ k) (b : j ≠ k) :
    (Prob.product (fun _ : A => P)).pr (fun x => B.test (x i) (x j) (x k)) ≤ β := by
  rw [Law.pr,resample P k]
  apply Law.avg_mono
  intro x
  simp only [Function.update_self,Function.update_of_ne a,Function.update_of_ne b]
  exact B.cost _ _

theorem Caps.three (a : i ≠ j) (b : i ≠ k) (c : j ≠ k) :
    (Prob.product (fun _ : A => P)).pr (fun x => B.bad (x i) (x j) (x k)) ≤ 3*β := by
  have h := add_le_add (B.one b c) (add_le_add (B.one a.symm b.symm) (B.one c.symm a))
  unfold Law.pr at *
  rw [←Law.avg_add,←Law.avg_add] at h
  refine le_trans (Law.avg_le _ ?_) (h.trans_eq (by ring))
  intro x
  unfold Caps.bad
  split_ifs <;> norm_num
  tauto

end
end EpsNets3D.Transversals.Depth
