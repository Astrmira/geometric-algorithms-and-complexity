/-
  Stability of a specified strict empty tetrahedron under perturbation.
  Four columns are solved again, so that the new contacts are exact.
-/
module
public import EpsNetsAnalysis.BranchCounts

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

open EmptyTetrahedra (Independent power)

variable {ι : Type}

def coords (x : Pt) : Site := ⟨x.1,x.2.1,x.2.2⟩
def norm3 (x : Pt) := x.1^2+x.2.1^2+x.2.2^2

def frm (A : ContinuousBall3 ℝ) : Vec :=
  ![A.rSq-A.cx^2-A.cy^2-A.cz^2,2*A.cx,2*A.cy,2*A.cz]

lemma frm_eq (A : ContinuousBall3 ℝ) (p : Pt) :
    power A p = norm3 p - ev (frm A) (coords p) := by
  simp [power,norm3,ev,frm,coords]
  ring

def matrix4 (P : ι → Pt) (q : Quad ι) : Mat :=
  Matrix.of fun j => row (coords (P (q j)))

lemma mul_four (P : ι → Pt) (q : Quad ι) (v : Vec) (j : Fin 4) :
    (matrix4 P q *ᵥ v) j = ev v (coords (P (q j))) := row_ev _ _

lemma det_of_indep {P : ι → Pt} {q : Quad ι} (h : Independent (P ∘ q)) :
    (matrix4 P q).det ≠ 0 := by
  rw [det_iff]
  intro c hc
  have hz : ∀ j, ev c (coords (P (q j))) = 0 := by
    intro j
    rw [← mul_four,hc]; rfl
  obtain ⟨h₀,h₁,h₂,h₃⟩ := h (c 0) (c 1) (c 2) (c 3)
    (by simpa [ev,coords,mul_comm] using hz)
  funext j
  fin_cases j <;> assumption

lemma regular_of_det {P : ι → Pt} {q : Quad ι} (hd : (matrix4 P q).det ≠ 0) :
    Regular (coords ∘ P) q := by
  intro c hc
  apply (det_iff _).mp hd
  funext j
  exact (mul_four _ _ _ _).trans (hc j)

lemma distinct {P : ι → Pt} {q : Quad ι} (h : Independent (P ∘ q)) :
    Function.Injective q := by
  let M := matrix4 P q
  have hd : M.det ≠ 0 := det_of_indep h
  intro i j hij
  by_contra hn
  let b : Vec := fun k => if k = i then 1 else 0
  have hz : b i = b j := by
    calc
      b i = ev (sol M b) (coords (P (q i))) :=
        (congrFun (sol_ok hd b) i).symm.trans (mul_four _ _ _ _)
      _ = ev (sol M b) (coords (P (q j))) := by rw [hij]
      _ = b j := (mul_four _ _ _ _).symm.trans (congrFun (sol_ok hd b) j)
  simp [b,Ne.symm hn] at hz

def move (P Q : ι → Pt) (t : ℝ) (i : ι) : Pt :=
  ((1-t)*(P i).1+t*(Q i).1,
   (1-t)*(P i).2.1+t*(Q i).2.1,(1-t)*(P i).2.2+t*(Q i).2.2)

@[simp] lemma move_zero (P Q : ι → Pt) : move P Q 0 = P := by
  funext i
  simp [move]

@[simp] lemma move_one (P Q : ι → Pt) : move P Q 1 = Q := by
  funext i
  simp [move]

lemma move_cont (P Q : ι → Pt) (i : ι) : Continuous (fun t => move P Q t i) := by
  unfold move
  fun_prop

lemma row_cont (P Q : ι → Pt) (i : ι) :
    Continuous (fun t => row (coords (move P Q t i))) := by
  apply continuous_pi
  intro j
  fin_cases j <;> simp [row,coords,move] <;> fun_prop

lemma norm_cont (P Q : ι → Pt) (i : ι) :
    Continuous (fun t => norm3 (move P Q t i)) := by
  unfold norm3 move
  simp
  fun_prop

lemma four_cont (P Q : ι → Pt) (q : Quad ι) :
    Continuous (fun t => matrix4 (move P Q t) q) :=
  continuous_matrix fun i j => (continuous_apply j).comp (row_cont P Q (q i))

lemma near_lift {P : ι → Pt} {q : Quad ι} {c : Vec}
    (hd : (matrix4 P q).det ≠ 0)
    (he : ∀ j, ev c (coords (P (q j))) = norm3 (P (q j)))
    (hs : ∀ i, i ∉ Set.range q → ev c (coords (P i)) < norm3 (P i)) :
    Delaunay P q := by
  have h₀ : placed 1 ∘ coords ∘ P = P := by
    funext i
    simp [placed,coords]
  rw [← h₀]
  refine empty_of_form (c := c) (by norm_num) (regular_of_det hd) ?_ ?_
  · intro j
    simpa [ht,coords,norm3] using (he j).symm
  · intro i hi
    simpa [ht,coords,norm3] using hs i hi

variable [Fintype ι]

lemma delaunay_stable {P : ι → Pt} {q : Quad ι} (h : Delaunay P q) (Q : ι → Pt) :
    ∀ᶠ t in 𝓝 (0 : ℝ), Delaunay (move P Q t) q := by
  let M := fun t => matrix4 (move P Q t) q
  let R := fun t j => norm3 (move P Q t (q j))
  let W := fun t => sol (M t) (R t)
  have hd : (M 0).det ≠ 0 := by simpa [M] using det_of_indep h.1
  have hc : Continuous M := four_cont _ _ _
  have hw : ContinuousAt W 0 :=
    sol_cont hc (continuous_pi fun j => norm_cont _ _ _) hd
  obtain ⟨B,he,ho⟩ := h.2
  have hz : W 0 = frm B := by
    apply sol_unique hd
    funext j
    unfold M R
    rw [mul_four,move_zero]
    have hh := he j
    rw [frm_eq] at hh
    exact (sub_eq_zero.mp hh).symm
  have hs : ∀ᶠ t in 𝓝 (0 : ℝ), ∀ i, i ∉ Set.range q →
      ev (W t) (coords (move P Q t i)) < norm3 (move P Q t i) := by
    apply (all_near _).mpr
    intro i
    by_cases hi : i ∈ Set.range q
    · exact Eventually.of_forall fun _ he => False.elim (he hi)
    have hf : Continuous (fun z : Vec × Vec => z.1 ⬝ᵥ z.2) := by
      simp only [dotProduct,Fin.sum_univ_four]
      fun_prop
    have hu : ContinuousAt (fun t => ev (W t) (coords (move P Q t i))) 0 := by
      simp_rw [← row_ev]
      exact hf.continuousAt.comp ((row_cont _ _ _).continuousAt.prodMk_nhds hw)
    have hh := ho i hi
    rw [frm_eq] at hh
    have h₀ : ev (W 0) (coords (move P Q 0 i)) < norm3 (move P Q 0 i) := by
      rw [hz,move_zero]
      exact sub_pos.mp hh
    exact (hu.eventually_lt (norm_cont _ _ _).continuousAt h₀).mono fun _ h _ => h
  filter_upwards [hc.matrix_det.continuousAt.eventually_ne hd,hs] with t hdt hst
  refine near_lift (c := W t) hdt (fun j => ?_) hst
  rw [← mul_four]
  exact congrFun (sol_ok hdt (R t)) j

lemma move_stable {P : ι → Pt} (hi : Function.Injective P) (Q : ι → Pt) :
    ∀ᶠ t in 𝓝 (0 : ℝ), Function.Injective (move P Q t) ∧
      ∀ q, Delaunay P q → Delaunay (move P Q t) q := by
  have hinj : ∀ᶠ t in 𝓝 (0 : ℝ), ∀ i j, i ≠ j → move P Q t i ≠ move P Q t j := by
    apply (all_near _).mpr
    intro i
    apply (all_near _).mpr
    intro j
    by_cases he : i = j
    · exact Eventually.of_forall fun _ hn => False.elim (hn he)
    have h₀ : move P Q 0 i ≠ move P Q 0 j := by simpa using hi.ne he
    have hn : ∀ᶠ t in 𝓝 (0 : ℝ), move P Q t i ≠ move P Q t j :=
      (isOpen_ne_fun (move_cont P Q i) (move_cont P Q j)).mem_nhds h₀
    exact hn.mono fun _ h _ => h
  have hall : ∀ᶠ t in 𝓝 (0 : ℝ), ∀ q, Delaunay P q → Delaunay (move P Q t) q := by
    apply (all_near _).mpr
    intro q
    by_cases hq : Delaunay P q
    · exact (delaunay_stable hq Q).mono fun _ h _ => h
    · exact Eventually.of_forall fun _ h => False.elim (hq h)
  exact (hinj.and hall).mono fun _ h =>
    ⟨fun i j he => Classical.byContradiction fun hn => h.1 i j hn he,h.2⟩

end
end EpsNets3D.Branch
