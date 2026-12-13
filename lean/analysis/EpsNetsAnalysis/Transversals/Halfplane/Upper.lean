module

public import EpsNetsAnalysis.Transversals.Halfplane.Control
public import EpsNetsAnalysis.Transversals.Navigation.Cost
public import EpsNetsAnalysis.Transversals.Navigation.Euclid

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

open Nav
variable [Fintype I] {p : I → H} {w : I → ℝ}

theorem large (d : finrank ℝ H ≤ 2) (h : Feasible (col p F) w) (n : 4 ≤ opt (col p F)) :
    ∃ i, (opt (col p F):ℝ) + w i ≤ 2 * ∑ i,w i := by
  obtain ⟨A,b,c,f,g⟩ := choose_broad p F h.solvable
  have m : 4 ≤ A.card := by rwa [c]
  obtain ⟨q,u⟩ := card_pos.mp (show 0 < A.card by omega)
  obtain ⟨i,_,rfl⟩ := mem_image.mp (b.1 u)
  let R : I → A → Prop := fun t a => col p F t (f a)
  have e : Feasible R w := ⟨h.lo,h.hi,fun a => h.hit (f a)⟩
  have z := counting e univ
  rw [card_univ,Fintype.card_coe,c] at z
  refine ⟨i,?_⟩
  have step (j) : w j * (mult R univ j:ℝ) + (if j=i then w i else 0) ≤ 2*w j := by
    by_cases a : j=i
    · subst j
      rw [ite_eq_left rfl]
      have l : (mult R univ i:ℝ) ≤ 1 := by exact_mod_cast (chosen_one g u)
      nlinarith [h.lo i]
    rw [ite_eq_right a,add_zero]
    have l : (mult R univ j:ℝ) ≤ 2 := by exact_mod_cast b.at_most_two d m g j
    nlinarith [h.lo j]
  have r := sum_le_sum (s:=univ) (fun j _ => step j)
  rw [sum_add_distrib,←mul_sum,sum_ite_eq' univ i,ite_eq_left (mem_univ _)] at r
  exact le_trans (add_le_add_left z _) r

/-- 非空目标族。分数解可以有零坐标，严格不等式单列正权情形。 -/
theorem halfplane_bound [Fintype J] [Nonempty J] (d : finrank ℝ H ≤ 2)
    (h : Feasible (col p F) w) :
    (opt (col p F):ℝ) ≤ 2 * ∑ i,w i ∧
      ((∀ i, 0 < w i) → opt (col p F) ≠ 3 → (opt (col p F):ℝ) < 2 * ∑ i,w i) := by
  have ne : Nonempty I := (h.solvable (Classical.arbitrary J)).nonempty
  by_cases n : 4 ≤ opt (col p F)
  · obtain ⟨i,r⟩ := large d h n
    exact ⟨by linarith [h.lo i],fun a _ => by linarith [a i]⟩
  by_cases e : opt (col p F)=3
  · have a : 3/2 ≤ ∑ i,w i := by
      by_contra! b
      obtain ⟨A,s,u,v⟩ := (heavy_trio h b).two d
      have := stab_le s u
      omega
    rw [e]
    exact ⟨by norm_num;linarith,fun _ z => (z rfl).elim⟩
  have q : (opt (col p F):ℝ) ≤ 2 := by exact_mod_cast (show opt (col p F) ≤ 2 by omega)
  refine ⟨by linarith [h.total],fun a _ => ?_⟩
  rcases lt_or_ge (opt (col p F)) 2 with k|k
  · have f : (opt (col p F):ℝ) < 2 := by exact_mod_cast k
    linarith [h.total]
  linarith [h.weight_gt_one a k]

def polar (u : H) : Half H where
  f := {toFun := fun v => 2*inner ℝ v u
        map_add' := by intros; rw [inner_add_left,mul_add]
        map_smul' := by intros; rw [real_inner_smul_left]; simp [mul_left_comm]}
  b := 1

omit [FiniteDimensional ℝ H] [Fintype I] in
theorem inversion (a : Valid p) : Eucl p = col (pole ∘ p) (polar ∘ p) := by
  funext i j
  exact propext (edge_pole (a i))

theorem flat_gap [Nonempty I] (d : finrank ℝ H ≤ 2) (a : Valid p) : gap (Eucl p) ≤ 2 := by
  apply a.solvable.gap
  rw [inversion a]
  exact fun _ b => (halfplane_bound d b).1

end
end EpsNets3D.Transversals.Flat
