module

public import EpsNetsAnalysis.Transversals.Depth.Dependence

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites

variable {I : Type} [Fintype I] {v : I → Space 3} {o : Space 3} {w u : I → ℝ} {i j : I}


/-- 五个标号中的每一对都能用仿射半空间与其余三点及第六点严格分开。 -/
def Isolated (v : I → Space 3) (o : Space 3) :=
  ∀ i j, i ≠ j → ∃ a : Form 3, eval a o < 0 ∧ 0 < eval a (v i) ∧ 0 < eval a (v j) ∧
    ∀ k, k ≠ i → k ≠ j → eval a (v k) < 0

theorem Isolated.forbids (g : Isolated v o) (r : ∑ k, w k • (v k-o) = 0)
    (t : 0 ≤ ∑ k, w k) (a : 0 < w i) (b : 0 ≤ w j) (d : i ≠ j)
    (s : ∀ k, k ≠ i → k ≠ j → w k ≤ 0) : False := by
  obtain ⟨f,c,x,y,l⟩ := g i j d
  have p : (∑ k, w k * eval f (v k)) = (∑ k, w k) * eval f o := by
    have h := congrArg (fun z => inner ℝ f.1 z) r
    simp only [_root_.inner_sum,inner_smul_right,inner_sub_right,mul_sub,
      sum_sub_distrib,←sum_mul,inner_zero_right] at h
    simp only [FreeSites.eval,mul_add,sum_add_distrib,←sum_mul]
    linarith
  have h : 0 < ∑ k, w k * eval f (v k) := by
    refine sum_pos' ?_ ⟨i, mem_univ _,mul_pos a x⟩
    intro k _
    by_cases e : k = i
    · exact e.symm ▸ (mul_pos a x).le
    by_cases q : k = j
    · exact q.symm ▸ mul_nonneg b y.le
    exact mul_nonneg_of_nonpos_of_nonpos (s k e q) (l k e q).le
  exact (h.trans_eq p).not_ge (mul_nonpos_of_nonneg_of_nonpos t c.le)

theorem Isolated.strict (g : Isolated v o) (r : ∑ k, w k • (v k-o) = 0)
    (t : 0 ≤ ∑ k, w k) (h : (pos w).card ≤ 2) (a : 0 < w i) :
    ∀ j, j ≠ i → w j < 0 := by
  intro j e
  by_contra! b
  have z (k) (u : k ≠ i) (_ : k ≠ j) : w k ≤ 0 := by
    by_contra! p
    have d : ({i,k} : Finset I) = pos w :=
      eq_of_subset_of_card_le (by simp [Finset.subset_iff,pos]; grind) (by simpa [u.symm] using h)
    apply g.forbids r t a p.le u.symm
    intro x g h
    by_contra! q
    have m : x ∈ pos w := mem_filter.mpr ⟨mem_univ _,q⟩
    rw [←d] at m
    simp [h,g] at m
  exact g.forbids r t a b e.symm z

/-- 加入第二个相关式直到出现零系数，整个论证允许重复点与仿射退化。 -/
theorem sixth (n : Fintype.card I = 5) (v : I → Space 3) (o : Space 3) : ¬ Isolated v o := by
  intro g
  obtain ⟨w,r,t,h,i,a⟩ := first_rel v o n
  have z := g.strict r t.ge h a
  obtain ⟨u,q,s,b,j,c⟩ := second_rel v o n i
  have l (k) (m : k ∈ pos u) : 0 < u k ∧ k ≠ i := by
    have f := (mem_filter.mp m).2
    exact ⟨f,fun e => f.ne' (congrArg u e |>.trans b)⟩
  obtain ⟨k,m,p⟩ := exists_min_image (pos u) (fun x => -w x/u x)
    ⟨j,mem_filter.mpr ⟨mem_univ _,c⟩⟩
  let y := -w k/u k
  have e := l k m
  have y₀ : 0 < y := div_pos (neg_pos.mpr (z k e.2)) e.1
  let f := fun x => w x + y*u x
  have R : ∑ x, f x • (v x-o) = 0 := by
    simp only [f,add_smul,mul_smul,sum_add_distrib,←smul_sum,r,q,smul_zero,add_zero]
  have T : 0 ≤ ∑ x, f x := by
    simp only [f,sum_add_distrib,←mul_sum,t,zero_add]
    exact mul_nonneg y₀.le s
  have A : 0 < f i := by simpa [f,b] using a
  have B : 0 ≤ f k := by simp [f,y,div_mul_cancel₀ _ e.1.ne']
  apply g.forbids R T A B e.2.symm
  intro x d _
  unfold f
  rcases lt_or_ge 0 (u x) with u₀|u₀
  · have h₁ : y ≤ -w x/u x := p x (mem_filter.mpr ⟨mem_univ _,u₀⟩)
    linarith [(le_div_iff₀ u₀).mp h₁]
  exact add_nonpos (z x d).le (mul_nonpos_of_nonneg_of_nonpos y₀.le u₀)

end
end EpsNets3D.Transversals.Depth
