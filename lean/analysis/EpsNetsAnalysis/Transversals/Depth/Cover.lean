module

public import EpsNetsAnalysis.Transversals.Depth.Density

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites Prob

variable {I A : Type} [Fintype I] {v : I → Space 3} {P : Law I} {β : ℝ}


variable {J : Type} {R : I → J → Prop}

/-- 两个标号都漏掉同一测试时，线段深度约束给出其质量上界。 -/
theorem miss (h : opt R = 3) (x : I → Space 3)
    (e : ∀ j, ∃ f : Form 3, ∀ i, R i j ↔ 0 < eval f (x i))
    {i k : I} (d : Deep x P β i k) :
    ∃ j, P.pr (fun i => R i j) ≤ 1-β := by
  have r : ¬Cover R {i,k} := by
    intro c
    have t := c.opt_le.trans ((card_insert_le _ _).trans_eq
      (by rw [card_singleton] : ({k}:Finset I).card+1 = 2))
    omega
  unfold Cover at r
  push Not at r
  obtain ⟨j,q⟩ := r
  obtain ⟨f,s⟩ := e j
  have z (a) (u : a ∈ ({i,k}:Finset I)) : eval f (x a) ≤ 0 :=
    not_lt.mp (mt (s a).mpr (q a u))
  have y := d f (z _ (by simp)) (z _ (by simp))
  refine ⟨j,?_⟩
  have l := P.pr_add (f:=fun i => R i j) (g:=fun i => eval f (x i) ≤ 0)
    (h:=fun _ => True) (fun _ _ => trivial) (fun _ _ => trivial)
    (fun i t => ((s i).mp t).not_ge)
  linarith [P.pr_le (fun _ => True)]

theorem gap_three (h : Solvable R) (t : opt R = 3) (v : I → Space 3)
    (e : ∀ j, ∃ f : Form 3, ∀ i, R i j ↔ 0 < eval f (v i))
    (g : Density (38477/50000)) : gap R ≤ 138477/50000 := by
  have n := h.cap
  have : Nontrivial I := Fintype.one_lt_card_iff_nontrivial.mp (by omega)
  have : Nonempty J := by
    by_contra! r
    have a : Cover R ∅ := fun j => isEmptyElim j
    have z := a.opt_le
    rw [card_empty] at z
    omega
  obtain ⟨w,b,c⟩ := h.optimal
  have z := h.one
  have p : 0 < lp R := by linarith
  let Q : Law I := ⟨fun i => w i/lp R,fun i => div_nonneg (b.lo _) p.le,
    by rw [←sum_div,c,div_self p.ne']⟩
  obtain ⟨i,k,_,d⟩ := segment v Q g
  obtain ⟨j,y⟩ := miss t v e d
  have r : Q.pr (fun i => R i j) = load R w j/lp R := by
    rw [Law.pr_def,load,sum_filter]
    simp [Q,sum_div,ite_div]
  rw [r,div_le_iff₀ p] at y
  rw [gap,t,div_le_iff₀ p]
  norm_num
  linarith [b.hit j]

theorem inverted (h : Valid v) (t : opt (Eucl v) = 3)
    (g : Density (38477/50000)) : gap (Eucl v) ≤ 138477/50000 := by
  apply gap_three h.solvable t (fun i => pole (v i)) _ g
  intro j
  refine ⟨((2:ℝ) • v j,-1),fun i => ?_⟩
  rw [Eucl,edge_pole (h i)]
  simp only [FreeSites.eval,real_inner_smul_left,real_inner_comm (v j)]
  constructor <;> intro <;> linarith

end
end EpsNets3D.Transversals.Depth
