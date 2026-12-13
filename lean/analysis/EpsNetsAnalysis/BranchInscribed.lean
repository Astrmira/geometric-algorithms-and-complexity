/-
  Point formulation of the four-dimensional transversal statement.
  The conditions spell out the sphere, the exposed vertices, general
  affine position and the supporting functionals on the four-sets.
-/
module
public import EpsNetsAnalysis.BranchGeneral

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

open EmptyTetrahedra (power)

variable {ι : Type}

def sphere (p : Pt) : Vec :=
  ![2*p.1/(1+norm3 p),2*p.2.1/(1+norm3 p),2*p.2.2/(1+norm3 p),
    (norm3 p-1)/(1+norm3 p)]

def unit4 (v : Vec) : Prop := v 0^2+v 1^2+v 2^2+v 3^2 = 1

def form4 (c : Vec5) (v : Vec) := c 0 + v 0*c 1 + v 1*c 2 + v 2*c 3 + v 3*c 4

def Exposes (V : ι → Vec) (s : Finset ι) : Prop :=
  ∃ c : Vec5, c ≠ 0 ∧ (∀ i ∈ s, form4 c (V i) = 0) ∧
                          ∀ i ∉ s, 0 < form4 c (V i)

/-- Any five distinct points span affine four-space. -/
def Spans (V : ι → Vec) : Prop :=
  ∀ q : Five ι, Function.Injective q → ∀ c, (∀ j, form4 c (V (q j)) = 0) → c = 0

def Inscribed (V : ι → Vec) [Fintype ι] : Prop :=
  5 ≤ Fintype.card ι ∧ Function.Injective V ∧ (∀ i, unit4 (V i)) ∧
    (∀ i, Exposes V {i}) ∧ Spans V

def Facet4 (V : ι → Vec) (s : Finset ι) : Prop := s.card = 4 ∧ Exposes V s

def HitsFacets (V : ι → Vec) (S : Finset ι) : Prop :=
  ∀ s, Facet4 V s → ∃ i ∈ s, i ∈ S

lemma denom_pos (p : Pt) : 0 < 1+norm3 p := by unfold norm3; positivity

lemma sphere_unit (p : Pt) : unit4 (sphere p) := by
  have h := denom_pos p
  simp [unit4,sphere]
  field_simp
  unfold norm3
  ring

def testPlane (p : Pt) (r : ℝ) : Vec5 :=
  ![1+(norm3 p-r),-2*p.1,-2*p.2.1,-2*p.2.2,1-(norm3 p-r)]

lemma plane_nonzero (p : Pt) (r : ℝ) : testPlane p r ≠ 0 := by
  intro h
  have h₀ := congrFun h 0
  have h₄ := congrFun h 4
  simp [testPlane] at h₀ h₄
  linarith

lemma plane_eq (p q : Pt) (r : ℝ) :
    (1+norm3 q)*form4 (testPlane p r) (sphere q) =
      2*((q.1-p.1)^2+(q.2.1-p.2.1)^2+(q.2.2-p.2.2)^2-r) := by
  have h := denom_pos q
  simp [testPlane,form4,sphere]
  field_simp
  unfold norm3
  ring

lemma plane_self (p : Pt) : form4 (testPlane p 0) (sphere p) = 0 := by
  apply (mul_eq_zero.mp (show (1+norm3 p)*form4 (testPlane p 0) (sphere p) = 0 from ?_)).resolve_left (denom_pos p).ne'
  rw [plane_eq]
  ring

lemma plane_pos {p q : Pt} (hn : p ≠ q) :
    0 < form4 (testPlane p 0) (sphere q) := by
  apply pos_of_mul_pos_right _ (denom_pos q).le
  rw [plane_eq,sub_zero]
  apply mul_pos (by norm_num)
  have h₁ := sq_nonneg (q.1-p.1)
  have h₂ := sq_nonneg (q.2.1-p.2.1)
  have h₃ := sq_nonneg (q.2.2-p.2.2)
  by_contra! h
  have he {x y : ℝ} (hh : (y-x)^2 = 0) : x = y := (sub_eq_zero.mp (sq_eq_zero_iff.mp hh)).symm
  exact hn (Prod.ext (he (by linarith))
    (Prod.ext (he (by linarith)) (he (by linarith))))

lemma sphere_inj : Function.Injective sphere := by
  intro p q he
  by_contra hn
  have h := plane_pos hn
  rw [← he,plane_self] at h
  exact lt_irrefl _ h

lemma sphere_spans {P : ι → Pt} (hg : General P) : Spans (sphere ∘ P) := by
  intro q hq c hc
  let v : Vec5 := ![c 0 - c 4, 2*c 1,2*c 2,2*c 3,c 0 + c 4]
  have he : matrix5 P q *ᵥ v = 0 := by
    funext j
    have hm : (matrix5 P q *ᵥ v) j =
        (1+norm3 (P (q j))) * form4 c (sphere (P (q j))) := by
      have hh := denom_pos (P (q j))
      simp [matrix5,v,form4,sphere,mulVec,dotProduct,Fin.sum_univ_succ]
      field_simp
      ring
    rw [hm,show form4 c (sphere (P (q j))) = 0 from hc j,mul_zero]
    rfl
  have hv := (det5_iff _).mp (hg.2 q hq) v he
  have h₀ := congrFun hv 0
  have h₁ := congrFun hv 1
  have h₂ := congrFun hv 2
  have h₃ := congrFun hv 3
  have h₄ := congrFun hv 4
  simp [v] at h₀ h₁ h₂ h₃ h₄
  funext i
  fin_cases i <;> simp <;> linarith

lemma sphere_face {P : ι → Pt} {q : Quad ι} (h : Delaunay P q) :
    Facet4 (sphere ∘ P) (Finset.univ.image q) := by
  have hi := distinct h.1
  obtain ⟨B,he,ho⟩ := h.2
  let c : Pt := (B.cx,B.cy,B.cz)
  have hpow (i : ι) : (1+norm3 (P i))*form4 (testPlane c B.rSq) (sphere (P i)) =
      2*power B (P i) := plane_eq c (P i) _
  refine ⟨by rw [Finset.card_image_of_injective _ hi]; simp,
    testPlane c B.rSq,plane_nonzero _ _,?_,?_⟩
  · intro i hi
    obtain ⟨j,_,rfl⟩ := Finset.mem_image.mp hi
    exact (mul_eq_zero.mp ((hpow _).trans (by rw [he,mul_zero]))).resolve_left
      (denom_pos _).ne'
  · intro i hi
    have hn : i ∉ Set.range q := by
      rintro ⟨j,rfl⟩
      exact hi (Finset.mem_image.mpr ⟨j,Finset.mem_univ _,rfl⟩)
    apply pos_of_mul_pos_right _ (denom_pos (P i)).le
    rw [Function.comp_apply,hpow]
    exact mul_pos (by norm_num) (ho i hn)

variable [Fintype ι]

lemma sphere_inscribed {P : ι → Pt} (hn : 5 ≤ Fintype.card ι)
    (hi : Function.Injective P) (hg : General P) : Inscribed (sphere ∘ P) := by
  refine ⟨hn,sphere_inj.comp hi,fun i => sphere_unit (P i),?_,sphere_spans hg⟩
  intro i
  refine ⟨testPlane (P i) 0,plane_nonzero _ _,?_,?_⟩
  · intro j hj
    rw [Finset.mem_singleton.mp hj]
    exact plane_self (P i)
  · intro j hj
    exact plane_pos (hi.ne (fun h => hj (Finset.mem_singleton.mpr h.symm)))

theorem independent_four (d : ℕ) (hd : 0 < d) :
    ∃ (ι : Type) (_ : Fintype ι) (V : ι → Vec), Inscribed V ∧
      ∀ S : Finset ι, Fintype.card ι < d*S.card →
        ∃ s : Finset ι, Facet4 V s ∧ s ⊆ S := by
  obtain ⟨ι,inst,P,h₀,hi,hg,hf⟩ := general_forcing d hd
  refine ⟨ι,inst,sphere ∘ P,sphere_inscribed h₀ hi hg,?_⟩
  intro S hS
  obtain ⟨q,hq,hs⟩ := hf S hS
  refine ⟨Finset.univ.image q,sphere_face hq,?_⟩
  exact Finset.image_subset_iff.mpr fun i _ => hs i

/-- Every transversal of the facets of this inscribed simplicial
four-dimensional configuration leaves at most a 1/d share unchosen. -/
theorem facet_transversal (d : ℕ) (hd : 0 < d) :
    ∃ (ι : Type) (_ : Fintype ι) (V : ι → Vec), Inscribed V ∧
      ∀ S : Finset ι, HitsFacets V S →
        d * (Fintype.card ι - S.card) ≤ Fintype.card ι := by
  obtain ⟨ι,inst,V,hv,hf⟩ := independent_four d hd
  refine ⟨ι,inst,V,hv,?_⟩
  intro S hS
  by_contra! h
  obtain ⟨s,hs,ht⟩ := hf Sᶜ (by rw [Finset.card_compl]; exact h)
  obtain ⟨i,hi,hmem⟩ := hS s hs
  exact Finset.mem_compl.mp (ht hi) hmem

end
end EpsNets3D.Branch
